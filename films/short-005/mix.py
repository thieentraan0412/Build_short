"""Âm thanh của SHORT-005 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Tap-Tap Waltz" (La trưởng; valse 3/4 là điệu riêng của tập: pizzicato "um", đàn hạc / phong cầm "pa-pa", hộp nhạc). Lớp nhịp theo cảnh
  _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM, nhịp của phần bài hát) + accomp=True + G.theme
  (chủ đề của tập = điệp khúc "Same smell? Same home!"). Không ai hát (§8.3): giai điệu điệp khúc do vibraphone chơi dưới hai lần điệp khúc.
- Bản cũ có cảnh rình rập Pha♯ thứ 96 BPM ("sneak", hồi hộp) và cảnh lắng "hush" 100 BPM: nay mọi cảnh ở giọng trưởng, ≥ 108 BPM, năng lượng ≥ 2
  (luôn vui tươi): chú kiến lạ đi tới trên stride hài, "Nope!" và tiếng "squeak" là khựng hài ≤ 1,2 s, vẫn còn một lớp mỏng.
- Giữ các điểm nhấn viết tay của tập: hai cú "tách" của đầu râu rơi đúng hai phách "pa-pa" của valse, mô-típ bí mật La–Đô♯–Mi trên hộp nhạc khi
  cùng mùi, tuba "bwomp" khi khác mùi, kèn dăm "wah-wah" sau "Nope!", marimba chạy lên ở cú "chụp", đàn hạc vuốt khi lật trang.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền vườn sáng / trang sổ), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: ô nhịp cuối (Mi7) kết đúng ở 25 s, dẫn về La ở 0,0; mọi đuôi tiếng vượt quá 25 s
được gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, thump, ding, pop, click, step, compress, add
from band import fade, mf, pluck, marimba, bassn, kick, clap, bell, pad, riser, glide
from band import pizz, xylo, reed, tuba, celesta, harp, claves, secret, vibes, accordion, timpani
import toon as T
from groove import Groove
import ambience as AMB                                   # Lớp 4: nền theo bối cảnh
sys.path.insert(0, os.path.join(LIB, '_shared'))
from emote import EMO_DB, CHORUS_DB                      # Lớp 1: độ to theo cảm xúc của câu
from scipy.ndimage import maximum_filter1d, uniform_filter1d

TL = json.load(open(os.path.join(HERE, 'timeline.json'), encoding='utf-8'))
EV = json.load(open(os.path.join(HERE, 'events.json'), encoding='utf-8'))['ev']
HIT = TL['hit']; BEAT = 60 / TL['bpm']; DUR = TL['dur']; N = int((DUR + .05) * SR); N0 = int(DUR * SR); NW = N + int(2.5 * SR)
B = {k: np.zeros((NW if k in ('mus', 'fx') else N, 2)) for k in ('mus', 'fx', 'amb')}
LINES = TL['lines']; L = {l['id']: l for l in LINES}
end = lambda i: L[i]['t'] + L[i]['dur']
def speaking(t, pad_=.05, d=0.): return any(l['t'] - pad_ <= t + d and t < l['t'] + l['dur'] + pad_ for l in LINES)
def mixl(*xs): n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
P_ZOOM, P_NOSE, P_CH1, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
B126 = 60 / 126
CTA0 = round(L['L11']['t'] - .03, 3)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần E của bài)


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
REST = ((HIT['clash'] + .02, HIT['nope'] - .05), (HIT['glass'][0] - .06, HIT['glass'][1] + .2))   # khựng hài: lúc khác mùi và lúc kính kêu squeak (≤ 1 s, vẫn còn lớp mỏng)
def M(x, t, g=1., pan=0.):
    if any(a <= t < b for a, b in REST): return
    add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(HIT['tap0'][0] - .05, HIT['sniff0'][1] + .3), (HIT['lensIn'] - .05, HIT['lensIn'] + .45), (HIT['match'] - .05, HIT['match'] + .5),
         (HIT['nuzzle'][0] - .05, HIT['nuzzle'][1] + .3), (HIT['clash'] - .05, HIT['nope']), (L['L07']['t'] + L['L07']['dur'], HIT['shrug'] + .3),
         (HIT['snap'] - .05, HIT['stamp'] + .5), (HIT['go'] - .05, HIT['go'] + .4), (HIT['glass'][0] - .1, L['L10']['t']), (HIT['laugh'] - .05, HIT['laugh'] + .3),
         (HIT['recall'] - .05, DUR)]
G = Groove(M, BEAT, LINES, meter=3, seed=5, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "SAME smell? SAME home!" — đô♯ mi fa♯ mi, hai lần — nhịp móc kép để vừa khoảng trống ngắn (phim gần như nói liền)
G.theme([4, 7, 9, 7, 4, 7, 9, 7], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], every=10., first=False)
G.sec('chạm râu · valse', 0, P_ZOOM, 'waltz', 'A', 'song', bass='pizzbass', comp='harp', lead='celesta', kit='toy', energy=2, cue=False,
      bpm=120, mood='cute', arc='open', what='Máy lao vào cành cây: Crumb và chị kiến chạm râu "tách, tách": "What if you said hello with a sniff?" – Crumb: "That\'s how I say hi!" (đọc vào phách)',
      emo='tò mò, dễ thương', why='Valse 3/4 là màu của tập từ giây 0: hai cú chạm râu rơi đúng hai phách "pa-pa"; hộp nhạc "ta-da" nhỏ giữa hai câu; đàn hạc "pa-pa".')
G.sec('Miss Loupe vào · nảy', P_ZOOM, P_NOSE, 'hop', 'A', 'song', bass='bassn', comp='piano', lead='xylo', kit='bongo', energy=3,
      bpm=132, mood='bouncy', arc='open', what='Miss Loupe trượt vào: "Let\'s zoom in!" (câu cửa miệng, vào phách)', emo='háo hức',
      why='Rời valse một lúc: nảy 4/4, 132 BPM, piano chặn hợp âm của bài, bongo cho cú nhảy vào; đàn hạc vuốt lên (viết tay) khi kính vào.')
G.sec('kính ngửi · râu là mũi', P_NOSE, P_CH1, 'waltzfloat', 'A', 'song', bass='pizzbass', arp='celesta', lead='flute', energy=2, tr='gliss',
      bpm=108, mood='magic', arc='build', what='Trong kính: mây mùi hiện quanh hai cái đầu, đầu râu chạm đúng chữ "antennae", "noses": "Their antennae are like noses!" (đọc vào phách)',
      emo='kỳ diệu, khám phá', why='Valse lơ lửng 108 BPM (vẫn tươi): hộp nhạc rải như mây mùi, sáo đáp; mô-típ bí mật La–Đô♯–Mi trên hộp nhạc đúng lúc "ding-dong" cùng mùi.')
G.sec('điệp khúc 1 · cùng mùi', P_CH1, HIT['stranger'][0] + .35, 'waltz', 'A', 'song', bass='pizzbass', comp='accordion', lead='vibes', kit='brush', energy=3, tr='riser',
      bpm=126, mood='cute', arc='peak', what='Điệp khúc lần 1 "Same smell? Same home!": hai mây mùi hoà vào nhau, chữ SAME SMELL!; Crumb và chị kiến dụi đầu, tim bay',
      emo='ấm áp, vỡ lẽ', why='Cao trào ấm của tập: valse phong cầm 126 BPM, vibraphone chơi giai điệu điệp khúc dưới câu, vỗ tay "pa-pa" cho trẻ vỗ theo.')
G.sec('chú kiến lạ · lon ton', HIT['stranger'][0] + .35, HIT['clash'], 'stride', 'A', 'A E7 A E7', bass='tuba', comp='accordion', lead='bassoon', kit='wood', energy=2, tr='run',
      bpm=112, mood='funny', arc='build', what='Một chú kiến trông y hệt bước tới: "Hey, who\'s that?"; kính trượt sang, hai đầu râu chạm nhau, làn mùi màu cam',
      emo='tò mò, buồn cười', why='Stride hài 112 BPM ở La trưởng (thay cảnh rình rập Pha♯ thứ của bản cũ): tuba nảy theo bước chân chú kiến lạ, phong cầm chặn hợp âm, bassoon dò hỏi, mõ gỗ.')
G.mark('Nope! · khựng hài', HIT['clash'], HIT['leave'][0] + .15, 'break', 'A', 'pizz tuba', 2, mood='funny', arc='build',
       what='Đầu râu lóe cam, dấu X: "Nope!"; chú kiến lạ nhún vai, quay về', emo='bất ngờ, buồn cười',
       why='Khựng hài ≤ 1 s: tuba "bwomp" khi khác mùi, kèn dăm "wah-wah" sau "Nope!", pizzicato "thôi vậy" khi nhún vai (không im hẳn, không hồi hộp).')
G.mark('chụp → sổ', HIT['leave'][0] + .15, HIT['stamp'], 'jingle', 'A', 'marimba harp', 2, mood='happy', arc='end', what='Kính quay lại, "chụp" cú chạm râu, máy xuyên qua mặt kính, sticker hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · Albie đếm chân', HIT['stamp'], HIT['flip'][0], 'sunny', 'A', 'A D E7 A', bass='pizzbass', comp='pluck', lead='toypiano', kit='clap', energy=2,
      bpm=116, mood='happy', arc='end', what='Sticker "Sniff to say hi" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!"; Crumb ló vào vẫy',
      emo='vui, tự hào', why='Ukulele quạt 4/4, 116 BPM, vỗ tay, piano đồ chơi đáp; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('lật trang · polka lon ton', HIT['flip'][0], L['L12']['t'], 'polka', 'A', 'A E7', bass='pizzbass', comp='pizz', lead='kazoo', kit='comic', energy=2,
      bpm=132, mood='funny', arc='end', what='Lật trang về cành cây; Crumb lon ton tới cái kính, vẫy, chạm râu vào mặt kính "squeak, squeak", râu xoăn tít: "You don\'t smell like home!"',
      emo='tinh nghịch, buồn cười', why='Polka lon ton 132 BPM: kazoo vè vè theo bước Crumb, khựng hài ngắn cho tiếng "squeak" (chỉ còn pad mỏng), rồi cả ban nhạc trở lại.')
G.sec('điệp khúc 2 · lại cùng mùi', P_CH2, CTA0, 'waltz', 'A', 'song', bass='pizzbass', comp='accordion', lead='vibes', kit='brush', energy=3, tr='pickup',
      bpm=126, mood='cute', arc='end', reprise=True, what='Miss Loupe bật lên, kính trùm hai cái đầu: Crumb và chị kiến chạm râu đúng hai chữ "Same", điệp khúc lần 2 "Same smell? Same home!"',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): vibraphone chơi lại giai điệu điệp khúc, vỗ tay "pa-pa" để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi · về khung đầu', CTA0, DUR, 'waltzfloat', 'A', 'song', bass='pizzbass', arp='harp', lead='glock', energy=2,
      bpm=126, mood='magic', arc='end', what='"How do YOU say hi?" (đọc vào phách); Crumb quay ra vẫy người xem; chữ móc trở lại; mây mùi phồng ra mở về khung đầu',
      emo='háo hức, mời gọi', why='Valse lơ lửng sáng (đàn hạc rải, glockenspiel) cho câu hỏi; ô nhịp Mi7 kết đúng ở 25 s nên vòng lặp về La của khung đầu.')
G.answer(L['L01']['t'] + L['L01']['dur'] + .02, end('L06') + .03, HIT['nope'] + .66, HIT['shrug'] + .02, HIT['hearts'])   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Tap-Tap Waltz" (La trưởng, valse 3/4; điệp khúc "Same smell? Same home!" ở vibraphone)')

# — Móc 0–4 s: valse chạy từ giây 0 (lớp nhịp); hai cú "tách" của râu nằm đúng phách pa-pa; hộp nhạc "ta-da" nhỏ giữa câu móc và câu của Crumb —
M(pizz(45, .6), 0., 1.1); M(bassn(45, .4), 0., .5); M(celesta(88, .8), 0., .22, .3); M(T._ting(mf(100), .5), 0., .14, .4)
seq(celesta, (81, 85), L['L01']['t'] + L['L01']['dur'] + .02, .12, .26, .3, d=.4)
# — Miss Loupe vào, "Let's zoom in!": đàn hạc vuốt lên; riser vào kính —
seq(harp, (69, 73, 76, 81, 85), HIT['lensIn'], .06, .26, .2, d=.4)
M(riser(.6, .8), HIT['zoom'] - .55, .3)
# — Trong kính: lớp mơ màng khi mây mùi hiện; mô-típ bí mật khi cùng mùi —
M(pad([69, 73, 76, 81], 1.6), HIT['clouds'], .22)
secret(M, celesta, 81, HIT['match'], .15, .4, .3)                                        # mô-típ bí mật: La–Đô♯–Mi trên hộp nhạc
# — Điệp khúc 1 và 2: vỗ tay "pa-pa" (phách 2, 3 của ô valse); timpani mở điệp khúc 1 —
M(timpani(45, .7, 1.0), P_CH1 + .02, .25)
for c0 in (P_CH1, P_CH2):
    for bar in range(2):
        for k in (1, 2):
            tk = c0 + (bar * 3 + k) * B126; M(clap(.8), tk, .18, -.2); M(clap(.6), tk + .012, .1, .25)
seq(celesta, (88, 85, 81), HIT['nuzzle'][0] + .1, .16, .26, .3, d=.7)                       # nhịp "ồ": dụi đầu
# — Chú kiến lạ: pizzicato lon ton; "bwomp" khi khác mùi; kèn dăm "wah-wah" sau "Nope!"; "thôi vậy"; đi về —
for i in range(6): M(pizz((69, 73, 76, 73, 69, 73)[i], .2), HIT['stranger'][0] + .05 + i * .14, .22, -.4)
add(mus, tuba(42, .5, 1., -3.), HIT['clash'] + .02, .35, 0)                                # "bwomp": khác mùi (nằm trong chỗ khựng)
for i, n in enumerate((64, 63)): M(reed(n, .32), L['L07']['t'] + L['L07']['dur'] + .04 + i * .26, .3, -.3)   # "wah-wah" (sau chữ "Nope!")
seq(pizz, (69, 66), HIT['shrug'] + .3, .2, .35, -.4, d=.3)                               # nhún vai: "thôi vậy"
seq(pizz, (73, 76, 81), end('L06') + .03, .09, .26, -.3, d=.25)                           # câu đáp sau "Hey, who's that?" (không để nhạc hụt giữa hai nhịp stride)
seq(pizz, (69, 66, 64, 62, 61, 57), HIT['leave'][0] + .5, .07, .26, -.6, d=.2)            # đi về
# — "Chụp": marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống —
seq(marimba, (69, 73, 76, 81, 85), HIT['snap'] + .04, .07, .3, .2, ramp=.1)
M(T.gliss(81, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .6)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .5)
# — Sổ: sticker: đàn hạc + hộp nhạc; "go!": hộp nhạc; Crumb ló vào: xylophone —
ti = HIT['zoomOut'][1]; strum(harp, (69, 73, 76, 81), ti, .32, .9); M(celesta(93, 1.0), HIT['stamp'] + .02, .26, .3)
M(celesta(88, .8), HIT['go'] + .02, .26, -.2); M(celesta(93, .8), HIT['go'] + .1, .2, -.2)
M(xylo(88, .2), HIT['peek'][0] + .1, .18, .5); M(xylo(91, .2), HIT['peek'][0] + .25, .18, .5)
M(T.gliss(76, 100, .45, .3, 'harp'), HIT['flip'][0] + .02, .5)                            # lật trang: đàn hạc vuốt lên
# — Gag: khựng cho tiếng squeak nhưng còn một lớp mỏng; điệp khúc 2: đàn hạc vuốt khi kính bật lên —
add(mus, pad([69, 73, 76], 1.0), HIT['glass'][0] + .02, .14, 0); add(mus, celesta(93, .5), HIT['glass'][1] + .05, .1, .3)
seq(xylo, (84, 88, 84, 88, 91), HIT['laugh'] + .02, .07, .22, .3, d=.15)                  # Miss Loupe bật cười
M(T.gliss(72, 96, .35, .26, 'harp'), HIT['lensUp'][0], .5)
seq(celesta, (88, 85, 81), HIT['hearts2'] + .02, .14, .24, .3, d=.6)                      # tim sau điệp khúc 2
# — Câu hỏi kết; chữ móc trở lại: hợp âm La của khung đầu; nốt dẫn Mi → La ở 0,0 —
add(mus, pizz(57, .5), HIT['recall'], .45, -.2); add(mus, pizz(61, .5), HIT['recall'] + .012, .45, 0); add(mus, pizz(64, .5), HIT['recall'] + .024, .45, .2)
add(mus, celesta(88, .8), HIT['recall'], .22, .3)
add(mus, pizz(40, .3), DUR - B126, .8, 0)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dưới câu theo phách ≈ 0,72, khoảng trống cạnh chúng 1,0 (nhạc lùi ≥ 6 dB dưới câu theo phách);
#   dưới câu nói 1,0 (T.duck đã lùi sâu dải giọng), khoảng trống cạnh câu nói (chú kiến lạ, chụp, sổ, gag) ≈ 0,72: nhạc ở dải giọng không tụt
#   quá 8 dB khi có lời (qa.py "Nhạc đệm dưới lời") mà dưới câu nói vẫn lùi > 8 dB so với khoảng trống kề bên —
LEVEL = ((0, .95), (L['L01']['t'], .72), (end('L01'), 1.0), (L['L02']['t'], .72), (end('L02'), 1.0), (L['L03']['t'], .72), (end('L03'), 1.0),
         (L['L04']['t'], .72), (end('L04'), 1.0), (L['L05']['t'], .74), (end('L05'), 1.0), (L['L06']['t'], 1.0), (end('L06'), .72), (HIT['clash'], .74),
         (L['L07']['t'], 1.0), (end('L07'), .7), (HIT['snap'], .72), (HIT['stamp'] + .2, .7), (L['L08']['t'], 1.0), (end('L08'), .7), (HIT['glass'][0], .72),
         (L['L10']['t'], 1.0), (end('L10'), 1.0), (L['L12']['t'], .74), (end('L12'), 1.0), (L['L11']['t'], .72), (end('L11'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'meadow'), ('zoom', P_ZOOM, P_NOSE, 'normal', 'meadow'), ('nose', P_NOSE, P_CH1, 'calm', 'meadow'),
          ('chorus1', P_CH1, HIT['nuzzle'][1], 'peak', 'meadow'), ('stranger', HIT['nuzzle'][1], HIT['zoomIn'][0], 'normal', 'meadow'),
          ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'), ('gag', HIT['flip'][1], L['L12']['t'], 'high', 'meadow'),
          ('chorus2', L['L12']['t'], CTA0, 'high', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -14., 'normal': -3.5, 'high': 1.5, 'peak': 6.5}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -5., 'normal': -.5, 'high': 1., 'peak': 3.}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def steps(d, n, v=1.):                          # bước chân kiến: tiếng "tách" nhỏ, cao, xen kẽ
    x = np.zeros(int(d * SR) + 1)
    for k in range(n):
        s = int(k * d / n * SR); b = bp(noise(.03), 2500, 7000) * env_exp(.03, .004) * (.5 + .3 * (k % 2)); x[s:s + len(b)] += b[:len(x) - s]
    return x * .4 * v
def sniff(v=1.):                                # "khịt": hơi hút vào ngắn, lọc dải
    tt_ = t_(.22); return bp(noise(.22), 900, 4000) * np.sin(np.pi * tt_ / .22) ** 2 * (1 + tt_ / .22) * v * .3
def puff(d=.4, v=1.):                           # "phù": làn hơi mềm
    tt_ = t_(d); return bp(noise(d), 500, 2600) * np.sin(np.pi * tt_ / d) ** 2 * v * .22
def squeak(v=1.):                               # râu cọ vào mặt kính: "kít" cao, rung nhanh, hơi rít
    tt_ = t_(.26); f = 2300 + 350 * np.sin(2 * np.pi * 38 * tt_) + 900 * tt_ / .26
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt_ / .26) ** .6
    return mixl(tone * .2, bp(noise(.26), 2500, 5000) * np.sin(np.pi * tt_ / .26) * .05) * v
def dingdong():                                 # "ding-dong": cùng mùi, như chuông cửa nhà mình (ngắn, xong trước câu điệp khúc)
    return mixl(bell(85, .45, .7), np.pad(bell(81, .4, .8), (int(.18 * SR), 0)))
def stamp(): return mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6)
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),   # chữ móc bật ra ở khung đầu
    'crash': lambda e: mixl(T.swish(e.get('d', .4), .28, 900, 4200, True, .2, .2), T.whistle(700, 1500, e.get('d', .4), .05)),   # máy lao vào cành cây
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'tap': lambda e: mixl(click(.6, .4) * .5, T._ting(mf(e.get('m', 91)), .4, .35)) * e.get('v', 1.),                  # đầu râu chạm "tách"
    'sniff': lambda e: sniff(e.get('v', 1.)),
    'turn': lambda e: mixl(T.swish(.25, .18, 1400, 4200, True), np.pad(T.boing(260, .25, .2, 2.4, 16.), (int(.05 * SR), 0))),   # quay người, nảy lên
    'shrink': lambda e: T.whistle(2400, 1200, .3, .2),                                                                # chữ móc thu nhỏ biến mất
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),                       # Miss Loupe trượt vào
    'blip': lambda e: T.blip(e.get('m', 88), .3),
    'zoom': lambda e: mixl(riser(.6, 1.), T.whistle(420, 1250, .55, .15)),
    'puffin': lambda e: mixl(puff(.45, 1.), np.pad(T.sparkle(.6, .3, 88, 103, 6, 2, 'up'), (int(.1 * SR), 0))),        # mây mùi hiện
    'wisp': lambda e: mixl(T.whistle(2600, 4200, e.get('d', .6), .07), T.sparkle(e.get('d', .6), .22, 93, 108, 6, 4, 'up')),
    'dingdong': lambda e: dingdong(),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'merge': lambda e: mixl(T.bubble(700, .35, .08, 1.8), np.pad(T.bubble(900, .3, .07, 1.8), (int(.08 * SR), 0))),  # hai mây mùi hoà làm một
    'nuzzle': lambda e: mixl(T.bubble(520, .3, .1, 1.6), np.pad(T.bubble(640, .25, .08, 1.6), (int(.18 * SR), 0))),
    'hearts': lambda e: T.pops(3, .12, 91, .3),
    'steps': lambda e: steps(e.get('d', 1.), e.get('n', 8), e.get('v', 1.)),
    'slide': lambda e: T.swish(e.get('d', .5), .22, 1800, 5200, False),                                                # kính trượt sang trái
    'slideback': lambda e: T.swish(e.get('d', .3), .2, 1500, 4800, True),                                              # kính quay lại
    'bonk': lambda e: mixl(T.block(72, .45), np.pad(T.wobble(115, .45, .3, 9, .22), (int(.02 * SR), 0))),             # khác mùi: dấu X
    'shrug': lambda e: mixl(T.blip(86, .25), np.pad(T.blip(81, .22), (int(.14 * SR), 0))),
    'tink': lambda e: T.tink(.3),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: stamp(),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'countA': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .3), T.block(91 + 2 * e.get('n', 0), .22)),     # Albie đếm chân (dưới lời: ngắn, dải cao)
    'gohop': lambda e: mixl(T.boing(240, .3, .3, 2.2, 15.), np.pad(T.sparkle(.5, .25, 93, 105, 6, 4, 'up'), (int(.05 * SR), 0))),
    'peek': lambda e: mixl(T.swipe(.25, .2, True, 1800, 5200), np.pad(T.boing(320, .2, .18, 2.6, 18.), (int(.12 * SR), 0))),   # Crumb ló vào trang sổ
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'squeak': lambda e: squeak(e.get('v', 1.)),
    'boing': lambda e: T.boing(e.get('f0', 150), .5, .3 * e.get('v', .5) / .5, 2.2, 14.),                          # râu xoăn tít
    'giggle': lambda e: mixl(*(np.pad(xylo(n, .15) * .35, (int(i * .07 * SR), 0)) for i, n in enumerate((84, 88, 84, 88, 91)))),
    'lensup': lambda e: mixl(T.swipe(e.get('d', .4), .24, True, 1600, 5200), np.pad(T.boing(280, .3, .2, 2.4, 16.), (int(.05 * SR), 0))),   # Miss Loupe bật lên với kính
    'wave': lambda e: mixl(T.gliss(76, 100, .35, .26, 'harp'), np.pad(T.sparkle(.5, .25, 91, 106, 6, 3, 'up'), (int(.1 * SR), 0))),          # Crumb vẫy (ta-da nhỏ)
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'liftoff': lambda e: mixl(T.swish(e.get('d', .4), .25, 1500, 4800, True), T.whistle(900, 2200, e.get('d', .4), .08)),   # Miss Loupe bay lên
    'puffiris': lambda e: mixl(T.swirl(e.get('d', .55), .4, 6, 700, 3000), T.revcymbal(e.get('d', .55), .28), puff(e.get('d', .55), .8)),   # mây mùi phồng ra, đúng điểm lặp
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'dingdong': .5, 'puffin': .4, 'wisp': .4, 'page': .3, 'swipe': .25, 'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'puffiris': .3, 'squeak': .2,
        'chorus': .3, 'wave': .35, 'recall': .3, 'snap': .4, 'zoomin': .25, 'shrink': .3, 'tink': .5}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e); n_ = min(len(x), int(.0015 * SR)); x = x.copy(); x[:n_] *= np.linspace(0, 1, n_)   # 1,5 ms vào để AAC không vọt đỉnh
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.1) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: bãi cỏ buổi sáng (cành cây), phòng yên tĩnh có tiếng giấy (trang sổ) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=5)[:len(amb)]


# ---------- giọng (mọi câu là giọng TTS gốc, không hát; không vang phòng / lọc trên giọng Miss Loupe, QUALITY.md §9.10) ----------
vox = np.zeros(N)
def _lvl(y): a = np.abs(y); act = y[a > a.max() * .1] if len(y) else y; return 20 * np.log10(np.sqrt(np.mean(act ** 2)) + 1e-9) if len(act) else -99.
VY = {}
for Ln in LINES:
    y, sr = sf.read(os.path.join(HERE, 'voice', Ln['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    VY[Ln['id']] = soxr.resample(y, sr, SR)
LV = {k: _lvl(y) for k, y in VY.items()}
MED = {w: float(np.median([LV[l['id']] for l in LINES if l['who'] == w])) for w in {l['who'] for l in LINES}}
for Ln in LINES:
    y = VY[Ln['id']] * 10 ** (float(np.clip(MED[Ln['who']] - LV[Ln['id']], -6, 6)) / 20)
    sg = Ln.get('tune') or {}; y = y * 10 ** ((EMO_DB.get(Ln.get('emo'), 0.) + (CHORUS_DB if sg.get('chorus') else 0.)) / 20)   # điệp khúc nói theo phách to hơn
    if Ln['who'] == 'crumb': y = lp(y, 8500, 4)              # giọng nâng cao độ (Crumb +5) có tiếng rít ~9,5 kHz; giọng Miss Loupe giữ đủ dải như SHORT-015
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −3 dB … cao trào +2 dB)


# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= .075 / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
mus *= energy_gain(len(mus))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]   # năng lượng theo cảnh, SAU bước lấp lỗ im
SEC = json.load(open(os.path.join(HERE, 'out', 'music.json'), encoding='utf-8')).get('sections', [])
json.dump({'scenes': [dict(id=i, t0=round(a, 3), t1=round(b, 3), energy=en, amb=nm, music_db=EDB[en], voice_db=VDB[en],
                           voice=[dict(id=l['id'], who=l['who'], emo=l.get('emo'), mode=(l.get('tune') or {}).get('mode', 'speak'), text=l['text']) for l in LINES if a <= l['t'] + l['dur'] / 2 < b],
                           music=[S_['name'] for S_ in SEC if S_['t0'] < b - .05 and S_['t1'] > a + .05],
                           sfx=sorted({e['type'] for e in EV if a <= e['t'] < b})) for i, a, b, en, nm in SCENES]},
          open(os.path.join(HERE, 'out', 'scenes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
ve = uniform_filter1d(maximum_filter1d(np.abs(vox), int(.05 * SR)), int(.25 * SR))
tunem = np.zeros(len(ve))
for l in LINES:
    if l.get('tune'): tunem[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
ve_m = ve * (1 - .06 * uniform_filter1d(tunem, int(.2 * SR)))     # dưới câu theo phách nhạc lùi nông hơn câu nói, vẫn ≥ 6 dB (qa_musical)
mid_m = (.66 - .08 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Albie và Crumb (không cho Miss Loupe: giọng cô khô như SHORT-015)
_nl = np.zeros(N)
for Ln in LINES:
    if Ln['who'] != 'loupe': _nl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur']) * SR)] = 1
_nl = uniform_filter1d(_nl, int(.03 * SR))
V = np.stack([vox, vox], 1) + T.verb(hp(vox * _nl, 250), .6, 4500) * .12
mix = mus + fx + amb + V
mix = np.tanh(mix * 1.1) / 1.1
mix, I_mix, ceil_db = T.master(mix, 10.5); print(f'master: {I_mix:.1f} LUFS, true-peak ceiling {ceil_db:.1f} dBFS')
nf = int(.02 * SR); mix[:nf] *= np.linspace(0, 1, nf)[:, None]   # mép đầu file: fade-in 20 ms (bộ mã AAC vọt đỉnh ở mép file nếu mẫu đầu không bằng 0)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
for k, x in (('mus', mus), ('fx', fx), ('amb', amb), ('vox', V)): sf.write(os.path.join(HERE, 'out', f'stem_{k}.wav'), x.astype(np.float32), SR, subtype='PCM_16')
print('out/mix.wav', f'{len(mix) / SR:.2f} s')
