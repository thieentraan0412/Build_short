"""Âm thanh của SHORT-019 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Ladybug Pile Doo-Wop" (Sol trưởng; doo-wop 12/8 là điệu riêng của tập: piano gõ ba móc đơn mỗi phách, búng tay 2–4, bass R-5-6-5).
  Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát)
  + accomp=True + G.theme (chủ đề của tập = điệp khúc "Pile up! Nap all winter!"). Không ai hát (§8.3): giai điệu điệp khúc do
  nhạc cụ hát chính của cảnh chơi (trumpet bịt).
- Viết riêng ở đây (không sửa file chung): tiếng ngáy (hít vào rè trầm + thở ra huýt), cái ngáp, tiếng "phụp" chăn lá, nệm bọ rùa "boing",
  tơ nhện "tưng", nhịp thở của cả đống ở dải rất cao (dưới điệp khúc 2, không chạm dải giọng).
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: nốt Rê (bậc năm) ở cuối dẫn về hợp âm Sol ở 0,0; đuôi tiếng sau 24 s gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, thump, pop, click, compress, add
from band import mf, pluck, marimba, bassn, celesta, harp, trumpet, tuba, xylo, vibes, bassoon, piano, triangle, timpani, riser, clap, snap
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
P_ZOOM, P_LENS, P_CH1, P_GAG, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L08']['t'] - .13, 2)                      # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần F của bài)
B124 = 60 / 124


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(0, .3), (HIT['flop'][0] - .05, HIT['bounce'][0] + .2), (HIT['zoom'][0] - .05, HIT['zoom'][1] + .2), (HIT['hundreds'] - .05, HIT['hundreds'] + .45),
         (HIT['tuck'][0] - .05, HIT['tuck'][1] + .1), (HIT['wake'][0] - .05, HIT['wake'][1] + .1), (DUR - .6, DUR)]
G_CH1 = round(endm('L05'), 2)                            # điệp khúc 1 hết đoạn nhạc → cảnh gag (khoảng trống 12,7–14,1 s cho chủ đề của tập)
G = Groove(M, BEAT, LINES, meter=4, seed=19, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "PILE up! NAP all WIN-ter!" — rê mi, sol cao, mi rê si (móc đơn)
G.theme([7, 9, 12, 9, 7, 4], [0, 1, 3, 4, 5, 6], every=10., first=False)
G.sec('móc · Dot ngả xuống đống bạn', 0, P_ZOOM, 'doowop', 'G', 'song', bass='upright', comp='piano', lead='vibes', kit='doowop', energy=2, cue=False,
      bpm=120, mood='cute', arc='open', what='Khung đầu: Dot vừa đếm "1, 2, 3" trên đỉnh đống bọ rùa thì ngả lưng xuống như xuống nệm, cả đống nảy; "Could you sleep in a pile of friends?" (đọc vào phách)',
      emo='ấm áp, tò mò, buồn cười', why='Điệu riêng của tập: doo-wop 12/8 thập niên 50 (piano gõ ba móc đơn mỗi phách như bài hát ru vui, búng tay 2–4, bass R-5-6-5) cho một đống bạn ngủ; vibraphone hát chính tròn, ấm; vẫn 120 BPM theo lưới phim (cú ngả rơi đúng phách).')
G.sec('"Let\'s zoom in!"', P_ZOOM, P_LENS, 'bounce', 'G', 'song', bass='bassn', comp='pluck', lead='glock', kit='pop', energy=2,
      bpm=126, mood='happy', arc='open', what='Miss Loupe bước tới cửa khe dưới khúc gỗ: "Let\'s zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên', emo='háo hức',
      why='Pop nảy 126 BPM (nhanh nhất phim), ukulele chặn hợp âm của bài; đàn hạc vuốt lên khi kính bật (viết tay).')
G.sec('kính · đống bọ rùa dài mãi', P_LENS, HIT['pull'][0], 'float', 'G', 'song', bass='upright', comp='harp', arp='celesta', lead='toypiano', kit='tri', energy=2,
      bpm=108, mood='magic', arc='build', what='Kính lớn lia dọc khe dưới khúc gỗ: bọ rùa ngủ sát nhau, phập phồng, nối dài mãi: "Some ladybugs nap in a big pile!" (sing-talk); chữ HUNDREDS!',
      emo='kỳ diệu, ngạc nhiên', why='Rải lơ lửng 108 BPM (chậm nhất phim, vẫn tươi): đàn hạc và celesta rải như hơi thở đều của cả đống, piano đồ chơi hát theo đường lia kính như đếm từng bạn.')
G.sec('kính · gió tuyết ngoài khe', HIT['pull'][0], P_CH1, 'skip', 'G', 'song', bass='pizzbass', comp='pizz', lead='reed', kit='brush', energy=2,
      bpm=108, mood='playful', arc='build', what='Kính lùi ra: tuyết rơi dày, gió tuyết thổi ngang cửa khe, tuyết không lọt xuống dưới gỗ, cả đống nằm yên: "Together, they keep safe from the cold!" (đọc vào phách)',
      emo='yên tâm, thích thú', why='Shuffle nhảy chân sáo 108 BPM, dây pizzicato nhón như bông tuyết, clarinet hát chính ấm; chổi trống nhẹ để gió tuyết (hiệu ứng) nghe rõ.')
G.sec('điệp khúc 1', P_CH1, G_CH1, 'doowop', 'G', 'song', bass='upright', comp='piano', lead='mute', kit='doowop', energy=3, tr='riser',
      bpm=124, mood='happy', arc='peak', what='Trong kính: hai bạn lăn lên đỉnh ụ ("Pile up!"), cả đống nhắm mắt, chữ "z" bay lên ("Nap all winter!"): điệp khúc lần 1',
      emo='vui, đọc theo', why='Cao trào: doo-wop 124 BPM (điệu riêng), trumpet bịt chơi giai điệu điệp khúc dưới câu (Rê–Mi, Sol cao rơi về Si như cái ngáp), vỗ tay phách 2 và 4, chũm chọe và timpani mở cảnh.')
G.sec('gag · Dot đếm bạn', G_CH1, HIT['nod'][0], 'hop', 'C', 'C G Am D', bass='tuba', comp='pluck', lead='bassoon', kit='comic', energy=2, tr='drop',
      bpm=116, mood='funny', arc='end', what='Kính hạ xuống: Dot ngồi dậy đếm bạn 39, 40, "Forty-one... forty-two... and..." (nói), mắt díp dần',
      emo='buồn cười, ngái ngủ', why='Nảy lệch phách 116 BPM, bassoon "hô hô" ngái ngủ hát chính (hát lại chủ đề của tập ngay khi kính hạ xuống), tuba nảy theo từng con số (mỗi số một nốt xylophone viết tay, cao dần).')
G.sec('gag · ngủ gật, ngáy, chăn lá', HIT['nod'][0], P_CH2, 'twinkle', 'C', 'song', bass='upright', comp='harp', lead='celesta', kit='tri', energy=2,
      bpm=116, mood='cute', arc='end', what='Dot gục đầu ngủ gật giữa chừng, ngáy "khò"; Spindle thả mình xuống từ mạng nhện góc khe rồi rút lên; Miss Loupe đắp chiếc lá làm chăn',
      emo='đáng yêu, buồn cười', why='Hộp nhạc lấp lánh 116 BPM, celesta chơi motif của tập như bài ru vui (không chậm, không buồn); để chỗ cho tiếng ngáy và tiếng lá.')
G.sec('điệp khúc 2', P_CH2, CTA0, 'doowop', 'G', 'song', bass='upright', comp='piano', lead='mute', kit='doowop', energy=3, tr='pickup',
      bpm=124, mood='happy', arc='end', reprise=True, what='Điệp khúc lần 2: Dot ngủ dưới chăn lá, cả đống phập phồng theo nhịp, Miss Loupe đung đưa, vẫy tay',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet bịt chơi lại giai điệu để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi · vòng lặp', CTA0, DUR, 'gallop', 'G', 'song', bass='bassn', comp='marimba', lead='banjo', kit='toy', energy=2,
      bpm=124, mood='bouncy', arc='end', what='"Can YOU count this pile?" (đọc vào phách), vòng sáng trên ba bạn; chữ móc trở lại; Dot giật mình hất chăn lá: "One, two, three..." như khung đầu',
      emo='háo hức, mời gọi', why='Phi ngựa (nhịp kép) 124 BPM, banjo gảy đếm cùng Dot (nhạc cụ hát chính chưa tập nào dùng với điệu này); hợp âm Rê dẫn về Sol của khung đầu nên vòng lặp liền.')
G.answer(HIT['flop'][1] + .3, HIT['hundreds'] + .05, endm('L05') + .05, HIT['tuck'][1] + .05)   # câu đáp viết tay bên dưới
G.play()
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Ladybug Pile Doo-Wop" (Sol trưởng, doo-wop 12/8: piano ba móc đơn mỗi phách, búng tay 2–4; điệp khúc "Pile up! Nap all winter!" ở trumpet bịt)')

# — Móc: hợp âm Sol ở giây 0 (piano + vibraphone); cú ngả xuống đống: tuba "bừm" + vibraphone rơi xuống; dấu hỏi: xylophone đi lên —
strum(piano, (55, 59, 62, 67), 0., .2, .9); M(vibes(79, .8), 0., .12, .3)
M(tuba(43, .35, 1., -3.), HIT['flop'][1] - .02, .45); seq(vibes, (86, 83, 79, 74), HIT['flop'][1] + .05, .08, .1, .3, d=.5)
seq(xylo, (79, 83, 86, 91), HIT['puzzle'][0] + .05, .07, .12, -.3, d=.2)
# — Kính bật: đàn hạc vuốt lên —
M(T.gliss(67, 91, .45, .26, 'harp'), HIT['zoom'][0], .9)
# — HUNDREDS!: marimba chạy lên nhanh (đếm không xuể) —
seq(marimba, (67, 71, 74, 79, 83, 86, 91), HIT['hundreds'] + .02, .05, .18, .2, ramp=.08)
# — Điệp khúc 1: riser → chũm chọe + timpani; vỗ tay + búng tay phách 2 và 4 ở hai điệp khúc —
M(riser(.4, .9), P_CH1 - .42, .38); M(T.cymbal(1.6, 1., 5200), P_CH1, .22, .1); M(timpani(43, .8, 1.0), P_CH1, .5)
for c0 in (P_CH1, P_CH2):
    for k in (1, 3):
        M(clap(.9), c0 + k * B124, .3, -.2); M(clap(.7), c0 + k * B124 + .012, .18, .25); M(snap(.9), c0 + k * B124 + .006, .16, .3)
# — Gag: mỗi số một nốt xylophone cao dần; gục đầu: bassoon trượt xuống; ngáy: tuba "khò" rất nhỏ; đắp lá: đàn hạc vuốt xuống —
CNT_T = [e['t'] for e in EV if e['type'] == 'count' and e['t'] < 20]
for k, ct in enumerate(CNT_T): M(xylo(79 + (0, 2, 4, 5)[k % 4], .3), ct + .01, .16, .3)
seq(lambda m, d: bassoon(m, d), (55, 52, 48), HIT['nod'][0] + .1, .14, .22, .2, d=.16)
M(T.gliss(91, 67, .4, .2, 'harp'), HIT['tuck'][1] - .1, .7)
# — Chữ móc trở lại: hợp âm Sol nhỏ ở dải cao; nốt dẫn Rê → Sol ở 0,0 —
strum(pluck, (67, 71, 74, 79), HIT['recall'] + .1, .14, .7)
M(bassn(50, .3), DUR - BEAT / 2, .8)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,8 dưới câu theo phách, ≈ 0,5 dưới câu nói của Dot) —
LEVEL = ((0, .95), (L['L01']['t'], .82), (endm('L01'), 1.0), (L['L02']['t'], .82), (HIT['zoom'][0], 1.0), (L['L03']['t'], .8), (HIT['hundreds'], .95),
         (L['L04']['t'], .8), (L['L05']['t'], .85), (endm('L05'), 1.0), (P_GAG + .3, .9), (L['L06']['t'], .42), (end('L06'), .92),   # dưới câu nói của Dot nhạc lùi sâu (≥ 8 dB, qa_musical); lần dựng 3: 7,8 dB
         (HIT['snores'][0], .9), (L['L07']['t'], .85), (L['L08']['t'], .55), (end('L08'), .95), (L['L09']['t'], .3), (end('L09'), .95))   # câu hỏi kết và câu đếm của Dot: nhạc lùi đủ (qa_musical duck), lần dựng 4: 5,6 / 5,5 dB
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_ZOOM, 'high', 'leaf_snow'), ('zoom', P_ZOOM, P_LENS, 'normal', 'leaf_snow'), ('pile', P_LENS, HIT['pull'][0], 'normal', 'leaf_snow'),
          ('cold', HIT['pull'][0], P_CH1, 'calm', 'snow_garden'), ('chorus1', P_CH1, P_GAG, 'peak', 'leaf_snow'), ('count', P_GAG, HIT['nod'][0], 'normal', 'leaf_snow'),
          ('doze', HIT['nod'][0], P_CH2, 'calm', 'leaf_snow'), ('chorus2', P_CH2, CTA0, 'high', 'leaf_snow'), ('cta', CTA0, DUR, 'normal', 'leaf_snow')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 3.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -2., 'normal': 0., 'high': 1., 'peak': 1.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def snore(n, v=1.):                               # ngáy: hít vào rè trầm (dưới 400 Hz, rung 30 Hz) rồi thở ra huýt nhẹ ở dải cao
    d = .55; tt = t_(d); e = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.5
    rasp = lp(noise(d), 380) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 31 * tt))) * e * .8
    exh = np.pad(T.whistle(1900 + 120 * n, 1500, .4, .08), (int(.5 * SR), 0))
    return fade_safe(mixl(rasp, exh)) * v
def yawnfx(d=.45, v=1.):                          # Dot ngáp: còi trượt lên rồi xuống, nhỏ, ở dải cao
    return mixl(T.whistle(900, 1500, d * .45, .1), np.pad(T.whistle(1500, 760, d * .6, .1), (int(d * .42 * SR), 0))) * v
def fwump(v=1.):                                  # chiếc lá đắp xuống: "phụp" mềm + lá khô "sột"
    return mixl(thump(.6, 95) * .5, np.pad(bp(noise(.3), 1800, 6000) * env_exp(.3, .08) * .22, (int(.03 * SR), 0)), T.paper(.2, .3, 4, 3)) * v
def silk(v=1.):                                   # tơ nhện "tưng" + tink lấp lánh
    return mixl(T.whistle(2600, 3400, .22, .07), np.pad(T.tink(.3, 5600), (int(.05 * SR), 0)), np.pad(T.whistle(3400, 2600, .25, .05), (int(.55 * SR), 0))) * v
def breath(n, v=1.):                              # cả đống thở theo nhịp (dưới điệp khúc 2): "xì" rất nhẹ ở dải trên 5 kHz + "bum" trầm 70 Hz
    d = .35; tt = t_(d)
    return fade_safe(hp(noise(d), 5200) * np.sin(np.pi * tt / d) ** 2 * .06 + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 10) * .25) * v
def steps_snow(d, v=1.):                          # bước trên tuyết
    n = max(2, int(d / .17)); return mixl(*[np.pad(T.snowstep(.6, k, True), (int(k * .17 * SR), 0)) for k in range(n)]) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(98), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'flop': lambda e: mixl(T.swish(.35, .22, 3200, 900, False), np.pad(T.boing(150, .55, .45, 2.0, 11.), (int(.3 * SR), 0)), np.pad(thump(.45, 110) * .35, (int(.32 * SR), 0))),
    'bounce': lambda e: mixl(T.wobble(170, .5, .25, 8., .2), np.pad(bp(noise(.3), 2500, 7000) * env_exp(.3, .06) * .15, (int(.02 * SR), 0))),
    'startle': lambda e: mixl(T.boing(260, .3, .32, 2.3, 15.), T.surprise(.35)),
    'jiggle': lambda e: mixl(T.pops(3, .05, 88, .3), np.pad(T.pops(3, .05, 91, .26), (int(.2 * SR), 0))),
    'puzzle': lambda e: mixl(T.boing(300, .3, .2, 2.0, 12.), np.pad(T.blip(86, .25), (int(.1 * SR), 0)), np.pad(T.blip(91, .25), (int(.2 * SR), 0))),
    'steps': lambda e: steps_snow(e.get('d', .7), .9),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'glide': lambda e: T.swish(e.get('d', 1.2), .18, 900, 4200, True, .5, .4),
    'textpop': lambda e: T.textpop(.75, e.get('m', 86)),
    'pull': lambda e: T.swish(e.get('d', .7), .28, 4200, 700, False, .3, .3),
    'gust': lambda e: hp(T.gust(e.get('d', .8), .6 * e.get('v', 1.), e.get('up', True)), 1500),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'tumble': lambda e: mixl(T.plip(1300 + 350 * e.get('n', 0), .45), np.pad(T.boing(320 + 60 * e.get('n', 0), .25, .22, 2.4, 16.), (int(.06 * SR), 0))),
    'zees': lambda e: mixl(*[np.pad(celesta(91 + (0, 3, 7)[k % 3], .6) * .3, (int(k * e.get('step', .35) * SR), 0)) for k in range(e.get('n', 3))]),
    'lensdown': lambda e: T.swish(e.get('d', .45), .3, 4200, 500, False, .4, .3),
    'count': lambda e: mixl(T.blip(84 + 2 * (e.get('n', 0) % 4), .32), T.block(91 + 2 * (e.get('n', 0) % 4), .22)),
    'yawn': lambda e: yawnfx(e.get('d', .45), .9),
    'nod': lambda e: mixl(T.bonk(.3, 70), np.pad(pop(.35) * .25, (int(.03 * SR), 0))),
    'snore': lambda e: snore(e.get('n', 0), .9),
    'silk': lambda e: silk(.8),
    'leaf': lambda e: mixl(T.paper(e.get('d', .6), .4, 5, 8), T.swish(e.get('d', .6), .18, 700, 3000, True, .5, .4)),
    'tuck': lambda e: fwump(.9),
    'breaths': lambda e: mixl(*[np.pad(breath(k, .9), (int(k * e.get('step', .97) * SR), 0)) for k in range(e.get('n', 4))]),
    'glow': lambda e: mixl(T.tink(.3, 4600 + 400 * e.get('n', 0)), np.pad(T.sparkle(.3, .12, 96, 106, 3, e.get('n', 0), 'up'), (int(.03 * SR), 0))),
    'recall': lambda e: mixl(SFX['titlepop'](e), SFX['wordpop']({'n': 0}), np.pad(SFX['wordpop']({'n': 1}), (int(.12 * SR), 0))),
    'wake': lambda e: mixl(T.surprise(.35), T.boing(300, .3, .28, 2.4, 16.), np.pad(T.swish(.45, .22, 800, 4200, True), (int(.08 * SR), 0))),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'zoom': .3, 'titlepop': .3, 'chorus': .3, 'textpop': .25, 'zees': .4, 'silk': .35, 'glow': .35, 'recall': .25}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e) * (.7 if e['type'] in ('flop', 'bounce', 'startle', 'jiggle') else 1.)   # dưới câu móc: nhỏ lại (lời rõ ≥ 10 dB)
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35


# ---------- vòng lặp: phần dư sau 24 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- Lớp 4 – nền theo bối cảnh: sát đống lá dưới tuyết (leaf_snow: lá khô xào xạc, tuyết lách tách), vườn tuyết khi gió thổi (snow_garden) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=19)[:len(amb)]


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
    if Ln['who'] == 'dot': y = lp(y, 8500, 4)            # giọng nâng cao độ (Dot) có tiếng rít ~9,5 kHz; chỉ lọc Dot: giọng Miss Loupe giữ đủ dải như SHORT-015
    y = T.tplimit(y, 10 ** (-3.5 / 20))                    # chặn đỉnh nhọn lẻ trước khi cộng (bài học SHORT-007)
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −2 dB … cao trào +1,5 dB)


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
tunem = np.zeros(len(ve)); otherm = np.zeros(len(ve))
for l in LINES:
    if l.get('tune'): tunem[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
    if l['who'] != 'loupe': otherm[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
ve_m = ve * (1 - .25 * uniform_filter1d(tunem, int(.2 * SR)))
mid_m = (.66 - .21 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)            # 12 dB: câu móc nằm trên cú ngả xuống đống (boing, bịch) — lần dựng 1 lời rõ 10,9 dB
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Dot (không cho Miss Loupe: giọng cô khô như SHORT-015)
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
