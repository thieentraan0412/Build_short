"""Âm thanh của SHORT-006 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Barnyard Hoedown" (Mi trưởng; đồng quê là điệu riêng của tập: banjo gảy, tuba "oom-pah", phách gỗ như vó ngựa). Lớp nhịp theo
  cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True +
  G.theme (chủ đề của tập = điệp khúc "Tap, tap! Like milking tiny cows!"). Không ai hát (§8.3): giai điệu điệp khúc do kazoo chơi dưới
  hai lần điệp khúc.
- Bản cũ có cảnh rón rén ở Đô thăng thứ (100 BPM, hồi hộp) khi giọt ngọt phồng: nay mọi cảnh ở giọng trưởng, ≥ 108 BPM, năng lượng ≥ 2 (luôn
  vui tươi). Giữ các điểm nhấn viết tay: pizzicato đi lên theo giọt ngọt phồng, "POP!", banjo vui sau CLONK!, mô-típ bí mật Mi–Sol♯–Si (nay ở
  nhịp "ồ", sau điệp khúc, không đè lên lời), marimba chạy lên ở cú "chụp", xylophone trượt xuống khi Crumb nhảy ùm, mỗi cú nảy một nốt cao
  dần, khựng hài khi giọt trúng kính.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền đồng cỏ / phòng giấy), EMO_DB, ambience.beds,
  out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: cuối phim ở hợp âm Si (bậc năm), dẫn về Mi ở 0,0; mọi đuôi tiếng vượt quá
25 s được gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, thump, pop, click, step, compress, add
from band import mf, pluck, marimba, bassn, kick, bell, pad, riser, glide
from band import pizz, xylo, reed, tuba, celesta, harp, banjo, secret, kazoo, timpani, clap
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
P_ZOOM, P_TAP, P_CH1, P_ALB, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L08']['t'] - .13, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần F của bài)


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
REST = ()                                                       # (11/2026b) không khựng: chỗ khựng sát điệp khúc 2 làm khoảng trống kề câu quá êm (duck); giọt trúng kính là một cú ban nhạc chặn
def M(x, t, g=1., pan=0.):
    if any(a <= t < b for a, b in REST): return
    add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(HIT['catch0'] - .05, HIT['catch0'] + .3), (HIT['lensIn'][0] - .05, HIT['lensIn'][0] + .4), (HIT['pop'] - .05, HIT['pop'] + .6),
         (HIT['aww'][0] - .05, HIT['aww'][0] + .7), (HIT['splash'] - .05, HIT['splash'] + .5), (HIT['hitLens'] - .05, HIT['hitLens'] + .6),
         (HIT['recall'] - .05, DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=6, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "TAP, TAP! like MILK-ing TI-ny COWS!" — si si, sol♯ si đô♯ si sol♯ mi — nhịp móc kép (gấp đôi tốc độ của
# điệp khúc) để vừa các khoảng trống ngắn (phim gần như nói liền)
G.theme([7, 7, 4, 7, 9, 7, 4, 0], [0, 1, 2.5, 3, 3.5, 4, 4.5, 5], every=10., first=False)
G.sec('móc · đồng quê', 0, P_ZOOM, 'country', 'E', 'song', bass='tuba', comp='banjo', lead='xylo', kit='wood', energy=2, cue=False,
      bpm=120, mood='happy', arc='open', what='Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb: "What if your pet made you sweets?" (đọc vào phách) – "My pet does!"',
      emo='tò mò, vui', why='Điệu riêng của tập: "Barnyard Hoedown" đồng quê từ giây 0 — banjo gảy, tuba "oom-pah", phách gỗ như vó ngựa; xylophone đáp giữa hai câu.')
G.sec('"Let\'s zoom in!" · phi ngựa', P_ZOOM, P_TAP, 'gallop', 'E', 'song', bass='tuba', comp='pluck', lead='mute', kit='toy', energy=3,
      bpm=126, mood='bouncy', arc='open', what='Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let\'s zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên', emo='háo hức',
      why='Phi ngựa (nhịp kép) 126 BPM cho cú nhảy vào, banjo chạy lên (viết tay), trumpet bịt "wah" đáp sau "zoom in".')
G.sec('kính · gõ râu, giọt ngọt phồng', P_TAP, P_CH1, 'float', 'E', 'song', bass='pizzbass', comp='pizz', arp='harp', lead='celesta', kit='wood', energy=2, tr='gliss',
      bpm=112, mood='magic', arc='build', what='Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng dần ở đuôi: "Some ants tap aphids for sweet drops!" (đọc vào phách)',
      emo='kỳ diệu, chờ đợi (vui)', why='Rải lơ lửng 112 BPM thay cho cảnh rón rén ở giọng thứ của bản cũ: pizzicato và đàn hạc rải, celesta đáp; pizzicato đi lên từng nốt theo giọt ngọt phồng (viết tay).')
G.sec('điệp khúc 1 · POP! · tiny cows', P_CH1, HIT['snap'], 'country', 'E', 'song', bass='tuba', comp='banjo', lead='kazoo', kit='comic', energy=3, tr='riser',
      bpm=120, mood='funny', arc='peak', what='Điệp khúc lần 1 "Tap, tap! Like milking tiny cows!": hai cú gõ → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ"',
      emo='phấn khích, buồn cười, vỡ lẽ', why='Cao trào của bí mật: đồng quê đầy đủ, kazoo chơi giai điệu điệp khúc dưới câu ("vè vè" như tiếng cười), mõ hai cao độ cho tiếng "clonk"; giữ 120 BPM để hai cú gõ rơi đúng phách; mô-típ bí mật Mi–Sol♯–Si ở nhịp "ồ".')
G.mark('chụp → sổ', HIT['snap'], HIT['stamp'], 'jingle', 'E', 'marimba harp', 2, mood='happy', arc='end', what='Kính "chụp" chú rệp, máy xuyên qua mặt kính, sticker hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · shuffle banjo', HIT['stamp'], HIT['flip'][0], 'skip', 'A', 'A E', bass='bassn', comp='pluck', lead='banjo', kit='clap', energy=2,
      bpm=112, mood='playful', arc='end', what='Sticker "Tap for sweet drops" dán vào sổ; Albie đếm chân: "Six legs? In you go!" – Crumb chạy vào, nhảy ùm vào trang', emo='vui, tự hào',
      why='Shuffle nhảy chân sáo 112 BPM của sân trại: banjo đáp sau câu cửa miệng, ukulele, vỗ tay; xylophone trượt xuống khi Crumb nhảy ùm (viết tay); dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · polka', HIT['flip'][0], P_CH2, 'polka', 'E', 'E B7', bass='tuba', comp='accordion', lead='trombone', kit='toy', energy=3, tr='run',
      bpm=136, mood='bouncy', arc='end', what='Giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!": "Wait! Come back!" – giọt trúng kính Miss Loupe, nảy về lưng rệp', emo='tinh nghịch, náo nhiệt',
      why='Polka 136 BPM, accordion, trombone "oom-pah" đáp; mỗi cú nảy một nốt xylophone cao dần (viết tay); giọt trúng kính: ban nhạc chặn một phát rồi pizzicato "hả?".')
G.sec('điệp khúc 2 · gõ lần nữa', P_CH2, CTA0, 'country', 'E', 'song', bass='tuba', comp='banjo', lead='kazoo', kit='comic', energy=3, tr='pickup',
      bpm=120, mood='funny', arc='end', reprise=True, what='Điệp khúc lần 2 "Tap, tap! Like milking tiny cows!": Crumb gõ chú rệp lần nữa, đốm bò và chuông hiện lại, Miss Loupe vỗ tay',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): kazoo chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4.')
G.sec('câu hỏi · về khung đầu', CTA0, DUR, 'bounce', 'E', 'song', bass='bassn', comp='pluck', lead='reed', kit='pop', energy=2,
      bpm=120, mood='happy', arc='end', what='"What sweets would YOUR pet make?" (đọc vào phách); chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu',
      emo='háo hức, mời gọi', why='Pop nảy 120 BPM, ukulele sáng cho câu hỏi, clarinet đáp; kết trên hợp âm Si nên vòng lặp về Mi của khung đầu.')
G.answer(end('L01') + .02, HIT['gulp'][1] + .05, HIT['hitLens'] + .12)   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Barnyard Hoedown" (Mi trưởng, đồng quê; điệp khúc "Tap, tap! Like milking tiny cows!" ở kazoo)')

# — Móc 0–3,4 s: hợp âm Mi ở giây 0 (tuba, banjo); xylophone "ta-da" khi Crumb chụp giọt ngọt; "ực" khi nuốt chửng —
M(tuba(40, .5), 0., 1.0); strum(banjo, (64, 68, 71, 76), 0., .35, .5); M(T._ting(mf(100), .5), 0., .14, .4)
seq(xylo, (80, 83), end('L01') + .02, .09, .26, .3, d=.25)                         # "ta-da" nhỏ trong khoảng trống giữa câu móc và câu của Crumb
seq(reed, (71, 73), HIT['gulp'][1] + .05, .16, .3, -.2, d=.25)
# — Miss Loupe nhảy vào: banjo chạy lên; vào kính lớn: riser —
seq(banjo, (64, 68, 71, 76, 80), end('L02') + .02, .06, .4, -.3, d=.3)             # Miss Loupe đáp xuống: banjo chạy lên (sau câu của Crumb)
M(riser(.5, .8), end('L03') + .02, .3)                                             # kính lớn bật lên (sau câu cửa miệng)
# — Trong kính: giọt ngọt phồng (pizzicato đi lên từng nốt, chậm rồi nhanh); "POP!": xylophone bật + hợp âm sáng; banjo vui sau CLONK! —
sw0, sw1 = HIT['swell']
for i, n in enumerate((61, 64, 68, 71, 73, 76, 80)): M(pizz(n, .25), sw0 + (sw1 - sw0) * (1 - (1 - i / 7) ** 1.6), .26, .2)
M(xylo(88, .3), HIT['pop'] + .01, .35, .3); M(xylo(95, .3), HIT['pop'] + .06, .25, .3)
seq(banjo, (76, 80, 83, 88), HIT['clonk'] + .3, .1, .22, .3, d=.25)
# — Nhịp "ồ" (sau điệp khúc 1, không lời): mô-típ bí mật Mi–Sol♯–Si trên xylophone, hộp nhạc đi xuống —
secret(M, xylo, 76, HIT['aww'][0] + .02, .15, .45, .3)
M(pad([64, 68, 71, 76], 1.0), HIT['aww'][0], .18)
seq(marimba, (64, 68, 71, 76, 80), HIT['snap'] + .04, .07, .45, .2, ramp=.1)          # "chụp": marimba chạy lên (ban nhạc kênh)
M(T.gliss(81, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
# — Sổ: sticker (đàn hạc + hộp nhạc); Crumb nhảy ùm (xylophone trượt xuống), sticker tí hon (hộp nhạc) —
ti = HIT['zoomOut'][1]; strum(harp, (69, 73, 76, 81), ti, .35, .9); M(celesta(93, 1.0), HIT['stamp'] + .02, .3, .3)
seq(xylo, (88, 84, 81, 76, 72), HIT['splash'] + .02, .05, .32, .1, d=.2)
M(celesta(96, .8), HIT['mini'] + .02, .28, .4)
M(T.gliss(76, 100, .45, .3, 'harp'), HIT['flip'][0] + .02, .7)                       # lật trang
# — Gag: mỗi cú nảy một nốt cao dần; khựng khi trúng kính (còn pad mỏng); "hả?" rồi cả ban nhạc trở lại ở điệp khúc 2 —
for i, (h, n) in enumerate(((HIT['slip'], 76), (HIT['bounce'][0], 80), (HIT['bounce'][1], 83))): M(xylo(n, .25), h + .01, .3, -.2 + .2 * i)
strum(banjo, (64, 68, 71, 76), HIT['hitLens'], .36, .15); M(tuba(40, .3), HIT['hitLens'], .8)   # giọt trúng kính: ban nhạc chặn một phát
seq(pizz, (71, 76), HIT['hitLens'] + .12, .14, .32, -.3, d=.2)                      # "hả?" (trước điệp khúc 2)
# — Hai lần điệp khúc: riser + timpani mở; vỗ tay phách 2 và 4 dưới câu —
M(riser(.4, .9), P_CH1 + .05, .25); M(timpani(40, .8, 1.0), L['L05']['t'] + .12, .35)
for c0 in (L['L05']['t'] + .12, L['L09']['t'] + .12):
    for k in (1, 3, 5):
        M(clap(.9), c0 + k * .5, .18, -.2); M(clap(.7), c0 + k * .5 + .012, .1, .25)
# — Câu hỏi kết; chữ móc trở lại: hợp âm Mi của khung đầu; nốt dẫn Si → Mi ở 0,0 —
for i, n in enumerate((52, 56, 59)): M(pizz(n, .5), HIT['recall'] + i * .012, .45, -.2 + .2 * i)
M(celesta(88, .8), HIT['recall'], .22, .3)
M(tuba(35, .3), DUR - BEAT / 2, .8)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,8 dưới câu theo phách, thấp hơn dưới câu nói) —
# câu NÓI (Crumb, Albie) lùi sâu (.55: duck ≥ 8 dB), câu theo phách lùi nông (≈ .9: nhạc đệm dưới lời ≤ 8 dB); câu giải thích L04 nằm trong cảnh êm
# (−10 dB) nên nhạc dưới nó nâng lên 1,5 (vẫn lùi > 12 dB so với khoảng trống kề bên), QUALITY.md §4 (Đệm lời), §8.4
LEVEL = ((0, .92), (.15, .9), (end('L01'), 1.0), (L['L02']['t'], .55), (end('L02'), .95),
         (L['L03']['t'], .9), (end('L03'), .95), (HIT['zoom'][0] + .4, .95), (L['L04']['t'], 1.5), (end('L04'), 1.0), (L['L05']['t'], .92),
         (end('L05'), 1.0), (HIT['snap'], 1.0), (HIT['stamp'] + .3, .85), (L['L06']['t'], .55), (end('L06'), .95), (HIT['flip'][0], .92),
         (L['L07']['t'], .55), (end('L07'), .95), (L['L09']['t'], .92), (end('L09'), .95), (L['L08']['t'], .9), (end('L08'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'meadow'), ('zoom', P_ZOOM, P_TAP, 'normal', 'meadow'), ('tap', P_TAP, P_CH1, 'calm', 'meadow'),
          ('chorus1', P_CH1, HIT['zoomIn'][0], 'peak', 'meadow'), ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'),
          ('gag', HIT['flip'][1], P_CH2, 'high', 'meadow'), ('chorus2', P_CH2, CTA0, 'high', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -10., 'normal': -3., 'high': 1.5, 'peak': 4.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def steps(d, n, v=1.):                          # bước chân kiến: tiếng "tách" nhỏ, cao, xen kẽ
    x = np.zeros(int(d * SR))
    for k in range(n):
        s = int(k * d / n * SR); b = bp(noise(.03), 2500, 7000) * env_exp(.03, .004) * (.5 + .3 * (k % 2)); x[s:s + len(b)] += b[:len(x) - s]
    return x * .4 * v
def puff(d=.4, v=1.):                           # "phù": làn hơi mềm
    tt_ = t_(d); return bp(noise(d), 500, 2600) * np.sin(np.pi * tt_ / d) ** 2 * v * .22
def cowbell(v=1.):                              # chuông bò "clonk": hai bội âm lệch, tắt nhanh, lọc dải
    tt_ = t_(.55); x = np.sign(np.sin(2 * np.pi * 545 * tt_)) * .5 + np.sign(np.sin(2 * np.pi * 812 * tt_)) * .5
    return bp(x, 400, 3200) * env_exp(.55, .11) * .32 * v
def slurp(v=1.):                                # "ực": hơi hút lên + bong bóng nhỏ
    return mixl(T.swish(.32, .16, 500, 2400, True), np.pad(T.pops(4, .05, 70, .3), (int(.08 * SR), 0))) * v
def stamp(): return mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6)
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),   # chữ móc bật ra ở khung đầu
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'crash': lambda e: mixl(T.swish(e.get('d', .4), .28, 900, 4200, True, .2, .2), T.whistle(700, 1500, e.get('d', .4), .05)),   # máy lao vào
    'boing': lambda e: T.boing(e.get('f0', 150), .5, .3 * e.get('v', .5) / .5, 2.2, 14.),
    'plip': lambda e: T.plip(1000, .7),
    'squish': lambda e: mixl(T.bubble(420, .3, .12, 1.2), np.pad(T.bubble(600, .25, .08, 1.6), (int(.12 * SR), 0))),
    'turn': lambda e: T.swish(.25, .18, 1400, 4200, True),
    'shrink': lambda e: T.whistle(2400, 1200, .3, .2),                                         # chữ móc thu nhỏ biến mất
    'slurp': lambda e: slurp(),
    'hop': lambda e: mixl(T.boing(260, .35, .25, 2.4, 16.), T.swish(.3, .2, 900, 3600, True)),
    'land': lambda e: thump(.6, 140) * .5,
    'blip': lambda e: T.blip(e.get('m', 88), .3),
    'zoom': lambda e: mixl(riser(.6, 1.), T.whistle(420, 1250, .55, .15)),
    'lenspan': lambda e: T.swish(.45, .14, 1500, 5200, e.get('up', True)),                    # kính lia / lùi trong lúc giải thích (dải cao, nhẹ)
    'push': lambda e: T.swish(e.get('d', .7), .18, 250, 1500, True, .75, .6),                 # máy đẩy vào (dải trầm, dưới lời)
    'tap': lambda e: mixl(click(.6, .4) * .5, T._ting(mf(e.get('m', 91)), .4, .35)) * e.get('v', 1.),   # râu gõ (dải cao, ngắn, dưới lời)
    'giggle': lambda e: mixl(*(np.pad(xylo(n, .15) * .35, (int(i * .07 * SR), 0)) for i, n in enumerate((84, 88, 84, 88, 91)))),
    'swell': lambda e: T.swell(e.get('d', 1.), .2, 76, 100),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'pop': lambda e: mixl(pop(1.) * .8, T.boing(420, .3, .3, 2.6, 18.), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.04 * SR), 0))),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'clonk': lambda e: cowbell(e.get('v', 1.)),
    'poof': lambda e: mixl(puff(.4, .9), T.sparkle(.4, .2, 88, 100, 5, 3, 'down')),
    'aww': lambda e: T.sparkle(.6, .3, 88, 103, 6, 3, 'up'),
    'wink': lambda e: T.tink(.45, 4200),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'stamp': lambda e: stamp(),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'countA': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .3), T.block(91 + 2 * e.get('n', 0), .22)),     # Albie đếm chân (dưới lời: ngắn, dải cao)
    'steps': lambda e: steps(e.get('d', 1.), e.get('n', 8), e.get('v', 1.)),
    'jump': lambda e: mixl(T.boing(200, .4, .35, 2.6, 14.), T.swish(.35, .22, 800, 3800, True)),
    'splash': lambda e: mixl(T.splat(.7, 2), np.pad(T.bubble(380, .5, .12, 2.2), (int(.05 * SR), 0)), np.pad(T.sparkle(.5, .25, 91, 105, 6, 5, 'down'), (int(.08 * SR), 0))),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'tink': lambda e: mixl(T.tink(1., 3800), T._ting(mf(96), .5, .4)),
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'dropiris': lambda e: mixl(T.swirl(e.get('d', .5), .4, 6, 700, 3000), T.revcymbal(e.get('d', .5), .28), T.bubble(500, .4, .3, 2.5)),   # dâng đến đúng điểm lặp
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'pop': .4, 'clonk': .35, 'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'dropiris': .3, 'page': .3, 'swipe': .25, 'splash': .3,
        'tink': .35, 'aww': .4, 'chorus': .3, 'textpop': .25, 'snap': .4, 'recall': .3}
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


# ---------- Lớp 4 – nền theo bối cảnh: đồng cỏ buổi chiều trên chiếc lá (gió lá, chim xa né lời); trang sổ: phòng yên tĩnh, giấy ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=6)[:len(amb)]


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
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −3 dB … cao trào +2 dB)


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
ve_m = ve * (1 - .2 * uniform_filter1d(tunem, int(.2 * SR)))     # dưới câu theo phách nhạc lùi nông hơn câu nói, vẫn ≥ 6 dB (qa_musical)
mid_m = (.66 - .2 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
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
