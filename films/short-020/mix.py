"""Âm thanh của SHORT-020 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Eight-Leg Tarantella" (Sol trưởng). Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng
  chords='song' và BPM của phần bài hát) + accomp=True (dưới lời vẫn đủ đệm và bè phụ ở dải cao, đổi cảnh nghe ra) + G.theme (chủ đề
  của tập = giai điệu điệp khúc "Eight legs, two parts? Not a bug!"). Điệu riêng của tập: 'tarantella' (6/8, lục lạc, đàn gảy chặn hai móc sau mỗi phách).
- Không ai hát (QUALITY.md §8.3): câu theo phách là câu nói; giọng Miss Loupe khô như SHORT-015 (không vang, không lọc); lọc 8,5 kHz chỉ cho Dot.
- Nhạc lùi dưới giọng: duck theo đường bao giọng (dưới câu theo phách lùi ít hơn), speech_guard giữ lời rõ ≥ 11 dB; master −14 LUFS.
Mọi âm thanh tổng hợp bằng code (_shared/audio/band.py, toon.py, core/audio/sfx.py); không dùng mẫu của bên thứ ba."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, pop, click, thump, compress, add
from band import mf, pluck, marimba, bassn, kick, riser, glide, sting, pizz, xylo, celesta, harp, vibes, upright, piano, banjo
from band import timpani, trumpet, trombone, tada, triangle, accordion, tuba, clap, tamb, kazoo, bassoon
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
endm = lambda i: L[i]['t'] + max(n['t'] + n['d'] for n in L[i]['tune']['notes']) + .1 if L[i].get('tune') else end(i)   # hết đoạn nhạc của câu theo phách
def speaking(t, pad_=.05): return any(l['t'] - pad_ <= t < l['t'] + l['dur'] + pad_ for l in LINES)
def mixl(*xs): n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
PT = {p['t0']: p for p in TL['song']['parts']}
P_LEGS, P_BODY, P_CH1, P_EYES, P_ALB, P_CH2 = sorted(PT)[1:]
S0, S1 = HIT['sting']
T_SIX = L['L04']['t'] - .1                                    # cảnh "6 và 8" bắt đầu ngay trước câu L04
T_BLINK = L['L08']['t'] - .1


# ---------- nhạc: bảng cảnh (Sound Design Plan) theo bài hát ----------
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step, g=1., pan=0., d=None):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step, g, pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
glock = lambda m, d=.6: T._ting(mf(m), d, 1.) * .5
# vùng giai điệu của lớp nhịp nhường chỗ cho điểm nhấn viết tay
AVOID = [(0, .35), (S0 - .05, S1 + .05), (HIT['snap1'] - .05, HIT['stamp1'] + .1), (HIT['snap2'] - .05, HIT['stamp2'] + .1), (HIT['snap3'] - .05, HIT['zoomOut'][1] + .1),
         (HIT['bzzt'] - .05, HIT['bzzt'] + .5), (HIT['spit'] - .05, HIT['splat'] + .35), (DUR - 1.0, DUR)]
G = Groove(M, BEAT, LINES, meter=4, seed=20, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): giai điệu điệp khúc "EIGHT legs, TWO parts? NOT a BUG!" — rê rê đô la si la sol (bậc 5 5 4 2 3 2 1 của Sol trưởng)
G.theme([7, 7, 5, 2, 4, 2, 0], [0, 1, 3, 4, 6, 7, 8], every=14., first=False)
G.sec('móc · Spindle lộn ngược trước kính', 0, S0, 'tarantella', 'G', 'song', bass='bassn', comp='banjo', lead='accordion', kit='tamb', energy=2, cue=False,
      bpm=120, mood='playful', arc='open', what='Spindle thả mình lộn ngược trên sợi tơ trước kính: "Is a spider a bug?" (nói); Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay một vòng chỉ vào Albie',
      emo='bất ngờ, tò mò', why='Điệu riêng của tập: tarantella 6/8 (tên điệu và tên "tarantula" cùng gốc thành phố Taranto), lục lạc rung từng móc đơn, banjo chặn như mandolin, accordion hát chính: "nhện đến chơi" ngay giây đầu.')
G.mark('logo · nhạc hiệu 0,8 s', S0, S1, 'jingle', 'G', 'horn marimba bell', 3, mood='epic', arc='open', what='Máy lao vào mặt kính, logo bật lên',
       emo='háo hức', why='Nhạc hiệu của kênh (cố ý giống mọi tập), rút còn 0,8 s.')
G.sec('Dot đếm tám chân', S1, T_SIX, 'skip', 'G', 'song', bass='pizzbass', comp='pluck', lead='xylo', kit='wood', energy=2,
      bpm=126, mood='bouncy', arc='build', what='"Let\'s zoom in!" (nói theo phách): Spindle đứng xoè tám chân trên bàn; Dot nhảy dọc từng chân, đếm "One, two… eight legs!", mỗi chân sáng một số',
      emo='hào hứng, đếm theo', why='Shuffle nhảy chân sáo 126 BPM, xylophone gỗ gõ như từng bước nhảy của Dot; mỗi số một nốt xylophone viết tay leo lên theo thang.')
G.sec('6 chân và 8 chân', T_SIX, P_BODY, 'hop', 'G', 'song', bass='bassn', comp='pianohi', lead='marimba', kit='comic', energy=2,
      bpm=126, mood='funny', arc='build', what='"Bugs have six legs. Spiders have eight!" (sing-talk): Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8)',
      emo='buồn cười, so sánh', why='Nảy lệch phách 126 BPM, marimba và mõ hai cao độ cho màn khoe chân: sáu bên này, tám bên kia.')
G.sec('ba phần thân, hai phần thân', P_BODY, P_CH1, 'stride', 'G', 'song', bass='upright', comp='piano', lead='reed', kit='rim', energy=2,
      bpm=116, mood='cute', arc='build', what='Kính đặt Dot và Spindle cạnh nhau: số 1-2-3 bật trên thân Dot, số 1-2 trên thân Spindle; "Bugs have three body parts. Spiders have two!" (sing-talk)',
      emo='tò mò, rõ ràng', why='Ragtime nhẹ 116 BPM: piano "oom-pah" đếm phách như đếm phần thân, clarinet đồ chơi hát chính; chậm hơn cảnh trước để lời giải thích rõ.')
G.sec('điệp khúc 1', P_CH1, P_EYES, 'tarantella', 'G', 'song', bass='bassn', comp='banjo', lead='flute', arp='glock', kit='tamb', energy=3, tr='pickup',
      bpm=124, mood='happy', arc='build', what='Về bàn: cả nhóm nhún theo tarantella; "Eight legs, two parts? Not a bug!" (điệp khúc nói theo phách), ô 1, 2 nảy theo lời, ô 3 còn "?"',
      emo='vui, đọc theo', why='Tarantella 124 BPM (điệu riêng), sáo chơi giai điệu điệp khúc dưới câu nói để trẻ đọc theo; vỗ tay phách 2 và 4.')
G.sec('tám mắt · tám Miss Loupe', P_EYES, T_BLINK, 'float', 'G', 'song', bass='upright', comp='vibes', lead='celesta', kit='rim', energy=2,
      bpm=112, mood='magic', arc='build', what='Spindle thả xuống trước kính lớn: cận mặt tám mắt; mỗi mắt bật lên một Miss Loupe tí hon; "Wow! Eight of me!" (half-sing)',
      emo='kỳ diệu, ngạc nhiên', why='Rải lơ lửng 112 BPM, celesta hát chính và vibraphone đệm như ánh sáng phản chiếu trong tám mắt bóng; celesta viết tay bật theo từng hình phản chiếu.')
G.sec('tám mắt chớp lần lượt', T_BLINK, HIT['zoomIn'][0], 'twinkle', 'G', 'song', bass='pizzbass', comp='harp', lead='toypiano', kit='tri', energy=2,
      bpm=112, mood='cute', arc='build', what='"Many spiders have eight eyes!" (half-sing): Spindle chớp từng mắt một, kính lia dọc hàng mắt',
      emo='dễ thương, vui', why='Hộp nhạc lấp lánh 112 BPM, piano đồ chơi hát chính, đàn hạc đệm: mỗi cái chớp mắt một tiếng "ting" nhỏ.')
G.sec('sổ · "BZZT! Not a bug!"', HIT['zoomIn'][0], HIT['flip'][1], 'tarantella', 'G', 'C D7 G G', bass='tuba', comp='pluck', lead='trumpet', kit='tamb', energy=3, tr='riser',
      bpm=132, mood='epic', arc='peak', what='Chụp → match cut qua sticker → trang sổ: ba sticker; Spindle thả xuống trang, Albie gõ đếm chân, "BZZT! Not a bug!": trang bật, Spindle vọt lên như yo-yo',
      emo='cao trào, buồn cười', why='Cảnh sổ phối theo điệu riêng của tập: tarantella 132 BPM (nhanh nhất phim), tuba "oom-pa", trumpet hát chính và lục lạc dồn dập (khác móc: accordion); còi "bzzt" và kèn trombone hài đúng chữ BZZT.')
G.sec('gag · sticker bằng tơ', HIT['flip'][1], HIT['spit'], 'polka', 'G', 'G C D7 G', bass='tuba', comp='pluck', lead='bassoon', kit='comic', energy=2,
      bpm=120, mood='funny', arc='end', what='Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp "Gulp!", nhai',
      emo='tinh nghịch, hồi hộp vui', why='Polka 120 BPM, bassoon hát chính kiểu rón rén hoạt hình nhưng giọng trưởng; ukulele chặn nhẹ cho từng bước nhón chân.')
G.mark('khựng · "PTOO!"', HIT['spit'], HIT['splat'] + .15, 'break', 'G', 'vibes', 2, mood='funny', arc='end',
       what='Albie nhổ "PTOO!": sticker bay vèo, dính bẹp lên mặt kính của Miss Loupe', emo='bất ngờ buồn cười', why='Khựng hài 0,65 s (còn vibraphone run run, không im hẳn), còi trượt theo đường bay, "splat" khi dính.')
G.sec('"Is it my turn yet?" — "Nope!"', HIT['splat'] + .15, HIT['swing'][0], 'bounce', 'G', 'C G D7 G', bass='bassn', comp='accordion', lead='kazoo', kit='clap', energy=2,
      bpm=116, mood='funny', arc='end', what='Spindle hy vọng: "Is it my turn yet?" (nói); Miss Loupe bóc sticker ra: "Nope!" (nói), dấu X; Spindle cười khúc khích, ôm sticker',
      emo='buồn cười, đáng yêu', why='Pop nảy 116 BPM, kazoo hát chính kiểu hoạt hình cho câu cửa miệng của Spindle và chữ "Nope!" của cả tập; trombone "wah-wah" sau "Nope!".')
G.sec('Spindle đu tơ', HIT['swing'][0], P_CH2, 'quest', 'G', 'G D7', bass='pizzbass', comp='pianohi', lead='strings', kit='bongo', energy=2, tr='riser',
      bpm=126, mood='magic', arc='end', what='Spindle bắn tơ lên, đu một vòng như con lắc rồi đáp giữa nhóm', emo='phấn khởi', why='Phiêu lưu nước kiệu 126 BPM, dàn dây spiccato hát chính như một cú đu ngoạn mục, dẫn vào điệp khúc cuối.')
G.sec('điệp khúc 2', P_CH2, L['L13']['t'] - .05, 'tarantella', 'G', 'song', bass='bassn', comp='banjo', lead='flute', arp='glock', kit='tamb', energy=3, tr='pickup',
      bpm=124, mood='happy', arc='end', reprise=True, what='Điệp khúc lần 2: cả nhóm nhảy, ba sticker bật lên trên đầu theo từng từ khoá',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise) để trẻ nhận ra và đọc theo.')
G.sec('CTA · vòng lặp', L['L13']['t'] - .05, DUR, 'sunny', 'G', 'C D7', bass='bassn', comp='banjo', lead='steel', kit='toy', energy=2,
      bpm=120, mood='happy', arc='end', what='"Spider legs, six or eight?" (nói): Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu)',
      emo='mời gọi, vui', why='Ukulele nắng 120 BPM (lưới của phim, nối vòng lặp), trống thép hát chính tròn và ấm, banjo chặn như ở móc; Rê bảy dẫn về Sol của khung đầu.')
G.answer(HIT['eightUp'] + .6, HIT['stamp3'] + .05, L['L11']['t'] + .9)   # câu đáp viết tay bên dưới
G.play()
G.motif(HIT['zoomOut'][1] + .05, 'celesta', 1.0, .1)          # giai điệu đặc trưng (câu mở điệp khúc) lúc trang sổ hiện ra
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Eight-Leg Tarantella" (Sol trưởng; tarantella 6/8: lục lạc, banjo chặn, accordion; điệp khúc "Eight legs, two parts? Not a bug!")')

# — Móc: hợp âm Sol ở giây 0 (banjo + lục lạc), sợi tơ "boing" —
strum(banjo, (55, 59, 62, 67), 0., .32, .5, .01); M(tamb(.6), .0, .3, .2)
# — Nhạc hiệu 0,8 s ở cú lao vào kính —
_x = sting(1., root=67); _s = int(S0 * SR); mus[_s:_s + len(_x)] += _x * .9
# — Dot đếm: mỗi số một nốt xylophone leo lên thang Sol trưởng (đếm cùng nhạc) —
DC = [e['t'] for e in EV if e['type'] == 'count' and e.get('run') == 'dotcount']
for i, t0 in enumerate(DC): M(xylo((79, 81, 83, 84, 86, 88, 90, 91)[i], .25), t0 + .02, .16, -.4 + .1 * i)
# — "8 LEGS!" / "6 vs 8": kèn chặn nhỏ —
strum(trumpet, (67, 71, 74), DC[-1] + .5, .16, .18)
# — Ba phần thân, hai phần thân: marimba gõ đúng từng số —
for e in EV:
    if e['type'] == 'partpop': M(marimba((76, 79, 83, 79, 83)[e['n']], .3), e['t'] + .01, .2, -.3 if e['n'] < 3 else .3)
# — Tám hình phản chiếu: celesta rải lên —
EP = [e['t'] for e in EV if e['type'] == 'eyepop']
for i, t0 in enumerate(EP): M(celesta((79, 83, 86, 91, 95, 98, 91, 95)[i], .4), t0 + .01, .1, -.35 + .1 * i)
# — Sổ: "BZZT!": trombone "wah-wah" hài + timpani; Spindle vọt lên: còi trượt —
for k, (m, d_) in enumerate(((50, .16), (47, .4))): M(trombone(m, d_, bend=-1.5 if k else 0), HIT['bzzt'] + .55 + k * .2, .3, .2)
M(timpani(43, 1., 1.), HIT['bzzt'], .45)
_x = tada(67, 1.); _s = int((HIT['stamp3'] + .14) * SR); mus[_s:_s + len(_x)] += _x[:len(mus) - _s] * .38   # lệch 0,14 s sau tiếng dán: cộp + ding + ta-da cùng lúc làm AAC 256k vọt đỉnh +2,1 dBTP (lượt 4)
# — Gag: khựng có vibraphone run run; "Nope!": trombone hài —
for k in range(6): M(vibes(74 if k % 2 else 71, .14), HIT['spit'] + .05 + k * .1, .05, .1)
nt = L['L11']['t'] + L['L11']['dur'] + .05
for k, (m, d_) in enumerate(((55, .16), (52, .34))): M(trombone(m, d_), nt + k * .2, .28, .2)
B124 = 60 / 124
for c0 in (P_CH1, P_CH2):                                                                                           # điệp khúc: vỗ tay phách 2 và 4, trẻ vỗ theo
    for k in (1, 3, 5):
        M(clap(.9), c0 + k * B124, .3, -.2); M(clap(.7), c0 + k * B124 + .012, .18, .25)
# — Chữ móc trở lại: hợp âm Sol nhỏ ở dải cao; nốt dẫn Rê → Sol ở 0,0 —
strum(pluck, (67, 71, 74, 79), HIT['recall'], .16, .7)
M(bassn(38, .3), DUR - .25, .9)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời; dưới câu theo phách ≈ 0,8, dưới câu nói ≈ 0,7 —
LEVEL = ((0, .9), (L['L01']['t'], .8), (end('L01'), .95), (S0, 1.0), (L['L02']['t'], .82), (endm('L02'), .95), (L['L03']['t'], .8), (end('L03'), 1.0),
         (L['L04']['t'], .8), (endm('L04'), 1.0), (L['L05']['t'], .8), (endm('L05'), 1.0), (L['L06']['t'], .85), (endm('L06'), .78),
         (L['L07']['t'], .82), (end('L07'), 1.0), (L['L08']['t'], .8), (endm('L08'), 1.0), (HIT['zoomOut'][1], .64), (L['L09']['t'], .74), (end('L09'), .85),
         (HIT['flip'][1], .98), (L['L14']['t'], .78), (end('L14'), .98), (L['L10']['t'], .78), (end('L10'), .95), (L['L11']['t'], .78), (end('L11'), 1.0), (L['L12']['t'], .85), (endm('L12'), .9),
         (L['L13']['t'], .78), (end('L13'), .95))
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
# energy: calm (khám phá trong kính) · normal · high (móc, điệp khúc) · peak (cao trào); amb: lớp nền của _shared/audio/ambience.py
SCENES = [('hook', 0, S0, 'high', 'paper_room'), ('title', S0, S1, 'high', 'paper_room'),
          ('legs', S1, T_SIX, 'normal', 'paper_room'), ('sixeight', T_SIX, P_BODY, 'normal', 'paper_room'),
          ('body', P_BODY, HIT['back'][0], 'calm', 'paper_room'), ('chorus1', HIT['back'][0], P_EYES, 'high', 'paper_room'),
          ('eyes', P_EYES, T_BLINK, 'normal', 'paper_room'), ('blink', T_BLINK, HIT['zoomIn'][0], 'normal', 'paper_room'),
          ('album', HIT['zoomIn'][0], HIT['flip'][1], 'peak', 'paper_room'), ('weave', HIT['flip'][1], HIT['spit'], 'normal', 'paper_room'),
          ('splat', HIT['spit'], L['L12']['t'], 'normal', 'paper_room'), ('chorus2', L['L12']['t'], L['L13']['t'] - .05, 'high', 'paper_room'),
          ('cta', L['L13']['t'] - .05, DUR, 'normal', 'paper_room')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 3.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -2., 'normal': 0., 'high': 1., 'peak': 1.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)

# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def fade_safe(x): n = min(len(x), int(.01 * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[len(x) - n:] *= np.linspace(1, 0, n); return x
def silkzip(d, v=1., up=False):                   # sợi tơ trượt: "xììì" mỏng ở dải cao, cao độ đi lên (kéo lên) hoặc xuống (thả xuống)
    tt = t_(d); f = (2600 + 1800 * (tt / d)) if up else (4200 - 1800 * (tt / d)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .05 * np.sin(np.pi * tt / d) ** .6
    return fade_safe(mixl(x, bp(noise(d), 3000, 8000) * np.sin(np.pi * tt / d) * .05)) * v
def silkboing(v=1.):                              # sợi tơ nảy như lò xo: boing cao, mảnh
    return mixl(T.boing(520, .5, .22, 1.6, 18., .3), T.tink(.12, 5200)) * v
def weavefx(d, v=1.):                             # dệt tơ: các nhịp "tích" nhanh ở dải cao + lấp lánh dâng lên
    n = int(d / .07); x = np.zeros(int((d + .2) * SR))
    for k in range(n): b = T.blip(96 + (k % 4) * 2, .12, .03); s = int(k * .07 * SR); x[s:s + len(b)] += b[:max(0, len(x) - s)]
    return fade_safe(mixl(x, T.sparkle(d, .18, 88, 104, 8, 5, 'up'))) * v
def chewfx(d, v=1.):                              # Albie nhai giấy: sột soạt + "nhóp nhép" nhỏ
    return mixl(T.paper(d, .4, max(3, int(d * 9)), 11), *[np.pad(T.bubble(360 + 60 * (k % 2), .18, .05, 1.2), (int(k * .15 * SR), 0)) for k in range(int(d / .15))]) * v
def ptoo(v=1.):                                   # "PTOO!": bật môi + phụt hơi
    return mixl(pop(.9) * .6, np.pad(bp(noise(.18), 900, 5000) * env_exp(.18, .05) * .35, (int(.02 * SR), 0)), T.boing(300, .3, .2, 2.4, 12.)) * v
def bzzt(v=1.):                                   # còi "bzzt" của Albie: rè vuông ngắn, hai nhát
    out = []
    for k, (f, d) in enumerate(((180, .16), (150, .26))):
        tt = t_(d); x = np.sign(np.sin(2 * np.pi * f * tt)) * .22 * (1 - tt / d) ** .5; out.append(np.pad(lp(x, 3200), (int(k * .19 * SR), 0)))
    return fade_safe(mixl(*out)) * v
def peelfx(d, v=1.):                              # bóc sticker dính: "rẹt" xé nhẹ đi lên
    tt = t_(d); return fade_safe(bp(noise(d), 1500, 6500)[:len(tt)] * (tt / d) ** .5 * np.sin(np.pi * tt / d) * .25) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(91), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'silkboing': lambda e: silkboing(e.get('v', 1.)),
    'startle': lambda e: mixl(T.surprise(.8), T.boing(260, .35, .3, 2.6, 16.)),
    'land': lambda e: mixl(thump(.35, 150) * .4, T.block(84, .2)),
    'popup': lambda e: mixl(T.boing(300, .3, .3, 2.6, 16.), T.bubble(1100, .3, .06, 2.4)),
    'twirl': lambda e: T.swirl(e.get('d', .5), .35, 6., 1200, 4200, True),
    'huh': lambda e: mixl(T.boing(300, .3, .2, 2.0, 12.), np.pad(T.blip(86, .25), (int(.1 * SR), 0)), np.pad(T.blip(91, .25), (int(.2 * SR), 0))),
    'slots': lambda e: T.pops(3, .08, 84, .32),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'logo': lambda e: T.sparkle(.5, .22, 91, 105, 6, 4, 'up'),
    'logopop': lambda e: mixl(T.bubble(1500, .3, .05, 2.4), T.tink(.12, 4800)),
    'stingout': lambda e: T.swish(.3, .3, 3600, 700, False, .2, .3),
    'hopL': lambda e: mixl(T.boing(260, .3, .28, 2.4, 14.), T.swish(.25, .1, 900, 3600, True)),
    'count': lambda e: mixl(T.blip(84 + 2 * (e.get('n', 0) % 8), .3), T.block(88 + (e.get('n', 0) % 4), .22)),
    'textpop': lambda e: T.textpop(.75, 86 + 2 * e.get('n', 0)),
    'sixpop': lambda e: mixl(T.pops(6, .04, 84, .3), T.boing(330, .25, .2, 2.0, 14.)),
    'legwave': lambda e: mixl(T.pops(8, .035, 86, .3), T.sparkle(.45, .15, 90, 102, 6, 3, 'up')),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'slotstamp': lambda e: mixl(thump(.7, 120) * .55, hp(noise(.06), 1400) * env_exp(.06, .012) * .45, np.pad(T.ding(89 + 3 * e.get('n', 0), .35, .8), (int(.02 * SR), 0))),
    'lensslide': lambda e: T.swish(e.get('d', .45), .25, 700, 3000, True),
    'partpop': lambda e: mixl(T.bubble(900 + 200 * (e.get('n', 0) % 3), .3, .06, 2.2), T.tink(.12, 4400)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'slotbounce': lambda e: mixl(T.bubble(1000 + 250 * e.get('n', 0), .35, .06, 2.4), T.blip(88 + 3 * e.get('n', 0), .2)),
    'qpop': lambda e: mixl(pop(.4) * .3, T.blip(93, .2)),
    'tap': lambda e: T.footsteps(2, .07, .4, 90 + (e.get('n', 0) % 3), e.get('n', 0), soft=True),
    'silkdrop': lambda e: silkzip(e.get('d', .5), 1., False),
    'eyepop': lambda e: mixl(T.tink(.18, 4200 + 260 * e.get('n', 0)), T.bubble(1400 + 120 * e.get('n', 0), .15, .04, 2.0)),
    'wink': lambda e: T.blip(91 + (e.get('n', 0) % 4), .14, .05),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: mixl(thump(.8, 110) * .7, bp(noise(.08), 900, 5000) * env_exp(.08, .02) * .4),   # (lượt 4) nhiễu dải hẹp, tắt chậm hơn: tiếng dán nhọn ở 28,0 s làm AAC 256k vọt đỉnh 0 dBFS
    'ding': lambda e: T.ding(e.get('m', 88), e.get('v', .4), .7),
    'bzzt': lambda e: bzzt(1.),
    'yoyo': lambda e: mixl(silkzip(.35, 1., True), np.pad(T.boing(420, .45, .3, 1.8, 14.), (int(.4 * SR), 0)), np.pad(silkzip(.5, .8, False), (int(.65 * SR), 0))),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'weave': lambda e: weavefx(e.get('d', 1.3), .9),
    'sparkle': lambda e: T.sparkle(.5, .25, 92, 106, 6, 9, 'up'),
    'tiptoe': lambda e: T.footsteps(4, e.get('d', .5) / 4, .35, 92, 3, soft=True),
    'stick': lambda e: mixl(T.paper(.15, .35, 3, 6), T.plip(1400, .3)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'chew': lambda e: chewfx(e.get('d', .5), .9),
    'ptoo': lambda e: ptoo(1.),
    'whoosh': lambda e: mixl(T.swish(e.get('d', .45), .4, 500, 4200, True, .3, .3), T.whistle(700, 1500, e.get('d', .45), .08)),
    'splat': lambda e: mixl(T.splat(.6, 3), T.wobble(180, .5, .25, 9., .25)),
    'nope': lambda e: mixl(T.bonk(.35, 70), np.pad(pop(.4) * .3, (int(.03 * SR), 0))),
    'peel': lambda e: peelfx(e.get('d', .45), 1.),
    'giggle': lambda e: T.giggle(4, .5 * e.get('v', 1.), 86, .1, 5),
    'whee': lambda e: mixl(T.whistle(900, 1500, e.get('d', 1.) * .5, .1), np.pad(T.whistle(1500, 800, e.get('d', 1.) * .5, .1), (int(e.get('d', 1.) * .5 * SR), 0)), silkzip(.4, .6, True)),
    'badgepop': lambda e: mixl(T.textpop(.7, 88 + 3 * e.get('n', 0)), np.pad(T.pops(3, .03, 86 + 2 * e.get('n', 0), .25), (int(.03 * SR), 0))),
    'wiggle': lambda e: T.scurry(e.get('d', 1.5) * .8, .35, 91, 4),
    'zipup': lambda e: silkzip(e.get('d', .35), 1.1, True),
    'lensdown': lambda e: T.swish(e.get('d', .4), .3, 4200, 500, False, .4, .3),
    'lensup': lambda e: mixl(T.swish(e.get('d', .35), .35, 600, 4600, True, .2, .25), riser(e.get('d', .35), .3)),
    'recall': lambda e: mixl(SFX['titlepop'](e), SFX['wordpop']({'n': 0}), np.pad(SFX['wordpop']({'n': 1}), (int(.12 * SR), 0))),
}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
VERB = {'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'page': .3, 'swipe': .25, 'count': .3, 'slotstamp': .3, 'chorus': .3, 'eyepop': .4, 'splat': .2}
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    x = x * np.minimum(1, np.arange(len(x)) / (.0015 * SR))                         # tấn 1,5 ms: không có đỉnh nhọn khi mã hoá AAC
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)

# ---------- vòng lặp: phần dư sau DUR cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']

# ---------- Lớp 4 – nền: phòng yên tĩnh trong nhà mùa đông (giấy sột soạt, đồng hồ xa) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=20)[:len(amb)]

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
    y = T.tplimit(y, 10 ** (-3.5 / 20))                          # chặn một đỉnh nhọn lẻ để bước chuẩn hoá chung không hạ cả giọng (SHORT-007)
    if Ln['who'] == 'dot': y = lp(y, 8500, 4)                # giọng nâng cao độ (Dot) có tiếng rít ~9,5 kHz; chỉ lọc Dot
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −2 dB … cao trào +1,5 dB)

# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= .075 / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
mus *= energy_gain(len(mus))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]   # năng lượng cảnh áp SAU bước lấp lỗ im
# dưới câu nói (không theo phách) nhạc lùi thêm 0 dB (lượt 1: −3,5 dB cho duck 14,3 dB nhưng nhạc đệm dưới lời tụt 8,5 dB > 8; duck dưới câu nói vẫn ≥ 8 dB nhờ LEVEL + duck), áp sau bước cân mức chung (duck dưới câu nói ≥ 8 dB)
_sp = np.zeros(len(mus))
for l in LINES:
    if not l.get('tune'): _sp[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
mus *= (1 - (1 - 10 ** (-0. / 20)) * uniform_filter1d(_sp, int(.25 * SR)))[:, None]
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
ve_m = ve * (1 - .25 * uniform_filter1d(tunem, int(.2 * SR)) - .2 * uniform_filter1d(otherm, int(.2 * SR)))
mid_m = .45                                                    # (lượt 6) dưới câu nói cũng lùi nông như dưới câu theo phách: duck dưới câu nói vẫn ≥ 8 dB, nhạc đệm dưới lời ≤ 8 dB
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)          # 12: lời rõ có dư so với ngưỡng 10 dB của qa
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Dot, Albie, Spindle (không cho Miss Loupe: giọng cô khô như SHORT-015)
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
