"""Âm thanh của SHORT-009 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Sunset Counting Ska" (Rê trưởng; ska là điệu riêng của tập: đếm theo phách lẻ). Lớp nhịp theo cảnh _shared/audio/groove.py với
  song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True + G.theme (chủ đề của tập = điệp khúc
  "Count the wings to find the fly!", leo từng bậc như đếm). Không ai hát (§8.3): giai điệu điệp khúc do trumpet chơi dưới hai lần điệp khúc.
- Bản cũ có cảnh ska đếm cánh 104 BPM, khựng hồi hộp trước "Nope!" và gag rình rập ở Si thứ 100 BPM: nay mọi cảnh ở giọng trưởng, ≥ 108 BPM,
  năng lượng ≥ 2 (luôn vui tươi). Giữ các điểm nhấn viết tay: kazoo "vè vè" của Fizz, trombone "wah-wah" khi Blink xìu, mỗi số đếm một nốt
  marimba cao dần, đàn hạc vuốt khi cánh mỏng mở, marimba chạy lên ở cú "chụp", tuba "bwomp" khi tia "xì".
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền bãi cỏ hoàng hôn / phòng giấy), EMO_DB,
  ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: cuối phim ở hợp âm La, dẫn về Rê ở 0,0; mọi đuôi tiếng vượt quá 25 s được gấp về
đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, thump, pop, click, clack, compress, add
from band import mf, pluck, marimba, bassn, bell, riser, pizz, xylo, celesta, harp, trumpet, trombone, kazoo, tuba, timpani, clap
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
P_ZOOM, P_COUNT, P_CASES, P_CH1, P_ALB, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L10']['t'] - .1, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần G của bài)
GAG0 = round(end('L08') + .02, 2)                        # cảnh gag bắt đầu ngay sau câu cửa miệng (chỗ trống cho chủ đề của tập)
C2, C4 = HIT['count2'], HIT['count4']


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
glock = lambda m, d=.6: T._ting(mf(m), d, 1.) * .5

AVOID = [(0, .45), (end('L01'), L['L02']['t']), (end('L03'), L['L04']['t']), (HIT['zoom'][0] - .05, HIT['zoom'][1] + .1),
         (C2[0] - .05, C2[1] + .4), (HIT['cases'] - .05, C4[-1] + .4), (end('L06'), L['L07']['t']), (HIT['snap'] - .05, HIT['stamp'] + .5),
         (HIT['gulp'] - .1, HIT['gulp'] + .3), (HIT['fizzle'] - .1, L['L12']['t']), (end('L10'), DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=9, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "COUNT the WINGS to FIND the FLY!" — rê mi fa♯ sol la si la — nhịp móc kép (gấp đôi tốc độ của điệp khúc)
# để vừa khoảng trống ngắn (phim gần như nói liền); ở gag, kazoo của Fizz "hát nhại" chủ đề khi Fizz bắt chước Blink
G.theme([0, 2, 4, 5, 7, 9, 7], [0, .375, .5, .875, 1, 1.375, 1.5], every=10., first=False)
G.sec('móc · ai là ruồi?', 0, P_ZOOM, 'ska', 'D', 'song', bass='bassn', comp='piano', lead='kazoo', kit='ska', energy=2, cue=False,
      bpm=120, mood='funny', arc='open', what='Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ hai chân trước; Blink bắt chước: "Which one is a fly?" (đọc vào phách) – Blink giành nhận "Me, me! I\'m a firefly!"',
      emo='tò mò, buồn cười', why='Điệu riêng của tập vào ngay giây 0: ska 120 BPM, piano chặn ở mọi phách lẻ như đang đếm, kazoo "vè vè" là giọng của Fizz; cả bài là một bài đếm số, nên móc đã đếm theo phách.')
G.sec('"Nope!" · "Let\'s zoom in!"', P_ZOOM, P_COUNT, 'bounce', 'D', 'song', bass='bassn', comp='harp', lead='xylo', kit='pop', energy=2, cue=False,
      bpm=126, mood='happy', arc='open', what='Miss Loupe bật vào: "Nope!" – Blink xìu; "Let\'s zoom in!" (câu cửa miệng, vào phách)', emo='bất ngờ, háo hức',
      why='Pop nảy 126 BPM ngay sau "Nope!" (thay khoảng khựng hồi hộp của bản cũ); trombone "wah-wah" đi xuống khi Blink xìu (viết tay), xylophone đáp sau "zoom in".')
G.sec('đếm cánh ruồi · 1, 2', P_COUNT, P_CASES, 'hop', 'D', 'song', bass='bassn', comp='pluck', lead='vibes', kit='bongo', energy=2, tr='gliss',
      bpm=112, mood='bouncy', arc='build', what='Kính lớn soi Fizz xoè cánh, số "1", "2" bật đúng chữ "two", "wings": "A fly has two wings." (đọc vào phách)', emo='vui, rõ ràng',
      why='Bài đếm số nảy 112 BPM (bản cũ: ska 104): ukulele và bongo gõ từng phách như tiếng đếm, vibraphone đáp; mỗi số là một nốt marimba cao (viết tay), trẻ đếm theo được.')
G.sec('tấm cánh của Blink · 1–4', P_CASES, P_CH1, 'quest', 'D', 'song', bass='upright', comp='pizz', arp='celesta', lead='harp', kit='tom', energy=2,
      bpm=116, mood='magic', arc='build', what='Kính lia sang Blink: tấm cánh bật lên "1, 2", hai cánh mỏng mở ra "3, 4": "Blink has wing cases on top!" – Blink vỡ lẽ: "So I\'m a beetle!"',
      emo='kỳ diệu, vỡ lẽ', why='Phiêu lưu 116 BPM, đàn hạc hát và celesta rải khi tấm cánh bật; bốn nốt marimba đi tiếp lên từ hai nốt của ruồi, nên "4" nghe rõ là nhiều hơn "2"; trumpet ba nốt đi lên trước câu vỡ lẽ của Blink (viết tay).')
G.sec('điệp khúc 1 · count the wings!', P_CH1, HIT['snap'], 'ska', 'D', 'song', bass='bassn', comp='horn', lead='trumpet', kit='ska', energy=3, tr='riser',
      bpm=128, mood='happy', arc='peak', what='Điệp khúc lần 1 "Count the wings to find the fly!": kính lia về Fizz, Fizz vỗ hai cánh ở "wings" (số 1, 2), nhún chào ở "fly"; Blink ngoài kính chỉ sang Fizz',
      emo='phấn khích, vỡ lẽ', why='Cao trào của bí mật: ska nhanh 128 BPM, kèn chặn mọi phách lẻ, trumpet chơi giai điệu điệp khúc dưới câu (leo từng bậc như đang đếm), vỗ tay; timpani nhấn phách đầu.')
G.mark('chụp → sổ', HIT['snap'], HIT['stamp'], 'jingle', 'D', 'marimba harp', 2, mood='happy', arc='build', what='Kính "chụp" Fizz đang xoè cánh, máy lao xuyên kính, sticker Blink "Beetle!" hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · Albie đếm chân', HIT['stamp'], GAG0, 'skip', 'G', 'G D', bass='bassn', comp='pluck', lead='accordion', kit='toy', energy=2,
      bpm=116, mood='playful', arc='build', what='Sticker "Beetle! wing cases" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng "go!"',
      emo='vui, tự hào', why='Shuffle ukulele 116 BPM, accordion đáp sau câu cửa miệng; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · Fizz bắt chước', GAG0, P_CH2, 'stride', 'G', 'song', bass='tuba', comp='piano', lead='kazoo', kit='comic', energy=2,
      bpm=116, mood='funny', arc='peak', what='Trang sổ lật về chiếc lá: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì" (FIZZ!)',
      emo='buồn cười', why='Đi bộ hài 116 BPM ở giọng trưởng (thay rình rập Si thứ 100 BPM của bản cũ): piano stride theo cú gồng, kazoo của Fizz nhại chủ đề của tập, tuba "bwomp" khi "xì" (viết tay).')
G.sec('điệp khúc 2 · Fizz vỗ hai cánh', P_CH2, CTA0, 'ska', 'D', 'song', bass='bassn', comp='horn', lead='trumpet', kit='ska', energy=3, tr='pickup',
      bpm=128, mood='happy', arc='end', reprise=True, what='Điệp khúc lần 2 "Count the wings to find the fly!": Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), nhún chào; Blink vỗ tay theo',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4.')
G.sec('câu hỏi · Fizz bay một vòng', CTA0, DUR, 'gallop', 'D', 'song', bass='bassn', comp='marimba', lead='flute', kit='toy', energy=2,
      bpm=128, mood='bouncy', arc='end', what='"How many wings on a fly?" (đọc vào phách) – Fizz vỗ hai cánh, cất cánh bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu', emo='háo hức, mời gọi',
      why='Phi ngựa 128 BPM theo vòng bay của Fizz, sáo vút như tiếng vo ve; kết trên hợp âm La nên vòng lặp về Rê của khung đầu.')
G.answer(end('L01') + .02, end('L03') + .02, C2[0], end('L06') + .05, HIT['fizzle'])   # câu đáp viết tay bên dưới (kazoo của Fizz, "wah-wah", số đếm, kèn, "bwomp")
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Sunset Counting Ska" (Rê trưởng, bài đếm số theo phách lẻ ska; điệp khúc "Count the wings to find the fly!" ở trumpet)')

# — Móc: hợp âm Rê ở giây 0; kazoo "vè vè" của Fizz trong khoảng trống sau câu hỏi —
M(bassn(38, .5), 0., 1.0); strum(pluck, (62, 66, 69, 74), 0., .35, .5); M(glock(93, .5), 0., .12, .4)
seq(lambda m, d: kazoo(m, d), (69, 66, 69), end('L01') + .02, .07, .26, -.2, d=.07)
# — "Nope!": trombone "wah-wah" đi xuống khi Blink xìu (sau chữ) —
M(trombone(57, .5, 1., -3.), end('L03') + .02, .45, .2)
# — Kính: đàn hạc vuốt lên; Fizz xoè cánh: glockenspiel rung —
M(T.gliss(74, 98, .4, .26, 'harp'), HIT['zoom'][0], .8)
seq(glock, (93, 95, 93), HIT['spread'], .06, .16, -.2, d=.3)
# — Đếm: mỗi số một nốt marimba cao dần (dải cao, trên dải giọng), kèm celesta quãng tám —
for i, (h, m) in enumerate(zip(C2 + C4, (86, 88, 90, 93, 95, 98))):
    M(marimba(m, .5), h + .01, .3, -.2 + .08 * i); M(celesta(m - 12, .5), h + .015, .1, .2)
M(T.gliss(81, 100, .45, .2, 'harp'), HIT['wings'], .7)
# — Vỡ lẽ: trumpet Rê–Fa♯–La đi lên ngay trước "So I'm a beetle!" (khoảng trống giữa hai câu) —
seq(lambda m, d: trumpet(m, d), (74, 78, 81), end('L06') + .03, .06, .26, .1, d=.1)
# — Hai lần điệp khúc: riser + timpani mở; vỗ tay phách 2 và 4 dưới câu —
B128 = 60 / 128
M(riser(.4, .9), L['L11']['t'] - .3, .18); M(timpani(38, .8, 1.0), L['L11']['t'] + .12, .28)
for c0 in (L['L11']['t'] + .12, L['L12']['t'] + .12):
    for k in (1, 3):
        M(clap(.9), c0 + k * B128, .16, -.2); M(clap(.7), c0 + k * B128 + .012, .09, .25)
# — Chụp → sổ: marimba chạy lên; đàn hạc vuốt; sticker: đàn hạc rải + hộp nhạc; Blink lao vào trang: xylophone trượt xuống; lật trang —
seq(marimba, (74, 78, 81, 86, 90), HIT['snap'] + .04, .07, .3, .2, ramp=.1)
M(T.gliss(81, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .55)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .45)
strum(harp, (74, 78, 81, 86), HIT['zoomOut'][1], .22, .9); M(celesta(93, 1.0), HIT['stamp'] + .02, .2, .3)
seq(xylo, (93, 90, 86, 81, 78), HIT['gulp'] + .02, .05, .26, .1, d=.2)
M(celesta(98, .8), HIT['mini'] + .02, .24, .4)
M(T.gliss(76, 100, .45, .3, 'harp'), HIT['flip'][0] + .02, .6)
# — Gag: "xì" → tuba "bwomp" đi xuống (ngay trước điệp khúc 2, không đè lời) —
M(T.whistle(1300, 500, .3, 1., .02), HIT['fizzle'] + .02, .1, -.2); M(tuba(40, .45, 1., -4.), HIT['fizzle'] + .04, .55)
# — Câu hỏi kết; chữ móc trở lại: hợp âm Rê của ukulele + celesta; nốt dẫn La → Rê ở 0,0 —
strum(pluck, (62, 66, 69, 74), HIT['recall'], .3, .8); M(celesta(93, .8), HIT['recall'], .18, .3)
M(bassn(45, .3), DUR - BEAT / 2, .8)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (câu nói lùi sâu hơn câu theo phách) —
LEVEL = ((0, .92), (.15, .8), (end('L01'), 1.0), (L['L02']['t'], .7), (end('L02'), 1.0), (L['L03']['t'], .8), (end('L03'), 1.0),
         (L['L04']['t'], .9), (end('L04'), 1.0), (L['L05']['t'], .85), (end('L05'), 1.0), (L['L06']['t'], .85), (end('L06'), 1.0),
         (L['L07']['t'], .7), (end('L07'), 1.0), (L['L11']['t'], .85), (end('L11'), 1.0), (HIT['stamp'] + .3, .85),
         (L['L08']['t'], .7), (end('L08'), 1.0), (L['L12']['t'], .85), (end('L12'), .95), (L['L10']['t'], .85), (end('L10'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'meadow'), ('nope', P_ZOOM, P_COUNT, 'normal', 'meadow'), ('count', P_COUNT, P_CASES, 'calm', 'meadow'),
          ('cases', P_CASES, P_CH1, 'normal', 'meadow'), ('chorus1', P_CH1, HIT['zoomIn'][0], 'peak', 'meadow'),
          ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'), ('gag', HIT['flip'][1], P_CH2, 'high', 'meadow'),
          ('chorus2', P_CH2, CTA0, 'peak', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -10., 'normal': -3., 'high': 1.5, 'peak': 4.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def flybuzz(d, v=1., f0=196, dop=0., fade_out=True, hi=False):
    """Ruồi vo ve: sóng răng cưa ~196 Hz (nhịp vỗ cánh của ruồi nhà), rung biên độ nhanh, cao độ lượn; dop: lượn cao độ theo vòng bay.
    hi=True: bỏ dải giữa (dưới lời: tiếng vo ve dải giữa che câu giải thích, QUALITY.md §10 bài học SHORT-016)."""
    tt_ = t_(d); f = f0 * (1 + .04 * np.sin(2 * np.pi * 3.3 * tt_) + dop * np.sin(2 * np.pi * tt_ / max(d, .1)))
    ph = np.cumsum(f) / SR; x = lp(2 * (ph % 1) - 1, 2200) * (.75 + .25 * np.sin(2 * np.pi * 31 * tt_))
    if hi: x = hp(x, 1800) * 2.2
    e = np.minimum(1, tt_ / .06) * (np.minimum(1, (d - tt_) / .15) if fade_out else 1)
    return fade_safe(x * e) * v * .5
def rubfx(d, v=1.):                              # cọ chân "sột sột": những tiếng cạo ngắn liên tiếp
    x = np.zeros(int((d + .1) * SR))
    for k in range(int(d / .09)):
        b = bp(noise(.05), 2500, 7000) * env_exp(.05, .012) * (.5 + .3 * (k % 2)); s = int(k * .09 * SR); x[s:s + len(b)] += b[:len(x) - s]
    return x * v * .45
def deflate(v=1.):                              # xìu: "phù" xì hơi nhỏ (trombone "wah-wah" viết tay đi cùng)
    d = .45; tt_ = t_(d); return bp(noise(d), 500, 2500) * np.exp(-tt_ * 5) * .3 * v
def strainfx(d, v=1.):                          # Fizz gồng "ưm": rung nhẹ, cao dần
    tt_ = t_(d); f = 160 * (1 + .6 * tt_ / d); x = lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .5 * np.sign(np.sin(2 * np.pi * 18 * tt_))), 1200)
    return x * np.minimum(1, tt_ / .05) * np.minimum(1, (d - tt_) / .05) * .18 * v
def fizzlefx(v=1.):                             # "xì": tia lách tách rồi một luồng hơi nhỏ
    d = .5; tt_ = t_(d); return mixl(hp(noise(d), 3500) * np.exp(-tt_ * 9) * .5, T.sparkle(.3, .25, 96, 108, 5, 3, 'down'), np.pad(bp(noise(.3), 700, 2500) * env_exp(.3, .08) * .4, (int(.08 * SR), 0))) * v
def wingflap(v=1.):                             # Fizz vỗ cánh: "phạch" nhẹ dải cao + vo ve ngắn
    return mixl(hp(noise(.09), 2200) * env_exp(.09, .02) * .5, flybuzz(.18, .5, 220, hi=True)) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(101), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'land': lambda e: mixl(thump(.45, 170) * .4, T.plip(1000, .4)),
    'buzzout': lambda e: flybuzz(.35, .55),
    'rub': lambda e: rubfx(e.get('d', .7), e.get('v', 1.)),
    'hop': lambda e: T.boing(260, .3, .3, 2.2, 15.),
    'tadasmall': lambda e: mixl(T.sparkle(.4, .3, 91, 104, 6, 2, 'up'), T._ting(mf(93), .6, .35)),
    'shrink': lambda e: T.whistle(2400, 1200, .3, .18),                                         # chữ móc thu nhỏ biến mất
    'zip': lambda e: mixl(T.zip_(e.get('d', .4), 700, 2800, .5), T.swish(e.get('d', .4), .25, 900, 4200, True)),
    'landL': lambda e: mixl(thump(.6, 150) * .5, T.boing(200, .2, .15, 1.8, 12.)),
    'deflate': lambda e: deflate(.8),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'buzz': lambda e: flybuzz(e.get('d', .6), e.get('v', .8), hi=speaking(e['t'], .1)),
    'count': lambda e: mixl(T.ding(86 + 2 * e.get('n', 0), .32, .8), T.blip(84 + 3 * e.get('n', 0), .25)),
    'clack': lambda e: mixl(clack(1.1, .9) * .6, T.block(84, .5), T.swish(.2, .14, 1500, 4500, True)),
    'unfold': lambda e: mixl(T.swish(.35, .25, 1200, 5200, True), T.sparkle(.35, .18, 93, 105, 5, 4, 'up')),
    'sparkle': lambda e: T.sparkle(.5, .3, 91, 105, 7, 5, 'up'),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'widen': lambda e: T.swish(e.get('d', .5), .2, 700, 3000, False),                         # kính lia về Fizz (dưới lời: nhỏ, dải trung cao)
    'flap': lambda e: wingflap(.9),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'stamp': lambda e: mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'countA': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .35), T.block(91 + 2 * e.get('n', 0), .25)),
    'jump': lambda e: mixl(T.boing(220, .4, .35, 2.6, 14.), T.swish(.35, .22, 800, 3800, True)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'strain': lambda e: strainfx(e.get('d', .5)),
    'fizzle': lambda e: fizzlefx(.8),
    'giggle': lambda e: T.giggle(4, .3, 92, .1, 2),
    'push': lambda e: T.swish(e.get('d', .6), .16, 250, 1500, True, .75, .6),                 # máy đẩy vào (dải trầm, dưới lời)
    'buzzloop': lambda e: flybuzz(e.get('d', 1.7), .7, 196, .12, fade_out=False, hi=True),
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'hopout': lambda e: mixl(T.zip_(.35, 2600, 800, .35), T.swish(.35, .2, 900, 3600, False)),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'page': .3, 'swipe': .25, 'count': .45, 'sparkle': .4, 'unfold': .35, 'tadasmall': .35,
        'textpop': .25, 'chorus': .3, 'snap': .4, 'recall': .3}
# tiếng động nằm dưới lời nhỏ lại để lời hơn nền ≥ 12 dB
FXG = {'rub': .55, 'buzz': .6, 'tadasmall': .6, 'wordpop': .6, 'titlepop': .7, 'count': .75, 'flap': .7, 'clack': .7, 'unfold': .7, 'widen': .7, 'giggle': .6, 'buzzloop': .6}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e); n_ = min(len(x), int(.0015 * SR)); x = x.copy(); x[:n_] *= np.linspace(0, 1, n_)   # 1,5 ms vào để AAC không vọt đỉnh
    x *= FXG.get(e['type'], 1.) if speaking(e['t'], .15) else 1.
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: bãi cỏ lúc hoàng hôn (gió lá, dế bắt đầu gáy xa, né lời); trang sổ: phòng yên tĩnh, giấy ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=9)[:len(amb)]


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
tunem = np.zeros(len(ve)); spokm = np.zeros(len(ve))
for l in LINES:
    (tunem if l.get('tune') else spokm)[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
ve_m = ve * (1 - .05 * uniform_filter1d(tunem, int(.2 * SR)))    # dưới câu theo phách nhạc lùi gần bằng câu nói, ≥ 6 dB (qa_musical)
# câu NÓI (Blink, "Nope!", Albie) nằm sát các câu theo phách (khoảng trống kề bên chỉ 0,2 s): nhạc lùi sâu hơn ở dải giọng để duck ≥ 8 dB;
# LEVEL dưới câu bị bước lấp lỗ im bù mất một nửa nên chỉnh thẳng bằng độ sâu duck (như SHORT-008)
mid_m = (.66 - .05 * uniform_filter1d(tunem, int(.2 * SR)) + .22 * uniform_filter1d(spokm, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Albie và Blink (không cho Miss Loupe: giọng cô khô như SHORT-015)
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
