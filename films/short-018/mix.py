"""Âm thanh của SHORT-018 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Snowflake Two-Step" (Son trưởng; zydeco two-step là điệu riêng của tập: accordion nảy phách lẻ, ván giặt cạo móc kép). Lớp nhịp theo
  cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True +
  G.theme (chủ đề của tập = điệp khúc "Six icy arms, not six legs!"). Không ai hát (§8.3): giai điệu điệp khúc do trumpet chơi dưới câu.
- Viết riêng ở đây (không sửa file chung): chuông "bzzt" của Albie (sóng vuông rè), tiếng cánh băng co lại khi tan (chuông pha lê đi xuống),
  giọt nước trượt "bloop", "tách" lên má.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền snow_garden), EMO_DB, ambience.beds, out/scenes.json.
Không dùng mẫu âm thanh của bên thứ ba. Phim phát vòng lặp: nốt Rê (bậc năm) ở cuối dẫn về hợp âm Son ở 0,0; đuôi tiếng sau 24 s gấp về đầu phim."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, thump, pop, compress, add
from band import mf, pluck, marimba, bassn, celesta, harp, trumpet, trombone, tuba, xylo, kazoo, accordion, triangle, timpani, riser, clap, tada, vibes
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
P_COUNT, P_ICE, P_CH1, P_CH2, P_CTA = [p['t0'] for p in TL['song']['parts']][1:]
CNT_END = round(end('L02') + .06, 2)                      # cảnh đếm kết thúc ngay sau câu đếm (BZZT không có câu theo phách)
GAG0 = HIT['tiltUp'][0]


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))

AVOID = [(0, .3), (end('L01'), L['L02']['t']), (HIT['buzz'] - .05, L['L03']['t']), (end('L03'), L['L04']['t']), (HIT['push2'][0] - .05, HIT['push2'][1]),
         (end('L05'), GAG0 + .1), (HIT['sun'] - .05, HIT['sun'] + .8), (HIT['plip'] - .05, HIT['plip'] + .3), (end('L06'), L['L07']['t']),
         (end('L08'), DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=18, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "Six i-cy ARMS, not six LEGS" — Rê Rê Si Son, Mi Mi Rê (móc đơn: 0 1 2 3 · nghỉ · 6 7 8)
G.theme([7, 7, 4, 12, 9, 9, 7], [0, 1, 2, 3, 6, 7, 8], every=10., first=False)
G.sec('móc · bông tuyết trên kính', 0, P_COUNT, 'zydeco', 'G', 'song', bass='bassn', comp='pluck', lead='accordion', kit='rub', energy=2, cue=False,
      bpm=120, mood='bouncy', arc='open', what='Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?" (đọc vào phách); cô giật mình nảy lùi; Dot ló lên ở vành kính',
      emo='tò mò, bất ngờ', why='Điệu riêng của tập: zydeco two-step (accordion nảy phách lẻ, ván giặt cạo móc kép, bass gốc – năm): một điệu mùa đông vui, "lạo xạo" như tuyết; '
      'accordion là giọng của bài, ukulele chặn hợp âm.')
G.sec('Dot đếm sáu cánh', P_COUNT, CNT_END, 'hop', 'G', 'song', bass='upright', comp='pizz', lead='marimba', kit='toy', energy=2,
      bpm=128, mood='bouncy', arc='build', what='Máy đẩy vào kính; Dot giơ chân chỉ từng cánh: "One, two, three, four, five, six!", mỗi số một cánh sáng vàng, số 1…6 bật quanh vành kính',
      emo='háo hức, đếm', why='Nảy lệch phách 128 BPM (phần B của bài): pizzicato nảy theo từng số, marimba đáp; mỗi số Dot đọc là một phách, nốt đi lên như bậc thang.')
G.sec('BZZT! Albie', CNT_END, P_ICE, 'polka', 'G', 'G D', bass='tuba', comp='piano', lead='horn', kit='comic', energy=2, tr='drop',
      bpm=116, mood='funny', arc='build', what='Máy lùi ra: Albie nhảy hai bước vào, trang giấy bấm "chuông" BZZT!: "BZZT! Not a bug!"; dấu X cạnh kính',
      emo='buồn cười, dứt khoát', why='Polka hài 116 BPM: tuba "um-pa", piano chặn; kèn đồ chơi "toe toe" như chuông của Albie hoá nhạc, kazoo "vè vè" đáp sau câu cửa miệng (viết tay); dưới giọng trầm của Albie lớp nhịp tự bỏ bass. (polka + kazoo đã có ở 3 tập khác.)')
G.sec('kính · ICE!', P_ICE, P_CH1, 'twinkle', 'G', 'song', bass='upright', arp='celesta', lead='pianohi', kit='tri', energy=2, tr='gliss',
      bpm=112, mood='magic', arc='build', what='Đẩy vào kính, mặt kính tối lại; độ phóng 1 → 1,5: lưới lục giác của băng lấp lánh ở tâm, chữ ICE!; "It\'s a tiny ice crystal!" (đọc vào phách)',
      emo='kỳ diệu, vỡ lẽ', why='Hộp nhạc lấp lánh 112 BPM (vẫn tươi): celesta rải như tinh thể, piano ở dải cao hát như những mảnh băng, triangle ở phách đầu; cảnh êm nhất của phim. (hộp nhạc + glockenspiel đã có ở 3 tập khác.)')
G.sec('điệp khúc 1', P_CH1, GAG0, 'zydeco', 'G', 'song', bass='bassn', comp='accordion', lead='trumpet', kit='rub', energy=3, tr='riser',
      bpm=120, mood='happy', arc='peak', what='Lùi ra hai người: sáu cánh băng nháy nối nhau ở "Six icy arms", Dot nhảy lên giơ sáu chân ở "not six legs"; điệp khúc lần 1',
      emo='vui, đọc theo', why='Cao trào: zydeco 120 BPM với accordion đệm đầy, trumpet chơi giai điệu điệp khúc dưới câu (leo lên Son cao ở "ARMS", xuống Rê ở "LEGS"); vỗ tay phách 2 và 4.')
G.sec('nắng · tan chảy', GAG0, P_CH2, 'sunny', 'G', 'C G', bass='tuba', comp='pluck', lead='trombone', kit='clap', energy=2, tr='drop',
      bpm=110, mood='funny', arc='end', what='Ngẩng lên trời: mây trôi, nắng bừng (Spindle ló xuống ở mạng nhện); sáu cánh co lại từng cánh, giọt nước trượt xuống, "tách" lên má Miss Loupe; Dot: "Now... zero arms!"',
      emo='bất ngờ, buồn cười', why='Ukulele nắng 110 BPM khi mặt trời ló ra; trombone trượt "wah" xuống theo từng cánh tan (nhạc cũng "chảy"); tuba nảy nhẹ dưới câu của Dot.')
G.sec('điệp khúc 2', P_CH2, P_CTA, 'zydeco', 'G', 'song', bass='bassn', comp='accordion', lead='trumpet', kit='rub', energy=3, tr='pickup',
      bpm=120, mood='happy', arc='end', reprise=True, what='Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie, Dot nhảy lên Albie giơ sáu chân; điệp khúc lần 2',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi · vòng lặp', P_CTA, DUR, 'skip', 'G', 'song', bass='bassn', comp='marimba', lead='vibes', kit='toy', energy=2,
      bpm=120, mood='playful', arc='end', what='"Can YOU count its arms?" (đọc vào phách): Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu',
      emo='háo hức, mời gọi', why='Shuffle nhảy chân sáo 120 BPM, vibraphone nhẹ như bông tuyết rơi; nốt Rê cuối dẫn về hợp âm Son của khung đầu nên vòng lặp liền.')
G.answer(end('L01') + .04, end('L03') + .03, HIT['sun'] + .05, end('L06') + .02, end('L08') + .05)   # câu đáp viết tay bên dưới
G.play()
G.motif(HIT['melt'][1] + .45, 'celesta', .7)                          # giai điệu đặc trưng ở khoảng trống của gag (giọt nước vừa trượt)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Snowflake Two-Step" (Son trưởng, zydeco two-step: accordion + ván giặt; điệp khúc "Six icy arms, not six legs!" ở trumpet)')

# — Móc: hợp âm Son ở giây 0 (accordion + bass); sau câu hỏi accordion chạy lên —
M(bassn(43, .5), 0., 1.0); strum(accordion, (67, 71, 74), 0., .2, .55)
seq(lambda m, d: accordion(m, d), (74, 76, 78, 79), end('L01') + .04, .07, .3, .2, d=.14)
# — Dot đếm xong: marimba chạy lên lấp lánh —
seq(marimba, (79, 83, 86, 91), L['L02']['t'] + 2.35, .06, .32, .2)
# — Albie: kazoo "vè vè" ngay sau câu cửa miệng —
seq(lambda m, d: kazoo(m, d), (67, 74), end('L03') + .03, .12, .3, -.2, d=.1)
# — Đẩy vào băng: đàn hạc vuốt lên; lưới lục giác: celesta rải cao (ngoài dải giọng) —
M(T.gliss(74, 98, .45, .26, 'harp'), HIT['push2'][0], .9)
seq(lambda m, d: celesta(m, d), (91, 95, 98, 103), HIT['hex'][0] + .05, .16, .16, .3, d=.6)
# — Điệp khúc 1: riser → chũm chọe mềm + timpani mở cao trào; vỗ tay phách 2 và 4 dưới hai lần điệp khúc —
M(riser(.4, .9), P_CH1 - .42, .4); M(T.cymbal(1.6, 1., 5200), P_CH1, .22, .1); M(timpani(43, .8, 1.0), P_CH1 + .02, .5)
for c0 in (P_CH1, P_CH2):
    for k in (1, 3, 5):
        M(clap(.9), c0 + k * BEAT, .28, -.2); M(clap(.7), c0 + k * BEAT + .012, .16, .25)
# — Gag: nắng bừng ("ta-da" ấm, stereo, cộng thẳng vào bus nhạc); mỗi cánh tan: trombone trượt xuống; Dot nói xong: trumpet đi xuống —
_td = tada(67, .6); s0 = int(HIT['sun'] * SR); mus[s0:s0 + len(_td)] += _td[:len(mus) - s0] * .45
for k in range(6):
    tm = HIT['melt'][0] + k * .16
    M(trombone(62 - k, .14, 1., -1.), tm + .02, .16, -.1)
seq(lambda m, d: trumpet(m, d), (74, 71, 67), end('L06') + .02, .1, .2, .1, d=.14)
# — Điệp khúc 2: riser nhẹ khi tuyết lại rơi —
M(riser(.4, .7), P_CH2 - .42, .3); M(T.cymbal(1.4, .8, 5600), P_CH2, .16, -.1)
# — Câu hỏi kết xong: vibraphone đi xuống theo bông tuyết rơi; nốt Rê dẫn về Son ở 0,0 —
seq(lambda m, d: vibes(m, d), (91, 86, 83, 79), end('L08') + .05, .16, .22, .2, d=.5)
M(bassn(50, .3), DUR - BEAT / 2, .9)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời —
LEVEL = ((0, .95), (.25, .82), (end('L01'), 1.0), (L['L02']['t'], .82), (end('L02'), 1.0), (L['L03']['t'], .5), (end('L03'), 1.0),
         (L['L04']['t'], .8), (end('L04'), 1.0), (L['L05']['t'], .85), (endm('L05'), 1.0), (L['L06']['t'], .55), (end('L06'), 1.0),
         (L['L07']['t'], .85), (L['L08']['t'], .78), (end('L08'), 1.0))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, P_COUNT, 'high', 'snow_garden'), ('count', P_COUNT, CNT_END, 'normal', 'snow_garden'), ('bzzt', CNT_END, P_ICE, 'high', 'snow_garden'),
          ('ice', P_ICE, P_CH1, 'calm', 'snow_garden'), ('chorus1', P_CH1, GAG0, 'peak', 'snow_garden'), ('melt', GAG0, P_CH2, 'normal', 'snow_garden'),
          ('chorus2', P_CH2, P_CTA, 'high', 'snow_garden'), ('cta', P_CTA, DUR, 'normal', 'snow_garden')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 3.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -2., 'normal': 0., 'high': 1., 'peak': 1.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def atk(x, a=.0015): n = min(len(x), max(1, int(a * SR))); x = x.copy(); x[:n] *= np.linspace(0, 1, n); return x   # (pitfall) mọi tiếng có fade vào 1,5 ms
def buzzer(d=.3, v=1.):                          # chuông "bzzt" của Albie: sóng vuông 118 Hz + quãng tám, rè (AM 32 Hz), dải giữa
    tt = t_(d); f = 118
    x = np.sign(np.sin(2 * np.pi * f * tt)) * .5 + np.sign(np.sin(2 * np.pi * 2 * f * tt + .3)) * .25
    x = bp(x * (.65 + .35 * np.sign(np.sin(2 * np.pi * 32 * tt))), 180, 3200)
    e = np.minimum(1, tt / .006) * np.minimum(1, (d - tt) / .03)
    return fade_safe(x * e) * .42 * v
def crystal(m, v=1.):                            # cánh băng co lại: chuông pha lê ngắn ở dải cao
    return fade_safe(mixl(T._ting(mf(m), .32, .5), hp(noise(.05), 6000) * env_exp(.05, .01) * .15)) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(97), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'land': lambda e: mixl(T._ting(mf(100), .55, .55), np.pad(T.tink(.35, 5200), (int(.03 * SR), 0)), T.sparkle(.45, .18, 96, 106, 5, 2, 'up')),
    'startle': lambda e: mixl(T.boing(260, .3, .32, 2.3, 15.), T.surprise(.35)),
    'dotpop': lambda e: mixl(T.bubble(900, .55, .08, 2.4), np.pad(pop(.5) * .4, (int(.01 * SR), 0))),
    'push': lambda e: T.swish(e.get('d', .45), .3 * e.get('v', 1.), 600, 4200, True),
    'pull': lambda e: T.swish(e.get('d', .45), .25 * e.get('v', 1.), 500, 3600, False),
    'count': lambda e: mixl(T.blip((86, 88, 90, 91, 93, 95)[e.get('n', 0) % 6], .32), np.pad(T.tink(.15, 4400 + 250 * e.get('n', 0)), (int(.01 * SR), 0))),
    'allglow': lambda e: T.sparkle(.6, .35, 91, 105, 7, 3, 'up'),
    'hop': lambda e: mixl(T.boing(240, .3, .3 * e.get('v', 1.), 2.2, 15.), T.snowstep(.35, 1, True)),
    'buzzer': lambda e: buzzer(.3, 1.),
    'xmark': lambda e: mixl(T.bonk(.45, 80), T.blip(76, .2)),
    'magnify': lambda e: T.swell(e.get('d', .6), .3, 80, 100),
    'hex': lambda e: T.sparkle(min(1.2, e.get('d', 1.2)), .18, 96, 108, 12, 5, 'up'),
    'textpop': lambda e: T.textpop(.7, e.get('m', 88)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'legs': lambda e: T.scurry(.45, .35 * e.get('v', 1.), 94),
    'tilt': lambda e: T.swish(e.get('d', .5), .26 * e.get('v', 1.), 700, 4500, True),
    'spindle': lambda e: mixl(T.zip_(.16, 2600, 1900, .12), np.pad(T.zip_(.16, 1900, 2800, .12), (int((e.get('d', .85) - .2) * SR), 0))),
    'cloud': lambda e: T.gust(e.get('d', .55), .3, True),
    'sun': lambda e: mixl(T.swell(.7, .35, 79, 98), np.pad(T.sparkle(.6, .25, 93, 106, 7, 4, 'up'), (int(.12 * SR), 0))),
    'melt': lambda e: crystal((100, 98, 96, 95, 93, 91)[e.get('n', 0) % 6], .5),
    'slide': lambda e: mixl(T.whistle(1300, 520, e.get('d', .5), .06), T.bubble(700, .3, .14, .45)),
    'plip': lambda e: mixl(T.plip(1100, .8), np.pad(T.splat(.25, 2), (int(.01 * SR), 0))),
    'giggle': lambda e: T.giggle(4, .45, 84),
    'snow': lambda e: T.sparkle(1.2, .22, 93, 105, 8, 9, 'down'),
    'cover': lambda e: T.tink(.32, 4800 + 300 * e.get('n', 0)),
    'dotjump': lambda e: T.boing(300, .35, .3, 2.4, 16.),
    'fall': lambda e: mixl(T.whistle(2100, 1500, min(1.2, e.get('d', 1.6) * .6), .04), np.pad(T.tink(.2, 5600), (int((e.get('d', 1.6) - .05) * SR), 0))),
    'recall': lambda e: mixl(T.bubble(1600, .3, .06, 2.4), np.pad(T.boing(260, .3, .2, 2.4, 16.), (int(.1 * SR), 0))),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'land': .4, 'titlepop': .3, 'allglow': .35, 'magnify': .3, 'hex': .35, 'textpop': .25, 'chorus': .3, 'sun': .4, 'melt': .35, 'snow': .4, 'cover': .35, 'fall': .3}
snd = np.zeros(NW)
for e in EV:
    x = atk(SFX[e['type']](e)); add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau 24 s cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền: vườn tuyết (gió lạnh có cơn, chim mùa đông xa, tuyết lách tách, né lời) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=18)[:len(amb)]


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
VOX_TRIM = {}
for Ln in LINES:
    y = VY[Ln['id']] * 10 ** (float(np.clip(MED[Ln['who']] - LV[Ln['id']], -6, 6)) / 20)
    sg = Ln.get('tune') or {}; y = y * 10 ** ((EMO_DB.get(Ln.get('emo'), 0.) + (CHORUS_DB if sg.get('chorus') else 0.) + VOX_TRIM.get(Ln['id'], 0.)) / 20)
    if Ln['who'] == 'dot': y = lp(y, 8500, 4)                    # (pitfall) giọng nâng cao độ của Dot rít ~9,5 kHz: chỉ lọc Dot
    y = T.tplimit(y, 10 ** (-3.5 / 20))                           # (pitfall) chặn một đỉnh nhọn lẻ để bước chuẩn hoá chung không hạ cả giọng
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
tunem = np.zeros(len(ve)); otherm = np.zeros(len(ve))
for l in LINES:
    if l.get('tune'): tunem[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
    if l['who'] != 'loupe': otherm[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
ve_m = ve * (1 - .25 * uniform_filter1d(tunem, int(.2 * SR)))
mid_m = (.66 - .21 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 11.)
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Albie và Dot (không cho Miss Loupe: giọng cô khô như SHORT-015)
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
