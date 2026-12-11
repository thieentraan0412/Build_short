"""Âm thanh của SHORT-008 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Campfire Glow" (La giáng trưởng; disco là điệu riêng của tập: tiệc que phát sáng — kick bốn phách, hi-hat mở, dàn dây chặn). Lớp nhịp
  theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True +
  G.theme (chủ đề của tập = điệp khúc "Mix, pop, glow! Almost no heat!"). Không ai hát (§8.3): giai điệu điệp khúc do trumpet chơi dưới hai lần
  điệp khúc.
- Bản cũ mở bằng rón rén ở Fa thứ và có ba cảnh hồi hộp / rón rén dưới 108 BPM (dừng nhịp "Watch this!", nhiệt kế 100 BPM, nhịp "ồ" 96 BPM, khen
  104 BPM): nay mọi cảnh ở giọng trưởng, ≥ 108 BPM, năng lượng ≥ 2 (luôn vui tươi). Giữ các điểm nhấn viết tay: glockenspiel "băng mọc" đi
  xuống, mỗi tia "pop" một nốt glockenspiel đi lên, buồng sáng bừng lên (đàn hạc rải + chuông), xylophone "tích" ở nấc nhiệt kế, celesta theo
  cái nháy mắt, marimba chạy lên ở cú "chụp", "ta-da" kèn trumpet sau câu chối (không đè chữ "glowing").
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền trại đêm / phòng giấy), EMO_DB, ambience.beds,
  out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: cuối phim ở hợp âm Rê giáng, dẫn về La giáng ở 0,0; mọi đuôi tiếng vượt quá 25 s
được gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, thump, pop, click, compress, add
from band import mf, pluck, marimba, bassn, bell, pad, riser, pizz, xylo, celesta, harp, bassoon, trumpet, tada, timpani, clap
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
P_ZOOM, P_MIX, P_CH1, P_ALB, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L09']['t'] - .13, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần F của bài)
BLZ0 = round(HIT['blaze'][0] - .15, 2)                     # cảnh bùng chói bắt đầu ngay trước cú bùng
POPS = HIT['pops']


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
glock = lambda m, d=.6: T._ting(mf(m), d, 1.) * .5

AVOID = [(0, .45), (HIT['frost'][0] - .05, HIT['frost'][1] + .3), (HIT['flare'][0] - .05, HIT['flare'][0] + .6), (HIT['zoom'][0] - .05, HIT['dive'][1]),
         (HIT['bloom'] - .1, HIT['bloom'] + .6), (HIT['tick'] - .05, HIT['tick'] + .4), (HIT['snap'] - .05, HIT['stamp'] + .5),
         (HIT['gulp'] - .1, HIT['gulp'] + .5), (HIT['flip'][0] - .05, HIT['flip'][1] + .1), (end('L08'), end('L08') + 1.0), (HIT['recall'] - .05, DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=8, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "MIX, POP, GLOW! al-MOST no HEAT!" — la♭ đô mi♭, fa mi♭ mi♭ la♭ — nhịp móc kép (gấp đôi tốc độ của điệp
# khúc) để vừa các khoảng trống ngắn (phim gần như nói liền)
G.theme([0, 4, 7, 9, 7, 7, 0], [0, .5, 1, 1.5, 1.75, 2, 2.25], every=10., first=False)
G.sec('móc · run cầm cập', 0, P_ZOOM, 'hop', 'Ab', 'song', bass='bassn', comp='marimba', lead='bassoon', kit='wood', energy=2, cue=False,
      bpm=120, mood='funny', arc='open', what='Đêm lạnh: Miss Loupe quàng khăn hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy "BRRR!": "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!"',
      emo='buồn cười, tò mò', why='Nảy hài ở La giáng trưởng thay cho rón rén Fa thứ của bản cũ: marimba gõ nhanh như "run cầm cập", bassoon là cái lạnh, phách gỗ như răng va; nhạc chạy từ giây 0 dưới câu móc.')
G.sec('"Let\'s zoom in!" · disco', P_ZOOM, P_MIX, 'disco', 'Ab', 'song', bass='bassn', comp='strings', lead='marimba', kit='disco', energy=3,
      bpm=128, mood='bouncy', arc='open', what='Đuôi Blink bùng sáng rực cả trại; Miss Loupe giơ kính: "Let\'s zoom in!" (câu cửa miệng, vào phách), kính lớn lao vào đèn đuôi',
      emo='háo hức', why='Điệu riêng của tập vào lần đầu: disco 128 BPM (kick bốn phách, hi-hat mở, dàn dây chặn) như một bữa tiệc que phát sáng; marimba đáp ngay sau câu cửa miệng.')
G.sec('buồng sáng · trộn và "pop"', P_MIX, P_CH1, 'quest', 'Ab', 'song', bass='upright', comp='pizz', arp='harp', lead='celesta', kit='tom', energy=2, tr='gliss',
      bpm=112, mood='magic', arc='build', what='Trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" (đọc vào phách)',
      emo='kỳ diệu, khám phá', why='Phiêu lưu 112 BPM: trống tom như đi vào bên trong, đàn hạc rải; mỗi tia "pop" là một nốt glockenspiel viết tay đi lên, nhanh dần theo câu.')
G.sec('điệp khúc 1 · mix, pop, glow!', P_CH1, HIT['snap'], 'disco', 'Ab', 'song', bass='bassn', comp='strings', lead='trumpet', kit='disco', energy=3, tr='riser',
      bpm=120, mood='happy', arc='peak', what='Điệp khúc lần 1 "Mix, pop, glow! Almost no heat!": một tia, một tia to, buồng sáng bừng lên; nhiệt kế chỉ nhích một nấc; Blink nháy mắt',
      emo='phấn khích, vỡ lẽ', why='Cao trào của bí mật: disco đầy đủ, trumpet chơi giai điệu điệp khúc dưới câu (ba bậc leo lên như ánh sáng bừng), vỗ tay; giữ 120 BPM để "mix" rơi đúng phách 1.')
G.mark('chụp → sổ', HIT['snap'], HIT['stamp'], 'jingle', 'Ab', 'marimba harp', 2, mood='happy', arc='build', what='Kính "chụp" buồng sáng, máy lao xuyên kính, sticker hiện trên trang sổ',
       emo='háo hức', why='Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra.')
G.sec('sổ · Albie đếm chân', HIT['stamp'], HIT['flip'][0], 'bounce', 'Db', 'Db Ab', bass='bassn', comp='strings', lead='toypiano', kit='clap', energy=2,
      bpm=116, mood='happy', arc='build', what='Sticker "Mix and make light!" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng chữ "go!"',
      emo='vui, tự hào', why='Pop nảy 116 BPM, dàn dây chặn, piano đồ chơi đáp sau câu cửa miệng (pop nảy + xylophone đã quen ở 3 tập), vỗ tay; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('về trại · "You\'re so bright!"', HIT['flip'][0], BLZ0, 'sunny', 'Db', 'Db Ab', bass='pizzbass', comp='harp', lead='flute', kit='brush', energy=2,
      bpm=112, mood='cute', arc='build', what='Trang sổ lật về trại: "You\'re so bright, Blink!" – Blink ngượng, lấy chân che mặt',
      emo='ấm áp, ngượng ngùng', why='Nắng ấm dễ thương 112 BPM (thay nửa nhịp đung đưa 104 BPM của bản cũ): đàn hạc và sáo mềm như lời khen, chổi trống khẽ; để cú bùng chói sau đó bật ra.')
G.sec('"I\'m not glowing!" · bùng chói', BLZ0, P_CH2, 'gallop', 'Ab', 'Ab Eb', bass='tuba', comp='strings', lead='trombone', kit='epic', energy=3,
      bpm=132, mood='epic', arc='peak', what='Blink chối "I\'m not glowing!" – đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt che kính',
      emo='phấn khích, buồn cười', why='Cao trào hài: phi nước kiệu nhanh nhất tập 132 BPM, dàn dây spiccato, trombone, timpani nhấn phách đầu; "ta-da" kèn trumpet ngay sau câu chối (viết tay), không đè lên chữ "glowing".')
G.sec('điệp khúc 2 · tay vẫn lạnh', P_CH2, CTA0, 'disco', 'Ab', 'song', bass='bassn', comp='strings', lead='trumpet', kit='disco', energy=3, tr='pickup',
      bpm=120, mood='happy', arc='end', reprise=True, what='Điệp khúc lần 2 "Mix, pop, glow! Almost no heat!": Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ, tay vẫn lấp lánh băng, cô bật cười',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4.')
G.sec('câu hỏi · về khung đầu', CTA0, DUR, 'skip', 'Ab', 'song', bass='bassn', comp='pluck', lead='glock', kit='toy', energy=2,
      bpm=120, mood='playful', arc='end', what='"What would YOU light up?" (đọc vào phách); chữ móc trở lại; Miss Loupe lại chìa tay hơ, vòng sáng mở về khung đầu',
      emo='vui, mời gọi', why='Shuffle ukulele 120 BPM, glockenspiel nhắc lại "tiếng của ánh sáng"; kết trên hợp âm Rê giáng nên vòng lặp về La giáng của khung đầu.')
G.answer(HIT['frost'][0], HIT['tick'], HIT['wink'][0], end('L08') + .03)   # câu đáp viết tay bên dưới (băng "tinh tinh", nhiệt kế "tích", nháy mắt, "ta-da")
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Campfire Glow" (La giáng trưởng, tiệc disco que sáng; điệp khúc "Mix, pop, glow! Almost no heat!" ở trumpet)')

# — Móc: hợp âm La giáng ở giây 0; băng mọc: glockenspiel rơi xuống lạnh; giật nảy: pizzicato chặn; bùng sáng: kèn đi lên + đàn hạc vuốt —
M(bassn(44, .5), 0., 1.0); strum(pizz, (56, 60, 63, 68), 0., .32, .3); M(glock(92, .5), 0., .12, .4)
seq(glock, (96, 92, 89, 87, 84), HIT['frost'][0] + .02, .08, .2, .3, d=.4)
strum(pizz, (56, 60, 63), HIT['jolt'], .4, .15); M(bassoon(44, .3), HIT['jolt'], .4)
seq(lambda m, d: trumpet(m, d), (68, 72, 75), HIT['flare'][0] + .02, .09, .26, .1, d=.25); M(trumpet(80, .7), HIT['flare'][0] + .29, .24, .1)
M(T.gliss(68, 96, .45, .3, 'harp'), HIT['flare'][0] + .05, .7)
# — Kính: đàn hạc vuốt lên khi bật về phía máy; dâng lấp lánh khi lao vào đèn đuôi —
M(T.gliss(75, 99, .4, .26, 'harp'), HIT['zoom'][0], .8)
M(T.swell(HIT['dive'][1] - HIT['dive'][0], .5, 80, 100, 3), HIT['dive'][0], .3)
# — Buồng sáng: mỗi tia "pop" một nốt glockenspiel đi lên (ngũ cung La giáng, dải cao, ngắn); bừng sáng ở "glow": đàn hạc rải + chuông —
for i, (h, m) in enumerate(zip(POPS, (80, 82, 84, 87, 89, 92, 94, 96))):
    M(glock(m, .45), h, .3 + .02 * i, -.3 + .08 * i)
tb = HIT['bloom']
strum(harp, (80, 84, 87, 92), tb, .3, .8, .025); M(bell(96, .4, 1.1), tb + .05, .26, .3); M(T.cymbal(1.4, 1., 5200), tb, .12, .2)
# — Nhiệt kế nhích một nấc: xylophone "tích" + mõ; nháy mắt (sau điệp khúc): celesta ba nốt —
M(xylo(91, .2), HIT['tick'], .26, .5); M(T.block(96, .4), HIT['tick'] + .02, .12, .5)
seq(celesta, (87, 91, 94), HIT['wink'][0] - .02, .1, .28, .3, d=.5)
# — Chụp → sổ: marimba chạy lên; đàn hạc vuốt lên/xuống; sticker: đàn hạc rải + hộp nhạc —
seq(marimba, (68, 72, 75, 80, 84), HIT['snap'] + .04, .07, .3, .2, ramp=.1)
M(T.gliss(80, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .55)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .45)
strum(harp, (68, 72, 75, 80), HIT['zoomOut'][1], .22, .9); M(celesta(92, 1.0), HIT['stamp'] + .02, .2, .3)
# — Blink lao vào trang: xylophone trượt xuống; sticker tí hon: hộp nhạc; lật trang: đàn hạc vuốt —
seq(xylo, (92, 87, 84, 80, 75), HIT['gulp'] + .02, .05, .3, .1, d=.2)
M(celesta(96, .8), HIT['mini'] + .02, .26, .4)
M(T.gliss(77, 101, .45, .3, 'harp'), HIT['flip'][0] + .02, .6)
# — Gag: "ta-da" ngay sau câu chối (không đè chữ "glowing"); dịu lại: glockenspiel đi xuống —
_x = tada(68, 1.); _s = int((end('L08') + .03) * SR); mus[_s:_s + len(_x)] += _x * .65
seq(glock, (96, 92, 89, 84, 80), HIT['blaze'][1] + .02, .07, .2, .3, d=.4)
# — Hai lần điệp khúc: riser + timpani mở; vỗ tay phách 2 và 4 dưới câu —
M(riser(.4, .9), L['L05']['t'] - .3, .2); M(timpani(44, .8, 1.0), L['L05']['t'] + .12, .3)
for c0 in (L['L05']['t'] + .12, L['L10']['t'] + .12):
    for k in (1, 3, 5):
        M(clap(.9), c0 + k * .5, .16, -.2); M(clap(.7), c0 + k * .5 + .012, .09, .25)
# — Câu hỏi kết; chữ móc trở lại: hợp âm La giáng của ukulele + celesta; nốt dẫn Mi giáng → La giáng ở 0,0 —
strum(pluck, (56, 60, 63, 68), HIT['recall'], .4, .9); M(celesta(92, .8), HIT['recall'], .22, .3)
M(bassn(51, .3), DUR - BEAT / 2, .8)


# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,9 dưới câu theo phách, thấp hơn dưới câu nói) —
# câu NÓI lùi sâu hơn (.68–.8: duck dưới câu nói vẫn ≥ 8 dB); khoảng trống sau điệp khúc 1 (nháy mắt, chụp, sticker) hạ .8–.85 để nhạc không "tụt" quá 8 dB khi có lời, câu theo phách lùi nông (≈ .9: nhạc đệm dưới lời ≤ 8 dB), QUALITY.md §4 (Đệm lời), §8.4
LEVEL = ((0, .92), (.15, .72), (end('L01'), 1.0), (L['L02']['t'], .68), (end('L02'), 1.0), (L['L03']['t'], .9), (end('L03'), 1.0),
         (L['L04']['t'], 1.5), (end('L04'), 1.0), (L['L05']['t'], .6), (end('L05'), .8), (HIT['snap'], .85), (HIT['stamp'] + .3, .8),
         (L['L06']['t'], .8), (end('L06'), .95), (HIT['flip'][0], .92), (L['L07']['t'], .8), (end('L07'), .95), (L['L08']['t'], .68),
         (end('L08'), 1.0), (L['L10']['t'], .8), (end('L10'), .95), (L['L09']['t'], .9), (end('L09'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'night'), ('zoom', P_ZOOM, P_MIX, 'normal', 'night'), ('lamp', P_MIX, P_CH1, 'calm', 'night'),
          ('chorus1', P_CH1, round(end('L05') + .15, 2), 'peak', 'night'), ('wink', round(end('L05') + .15, 2), HIT['zoomIn'][0], 'normal', 'night'), ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'),
          ('praise', HIT['flip'][1], BLZ0, 'calm', 'night'), ('blaze', BLZ0, P_CH2, 'peak', 'night'), ('chorus2', P_CH2, CTA0, 'high', 'night'),
          ('cta', CTA0, DUR, 'normal', 'night')]
EDB = {'calm': -10., 'normal': -3., 'high': 1.5, 'peak': 4.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def chatter(d, v=1.):                           # răng va lập cập: những tiếng "tách" gỗ nhỏ xen hai cao độ, rất nhanh
    x = np.zeros(int((d + .1) * SR))
    for k in range(int(d / .045)):
        b = T.block(98 if k % 2 else 93, .5 + .3 * (k % 3 == 0)) * .5; s = int(k * .045 * SR); x[s:s + len(b)] += b[:len(x) - s]
    return x * v * .6
def brrr(d, v=1.):                              # "brrr": rung môi, nhiễu dải trầm-trung điều biên 28 Hz, to rồi nhỏ
    tt_ = t_(d); x = bp(noise(d), 250, 1100) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 28 * tt_))) * np.sin(np.pi * tt_ / d) ** .7
    return x * v * .5
def breathfx(v=1.):                             # hơi thở "phù" trong đêm lạnh
    d = .55; tt_ = t_(d); return mixl(lp(noise(d), 1400) * np.sin(np.pi * tt_ / d) ** 2 * .35, T.swish(d, .12, 500, 1600, False)) * v
def frostfx(d, v=1.):                           # băng mọc: lách tách tinh thể + lấp lánh đi xuống
    x = np.zeros(int((d + .7) * SR)); r = np.random.default_rng(3)
    for k in range(7): b = T.tink(.35 + .3 * r.random(), 3800 + 900 * r.random()); s = int(r.uniform(0, d) * SR); x[s:s + len(b)] += b
    return mixl(x, T.sparkle(d + .2, .25, 93, 106, 7, 4, 'down')) * v
def blaze(d, v=1.):                             # bùng chói "FWOOM": thân trầm dâng + lấp lánh + chũm chọe ngược (dải giọng giữ nhỏ)
    tt_ = t_(d); body = lp(brown(d), 300) * np.minimum(1, tt_ / .2) * np.exp(-tt_ * 1.6) * .8
    return mixl(body, T.sparkle(d * .7, .35, 91, 106, 10, 6, 'up'), np.pad(T.swell(.35, .2, 82, 100, 2), (int(.02 * SR), 0))) * v
def rub(v=1.):                                  # xoa tay
    return mixl(T.paper(.25, .3, 4, 5), np.pad(T.paper(.22, .25, 4, 6), (int(.2 * SR), 0))) * v
def stamp(): return mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6)
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(101), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'chatter': lambda e: chatter(e.get('d', .9), e.get('v', 1.)),
    'glowhum': lambda e: T.sparkle(.6, .16, 91, 103, 5, 1, 'up'),
    'breath': lambda e: breathfx(),
    'frost': lambda e: frostfx(e.get('d', .45)),
    'startle': lambda e: T.surprise(.45),
    'brrr': lambda e: brrr(e.get('d', .6)),
    'giggle': lambda e: T.giggle(4, .32, 90, .1, 1),
    'shrink': lambda e: T.whistle(2400, 1200, .3, .18),                                         # chữ móc thu nhỏ biến mất
    'flare': lambda e: mixl(T.sparkle(.6, .35, 88, 103, 7, 3, 'up'), T._ting(mf(92), .8, .4), np.pad(T.swell(.45, .18, 80, 100), (int(.02 * SR), 0)), lp(brown(.5), 250) * env_exp(.5, .15) * .4),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'dive': lambda e: mixl(T.swirl(e.get('d', .55), .35, 6, 700, 3200), np.pad(T.bubble(420, .35, .12, 1.6), (int(e.get('d', .55) * .8 * SR), 0))),
    'bubbles': lambda e: mixl(T.pops(4, .09, 72, .28), np.pad(T.bubble(380, .25, .1, 1.5), (int(.3 * SR), 0))),
    'mix': lambda e: mixl(pop(.7) * .45, np.pad(T._ting(mf(84 + 2 * e.get('n', 0)), .35, .28), (int(.01 * SR), 0)), T.bubble(900 + 120 * e.get('n', 0), .25, .06, 2.0)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'bloom': lambda e: mixl(T.sparkle(.8, .4, 88, 105, 10, 5, 'up'), T.ding(91, .35, 1.0), T.swell(.5, .15, 80, 100, 4)),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'tick': lambda e: mixl(click(1.8, .5) * .45, T.block(100, .3)),
    'wink': lambda e: mixl(T.tink(.45, 4400), T.sparkle(.35, .18, 96, 106, 4, 5, 'up')),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: stamp(),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'zip': lambda e: mixl(T.zip_(e.get('d', .4), 700, 2800, .5), T.swish(e.get('d', .4), .25, 900, 4200, True)),
    'count': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .3), T.block(91 + 2 * e.get('n', 0), .22)),     # Albie đếm chân (dưới lời: ngắn, dải cao)
    'jump': lambda e: mixl(T.boing(220, .4, .35, 2.6, 14.), T.swish(.35, .22, 800, 3800, True)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'blush': lambda e: T.sparkle(.4, .25, 93, 105, 5, 2, 'up'),
    'blaze': lambda e: blaze(e.get('d', 1.1), .5),
    'huh': lambda e: mixl(T.boing(300, .3, .22, 2.0, 12.), np.pad(T.blip(86, .3), (int(.1 * SR), 0)), np.pad(T.blip(91, .3), (int(.2 * SR), 0))),
    'dim': lambda e: T.gliss(96, 80, .35, .18, 'ting'),
    'rub': lambda e: rub(),
    'flash': lambda e: mixl(T.sparkle(.35, .2, 93 + 2 * e.get('n', 0), 106, 4, 3 + e.get('n', 0), 'up'), T._ting(mf(91 + 3 * e.get('n', 0)), .35, .25)),   # đuôi nháy theo chữ (dải cao, ngắn, dưới lời)
    'twinkle': lambda e: frostfx(.5, .6),                                                        # băng lấp lánh lại trên tay
    'push': lambda e: T.swish(e.get('d', .7), .18, 250, 1500, True, .75, .6),                 # máy đẩy vào (dải trầm, dưới lời)
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))) * .7,
    'glowiris': lambda e: mixl(T.swirl(e.get('d', .55), .4, 6, 700, 3000), T.revcymbal(e.get('d', .55), .28), T.sparkle(e.get('d', .55), .25, 89, 105, 8, 11, 'up')),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'flare': .4, 'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'glowiris': .35, 'page': .3, 'swipe': .25, 'mix': .4, 'bloom': .45,
        'wink': .4, 'frost': .35, 'blaze': .3, 'chorus': .3, 'textpop': .25, 'snap': .4, 'recall': .3, 'flash': .35, 'twinkle': .3}
# tiếng "run cầm cập" của móc nằm dưới câu móc (răng va, "brrr" ở dải 250–1100 Hz, hơi thở, giật nảy): nhỏ lại để câu móc hơn nền ≥ 12 dB
FXG = {'chatter': .35, 'brrr': .3, 'breath': .5, 'startle': .5, 'giggle': .5, 'frost': .55, 'glowhum': .5, 'wordpop': .6, 'titlepop': .7, 'flash': .7, 'twinkle': .8, 'rub': .7}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e); n_ = min(len(x), int(.0015 * SR)); x = x.copy(); x[:n_] *= np.linspace(0, 1, n_)   # 1,5 ms vào để AAC không vọt đỉnh
    x *= FXG.get(e['type'], 1.) if speaking(e['t'], .15) else 1.
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.2) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: đêm lạnh ở trại (gió trầm, dế xa né lời); trang sổ: phòng yên tĩnh, giấy ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=8)[:len(amb)]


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
ve_m = ve * (1 - .05 * uniform_filter1d(tunem, int(.2 * SR)))    # dưới câu theo phách nhạc lùi gần bằng câu nói (lời nói gần liền: khoảng trống kề câu theo phách rất ít), ≥ 6 dB (qa_musical)
mid_m = (.66 - .05 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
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
