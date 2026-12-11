"""Âm thanh của SHORT-017 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Shiver Boogie" (Fa trưởng; boogie-woogie là điệu riêng của tập: piano bass móc đơn đi lên xuống R-3-5-6 không ngừng như cả đàn ong run run).
  Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần) + accomp=True + G.theme
  (chủ đề của tập = điệp khúc "Shiver, shiver! Bees make heat!"). Không ai hát (§8.3): giai điệu điệp khúc do trumpet chơi dưới câu.
- Tiếng "run" của ong trong quả bóng không phải tiếng vo ve (FACTS.md §3: run không phát ra tiếng bay): mỗi nhịp run là một tiếng "thrum" ấm ở dải trầm
  + lấp lánh cao. Tiếng vo ve chỉ có khi cả đàn BAY vào chiếc khăn (gag) và bay về tổ (cuối phim).
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: hợp âm Đô bảy ở nửa ô cuối dẫn về Fa ở 0,0; đuôi tiếng sau 25 s gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, thump, pop, click, compress, add
from band import mf, pluck, marimba, bassn, upright, piano, celesta, harp, vibes, trumpet, tuba, xylo, kazoo, bassoon, triangle, timpani, riser, clap, tada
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
P_ZOOM, P_WARM, P_CH1, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
def ev_t(kind, n=None): return [e['t'] for e in EV if e['type'] == kind and (n is None or e.get('n') == n)]
PULSE1 = [e['t'] for e in EV if e['type'] == 'pulse' and e.get('n', 0) >= 1]; HEAT1, HEAT2 = sorted(ev_t('heat'))
PULSE2 = ev_t('puff'); SHIV3 = ev_t('pulse', 0)[0]
SC_WINGS, SC_GUST, SC_POUR, SC_CTA = 10.3, HIT['lensBack'][0], HIT['waggleOut2'][0] + .35, round(end('L08') + .07, 2)


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(0, .3), (HIT['zoom'][0] - .05, HIT['zoom'][1] + .1), (HIT['frost'] - .02, HIT['frost'] + .35), (HIT['warmOn'][0] - .05, HIT['warmOn'][1] + .1),
         (end('L03') + .02, P_CH1), (end('L04'), L['L05']['t']), (end('L05'), HIT['lensBack'][1] + .05), (HIT['plop'] - .05, HIT['plop'] + .6),
         (end('L07'), P_CH2), (HIT['recall'] - .02, HIT['recall'] + .5), (DUR - .3, DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=17, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "SHI-ver, SHI-ver! · BEES make HEAT!" — đô la đô la · fa rê đô (bậc 5 3 5 3 · 1' 6 5)
G.theme([7, 4, 7, 4, 12, 9, 7], [0, 1, 2, 3, 5, 6, 7], every=10., first=False)
G.sec('móc · Waggle rùng mình', 0, P_ZOOM, 'boogie', 'F', 'song', bass='upright', comp='piano', lead='pianohi', kit='boogie', energy=2, cue=False,
      bpm=120, mood='funny', arc='open', what='Waggle ló ra cửa tổ phủ tuyết, bông tuyết đậu lên mũi, rùng mình "brrr", chui tọt vào; "How do bees stay warm in winter?" (đọc vào phách)',
      emo='tò mò, lập cập vui', why='Điệu riêng của tập: boogie-woogie, piano bass móc đơn đi lên xuống không ngừng như ong "run run" vì lạnh; chổi trống phách 2–4, búng tay; piano tay phải hát chính.')
G.sec('"Let\'s zoom in!"', P_ZOOM, P_WARM, 'hop', 'F', 'song', bass='bassn', comp='pluck', lead='toypiano', kit='clap', energy=2,
      bpm=126, mood='happy', arc='open', what='Miss Loupe nhảy lại gần tổ: "Let\'s zoom in!" (câu cửa miệng, vào phách); kính lớn bật lên nhưng đóng băng', emo='háo hức',
      why='Nảy lệch phách 126 BPM như Miss Loupe nhảy tới: ukulele chặn hợp âm của bài, piano đồ chơi đáp sau câu cửa miệng; vỗ tay; đàn hạc vuốt lên khi kính bật, celesta "rắc" khi băng phủ (viết tay).')
G.sec('kính ấm · ong túm lại', P_WARM, P_CH1, 'float', 'F', 'song', bass='upright', arp='celesta', lead='steel', kit='tri', energy=2, tr='gliss',
      bpm=112, mood='magic', arc='build', what='Lau băng: kính ấm hiện ra, quả bóng ong cam giữa khung sáp tím; "Bees huddle up and shiver!": ong ở rìa trượt vào, cả quả bóng run một nhịp',
      emo='kỳ diệu, ấm dần', why='Rải lơ lửng 112 BPM (vẫn tươi): celesta rải như hơi ấm lấp lánh, trống thép hát tròn, ấm; triangle ở phách đầu; hợp âm vibraphone dâng khi kính ấm bật (viết tay).')
G.sec('điệp khúc 1 · trong quả bóng', P_CH1, SC_WINGS, 'boogie', 'F', 'song', bass='upright', comp='piano', lead='trumpet', kit='boogie', energy=3, tr='riser',
      bpm=120, mood='epic', arc='peak', what='Lao vào tâm quả bóng: Waggle và các bạn run theo từng chữ "shiver", vòng hơi ấm toả ra, tâm bừng sáng ở "heat!"; điệp khúc lần 1',
      emo='wow, vỡ lẽ', why='Cao trào: boogie-woogie 120 BPM bùng lên, trumpet chơi giai điệu điệp khúc dưới câu (Đô–La–Đô–La, Fa cao, về Đô); riser trước phách đầu, '
      'mỗi chữ "shiver" một tiếng "thrum" ấm ở dải trầm; vỗ tay phách 2 và 4.')
G.sec('cánh đứng yên', SC_WINGS, SC_GUST, 'twinkle', 'F', 'song', bass='bassn', arp='celesta', lead='harp', kit='wood', energy=2,
      bpm=120, mood='cute', arc='build', what='Cận cánh Waggle (phóng ×8): ngực run, bốn cánh đứng yên trong khung chấm; chữ WINGS STILL!; "Their wings stay still!"',
      emo='ngạc nhiên, nín thở vui', why='Hộp nhạc lấp lánh 120 BPM: nhạc cũng "đứng yên" nhẹ như đôi cánh, đàn hạc hát, celesta rải; mõ gỗ nhỏ giữ nhịp; celesta "ting" khi cánh đứng hình.')
G.sec('gag · gió tuyết, đưa khăn', SC_GUST, SC_POUR, 'skip', 'F', 'F C7', bass='bassn', comp='pluck', lead='reed', kit='toy', energy=2, tr='drop',
      bpm=116, mood='playful', arc='end', what='Kính thu về; gió tuyết thổi, Miss Loupe rùng mình; Spindle ló ra ở mạng nhện góc mái; "Want my scarf, Waggle?": tháo khăn đưa về phía cửa tổ',
      emo='tinh nghịch, tốt bụng', why='Shuffle nhảy chân sáo 116 BPM: clarinet hát như Miss Loupe đang dỗ dành, ukulele gảy; còi trượt xuống "bwomp" khi kính thu về.')
G.sec('gag · cả đàn ùa vào khăn', SC_POUR, P_CH2, 'stride', 'F', 'F D7 G7 C7', bass='tuba', comp='banjo', lead='kazoo', kit='comic', energy=3, tr='fill',
      bpm=132, mood='funny', arc='end', what='Waggle kéo đầu khăn, cả quả bóng ong ùa vào khăn, khăn phồng thành cuộn sọc ấm, rơi "phịch" lên hiên tổ; "Room for everyone!"',
      emo='bất ngờ, buồn cười', why='Ragtime nhảy loạn 132 BPM (nhanh nhất phim) cho cả đàn chen vào khăn: tuba "um-pa", banjo, kazoo kêu như cả đàn ong hớn hở; mõ hài; "ta-da" + tuba "bwomp" ở cú phịch.')
G.sec('điệp khúc 2 · khăn phồng', P_CH2, SC_CTA, 'boogie', 'F', 'song', bass='upright', comp='piano', lead='trumpet', kit='boogie', energy=3, tr='pickup',
      bpm=120, mood='happy', arc='end', reprise=True, what='Điệp khúc lần 2: cuộn khăn đầy ong phồng lên, xẹp xuống theo đúng hai chữ "shiver", toả hơi ấm; Miss Loupe (cổ trống) run theo cho vui',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; nhịp Đô bảy ở ô trước dẫn vào.')
G.sec('câu hỏi · vòng lặp', SC_CTA, DUR, 'polka', 'F', 'song', bass='tuba', comp='marimba', lead='accordion', kit='clap', energy=2,
      bpm=120, mood='bouncy', arc='end', what='"Can YOU shiver like a bee?" (đọc vào phách): Miss Loupe quay ra người xem, run làm mẫu; chữ móc trở lại; cả đàn bay về tổ, khăn bay về cổ',
      emo='háo hức, mời gọi', why='Polka 120 BPM, accordion và tuba "um-pa" như một điệu nhảy run run mời trẻ cùng làm; hợp âm Đô bảy ở nửa ô cuối kéo về Fa của khung đầu nên vòng lặp liền.')
G.answer(HIT['puzzle'][0] + .1, HIT['wipe'][1] + .05, end('L06') + .05, HIT['laugh'][1] + .1)   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Shiver Boogie" (Fa trưởng, boogie-woogie: piano bass đi lên xuống như cả đàn ong run run; điệp khúc "Shiver, shiver! Bees make heat!" ở trumpet)')

# — Móc: hợp âm Fa ở giây 0 (piano + bass), "ting" bông tuyết; Waggle rùng mình: piano láy run run —
M(upright(41, .5), 0., 1.0); strum(piano, (65, 69, 72, 77), 0., .3, .7); M(celesta(96, .6), HIT['flake'], .22, -.3)
seq(lambda m, d: piano(m, d), (84, 85, 84, 85, 84, 85), HIT['brrr'][0] + .02, .06, .14, -.3, d=.08)
# — "?" và hơi ấm phả ra: piano đi lên dò hỏi (khoảng trống giữa câu móc) —
seq(lambda m, d: piano(m, d), (72, 74, 77, 81), HIT['puzzle'][0] + .15, .09, .2, .2, d=.2)
# — Kính bật: đàn hạc vuốt lên; băng phủ: celesta đi xuống "rắc" —
M(T.gliss(77, 101, .45, .26, 'harp'), HIT['zoom'][0], .9)
seq(celesta, (101, 96, 93, 89), HIT['frost'] + .01, .06, .2, .1, d=.5)
# — Kính ấm bật: hợp âm vibraphone dâng + đàn hạc vuốt —
strum(vibes, (65, 69, 72, 77), HIT['warmOn'][0] + .05, .3, 1.2); M(T.gliss(72, 96, .4, .2, 'harp'), HIT['warmOn'][0], .9)
# — Điệp khúc 1: riser → chũm chọe + timpani mở cao trào; vỗ tay phách 2 và 4 dưới hai điệp khúc —
M(riser(.45, .9), P_CH1 - .47, .38); M(T.cymbal(1.6, 1., 5200), P_CH1, .22, .1); M(timpani(41, .8, 1.0), P_CH1, .5)
for c0 in (P_CH1, P_CH2):
    for k in (1, 3, 5, 7):
        M(clap(.9), c0 + k * .5, .28, -.2); M(clap(.7), c0 + k * .5 + .012, .16, .25)
# — "heat!": trumpet Fa–La–Đô–Fa đi lên (ta-da nhỏ) sau điệp khúc 1; glock chuỗi ngắn trước "Their wings…" —
seq(lambda m, d: trumpet(m, d), (77, 81, 84), end('L04') + .02, .07, .22, .1, d=.14)
# — Cánh đứng yên: celesta "ting" ngay sau câu, khi kính thu về: còi trượt nhạc cụ đi xuống (cách chuyển 'drop' của cảnh sau) —
M(celesta(96, 1.0), end('L05') + .02, .3, .2)
# — Cả đàn ùa vào khăn: xylophone chạy lên theo dòng ong; cú "phịch": tada + tuba "bwomp" —
seq(xylo, (77, 79, 81, 84, 86, 89, 91, 93), HIT['pour'][0] + .05, .11, .22, -.1, d=.15)
_td = tada(72, .55) * .38; _s = int((HIT['plop'] + .03) * SR); mus[_s:_s + len(_td)] += _td[:len(mus) - _s]   # band.tada trả về stereo: cộng thẳng vào bus
M(tuba(41, .5, 1., -4.), HIT['plop'] + .02, .55)
# — Miss Loupe cười sau "Room for everyone!": bassoon "hô hô" —
seq(lambda m, d: bassoon(m, d), (53, 58, 53, 58), end('L07') + .04, .05, .24, -.2, d=.06)
# — Chữ móc trở lại: hợp âm Fa nhỏ; nốt Đô (bậc năm) ở cuối dẫn về Fa ở 0,0 —
strum(pluck, (65, 69, 72, 77), HIT['recall'] + .05, .2, .6)
M(bassn(48, .3), DUR - BEAT / 2, .85)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời —
LV_SP = json.loads(os.environ.get('MIXP', '{}')).get('lvsp', .85)          # nhạc dưới hai câu nói thường (L06, L07); .65 → .85: duck dưới câu nói vẫn ≥ 10 dB, nhạc đệm dưới lời ≤ 8 dB
LEVEL = ((0, .95), (.25, .8), (end('L01'), 1.0), (L['L02']['t'], .8), (HIT['zoom'][0], 1.0), (L['L03']['t'], .8), (end('L03'), 1.0),
         (L['L04']['t'], .85), (endm('L04') - .1, 1.0), (L['L05']['t'], .8), (end('L05'), 1.0), (L['L06']['t'], LV_SP), (end('L06'), 1.0),
         (L['L07']['t'], LV_SP), (end('L07'), 1.0), (L['L08']['t'], .85), (L['L09']['t'], .74), (end('L09'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'snow_garden'), ('zoom', P_ZOOM, P_WARM, 'normal', 'snow_garden'), ('warm', P_WARM, P_CH1, 'calm', 'hive_warm'),
          ('chorus1', P_CH1, SC_WINGS, 'peak', 'hive_warm'), ('wings', SC_WINGS, SC_GUST, 'calm', 'hive_warm'), ('gust', SC_GUST, SC_POUR, 'normal', 'snow_garden'),
          ('pour', SC_POUR, P_CH2, 'high', 'snow_garden'), ('chorus2', P_CH2, SC_CTA, 'high', 'snow_garden'), ('cta', SC_CTA, DUR, 'normal', 'snow_garden')]
P = json.loads(os.environ.get('MIXP', '{}'))                              # (thử nghiệm cân mix) ghi đè tham số qua biến môi trường
EDB = P.get('EDB', {'calm': -10., 'normal': -3., 'high': 2., 'peak': 4.})  # dB cho nhạc và nền (tiếng động: một nửa); lượt 1 (−8 … +3): LRA 3,1 LU
VDB = P.get('VDB', {'calm': -5., 'normal': 0., 'high': 1., 'peak': 2.5})   # giọng cũng theo cảnh (lời gần như liền: cảnh êm phải êm cả giọng); lượt 2 (−3,5 … +2): LRA 3,4 LU
# (05/12/2026) nhạc chung .062 (lượt 1–2: .075), tiếng động lùi sâu hơn dưới lời (.4), speech_guard 12 dB: lời rõ ≥ 12 dB mà nhạc đệm dưới lời ≤ 8 dB.
# Đã thử và bỏ: giảm năng lượng cảnh dưới lời (SPK_K .7): nhạc đệm dưới lời đạt nhưng duck dưới câu theo phách tụt 6,7 → 3,9 dB (cảnh êm êm cả khoảng trống).
MUS_LV, SPK_K, GUARD_DB, FX_DUCK = P.get('mus', .062), P.get('spk', 0.), P.get('guard', 12.), P.get('fxduck', .4)
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def brrr(d, v=1.):                                # rùng mình: răng va lập cập (mõ nhỏ dồn) + run "brrr" (rung thấp)
    n = int((d + .05) * SR); x = np.zeros(n); t = 0.; k = 0
    while t < d: b = T.block(90 + (k % 2) * 2, .16 * (1 - .5 * t / d)); s = int(t * SR); x[s:s + len(b)] += b[:max(0, n - s)]; t += .045; k += 1
    tt = t_(d); x[:len(tt)] += np.sin(2 * np.pi * 160 * tt) * (.5 + .5 * np.sin(2 * np.pi * 28 * tt)) * np.sin(np.pi * tt / d) * .05
    return fade_safe(x) * v
def warmup(d, v=1.):                              # kính ấm bật: tiếng "vù" ấm đi lên + lách tách lửa nhỏ
    tt = t_(d); f = 180 + 260 * (tt / d) ** .7; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) * .12
    return fade_safe(mixl(x, T.sparkle(d, .22, 86, 100, 6, 9, 'up'))) * v
def hum(d, v=1.):                                 # tổ ong rì rầm (nhỏ, dải trầm)
    tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt + p) for f, p in ((118, 0), (236, 1), (354, 2))) * (.6 + .4 * np.sin(2 * np.pi * 7 * tt))
    return fade_safe(lp(x, 900) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .4) * .03) * v
def thrum(n, v=1.):                               # một nhịp run trong quả bóng: "thrum" ấm ở dải trầm + lấp lánh cao (không phải tiếng vo ve bay)
    d = .55; tt = t_(d); f = (70, 78, 66, 74)[n % 4]
    low = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * np.minimum(1, tt / .02) * .5 + np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 8) * .15
    return fade_safe(mixl(low, np.pad(T.sparkle(.35, .16, 96, 106, 4, n, 'up'), (int(.03 * SR), 0)))) * v
def squeak(n, v=1.):                              # lau kính "kít": còi trượt ngắn ở dải cao
    return T.whistle(2600 + 300 * n, 3400 + 200 * n, .14, .16 * v, vib=.03, rate=30)
def crackle(v=1.):                                # băng phủ mặt kính: lách tách giòn ở dải cao
    x = np.zeros(int(.4 * SR))
    for k in range(9): c = hp(noise(.012), 4500) * env_exp(.012, .003) * (.5 + .5 * np.random.default_rng(k).random()); s = int((.03 + k * .038) * SR); x[s:s + len(c)] += c
    return fade_safe(x * .5) * v
def wind(d, v=1.):                                # gió tuyết thổi qua: dải cao, cơn lên rồi xuống
    tt = t_(d); e = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.4
    return fade_safe(bp(noise(d), 1800, 6500) * e * .22 + lp(noise(d), 220) * e * .3) * v
def cloth(d, v=1.):                               # vải khăn sột soạt
    return fade_safe(bp(noise(d), 2500, 7000) * np.sin(np.pi * t_(d) / d) ** 2 * .16) * v
def puff(n, v=1.):                                # khăn phồng "phù": hơi mềm đi lên + "bụp" trầm nhỏ
    d = .45; tt = t_(d); f = 120 + 160 * (tt / d)
    return fade_safe(mixl(lp(noise(d), 900) * np.sin(np.pi * tt / d) * .22, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6) * .25)) * v
def swarm(d, v=1.):                               # cả đàn ong bay ùa vào khăn: vo ve ở dải cao (không lấn lời: chỗ này không có lời)
    return mixl(T.flybuzz(d, .3, 260, 13.), np.pad(T.flybuzz(d * .9, .22, 330, 15.), (int(.05 * SR), 0))) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(97), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'peek': lambda e: mixl(pop(.7) * .6, T.bubble(900, .35, .07, 2.2), np.pad(T.boing(330, .25, .2, 2.2, 15.), (int(.05 * SR), 0))),
    'flake': lambda e: mixl(T.tink(.45, 5200), np.pad(T.plip(2400, .25), (int(.02 * SR), 0))),
    'brrr': lambda e: brrr(e.get('d', .7), .45),                                   # dưới câu móc: nhỏ (lời rõ ≥ 12 dB)
    'startle': lambda e: mixl(T.boing(520, .3, .2, 2.3, 15.), T.surprise(.2)),
    'zipin': lambda e: mixl(T.zip_(e.get('d', .25), 4200, 2200, .3), T.swish(e.get('d', .25), .16, 2500, 6000, False)),   # dưới câu móc: dải cao
    'snowpuff': lambda e: mixl(bp(noise(.3), 2500, 7000) * env_exp(.3, .08) * .2, thump(.4, 110) * .15),
    'hum': lambda e: hum(e.get('d', 1.), .4),
    'huh': lambda e: mixl(T.boing(600, .3, .14, 2.0, 12.), np.pad(T.blip(98, .16), (int(.1 * SR), 0)), np.pad(T.blip(103, .16), (int(.2 * SR), 0))),   # dưới câu móc: dải cao, nhỏ
    'hop': lambda e: mixl(T.boing(520, .25, .15, 2.2, 15.), np.pad(T.snowstep(.45), (int(.4 * SR), 0))),        # dưới câu móc: boing cao, nhỏ
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'frost': lambda e: crackle(.9),
    'wipe': lambda e: squeak(e.get('n', 0), 1.),
    'warmup': lambda e: warmup(e.get('d', .45), .9),
    'huddle': lambda e: T.scurry(e.get('d', .45), .3, 93, 3),
    'pulse': lambda e: thrum(e.get('n', 0), .9),
    'dive': lambda e: mixl(T.swish(e.get('d', .4), .35, 500, 4200, True, .15, .25), riser(e.get('d', .4), .3)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'heat': lambda e: mixl(T.swell(.6, .35, 79, 100, 2), np.pad(thrum(3, .6), (int(.02 * SR), 0))),
    'tilt': lambda e: T.swish(e.get('d', .45), .22, 700, 3600, True, .2, .2),
    'still': lambda e: mixl(T.tink(.5, 4400), np.pad(T.ding(98, .22, .5), (int(.03 * SR), 0))),
    'textpop': lambda e: T.textpop(.7, e.get('m', 86)),
    'lensback': lambda e: mixl(T.swish(e.get('d', .4), .32, 500, 3800, False, .25, .2), T.whistle(1250, 420, e.get('d', .4), .08)),
    'gust': lambda e: wind(e.get('d', .6), 1.),
    'brrrL': lambda e: brrr(e.get('d', .5), .8),
    'thread': lambda e: mixl(T.whistle(1800, 900, .25, .07, vib=.02), np.pad(T.tink(.2, 5600), (int(.2 * SR), 0))),
    'unwrap': lambda e: cloth(e.get('d', .6), 1.),
    'grab': lambda e: mixl(T.boing(300, .3, .28, 2.2, 15.), cloth(.25, .7)),
    'swarm': lambda e: swarm(e.get('d', 1.), .9),
    'beepop': lambda e: T.bubble(700 + 120 * e.get('n', 0), .3, .06, 2.4),
    'plop': lambda e: mixl(thump(.8, 100) * .6, cloth(.2, .8), np.pad(T.boing(180, .4, .35, 2.0, 13.), (int(.03 * SR), 0))),
    'giggle': lambda e: T.giggle(4, .35, 84, .1, 2),
    'puff': lambda e: puff(e.get('n', 0), 1.),
    'turn': lambda e: mixl(T.swish(.3, .2, 800, 3600, True), T.blip(88, .2)),
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))),
    'home': lambda e: mixl(swarm(e.get('d', .6), .6), np.pad(T.zip_(.35, 900, 2600, .4), (int(.2 * SR), 0)), np.pad(cloth(.3, .8), (int(.3 * SR), 0))),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'zoom': .3, 'titlepop': .3, 'flake': .4, 'still': .4, 'textpop': .25, 'chorus': .3, 'heat': .3, 'frost': .3, 'recall': .25}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    if x.ndim > 1: x = x.mean(1)
    n = min(len(x), int(.0015 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n)        # tấn công 1,5 ms (tránh vượt đỉnh khi mã hoá AAC)
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 25 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: vườn tuyết (snow_garden), trong tổ ấm (hive_warm) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=17)[:len(amb)]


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
    y = T.tplimit(y, 10 ** (-3.5 / 20))                          # chặn một đỉnh nhọn lẻ để bước chuẩn hoá chung không hạ cả giọng
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −2 dB … cao trào +1,5 dB)


# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= MUS_LV / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
_sp = np.zeros(len(mus))
for l in LINES: _sp[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
_sp = uniform_filter1d(_sp, int(.3 * SR))
_eg = energy_gain(len(mus)); mus *= (_eg ** (1 - SPK_K * _sp))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]   # dưới lời nhạc theo cảnh nhẹ hơn (SPK_K): giữ nhạc đệm dưới lời ≤ 8 dB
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
ve_m = ve * (1 - .25 * uniform_filter1d(tunem, int(.2 * SR)))
mid_m = (.66 - .21 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, FX_DUCK, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, GUARD_DB)
mus, G1 = T.speech_guard(mus, fx, vox, [L['L01']], GUARD_DB + .7); GUARD += G1   # câu móc nằm trên cảnh móc dày tiếng (Vocal QC đo 11,9 dB): thêm 0,7 dB riêng câu này
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
V = np.stack([vox, vox], 1)                              # chỉ Miss Loupe nói: giọng khô như SHORT-015 (không vang phòng, không lọc)
mix = mus + fx + amb + V
mix = np.tanh(mix * 1.1) / 1.1
mix, I_mix, ceil_db = T.master(mix, 10.5); print(f'master: {I_mix:.1f} LUFS, true-peak ceiling {ceil_db:.1f} dBFS')
nf = int(.02 * SR); mix[:nf] *= np.linspace(0, 1, nf)[:, None]
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
for k, x in (('mus', mus), ('fx', fx), ('amb', amb), ('vox', V)): sf.write(os.path.join(HERE, 'out', f'stem_{k}.wav'), x.astype(np.float32), SR, subtype='PCM_16')
print('out/mix.wav', f'{len(mix) / SR:.2f} s')
