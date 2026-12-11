"""Âm thanh của SHORT-001 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Garden Jig" (Đô trưởng; jig 12/8 là điệu riêng của tập từ lượt chống trùng 11/2026: chân nhảy step-dance, như những bàn chân biết
  nếm, biết nghe của tập). Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM
  của phần bài hát) + accomp=True + G.theme (chủ đề của tập = điệp khúc "Tasting feet and hearing legs!"). Không ai hát (§8.3): giai điệu điệp
  khúc do nhạc cụ hát chính của cảnh chơi.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Mọi âm thanh tổng hợp bằng code; không dùng mẫu của bên thứ ba. Phim phát vòng lặp: nốt Sol (bậc năm) ở cuối dẫn về hợp âm Đô ở 0,0.
(23/11/2026) Dựng lại từ bản 52 s ("Tổ khúc khu vườn", lớp nhịp cũ + tổ khúc viết tay, duck .82): giữ màu nhạc của tập (jig, sáo thiếc,
accordion, bodhrán, kèn), mô-típ bí mật đô–mi–sol và nhạc hiệu; bỏ các đoạn rình rập giọng La thứ (không hồi hộp, luôn giọng trưởng)."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, thump, ding, pop, click, step, compress, add
from band import (fade, mf, pluck, marimba, bassn, buzzbass, kick, clap, bell, horn, pad, chirp, riser, glide, sting, pizz, xylo, flute, reed,
                  tuba, tom, celesta, harp, trombone, timpani, vibes, secret)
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
rng = np.random.default_rng(5)
def mixl(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
LINES = TL['lines']; L = {l['id']: l for l in LINES}
end = lambda i: L[i]['t'] + L[i]['dur']
endm = lambda i: L[i]['t'] + max(n['t'] + n['d'] for n in L[i]['tune']['notes']) + .1 if L[i].get('tune') else end(i)
def speaking(t, pad_=.05): return any(l['t'] - pad_ <= t < l['t'] + l['dur'] + pad_ for l in LINES)
P_LENS, P_NIGHT, P_CH1, P_HIVE, P_MAP, P_GAG, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
CTA0 = round(L['L20']['t'] - .13, 2)                     # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần H của bài)
LOOP0 = round(end('L20') + .06, 2)                       # nhạc của móc bắt đầu lại ngay sau câu hỏi kết (nối vòng lặp)
S0, S1 = HIT['sting']


# ---------- nhạc: "Garden Jig" — Đô trưởng, khu vườn của The Giant; bảng cảnh (Sound Design Plan) theo bài hát ----------
# Điệu riêng của tập: JIG 12/8 (bodhrán, accordion, sáo thiếc): điệu nhảy lắc của Waggle, bản đồ điệu nhảy, cảnh sổ, hai lần điệp khúc.
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
CMAJ, FMAJ, GMAJ = (60, 64, 67), (65, 69, 72), (67, 71, 74)

AVOID = [(0, .3), (HIT['stomp'] - .05, HIT['stomp'] + .45), (S0 - .05, S1 + .1), (HIT['snap1'] - .05, HIT['stamp1'] + .4), (end('L11'), HIT['ear'] - .02),
         (HIT['snap2'] - .05, HIT['stamp2'] + .4), (end('L15'), end('L15') + .7), (HIT['snap3'] - .05, HIT['stamp3'] + .4), (HIT['gulp'] - .1, HIT['gulp'] + .5),
         (HIT['flip'][0] - .05, HIT['flip'][1] + .1), (HIT['slurp'] - .05, HIT['slurp'] + .35), (HIT['recall'] - .05, HIT['recall'] + .5)]
G = Groove(M, BEAT, LINES, meter=4, seed=1, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "TAST-ing FEET and HEAR-ing LEGS" — sol mi đô' si la sol đô' (móc đơn)
G.theme([7, 4, 12, 11, 9, 7, 12], [0, 1, 2, 4, 5, 6, 8], every=14., first=False)
HOOK = dict(bass='bassn', comp='pizz', lead='xylo', kit='toy', energy=2, bpm=120, mood='happy')
G.sec('móc · cây kem bị giẫm', 0, S0, 'bounce', 'C', 'song', **HOOK, cue=False, arc='open',
      what='Bàn chân The Giant lơ lửng, chạm thử rồi giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp: "Can you taste with your feet?" — "Butterflies can!"',
      emo='bất ngờ, buồn cười', why='Pop nảy 120 BPM (phách của phim, để vòng lặp khớp): xylophone hát câu hỏi, pizzicato đệm như bàn chân rón rén, trống đồ chơi; cú giẫm là một nhát tuba + pizzicato của cả dàn (viết tay).')
G.mark('logo · nhạc hiệu 0,8 s', S0, S1, 'jingle', 'C', 'horn marimba bell', 3, mood='epic', arc='open', what='Máy lao vào mặt kính, logo bật lên',
       emo='háo hức', why='Nhạc hiệu 0,8 s của kênh (band.sting) ở Đô, khớp đúng cú lao vào kính (bản cũ: nhạc hiệu 2 s).')
G.sec('bí mật 1 · điểm nếm ở bàn chân', S1, L['L07']['t'] - .1, 'quest', 'C', 'song', bass='upright', comp='celesta', lead='marimba', kit='tri', energy=2,
      bpm=108, mood='magic', arc='build', what='"Let\'s zoom in!" — kính lớn phóng vào bàn chân Flutter; từng bước dậm, điểm nếm sáng lên: "Tiny taste spots on its feet!"',
      emo='tò mò, kỳ diệu', why='Phiêu lưu nước kiệu 108 BPM, marimba hát, celesta đệm như những đốm sáng nhỏ dưới chân; đàn hạc vuốt lên đúng lúc kính phóng to (viết tay). (float + celesta đã quen ở 001 cũ, 002, 003.)')
G.sec('SWEET! · vòi liếm kem', L['L07']['t'] - .1, P_NIGHT, 'hop', 'C', 'song', bass='bassn', comp='pluck', lead='glock', kit='clap', energy=3,
      bpm=108, mood='bouncy', arc='build', what='"Sweet! Time to eat!" — vòi duỗi ra liếm kem; chụp, sticker 1 bay lên ô; kính lớn dần sang đêm',
      emo='vui sướng', why='Nảy lệch phách, glockenspiel hát ngọt như cây kem, vỗ tay: đáp án bừng lên. Marimba chạy lên lúc chụp (tiếng "chụp" của kênh).')
G.sec('bí mật 2 · tai ở đâu?', P_NIGHT, end('L11') + .01, 'skip', 'C', 'song', bass='pizzbass', comp='pizz', lead='vibes', kit='wood', energy=2, tr='bump',
      bpm=116, mood='playful', arc='build', what='Đêm: Chirp gáy trong cỏ; Miss Loupe trượt vào: "Where are its ears?" — kính lên đầu: "On its head?" — "Nope!" (dấu X)',
      emo='tò mò, tinh nghịch', why='Nhảy chân sáo 116 BPM ở giọng trưởng (bản cũ: rón rén La thứ), vibraphone hát như đêm có trăng, pizzicato chặn, mõ gõ theo tiếng dế.')
G.mark('khựng · tích… tắc', end('L11') + .01, HIT['ear'] - .02, 'break', 'C', 'trombone block', 1, mood='funny', arc='build',
       what='Miss Loupe nghĩ, kính trượt xuống chân trước: tích… tắc', emo='buồn cười, chờ',
       why='Khựng hài ≤ 1,2 s ở giọng trưởng: trombone "wah-wah" sau "Nope!", hai tiếng mõ tích tắc, riser hút vào tai (viết tay).')
G.sec('tai ở chân trước!', HIT['ear'] - .02, P_CH1, 'twinkle', 'C', 'song', bass='bassn', comp='harp', lead='flute', kit='tri', energy=2,
      bpm=116, mood='cute', arc='build', what='Tai sáng lên, vòng âm hút vào tai: "A cricket\'s ears are on its front legs!"; Chirp nhấc chân trước "nghe"',
      emo='ngạc nhiên, thích thú', why='Hộp nhạc lấp lánh 116 BPM, sáo hát, đàn hạc rải: bí mật mở ra nhẹ như một chiếc hộp nhạc.')
G.sec('điệp khúc 1 · Chirp nhấc chân', P_CH1, P_HIVE, 'jig', 'C', 'song', bass='bassn', comp='accordion', lead='xylo', kit='bodhran', energy=3, tr='bump',
      bpm=126, mood='playful', arc='build', what='Điệp khúc lần 1 "Tasting feet and hearing legs!" (đọc vào phách): Chirp nhấc chân "nghe" theo phách; chụp, sticker 2; kính lớn dần sang tổ ong',
      emo='vui, đọc theo', why='Điệu riêng của tập vào lần đầu: jig 126 BPM (bodhrán, accordion "oom-cha-cha"); xylophone chơi giai điệu điệp khúc dưới câu để trẻ nhớ; vỗ tay phách 2 và 4.')
G.sec('bí mật 3 · ong không nói được', P_HIVE, L['L14']['t'] - .1, 'stride', 'F', 'song', bass='tuba', comp='pizz', lead='kazoo', kit='comic', energy=2, tr='fill',
      bpm=112, mood='funny', arc='build', what='Tổ ong: Waggle há miệng mà chỉ ra ba chấm: "Honeybees can\'t talk,"', emo='buồn cười',
      why='Ragtime hài 112 BPM ở Fa, kazoo "ú ớ" như con ong không nói được, tuba và mõ; ba chấm của bóng thoại là ba nốt blip.')
G.sec('ong nhảy · jig', L['L14']['t'] - .1, P_MAP, 'jig', 'F', 'song', bass='buzz', comp='accordion', lead='flute', kit='bodhran', energy=3,
      bpm=112, mood='playful', arc='build', what='"so they dance!" — Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong', emo='vui nhộn',
      why='Jig của tập ở 112 BPM với bass vo ve của ong, sáo thiếc hát, accordion: điệu nhảy thật trên đúng phách của hình.')
G.sec('bản đồ điệu nhảy · cao trào', P_MAP, HIT['snap3'], 'jig', 'C', 'song', bass='bassn', comp='pizz', lead='horn', arp='bell', kit='epic', energy=3,
      bpm=132, mood='epic', arc='peak', tr='riser', what='Kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn qua: "The dance shows the way!"',
      emo='phiêu lưu, vỡ oà', why='Cao trào của tập: jig phiêu lưu 132 BPM, kèn hát, chuông rải, timpani; mô-típ bí mật dãn dài trên kèn khi hoa nở (viết tay, ngay sau câu).')
G.mark('chụp → sổ', HIT['snap3'], HIT['stamp3'], 'break', 'C', 'marimba harp', 2, mood='happy', arc='end', what='Kính của Miss Loupe chụp bông hoa, máy xuyên mặt kính, sticker 3 dán vào sổ',
       emo='háo hức', why='Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính.')
G.sec('sổ · jig', HIT['stamp3'], HIT['flip'][0], 'jig', 'C', 'C F', bass='bassn', comp='marimba', lead='accordion', kit='bodhran', energy=2, cue=False,
      bpm=120, mood='happy', arc='end', what='Đủ ba sticker; Albie đếm chân con ong: "Six legs? In you go!", đớp một Waggle tí hon', emo='tự hào, vui',
      why='Jig của tập trở lại ở sổ, 120 BPM, accordion hát, marimba chặn; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · Flutter nếm... Miss Loupe', HIT['flip'][0], P_CH2, 'polka', 'C', 'song', bass='tuba', comp='pizz', lead='mute', kit='toy', energy=2,
      bpm=124, mood='funny', arc='end', what='Lật trang về cây kem; Flutter đậu lên mặt kính, dậm chân nếm thử: "Hey... is it tasting me?"; vòi liếm kính "slurp"',
      emo='bất ngờ, buồn cười', why='Polka 124 BPM, kèn bóp tiếng (mute) hát như một tiếng cười khúc khích, tuba "oom-pah"; mỗi bước nếm trên kính là một tiếng "tinh".')
G.sec('điệp khúc 2', P_CH2, CTA0, 'jig', 'C', 'song', bass='bassn', comp='accordion', lead='xylo', kit='bodhran', energy=3, tr='pickup',
      bpm=126, mood='playful', arc='end', reprise=True, what='Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên theo lời; "Tasting feet and hearing legs!"',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc 1 (reprise): xylophone chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi kết · bàn chân trở lại', CTA0, LOOP0, 'sunny', 'C', 'song', bass='bassn', comp='harp', lead='celesta', kit='tri', energy=2,
      bpm=126, mood='happy', arc='end', what='"Can YOUR feet taste ice cream?" (trẻ đáp "No!"); Flutter bay về chỗ cũ, bàn chân The Giant hạ xuống, chữ móc trở lại', emo='tinh nghịch, mời gọi',
      why='Ukulele nắng 126 BPM, celesta hát: câu hỏi gọn, vui; chữ móc trở lại với hợp âm Đô.')
G.sec('nối vòng lặp', LOOP0, DUR, 'bounce', 'C', 'C', **HOOK, cue=False, arc='open', reprise=True,
      what='Bàn chân lơ lửng trên cây kem mới, Flutter lơ lửng bên trái (đúng khung đầu)', emo='tò mò',
      why='Mở đầu của vòng sau: nhạc của móc bắt đầu lại ngay trước điểm lặp, cùng 120 BPM, nên vòng lặp nghe liền một mạch. Phần kết của tập là ukulele nắng ở cảnh trước.')
G.answer(HIT['lupIn'], end('L05') + .02, end('L11') + .03, end('L15') + .05)
G.play()


os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Garden Jig" (Đô trưởng, jig 12/8 — bodhrán, accordion, sáo thiếc; điệp khúc "Tasting feet and hearing legs!" ở xylophone)')

# — Móc: hợp âm Đô ở giây 0; cú giẫm: tuba + pizzicato (dải trầm, dưới câu hỏi); Miss Loupe bật lên: xylophone chạy lên —
M(bassn(36, .5), 0., 1.0); strum(pluck, CMAJ + (72,), 0., .28, .5); M(T._ting(mf(96), .5), 0., .12, .4)
M(tuba(36, .6), HIT['stomp'], .7); M(bassn(36, .6), HIT['stomp'], .8); M(T.cymbal(1.2, 1., 5000), HIT['stomp'], .12, .15)
seq(xylo, (72, 76, 79, 84), HIT['lupIn'] + .02, .06, .26, .25, d=.2)
seq(xylo, (79, 84), end('L02') + .02, .1, .3, .25)
# — Nhạc hiệu 0,8 s ở cú lao vào kính —
_x = sting(1., root=72); _s = int(S0 * SR); mus[_s:_s + len(_x)] += _x * .9          # sting() trả về stereo
# — Bí mật 1: đàn hạc vuốt lên khi kính phóng vào bàn chân (giữa hai câu); chụp: marimba chạy lên + đàn hạc —
M(T.gliss(72, 96, .35, .2, 'harp'), end('L05') + .02, .7)
for h in (HIT['snap1'], HIT['snap2']):
    seq(marimba, (72, 76, 79, 84, 88), h + .04, .06, .28, .2, ramp=.1); M(T.gliss(79, 100, .45, .22, 'harp'), h + .1, .45)
# — Bí mật 2: "bwomp" trombone sau "Nope!"; riser hút vào tai —
M(trombone(55, .3, 1., -1.5), end('L11') + .03, .32, .1); M(trombone(52, .4, 1., -2.5), end('L11') + .33, .3, .1)
M(riser(.45, .8), HIT['ear'] - .47, .4)
# — Điệp khúc: vỗ tay phách 2 và 4, trẻ vỗ theo —
for nm in ('L08', 'L19'):
    p0 = L[nm]['t'] + L[nm]['tune']['pre']; b = 60 / 126
    for k in (1, 3, 5):
        M(clap(.9), p0 + k * b, .28, -.2); M(clap(.7), p0 + k * b + .012, .16, .25)
# — Bản đồ: mô-típ bí mật dãn dài trên kèn ngay sau câu, chuông rải khi hoa đã nở —
secret(M, lambda n: horn(n, .45, .8), 72, end('L15') + .03, .16, .26, .1, last=12)
for i in range(6): M(bell((72, 76, 79, 84)[i % 4] + (12 if i >= 4 else 0), .45, .9), end('L15') + .1 + i * .11, .18, -.5 + i / 5)
# — Chụp → sổ: marimba chạy lên; đàn hạc vuốt; sticker; Albie đớp: xylophone trượt xuống —
seq(marimba, (72, 76, 79, 84, 88), HIT['snap3'] + .04, .07, .3, .2, ramp=.1)
M(T.gliss(79, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
strum(harp, CMAJ + (72,), HIT['zoomOut'][1], .35, .9); M(celesta(96, 1.0), HIT['stamp3'] + .02, .3, .3)
seq(xylo, (96, 91, 88, 84, 79), HIT['gulp'] + .02, .05, .35, .1, d=.2)
M(T.gliss(76, 100, .45, .3, 'harp'), HIT['flip'][0] + .02, .7)
# — Gag: Flutter liếm kính: kazoo trượt lên "slurp" nhỏ —
M(T.gliss(84, 96, .3, .16, 'ting'), HIT['slurp'] + .02, .6)
# — Chữ móc trở lại: hợp âm Đô nhỏ; nốt dẫn Sol → Đô ở 0,0 —
strum(pluck, CMAJ + (72,), HIT['recall'], .26, .8)
M(bassn(43, .3), DUR - BEAT / 2, .9)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 0,88 dưới câu theo phách, ≈ 0,84 dưới câu nói) —
LV = [(0, .85), (.3, .86), (HIT['stomp'], .95), (S0, .95), (S1 + .1, .86)]
for l in LINES:
    LV += [(l['t'], .8 if not l.get('tune') else 1.35 if l['id'] == 'L13' else 1.0), (end(l['id']), .86)]   # L13 nằm trong cảnh êm (−8 dB): nâng riêng để nhạc đệm dưới lời không tụt quá 8 dB
LV += [(HIT['snap1'], .88), (HIT['stamp1'] + .2, .85), (end('L11') + .02, .55), (HIT['ear'] - .02, .95), (HIT['snap2'], .88), (HIT['stamp2'] + .2, .85),
       (end('L15') + .01, .76), (HIT['snap3'], .85), (HIT['stamp3'] + .3, .85), (HIT['gulp'], .9), (HIT['gulp'] + .5, .85), (HIT['flip'][0], .85),
       (HIT['slurp'], .9), (HIT['recall'], .9)]
LV = sorted(LV)
LEVEL = [LV[0]] + [(t, g) for (t, g) in LV[1:] if t > 0]
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, S0, 'high', 'meadow'), ('title', S0, S1, 'high', 'meadow'), ('taste', S1, L['L07']['t'] - .1, 'normal', 'meadow'),
          ('sweet', L['L07']['t'] - .1, HIT['iris1'][1], 'high', 'meadow'), ('night', HIT['iris1'][1], end('L11') + .01, 'normal', 'night'),
          ('think', end('L11') + .01, HIT['ear'] - .02, 'calm', 'night'), ('ear', HIT['ear'] - .02, P_CH1, 'normal', 'night'), ('chorus1', P_CH1, HIT['iris2'][1], 'high', 'night'),
          ('hive', HIT['iris2'][1], L['L14']['t'] - .1, 'calm', 'hive_warm'), ('dance', L['L14']['t'] - .1, P_MAP, 'high', 'hive_warm'),
          ('map', P_MAP, HIT['zoomIn'][0], 'peak', 'meadow'), ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'),
          ('gag', HIT['flip'][1], P_CH2, 'normal', 'meadow'), ('chorus2', P_CH2, CTA0, 'high', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 3.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -2., 'normal': 0., 'high': 1., 'peak': 1.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def wings(d):                                   # cánh bướm: những nhịp gió mềm
    tt_ = t_(d); return lp(noise(d), 1400) * (.5 + .5 * np.sin(2 * np.pi * 12 * tt_)) ** 2 * np.sin(np.pi * tt_ / d) * .35
def buzzer(): tt_ = t_(.32); return fade(lp(np.sign(np.sin(2 * np.pi * 140 * tt_)), 1600) * .3, .005, .04)
def buzzby(d):
    tt_ = t_(d); f = 230 * (1 + .05 * np.sin(2 * np.pi * 7 * tt_)) * (1.06 - .12 * tt_ / d); ph = np.cumsum(f) / SR
    return lp(2 * (ph % 1) - 1, 1600) * np.sin(np.pi * tt_ / d) ** 2 * .28
def roll(d):                                    # viên tròn của Rollo: lộc cộc nhỏ mỗi vòng quay + tiếng lăn trầm
    x = lp(brown(d), 220) * .5 * np.minimum(1, t_(d) / .4) * np.minimum(1, (d - t_(d)) / .4)
    for k in range(int(d / .42)):
        s = int((k * .42 + .1) * SR); b = click(.55, .5) * .5; x[s:s + len(b)] += b[:len(x) - s]
    return x * .7
def waggle(d):                                  # ong nhảy điệu lắc: vo ve ở dải cao, rung theo nhịp lắc (né dải giọng)
    tt_ = t_(d); f = 420 * (1 + .04 * np.sin(2 * np.pi * 9 * tt_)); ph = np.cumsum(f) / SR
    return hp(lp(2 * (ph % 1) - 1, 4200), 1800) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 3.5 * tt_))) * np.minimum(1, np.minimum(tt_, d - tt_) / .2) * .1
def stampN(n):
    return mixl(thump(.8, 95 + 18 * n) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6, T._ting(mf((79, 84, 88)[n]), .35, .35))
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'flutter': lambda e: wings(e.get('d', .6)) * e.get('v', 1.),
    'boop': lambda e: mixl(T.bubble(360, .45, .08, 1.8), T.plip(700, .2)),
    'windup': lambda e: T.windup(e.get('d', .4), .3),
    'drop': lambda e: T.swish(e.get('d', .18), .25, 1800, 6000, True, .95, .1),
    'stomp': lambda e: mixl(thump(1., 58), lp(noise(.3), 900) * env_exp(.3, .06) * .7),
    'splat': lambda e: T.splat(.6, 2),
    'wobble': lambda e: T.wobble(110, .7, .3, 7, .2),
    'plip': lambda e: T.plip(e.get('f', 1200), .4),
    'swipe': lambda e: T.swipe(e.get('d', .3), e.get('v', .32), True, e.get('lo', 1500), e.get('hi', 5500)),
    'zip': lambda e: T.zip_(.22, 500, 2600, .28),
    'land': lambda e: mixl(step(.6) * .7, np.pad(glide(320, 640, .25, .25, .04), (int(.02 * SR), 0))),
    'tink': lambda e: T.tink(e.get('v', .3), e.get('f', 3800)),
    'slots': lambda e: T.pops(3, .08, 84, .32),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'logo': lambda e: T.sparkle(.5, .22, 91, 105, 6, 4, 'up'),
    'logopop': lambda e: mixl(T.bubble(1500, .3, .05, 2.4), T.tink(.12, 4800)),
    'stingout': lambda e: T.swish(.3, .3, 3600, 700, False, .2, .3),
    'punch': lambda e: T.swish(.25, .3, 1500, 6000, True, .85, .1),
    'sparkle': lambda e: T.sparkle(.6, .26, 91, 105, 7, 2, 'up'),
    'taste': lambda e: mixl(T.tink(.16, 4200 + 300 * e.get('n', 0)), np.pad(T.blip(96 + 2 * e.get('n', 0), .08, .05), (int(.02 * SR), 0))),
    'textpop': lambda e: T.textpop(.7, 86 + 2 * e.get('n', 0)),
    'uncurl': lambda e: glide(1900, 3800, e.get('d', .8), .1, .03),               # vòi duỗi ra: trượt ở dải cao (câu "Sweet! Time to eat!" đang nói)
    'slurp': lambda e: mixl(glide(900, 380, .35, .3), bp(noise(.35), 600, 2200) * np.sin(np.pi * t_(.35) / .35) * .15) if not e.get('hi') else mixl(glide(2600, 1800, .3, .12), bp(noise(.3), 3200, 6500) * np.sin(np.pi * t_(.3) / .3) * .06),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'slotstamp': lambda e: mixl(thump(.7, 120) * .55, hp(noise(.06), 1400) * env_exp(.06, .012) * .45, np.pad(T.ding(89 + 3 * e.get('n', 0), .35, .8), (int(.02 * SR), 0))),
    'nightfall': lambda e: mixl(T.gliss(100, 76, e.get('d', .8), .45, 'ting', 1.), T.swish(e.get('d', .8), .26, 300, 2000, True, .9, .6)),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'buzzer': lambda e: buzzer(),
    'block': lambda e: T.block(e.get('m', 79), .35),
    'punchin': lambda e: T.swish(.22, .3, 1500, 6000, True, .85, .1),
    'reveal': lambda e: mixl(bell(84, .9) * .7, bell(91, .6) * .6, np.pad(T.sparkle(.5, .25, 93, 106, 6, 5, 'up'), (int(.05 * SR), 0))),
    'slide': lambda e: glide(500, 1400, e.get('d', .6), .3, .02),
    'earpulse': lambda e: mixl(T.tink(.12, 3600 + 200 * e.get('n', 0)), np.pad(T.blip(91 + (e.get('n', 0) % 3), .06, .04), (int(.01 * SR), 0))),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'buzzin': lambda e: mixl(T.buzzup(e.get('d', .8), .35, 160, 380), T.swish(e.get('d', .8), .26, 300, 2000, True, .92)),
    'pop': lambda e: pop(e.get('v', .6)) * .55,
    'blip': lambda e: T.blip(e.get('m', 84), .3),
    'stamp': lambda e: stampN(e['n']) if e.get('n') is not None else mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6),
    'waggle': lambda e: waggle(e.get('d', 1.)),
    'pullback': lambda e: mixl(whoosh(1.1, .7) * .8, lp(noise(1.1), 300) * np.sin(np.pi * t_(1.1) / 1.1) * .2),
    'buzzby': lambda e: buzzby(e.get('d', 1.5)),
    'bloom': lambda e: mixl(T.bubble(500, .5, .1), T.sparkle(.6, .4, 88, 103, 6, 7, 'up')),
    'roll': lambda e: roll(e.get('d', 3.)),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'ding': lambda e: T.ding(e.get('m', 88), e.get('v', .4), .7),
    'count': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .35), T.block(91 + 2 * e.get('n', 0), .25)),
    'buzzshort': lambda e: waggle(e.get('d', .4)) * 1.4,
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'tap': lambda e: step(.7),
    'badgepop': lambda e: mixl(pop(.5) * .35, T.bubble(900 + 300 * e.get('n', 0), .3, .06, 2.4), np.pad(T.tink(.14, 4600 + 400 * e.get('n', 0)), (int(.03 * SR), 0))),
    'recall': lambda e: mixl(SFX['titlepop'](e), SFX['wordpop']({'n': 0}) * .8, np.pad(SFX['wordpop']({'n': 1}) * .8, (int(.12 * SR), 0))),
}
VERB = {'sparkle': .5, 'reveal': .4, 'nightfall': .5, 'buzzin': .3, 'bloom': .4, 'tink': .4, 'swipe': .25, 'pops': .25, 'page': .3, 'zoom': .3, 'stamp': .15,
        'chorus': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'count': .45, 'slotstamp': .3, 'badgepop': .3}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    x = x * np.minimum(1, np.arange(len(x)) / (.0015 * SR))                         # tấn 1,5 ms: không có đỉnh nhọn khi mã hoá AAC
    if e['type'] == 'roll':                     # Rollo lăn từ phải sang trái: tiếng đi theo, chia khúc để đổi pan
        n = len(x); k = 8
        for i in range(k): add(fx, x[i * n // k:(i + 1) * n // k], e['t'] + i * n / k / SR, .9, .55 - .6 * i / (k - 1))
        continue
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.1) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau DUR cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: vườn (meadow), đêm (night: dế xa), trong tổ ong (hive_warm), trang sổ (paper_room) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=1)[:len(amb)]


# ---------- giọng (mọi câu là giọng TTS gốc, không hát; không vang phòng / lọc trên giọng Miss Loupe, QUALITY.md §9.10) ----------
vox = np.zeros(N)
def _lvl(y): a = np.abs(y); act = y[a > a.max() * .1] if len(y) else y; return 20 * np.log10(np.sqrt(np.mean(act ** 2)) + 1e-9) if len(act) else -99.
VY = {}
for Ln in LINES:
    y, sr = sf.read(os.path.join(HERE, 'voice', Ln['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    VY[Ln['id']] = soxr.resample(y, sr, SR)
LVL = {k: _lvl(y) for k, y in VY.items()}
MED = {w: float(np.median([LVL[l['id']] for l in LINES if l['who'] == w])) for w in {l['who'] for l in LINES}}
for Ln in LINES:
    y = VY[Ln['id']] * 10 ** (float(np.clip(MED[Ln['who']] - LVL[Ln['id']], -6, 6)) / 20)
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
tunem = np.zeros(len(ve)); otherm = np.zeros(len(ve))
for l in LINES:
    if l.get('tune'): tunem[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
    if l['who'] != 'loupe': otherm[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
ve_m = ve * (1 - .25 * uniform_filter1d(tunem, int(.2 * SR)) - .2 * uniform_filter1d(otherm, int(.2 * SR)))
mid_m = (.66 - .21 * uniform_filter1d(tunem, int(.2 * SR)))[:, None]
mus = T.duck(mus, ve_m, mid_m, .3); fx = T.duck(fx, ve, .6, .3); amb = T.duck(amb, ve, .7, .5)
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 11.)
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
