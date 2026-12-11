"""Âm thanh của SHORT-002 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Calypso Picnic" (Sol trưởng; calypso trống thép là điệu riêng của tập). Lớp nhịp theo cảnh _shared/audio/groove.py với
  song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True + G.theme (chủ đề của tập = điệp khúc
  "Sweet on the feet? Out comes the straw!"). Không ai hát (§8.3): giai điệu điệp khúc do nhạc cụ hát chính của cảnh chơi (sáo).
- Giữ các điểm nhấn viết tay của bản 22 s: xylophone vút theo cái vòi bật ra, khựng một móc đơn khi mắt Flutter phồng to, mô-típ bí mật
  đô–mi–sol (celesta) ở chữ SWEET!, tiếng giày "kít kít", marimba chạy lên ở cú "chụp", tiếng ngân "Mmm!" của Flutter.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: cuối phim ở hợp âm Rê (bậc năm), dẫn về hợp âm Sol ở 0,0 và cú dậm chân ở 0,5 s;
mọi đuôi tiếng vượt quá 25 s (còi rơi, vang, nốt ngân) được gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, thump, ding, pop, click, step, compress, add
from band import fade, mf, pluck, marimba, bassn, kick, clap, bell, pad, riser, glide, mmm
from band import pizz, xylo, flute, steel, tuba, claves, celesta, harp, secret, vibes, triangle, timpani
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
rng = np.random.default_rng(11)
P_ZOOM, P_SPOTS, P_CH1, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L09']['t'] - .13, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần E của bài)
CH1_END = HIT['lensOut']


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
REST = ((1.0, 1.2),)                                      # khựng một móc đơn khi mắt Flutter phồng to sau cú bung vòi
def M(x, t, g=1., pan=0.):
    if any(a - .02 <= t < b - .02 for a, b in REST): return
    add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.45, d=None, spread=.014):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.35 + .7 * k / max(1, len(ns) - 1))

AVOID = [(HIT['sproing'] - .05, 1.25), (1.4, 2.0), (HIT['tap'] - .05, HIT['tap'] + .3), (end('L03'), L['L05']['t']),
         (HIT['shoe'][0] - .1, HIT['zoomOut'][1] + .2), (HIT['fly'], HIT['land'] + .6), (end('L08'), L['L10']['t']),
         (HIT['mmm'] - .05, HIT['mmm'] + .65), (HIT['recall'] - .05, DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=2, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "SWEET on the FEET? … OUT comes the STRAW!" — rê rê mi rê, mi rê si sol, nhịp móc kép (gấp đôi tốc độ của
# điệp khúc) để vừa khoảng trống ~0,9 s giữa điệp khúc 1 và "Wow!" (phim gần như nói liền)
G.theme([7, 7, 9, 7, 9, 7, 4, 0], [0, .5, 1, 1.5, 2.5, 3, 3.5, 4], every=10., first=False)
G.sec('móc · dậm chân, vòi bung', 0, P_ZOOM, 'calypso', 'G', 'song', bass='bassn', comp='steel', lead='xylo', kit='latin', energy=2, cue=False,
      bpm=120, mood='playful', arc='open', what='Flutter dậm chân lên miếng dưa, cái vòi tự bung ra "sproing": "What if your socks could taste your snack?" (đọc vào phách)',
      emo='bất ngờ, buồn cười', why='Điệu riêng của tập: calypso trống thép (bass tresillo, son clave) là màu picnic; xylophone vút theo cái vòi bật ra, khựng một móc đơn khi mắt Flutter phồng to.')
G.sec('"Let\'s zoom in!"', P_ZOOM, P_SPOTS, 'bounce', 'G', 'song', bass='bassn', comp='pluck', lead='pianohi', kit='toy', energy=3,
      bpm=128, mood='happy', arc='open', what='Máy kéo xa, Miss Loupe trượt vào: "Let\'s zoom in!" (câu cửa miệng, vào phách), kính phóng vào bàn chân', emo='háo hức',
      why='Pop nảy 128 BPM, ukulele chặn hợp âm của bài; piano sáng đáp sau câu cửa miệng như mở quà.')
G.sec('kính · điểm nếm sáng', P_SPOTS, P_CH1, 'float', 'G', 'song', bass='upright', comp='pizz', arp='steel', lead='celesta', kit='tri', energy=2, tr='gliss',
      bpm=108, mood='magic', arc='build', what='Trong kính: điểm nếm sáng lần lượt trên ba bàn chân, kính lia theo: "Its feet have tiny taste spots." (đọc vào phách); nước dưa dâng: SWEET!',
      emo='kỳ diệu, khám phá', why='Rải lơ lửng 108 BPM (vẫn tươi): trống thép rải như giọt sáng, celesta chơi mô-típ bí mật đô–mi–sol ngay khi chữ SWEET! bật ra.')
G.sec('điệp khúc 1 · tia ngọt, vòi duỗi', P_CH1, CH1_END, 'calypso', 'G', 'song', bass='bassn', comp='steel', lead='flute', kit='bongo', energy=3, tr='riser',
      bpm=120, mood='bouncy', arc='peak', what='Điệp khúc lần 1 "Sweet on the feet? Out comes the straw!": tia "ngọt" chạy từ chân lên đầu, cái vòi duỗi ra hút nước dưa',
      emo='phấn khích, vỡ lẽ', why='Cao trào của bí mật: calypso đầy với bongo, sáo chơi giai điệu điệp khúc dưới câu (đi quanh Rê rồi rải xuống Sol như cái vòi duỗi xuống); vỗ tay phách 2 và 4.')
G.sec('"Wow!" · nhìn xuống giày', CH1_END, HIT['shoe'][0] - .1, 'twinkle', 'G', 'G Em', bass='bassn', comp='pluck', lead='glock', kit='tri', energy=2,
      bpm=112, mood='cute', arc='end', what='Kính rời bướm, máy đẩy vào Miss Loupe: "Wow!", cô nhìn xuống đôi giày của mình', emo='ấm áp, thán phục',
      why='Hộp nhạc lấp lánh 112 BPM sau cao trào: glockenspiel hát lại chủ đề của tập (giai điệu điệp khúc, nhanh gấp đôi) ngay khi kính rời đi, ukulele gảy nhẹ, triangle cho chữ "Wow" đáng yêu.')
G.mark('giày "kít kít"', HIT['shoe'][0] - .1, HIT['snap'], 'break', 'G', 'pizz xylo', 2, mood='funny', arc='end',
       what='Miss Loupe nhấc giày gõ hai cái "kít kít"… chẳng nếm được gì, nhún vai rồi cười', emo='buồn cười',
       why='Khựng hài 0,9 s: nhạc dừng để nghe tiếng giày, pizzicato "hm?" và xylophone "hử?" đáp (viết tay); không có hồi hộp.')
G.mark('chụp → sổ', HIT['snap'], HIT['stamp'], 'jingle', 'G', 'marimba harp', 2, mood='happy', arc='end', what='Kính "chụp" Flutter, máy xuyên qua mặt kính, sticker hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · Albie đếm chân', HIT['stamp'], HIT['fly'], 'sunny', 'G', 'G C', bass='bassn', comp='banjo', lead='kazoo', kit='clap', energy=2,
      bpm=116, mood='happy', arc='end', what='Sticker "Taste with feet" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!"',
      emo='vui, tự hào', why='Banjo quạt và vỗ tay cho niềm vui sưu tầm; kazoo đáp sau câu cửa miệng như Albie khoe; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · Flutter đậu lên trang', HIT['fly'], P_CH2, 'polka', 'G', 'D G', bass='tuba', comp='pizz', lead='bassoon', kit='comic', energy=2, tr='run',
      bpm=126, mood='funny', arc='end', what='Flutter bay vụt vào, đậu lên trang giấy-tay của Albie; Albie giơ trang lên: "Not my pages!" (nói)',
      emo='hài hước, tinh nghịch', why='Polka hài 126 BPM: sáo vút theo cánh bướm bay vào (viết tay), tuba và pizzicato nảy, bassoon "bùm" sau "Not my pages!".')
G.sec('điệp khúc 2 · vòi lại duỗi', P_CH2, CTA0, 'calypso', 'G', 'song', bass='bassn', comp='steel', lead='flute', kit='bongo', energy=3, tr='pickup',
      bpm=120, mood='bouncy', arc='end', reprise=True, what='Miss Loupe trượt vào, soi kính vào chân Flutter trên trang: điểm nếm sáng, vòi duỗi ra hút góc trang; điệp khúc lần 2; "Mmm!"',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): sáo chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi · về khung đầu', CTA0, DUR, 'gallop', 'G', 'song', bass='bassn', comp='marimba', lead='xylo', kit='pop', energy=2,
      bpm=120, mood='happy', arc='end', what='"What would YOUR feet taste?" (đọc vào phách); trang sổ trượt lên, chữ móc trở lại; Flutter bay vụt vào ống kính',
      emo='háo hức, mời gọi', why='Phi ngựa (nhịp kép) 120 BPM theo cú bay vào ống kính; kết trên hợp âm Rê nên vòng lặp về Sol của cú dậm chân ở khung đầu.')
G.answer(1.45, HIT['curl'], HIT['shrug'] + .1, HIT['fly'] + .1, end('L08') + .05, HIT['mmm'] + .62)   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Calypso Picnic" (Sol trưởng, calypso trống thép; điệp khúc "Sweet on the feet? Out comes the straw!" ở sáo)')

# — Móc 0–2,45 s: dậm chân → vòi bật ra (xylophone vút, khựng) → cúi nhìn "hm?" → vòi cuộn —
ts = HIT['stomp']; M(kick(), ts, 1.0); M(bassn(43, .5), ts, 1.1); strum(steel, (67, 71, 74, 79), ts, .45, .6); M(T.cymbal(1.6, 1., 5000), ts, .14, .15)
seq(xylo, (74, 79, 83), HIT['sproing'], .045, .42, .25)
seq(pizz, (71, 74), 1.45, .12, .4, -.15, d=.18)
seq(pizz, (74, 71, 67), HIT['curl'], .12, .36, -.15, d=.18)
# — Kính bật vào bàn chân: đàn hạc vuốt lên —
M(T.gliss(67, 91, .45, .24, 'harp'), HIT['zoom'], .8)
# — SWEET!: mô-típ bí mật đô–mi–sol ở giọng Sol (celesta), hợp âm Sol bừng lên —
secret(M, celesta, 79, HIT['sweet'] + .05, .17, .4, .35)
M(kick(.8), HIT['sweet'], .7); M(bassn(43, .5), HIT['sweet'], .9); M(xylo(86), HIT['sweet'], .18, .25); M(T.cymbal(1.6, 1., 5500), HIT['sweet'], .12, .1)
# — Điệp khúc 1: riser → chũm chọe + timpani mở cao trào; vỗ tay phách 2 và 4 dưới hai lần điệp khúc —
M(riser(.4, .9), P_CH1 + .2, .35); M(timpani(43, .8, 1.0), L['L05']['t'] + .12, .45)
for c0 in (L['L05']['t'] + .12, L['L10']['t'] + .12):
    for k in (1, 3, 5, 7):
        M(clap(.9), c0 + k * .5, .26, -.2); M(clap(.7), c0 + k * .5 + .012, .16, .25)
# — (khoảng giữa điệp khúc 1 và "Wow!": glockenspiel hát chủ đề của tập, lớp nhịp tự đặt) · nhún vai "hử?"; "chụp": marimba chạy lên, đàn hạc vuốt —
seq(pizz, (67, 71), HIT['shoe'][0] + .3, .12, .32, -.1, d=.16)          # giữa hai tiếng giày: "hm?"
seq(xylo, (79, 74), HIT['shrug'] + .1, .2, .38, .3)                    # nhún vai: "hử?"
seq(marimba, (67, 71, 74, 79, 83), HIT['snap'] + .04, .07, .5, .2, ramp=.1)
M(T.gliss(79, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
ti = HIT['stamp']; M(kick(.9), ti, .8); strum(steel, (71, 74, 79, 83), ti, .4, .5); M(xylo(91), ti + .02, .28, .3)
M(celesta(91, .8), HIT['go'] + .02, .3, -.2); M(celesta(95, .8), HIT['go'] + .1, .22, -.2)   # "go!": sticker lắc, sao nhỏ
# — Flutter bay vào: sáo vút lên, láy; đậu lên trang: "ối!" hợp âm Sol ngắn + tuba —
seq(flute, (74, 76, 79, 81, 83, 86, 83, 86), HIT['fly'] + .1, .085, .36, .3, d=.12)
strum(pizz, (67, 71, 74), HIT['land'] + .19, .45, .16); M(tuba(43, .4, .6, bend=-3), HIT['land'] + .19, .45)
seq(lambda m, d: tuba(m, d), (43, 38), end('L08') + .05, .14, .4, -.1, d=.12)   # bassoon/tuba "bùm" sau "Not my pages!"
# — "Mmm!": đáp bằng vibraphone đi lên; chữ móc trở lại: hợp âm Sol nhỏ; cuối phim: Rê → (vòng lặp) Sol ở 0,0 —
seq(vibes, (79, 83, 86), HIT['mmm'] + .62, .1, .3, .2, d=.4)
strum(pluck, (67, 71, 74, 79), HIT['recall'] + .3, .22, .6)
M(steel(74, .45), DUR - .5, .32, .2); M(steel(78, .45), DUR - .25, .3, .2); M(bassn(50, .3), DUR - .25, .8)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,8 dưới câu theo phách, thấp hơn dưới câu nói) —
LEVEL = ((0, .92), (.15, .8), (HIT['stomp'], 1.0), (HIT['stomp'] + .3, .8), (endm('L01') - .1, .95), (L['L02']['t'], .8), (end('L02'), .95), (HIT['zoom'] + .4, .95),
         (L['L03']['t'], .78), (end('L03'), 1.0), (L['L05']['t'], .82), (end('L05'), 1.0), (L['L06']['t'], .62), (end('L06'), .9), (HIT['snap'], 1.0),
         (HIT['stamp'] + .3, .8), (L['L07']['t'], .56), (end('L07'), .95), (HIT['land'], 1.0), (L['L08']['t'], .56), (end('L08'), .95),
         (L['L10']['t'], .82), (end('L10'), .95), (L['L09']['t'], .74), (end('L09'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'meadow'), ('zoom', P_ZOOM, P_SPOTS, 'normal', 'meadow'), ('spots', P_SPOTS, P_CH1, 'calm', 'meadow'),
          ('chorus1', P_CH1, CH1_END, 'peak', 'meadow'), ('wow', CH1_END, HIT['zoomIn'][0], 'normal', 'meadow'),
          ('album', HIT['zoomIn'][0], HIT['fly'], 'normal', 'paper_room'), ('gag', HIT['fly'], P_CH2, 'high', 'meadow'),
          ('chorus2', P_CH2, CTA0, 'high', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 3.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -2., 'normal': 0., 'high': 1., 'peak': 1.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def wings(d):
    tt = t_(d); return fade_safe(lp(noise(d), 1400) * (.5 + .5 * np.sin(2 * np.pi * 12 * tt)) ** 2 * np.sin(np.pi * tt / d) * .35)
def bubbles(d):
    x = np.zeros(int(d * SR))
    for k in range(int(d * 9)):
        s = int(rng.uniform(0, d - .06) * SR); b = glide(rng.uniform(1500, 2400), rng.uniform(2600, 3600), .05, .22); x[s:s + len(b)] += b
    return x
def stamp(): return mixl(thump(.8, 95) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6)
def squish():                                   # chân dậm lên miếng dưa mọng nước
    return mixl(thump(.7, 120) * .6, bp(noise(.22), 300, 1500) * env_exp(.22, .05) * .8, np.pad(glide(420, 180, .18, .25), (int(.02 * SR), 0)))
def splash():
    x = np.zeros(int(.5 * SR))
    for k in range(7):
        s = int(rng.uniform(0, .3) * SR); b = glide(rng.uniform(900, 1600), rng.uniform(2000, 3200), .045, .22); x[s:s + len(b)] += b
    return x
def signal(d):                                  # tia "ngọt": chuỗi chuông đi lên theo tia sáng (dưới điệp khúc: nhỏ, dải cao)
    x = np.zeros(int((d + .9) * SR))
    for i, n in enumerate((84, 86, 88, 91, 93, 96)):
        s = int(i * d / 6 * SR); b = bell(n, .5 + .06 * i, .7); x[s:s + len(b)] += b[:len(x) - s]
    return x
def squeak(v=.5):                               # giày gõ: tiếng "kít" cao su
    tt = t_(.11); f = 1500 + 900 * np.sin(np.pi * tt / .11)
    return mixl(fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / .11) * .35, .003, .02) * v, step(.4) * .3)
def tastespot(n):                               # một điểm nếm sáng lên: "ting" cao, lên dần theo từng bàn chân (dưới lời: dải cao, nhỏ)
    return mixl(T.tink(.35, 4400 + 500 * n), np.pad(T._ting(mf(96 + 2 * n), .35, .3), (int(.02 * SR), 0)))
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'flutter': lambda e: wings(e.get('d', .6)),
    'squish': lambda e: squish(), 'splash': lambda e: splash(),
    'punch': lambda e: T.swish(.3, .3, 1500, 6000, True, .85, .1),                                      # máy đẩy cận
    'sproing': lambda e: mixl(glide(300, 1100, .22, .32, .08), np.pad(pop(.6) * .4, (int(.2 * SR), 0))),
    'curl': lambda e: glide(900, 350, e.get('d', .45), .2, .05),
    'tink': lambda e: T.tink(.3),
    'pullback': lambda e: mixl(whoosh(.9, .6) * .8, lp(noise(.9), 300) * np.sin(np.pi * t_(.9) / .9) * .2),
    'shrink': lambda e: T.whistle(2400, 1200, .3, .2),                                                   # chữ móc thu lại
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'zoom': lambda e: mixl(riser(.5, .9), T.whistle(420, 1250, .5, .12)),
    'tap': lambda e: mixl(step(.7), thump(.3, 140) * .5),
    'tastespot': lambda e: tastespot(e.get('n', 0)),
    'bubbles': lambda e: bubbles(e.get('d', 1.)) * .4,
    'chime': lambda e: mixl(ding(.55) * .5, bell(84, .7)),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'signal': lambda e: signal(e.get('d', .9)) * .45,
    'slide': lambda e: glide(2400, 5200, e.get('d', .8), .1, .02),                                      # vòi duỗi: còi trượt ở dải cao, nhỏ (dưới lời)
    'slurp': lambda e: mixl(glide(900, 380, .35, .14), bp(noise(.35), 600, 2200) * np.sin(np.pi * t_(.35) / .35) * .08),
    'swishout': lambda e: T.swish(.5, .22, 1500, 5000, False),
    'push': lambda e: T.swish(e.get('d', .7), .18, 250, 1500, True, .75, .6),
    'wonder': lambda e: T.sparkle(1.1, .5, 91, 108, 9, 4, 'down'),
    'squeak': lambda e: squeak(e.get('v', .5)),
    'shrugboing': lambda e: glide(260, 520, .35, .24, .06),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: stamp(),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'countA': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .3), T.block(91 + 2 * e.get('n', 0), .22)),     # Albie đếm chân (dưới lời: ngắn, dải cao)
    'gohop': lambda e: mixl(T.boing(240, .3, .3, 2.2, 15.), np.pad(T.sparkle(.5, .25, 93, 105, 6, 4, 'up'), (int(.05 * SR), 0))),
    'land': lambda e: mixl(step(.5) * .6, np.pad(glide(320, 640, .25, .25, .04), (int(.02 * SR), 0))),
    'paper': lambda e: T.paper(.22, .3, 4, 3),
    'boing': lambda e: glide(260, 520, .35, .3 * e.get('v', .5) / .5, .06),
    'pageglow': lambda e: T.sparkle(.6, .2, 94, 106, 6, 5, 'up'),                                       # điểm nếm sáng trên trang (dưới điệp khúc: dải cao)
    'mmm': lambda e: mmm(1.),
    'pageup': lambda e: mixl(T.paper(e.get('d', .3), .35, 6, 2), T.swish(e.get('d', .3), .2, 900, 4200, True)),
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'flyby': lambda e: T.swish(.4, .5, 300, 2400, True, .85),
    'eyeiris': lambda e: mixl(T.swirl(.45, .45, 6, 700, 3000), T.revcymbal(.45, .3)),                    # vòng đốm mắt dâng đến đúng điểm lặp
    'descend': lambda e: T.whistle(1300, 700, e.get('d', .45), .22),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'chime': .4, 'signal': .4, 'wonder': .6, 'eyeiris': .2, 'ding': .4, 'tink': .5, 'swipe': .3, 'page': .3, 'shrink': .3, 'zoom': .3, 'mmm': .15,
        'sproing': .25, 'titlepop': .3, 'textpop': .25, 'chorus': .3, 'tastespot': .35, 'pageglow': .35}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e); add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.1) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)
# câu móc nằm giữa chuỗi tiếng của cú dậm chân và cái vòi bung (0,5–2,4 s): tiếng động dưới câu nhỏ đi 4 dB để lời rõ ≥ 12 dB
_hk = np.zeros(len(fx)); _hk[int(L['L01']['t'] * SR):int(end('L01') * SR)] = 1
fx *= (1 - .37 * uniform_filter1d(_hk, int(.1 * SR)))[:, None]


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: bãi picnic buổi trưa (meadow: gió cỏ, chim xa né lời), trang sổ (paper_room) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=2)[:len(amb)]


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
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)          # lần dựng 1 ở 11 dB: câu móc và hai điệp khúc chỉ hơn nền 10,4–11,3 dB (CẦN NGHE)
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
nf = int(.02 * SR); mix[:nf] *= np.linspace(0, 1, nf)[:, None]
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
for k, x in (('mus', mus), ('fx', fx), ('amb', amb), ('vox', V)): sf.write(os.path.join(HERE, 'out', f'stem_{k}.wav'), x.astype(np.float32), SR, subtype='PCM_16')
print('out/mix.wav', f'{len(mix) / SR:.2f} s')
