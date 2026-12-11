"""Âm thanh của SHORT-003 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Night Band Drum" (Fa trưởng; swing của ban nhạc đêm là điệu riêng của tập: contrabass đi bộ, búng tay, chổi, phím điện,
  vibraphone). Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của
  phần bài hát) + accomp=True + G.theme (chủ đề của tập = điệp khúc "Ears on the legs, like a tiny drum!"). Không ai hát (§8.3): giai điệu
  điệp khúc do trumpet của ban nhạc chơi dưới hai lần điệp khúc.
- Bản cũ ở Rê thứ, có cảnh hồi hộp / rình rập / nửa nhịp: nay mọi cảnh ở giọng trưởng, ≥ 108 BPM, năng lượng ≥ 2 (luôn vui tươi). Giữ các
  điểm nhấn viết tay: vibraphone "ping" khi sóng chạm tai, phím điện đáp tiếng gáy của Chirp, mô-típ bí mật Fa–La–Đô khi cái tai sáng,
  "bum" contrabass + tom ở mỗi cú mặt tai rung, marimba chạy lên ở cú "chụp", ban nhạc khựng hài sau "NOPE!" (vibraphone run run).
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền đêm), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: cuối phim ở hợp âm Đô (bậc năm), dẫn về Fa ở 0,0; mọi đuôi tiếng vượt quá
25 s được gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, thump, ding, pop, click, step, compress, add
from band import fade, mf, pluck, marimba, bassn, kick, clap, bell, pad, riser, glide, chirp
from band import xylo, tom, celesta, rhodes, vibes, upright, secret, pizz, trumpet, timpani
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
endm = lambda i: L[i]['t'] + max(n['t'] + n['d'] for n in L[i]['tune']['notes']) + .1 if L[i].get('tune') else end(i)
def speaking(t, pad_=.05, d=0.): return any(l['t'] - pad_ <= t + d and t < l['t'] + l['dur'] + pad_ for l in LINES)
def mixl(*xs): n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
rng = np.random.default_rng(17)
P_ZOOM, P_EARS, P_CH1, P_HELLO, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L10']['t'] - .13, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần F của bài)


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
REST = ((HIT['nope'] + .12, L['L09']['t'] - .05),)        # khựng hài sau tiếng hét "NOPE!" (≤ 1 s, vẫn còn vibraphone run run, không im hẳn)
def M(x, t, g=1., pan=0.):
    if any(a - .02 <= t < b - .02 for a, b in REST): return
    add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(HIT['hear'] - .05, HIT['answerEnd'] + .1), (HIT['glow'] - .05, HIT['glow'] + .6), (HIT['giggle'] - .1, HIT['stamp'] + .5),
         (HIT['go'] - .05, HIT['go'] + .4), (HIT['hop'] - .1, HIT['hopLand'] + .2), (HIT['nope'] - .05, L['L09']['t']),
         (HIT['show'] - .05, HIT['show'] + .6)]                  # sau câu hỏi kết (chữ móc trở lại) để trống cho chủ đề của tập
G = Groove(M, BEAT, LINES, meter=4, seed=3, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "EARS on the LEGS, like a TI-ny DRUM!" — đô đô la rê, đô la sol fa — nhịp móc kép (gấp đôi tốc độ của
# điệp khúc) để vừa các khoảng trống ngắn (phim gần như nói liền)
G.theme([7, 7, 4, 9, 7, 4, 2, 0], [0, .5, 1, 1.5, 2.5, 3, 3.5, 4], every=10., first=False)
G.sec('móc · swing đêm', 0, P_ZOOM, 'swing', 'F', 'song', bass='upright', comp='rhodes', lead='vibes', kit='jazz', energy=2, cue=False,
      bpm=120, mood='playful', arc='open', what='Máy lao vào Chirp đang vểnh chân nghe dưới trăng; vòng sóng chạm tai, đầu gối giật lên: "What if your ears were on your knees?" (đọc vào phách)',
      emo='tò mò, bất ngờ', why='Điệu riêng của tập: swing của ban nhạc đêm (contrabass đi bộ, búng tay, chổi) từ giây 0; phím điện đáp tiếng gáy của Chirp như hỏi – đáp, vibraphone "ping" khi sóng chạm tai.')
G.sec('"Let\'s zoom in!"', P_ZOOM, P_EARS, 'bounce', 'F', 'song', bass='bassn', comp='banjo', lead='xylo', kit='pop', energy=3,
      bpm=132, mood='happy', arc='open', what='Máy kéo xa, Miss Loupe trồi lên với kính: "Let\'s zoom in!" (câu cửa miệng, vào phách), kính phóng vào ống chân', emo='háo hức',
      why='Pop nảy 132 BPM, banjo quạt hợp âm của bài; xylophone đáp sau câu cửa miệng như mở quà.')
G.sec('kính · cái tai sáng lên', P_EARS, P_CH1, 'float', 'F', 'song', bass='upright', comp='harp', arp='pizz', lead='flute', kit='tri', energy=2, tr='gliss',
      bpm=112, mood='magic', arc='build', what='Trong kính, cái tai ở ống chân trước sáng lên, kính lia dọc chân: "Its ears are on its front legs!" (đọc vào phách)',
      emo='kỳ diệu, khám phá', why='Rải lơ lửng 112 BPM (vẫn tươi): đàn hạc và pizzicato rải như ánh trăng, sáo đáp; vibraphone chơi mô-típ bí mật Fa–La–Đô đúng lúc cái tai sáng.')
G.sec('điệp khúc 1 · mặt trống', P_CH1, P_HELLO, 'swing', 'F', 'song', bass='upright', comp='piano', lead='trumpet', kit='tom', energy=3, tr='riser',
      bpm=120, mood='bouncy', arc='peak', what='Điệp khúc lần 1 "Ears on the legs, like a tiny drum!": sóng âm từ con dế xa bay tới, mặt tai rung "bum" đúng chữ nhấn, chữ TINY DRUM!',
      emo='phấn khích, vỡ lẽ', why='Cao trào của bí mật: swing đầy của ban nhạc với trống tom (cái tai là một mặt trống), trumpet chơi giai điệu điệp khúc dưới câu; mỗi cú "bum" là contrabass + tom viết tay; giữ 120 BPM để "bum" rơi đúng phách.')
G.sec('"Hello" · ồ', P_HELLO, HIT['snap'], 'twinkle', 'F', 'song', bass='upright', comp='vibes', lead='toypiano', kit='tri', energy=2,
      bpm=108, mood='cute', arc='end', what='Miss Loupe nhảy lên mép mũ nấm, thì thầm với cái chân: "Hello, little ears!" (đọc vào phách); Chirp khúc khích, tai lóe sáng',
      emo='dễ thương, ấm áp', why='Hộp nhạc lấp lánh 108 BPM sau cao trào: vibraphone đệm, piano đồ chơi chen một câu nhỏ sau "Hello", vibraphone láy theo tiếng khúc khích.')
G.mark('chụp → sổ', HIT['snap'], HIT['stamp'], 'jingle', 'F', 'marimba harp', 2, mood='happy', arc='end', what='Kính "chụp" cái tai, máy xuyên qua mặt kính, sticker hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · Albie đếm chân', HIT['stamp'], HIT['hop'], 'skip', 'F', 'F Bb', bass='upright', comp='piano', lead='kazoo', kit='clap', energy=2,
      bpm=116, mood='playful', arc='end', what='Sticker "Hear with legs" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!"',
      emo='vui, tự hào', why='Shuffle piano và vỗ tay cho niềm vui sưu tầm; kazoo đáp sau câu cửa miệng như Albie khoe; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · Chirp nhảy tới, Miss Loupe đi vào', HIT['hop'], HIT['nope'], 'stride', 'F', 'F C Bb C', bass='tuba', comp='pluck', lead='bassoon', kit='comic', energy=2, tr='run',
      bpm=124, mood='funny', arc='end', what='Chirp nhảy vào sân sổ; Albie hỏi "Ears on its head?"; Miss Loupe đi vào từ bên phải',
      emo='tinh nghịch, chờ đợi', why='Stride hài 124 BPM: tuba và ukulele nảy theo bước nhảy của Chirp, bassoon dò dẫm sau câu hỏi của Albie, dồn tới tiếng hét.')
G.mark('NOPE! · khựng hài', HIT['nope'], L['L09']['t'], 'break', 'F', 'vibes rhodes', 2, mood='funny', arc='end',
       what='Miss Loupe hét "NOPE!", chữ to bay vào, Chirp bịt chặt hai đầu gối, run run (vẫn cười)', emo='bất ngờ, buồn cười',
       why='Khựng hài 0,9 s: cả ban nhạc chặn một phát rồi dừng, chỉ còn vibraphone run run theo Chirp (không im hẳn, không hồi hộp).')
G.sec('"Oops!" · điệp khúc 2 · soi cái tai', L['L09']['t'], CTA0, 'swing', 'F', 'song', bass='upright', comp='piano', lead='trumpet', kit='tom', energy=3, tr='pickup',
      bpm=120, mood='bouncy', arc='end', reprise=True, what='"Oops! Sorry!"; Miss Loupe soi kính vào chân Chirp: mặt tai rung "bum" theo điệp khúc lần 2 "Ears on the legs, like a tiny drum!"',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; trống tom cho mặt trống.')
G.sec('câu hỏi · về khung đầu', CTA0, DUR, 'gallop', 'F', 'song', bass='bassn', comp='pluck', lead='marimba', kit='pop', energy=2,
      bpm=120, mood='happy', arc='end', what='"Where are YOUR ears?" (đọc vào phách); Chirp khoe cái tai ở chân; chữ móc trở lại; vòng sóng mở ra khung đầu',
      emo='háo hức, mời gọi', why='Phi ngựa (nhịp kép) 120 BPM, marimba và ukulele sáng cho câu hỏi; kết trên hợp âm Đô nên vòng lặp về Fa của khung đầu.')
G.answer(HIT['answer'] + .125, HIT['listen2'], HIT['giggle'], HIT['show'])   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Night Band Drum" (Fa trưởng, swing ban nhạc đêm; điệp khúc "Ears on the legs, like a tiny drum!" ở trumpet)')

# — Móc 0–2,45 s: vibraphone rung nhẹ lúc máy lao vào; "ping" khi tiếng gáy chạm tai; phím điện hỏi–đáp với tiếng gáy của Chirp; bass chạy lên —
M(kick(.8), 0., .55); M(upright(41, .5), 0., 1.0); M(vibes(77, 1.0), 0., .35, .3)
for i in range(10): M(vibes((89, 93)[i % 2], .22), .05 + i * .22, .06 * (1 - i / 12), .45)
M(vibes(84, 1.2), HIT['hear'], .42, .3); M(vibes(89, 1.0), HIT['hear'] + .04, .22, .3)          # nghe thấy!
for i, ch in enumerate(([65, 69, 72], [67, 70, 74], [69, 72, 77])):                              # Chirp gáy đáp: phím điện chen vào giữa các tiếng gáy
    strum(rhodes, ch, HIT['answer'] + .125 + i * .3, .26, .35)
seq(upright, (41, 43, 45, 46, 48), HIT['listen2'], BEAT / 4, .85, 0., d=.3, ramp=.05)           # lại vểnh chân: bass chạy lên "tò mò"
M(riser(.6, .8), HIT['zoom'] - .5, .3)
# — Cái tai sáng: mô-típ bí mật Fa–La–Đô trên vibraphone —
secret(M, vibes, 77, HIT['glow'], .17, .42, .3)
# — Điệp khúc 1: riser → timpani mở cao trào; mỗi cú "bum" của mặt tai là contrabass + tom (dải trầm, dưới lời); TINY DRUM!: trống dồn nhỏ —
M(riser(.4, .9), P_CH1 + .05, .3); M(timpani(41, .8, 1.0), L['L04']['t'] + .12, .4)
for hits in (HIT['drumHit'], HIT['ch2Hit']):
    for i, h in enumerate(hits):
        M(upright(41 if i < 2 else 36, .6), h, 1.1); M(tom(43 if i < 2 else 41, .8), h, .5)
tdr = HIT['drumHit'][2]
for i, n in enumerate((45, 48, 50)): M(tom(n, .7), tdr + .12 + i * .09, .38, .1)
for c0 in (L['L04']['t'] + .12, L['L11']['t'] + .12):                                            # búng tay / vỗ tay phách 2 và 4 dưới hai lần điệp khúc
    for k in (1, 3, 5, 7):
        M(clap(.9), c0 + k * .5, .2, -.2); M(clap(.7), c0 + k * .5 + .012, .12, .25)
# — Nhịp "ồ": celesta nhỏ sau chữ "Hello"; Chirp khúc khích: vibraphone láy —
M(celesta(84, .8), end('L05') + .02, .16, .3)
seq(vibes, (84, 88, 84, 89), HIT['giggle'], .09, .24, .3, d=.4)
strum(rhodes, [65, 69, 72, 76], HIT['laugh'], .3, 1.0); M(upright(41, .6), HIT['laugh'], .8)
# — "Chụp": marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống —
seq(marimba, (65, 69, 72, 74, 77), HIT['snap'] + .05, .07, .45, .2, ramp=.1)
M(T.gliss(77, 101, HIT['zoomIn'][1] - HIT['zoomIn'][0], .3, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .22, 'harp'), HIT['zoomOut'][0], .7)
ti = HIT['stamp']; M(kick(.8), ti, .8); M(T.cymbal(1.6, 1., 4500), ti, .2, .15); strum(rhodes, [65, 69, 72, 77], ti, .32, .9); M(vibes(89, 1.0), ti + .02, .28, .3)
M(celesta(89, .8), HIT['go'] + .02, .3, -.2); M(celesta(93, .8), HIT['go'] + .1, .22, -.2)        # "go!": sticker lắc, sao nhỏ
# — Chirp nhảy tới: bass chạy lên; Miss Loupe đi vào —
seq(upright, (41, 43, 45, 46, 48), HIT['hop'] - .05, .09, .8, 0., d=.25)
M(vibes(84, .8), HIT['hopLand'], .25, .2)
# — "NOPE!": cả ban nhạc chặn một phát rồi khựng; chỉ còn vibraphone run run (qua mặt REST); nối mềm sang "Oops! Sorry!" —
strum(rhodes, [65, 69, 72, 77], HIT['nope'] - .12, .42, .12); M(upright(41, .3), HIT['nope'] - .12, 1.0); M(kick(), HIT['nope'] - .12, .7)   # chặn trước tiếng hét
for i in range(9): add(mus, vibes((77, 79)[i % 2], .14), HIT['nope'] + .25 + i * .09, .3 * (1 - i / 14), .3)
# — Câu hỏi kết: "ta-da" khi Chirp khoe cái tai; chữ móc trở lại; vòng sóng: vibraphone rải lên; nốt dẫn Đô → Fa ở khung đầu —
strum(rhodes, [65, 69, 72, 77], HIT['show'], .3, .8); M(vibes(84, .9), HIT['show'] + .05, .28, .3)
M(kick(.8), HIT['recall'], .6)                                                                  # chữ móc trở lại: marimba của cảnh hát chủ đề (giai điệu điệp khúc) tới điểm lặp
M(upright(36, .3), DUR - BEAT / 2, .9)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,8 dưới câu theo phách, thấp hơn dưới câu nói) —
LEVEL = ((0, .92), (.15, .82), (HIT['hear'], 1.0), (HIT['hear'] + .3, .82), (endm('L01') - .1, .95), (L['L02']['t'], .8), (end('L02'), .95), (HIT['zoom'] + .4, .95),
         (L['L03']['t'], .78), (end('L03'), 1.0), (L['L04']['t'], .82), (end('L04'), 1.0), (L['L05']['t'], .78), (end('L05'), .95), (HIT['snap'], 1.0),
         (HIT['stamp'] + .3, .8), (L['L06']['t'], .5), (end('L06'), .95), (HIT['hopLand'], .95), (L['L07']['t'], .5), (end('L07'), .95),
         (HIT['nope'], .5), (end('L08'), .9), (L['L09']['t'], .5), (end('L09'), .95), (L['L11']['t'], .82), (end('L11'), .95), (L['L10']['t'], .76), (end('L10'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'night'), ('zoom', P_ZOOM, P_EARS, 'normal', 'night'), ('ears', P_EARS, P_CH1, 'calm', 'night'),
          ('chorus1', P_CH1, P_HELLO, 'peak', 'night'), ('hello', P_HELLO, HIT['zoomIn'][0], 'calm', 'night'),
          ('album', HIT['zoomIn'][0], HIT['hop'], 'normal', 'night'), ('gag', HIT['hop'], L['L09']['t'], 'high', 'night'),
          ('chorus2', L['L09']['t'], CTA0, 'high', 'night'), ('cta', CTA0, DUR, 'normal', 'night')]
EDB = {'calm': -10., 'normal': -3., 'high': 1.5, 'peak': 4.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def farchirp(v=1.):                             # tiếng gáy của con dế xa: ba xung, thấp và xa hơn tiếng của Chirp
    x = np.zeros(int(.16 * SR)); tt_ = t_(.026); b = np.sin(2 * np.pi * 4100 * tt_) * np.sin(np.pi * tt_ / .026) ** 2
    for k in range(3): s = int(k * .04 * SR); x[s:s + len(b)] += b
    return lp(x, 6000) * v * .12
def giggle():                                   # Chirp khúc khích: tiếng gáy ngắn, cao dần
    x = np.zeros(int(.6 * SR))
    for k in range(6):
        tt_ = t_(.02); f = 4300 + 180 * k; b = np.sin(2 * np.pi * f * tt_) * np.sin(np.pi * tt_ / .02) ** 2 * (1 - k * .1); s = int(k * .085 * SR); x[s:s + len(b)] += b
    return x * .16
def drumhit(v=1.):                              # mặt tai rung: "bum" mềm như trống đồ chơi (dải trầm, nằm dưới lời)
    return mixl(thump(.8, 150) * .8, np.pad(T.boing(170, .35, .25, 1.6, 20.), (int(.01 * SR), 0))) * v
def squeeze():                                  # Chirp bịt chặt đầu gối: "chụt" nhỏ + run run
    tt_ = t_(.5); trem = lp(noise(.5), 900) * (.5 + .5 * np.sin(2 * np.pi * 22 * tt_)) * np.exp(-tt_ * 3) * .12
    return mixl(T.bubble(500, .4, .05, 1.6), trem)
def stamp(): return mixl(thump(.8, 95) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6)
def scan(d):                                    # kính lia dọc ống chân: chuỗi "tích" nhỏ đi xuống rồi lên (dải cao, dưới lời)
    x = np.zeros(int((d + .4) * SR))
    for i, m in enumerate((96, 93, 91, 93, 96)):
        s = int(i * d / 5 * SR); b = T._ting(mf(m), .25, .5); x[s:s + len(b)] += b[:len(x) - s]
    return x * .35
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),   # chữ móc bật ra ở khung đầu
    'crash': lambda e: mixl(T.swish(e.get('d', .45), .3, 900, 4200, True, .2, .2), T.whistle(700, 1500, e.get('d', .45), .06)),   # máy lao vào Chirp
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'farchirp': lambda e: farchirp(e.get('v', 1.)),
    'hear': lambda e: mixl(T.tink(.35, 4400), T.bubble(900, .35, .07, 2.0)),                   # vòng sóng chạm tai
    'twitch': lambda e: mixl(T.boing(300, .25, .22, 2.6, 20.), np.pad(T.tink(.2, 4200), (int(.05 * SR), 0))),   # cái đầu gối giật lên
    'chirp': lambda e: chirp(1.),
    'notepop': lambda e: T.bubble(mf(e.get('m', 84)) * .5, .3, .06, 2.2),
    'legup': lambda e: mixl(T.boing(260, .35, .22, 2.0, 16.), T.swipe(.18, .18, True, 1800, 6000)),   # vểnh chân
    'pullback': lambda e: mixl(whoosh(.9, .6) * .8, lp(noise(.9), 300) * np.sin(np.pi * t_(.9) / .9) * .2),
    'shrink': lambda e: T.whistle(2400, 1200, .3, .2),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'tink': lambda e: T.tink(.3),
    'zoom': lambda e: mixl(riser(.6, 1.), T.whistle(420, 1250, .55, .15)),
    'sparkle': lambda e: mixl(*(np.pad(bell(n, .6, .9), (int(i * .07 * SR), 0)) for i, n in enumerate((89, 93, 96)))) * e.get('v', 1.),
    'scan': lambda e: scan(e.get('d', 1.5)),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'drum': lambda e: drumhit(e.get('v', 1.)),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'swishout': lambda e: T.swish(.5, .3, 1500, 5000, False),
    'push': lambda e: T.swish(e.get('d', .7), .18, 250, 1500, True, .75, .6),
    'giggle': lambda e: giggle(),
    'boing': lambda e: glide(260, 520, .35, .3 * e.get('v', .5) / .5, .06),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: stamp(),
    'ding': lambda e: T.ding(e.get('m', 89), .4, .7),
    'countA': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .3), T.block(91 + 2 * e.get('n', 0), .22)),     # Albie đếm chân (dưới lời: ngắn, dải cao)
    'gohop': lambda e: mixl(T.boing(240, .3, .3, 2.2, 15.), np.pad(T.sparkle(.5, .25, 93, 105, 6, 4, 'up'), (int(.05 * SR), 0))),
    'hop': lambda e: mixl(T.boing(220, .4, .3, 2.2, 14.), T.swish(.3, .2, 800, 3500, True)),
    'land': lambda e: mixl(step(.5) * .6, np.pad(glide(320, 640, .25, .25, .04), (int(.02 * SR), 0))),
    'steps': lambda e: T.footsteps(5, e.get('d', .8) / 5, .5, 88, 3, True),                      # Miss Loupe đi vào
    'nope': lambda e: mixl(T.swish(.35, .5, 600, 5000, True, .3, .2), np.pad(T.wobble(90, .6, .35, 9, .2), (int(.05 * SR), 0))),   # chữ NOPE! bay vào, màn hình rung
    'pages': lambda e: T.paper(e.get('d', .4), .35, 6, 2),
    'squeeze': lambda e: squeeze(),
    'blip': lambda e: T.blip(e.get('m', 88), .3),
    'pageup': lambda e: mixl(T.paper(e.get('d', .4), .3, 6, 2), T.swish(e.get('d', .4), .18, 900, 4200, True)),
    'lensup': lambda e: mixl(T.swipe(e.get('d', .5), .22, True, 1600, 5200), np.pad(T.tink(.25, 4600), (int(e.get('d', .5) * SR), 0))),   # kính đưa tới cái tai
    'show': lambda e: mixl(T.gliss(76, 100, .35, .3, 'harp'), np.pad(T.sparkle(.6, .3, 91, 108, 7, 3, 'up'), (int(.1 * SR), 0)), T.boing(240, .3, .2, 2.2, 14.)),   # ta-da
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'ringiris': lambda e: mixl(T.swirl(e.get('d', .5), .4, 6, 700, 3000), T.revcymbal(e.get('d', .5), .3)),   # dâng đến đúng điểm lặp
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'sparkle': .5, 'snap': .4, 'zoomin': .25, 'show': .35, 'recall': .3, 'ringiris': .3, 'ding': .4, 'tink': .5, 'hear': .5, 'swipe': .3, 'page': .3,
        'shrink': .3, 'zoom': .3, 'titlepop': .3, 'farchirp': .6, 'chorus': .3, 'textpop': .25, 'scan': .35, 'lensup': .3}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e); n_ = min(len(x), int(.0015 * SR)); x = x.copy(); x[:n_] *= np.linspace(0, 1, n_)   # 1,5 ms vào để AAC không vọt đỉnh
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: đêm dưới trăng (gió nhẹ, dế xa né lời) ở cả sân khấu nấm và sân sổ ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=3)[:len(amb)]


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
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −2 dB … cao trào +1,5 dB)


# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= .075 / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
mus *= energy_gain(len(mus))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]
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
ve_m = ve * (1 - .12 * uniform_filter1d(tunem, int(.2 * SR)))     # dưới câu theo phách nhạc lùi nông hơn câu nói, vẫn ≥ 6 dB (qa_musical)
mid_m = (.66 - .16 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Albie (không cho Miss Loupe: giọng cô khô như SHORT-015)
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
