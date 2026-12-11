"""Âm thanh của SHORT-007 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Glow-Code Bossa" (Si giáng trưởng; bossa nova là điệu riêng của tập từ lượt chống trùng 11/2026). Lớp nhịp theo cảnh
  _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True +
  G.theme (chủ đề của tập = điệp khúc "Cold light, beetle wings, secret code!"). Không ai hát (§8.3): giai điệu điệp khúc do nhạc cụ hát
  chính của cảnh chơi.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Mọi âm thanh tổng hợp bằng code; không dùng mẫu của bên thứ ba. Phim phát vòng lặp: nốt Fa (bậc năm) ở cuối dẫn về hợp âm Si giáng ở 0,0.
(23/11/2026) Dựng lại từ bản 44 s (lớp nhịp cũ, duck .82): giữ màu nhạc của tập (bossa nova, glockenspiel là "tiếng của ánh sáng",
tiếng dế của Chirp giữ nhịp ở cảnh cả vườn, mô-típ bí mật); bỏ các cảnh rình rập / hồi hộp / rón rén (luôn giọng trưởng, ≥ 108 BPM)."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, thump, pop, click, clack, compress, add
from band import mf, pluck, marimba, bassn, kick, clap, bell, pad, riser, chirp, sting, pizz, xylo, celesta, harp, tuba, timpani, secret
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
def mixl(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
glock = lambda m, d=.6: T._ting(mf(m), d, 1.) * .5
LINES = TL['lines']; L = {l['id']: l for l in LINES}
end = lambda i: L[i]['t'] + L[i]['dur']
def speaking(t, pad_=.05): return any(l['t'] - pad_ <= t < l['t'] + l['dur'] + pad_ for l in LINES)
P_COLD, P_BEETLE, P_CODE, P_GLOW, P_GAG, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
S0, S1 = HIT['sting']
CH1 = L['L18']['t']; CH2 = L['L19']['t']
MALLOW = HIT['ask']                                      # cảnh kẹo dẻo bắt đầu khi râu Crumb thành dấu hỏi
BREAK = (round(end('L06') + .01, 3), round(L['L07']['t'] - .01, 3))   # khựng hài trước "Nope!"
NO0 = P_CODE; CODE0 = 23.0
CTA0 = round(L['L17']['t'] - .13, 2)                     # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần G của bài)
LOOP0 = round(end('L17') + .06, 2)                       # nhạc của móc bắt đầu lại ngay sau câu hỏi kết (nối vòng lặp)


# ---------- nhạc: "Glow-Code Bossa" — Si giáng trưởng; bảng cảnh (Sound Design Plan) theo bài hát ----------
# Điệu riêng của tập: BOSSA NOVA (rim clave, phím điện, bass gốc – năm) ở móc, sổ, đốm sáng nháy đáp, điệp khúc 2 và vòng lặp.
# Glockenspiel là "tiếng của ánh sáng" xuyên suốt tập; mỗi cú nháy của đom đóm là một nốt chuông (tiếng động 'flash', 'code', 'sync').
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
BBMAJ, FMAJ = (58, 62, 65), (53, 57, 60)

AVOID = [(0, .3), (S0 - .05, S1 + .1), (HIT['ask'] - .05, HIT['ask'] + .5), (HIT['snap1'] - .05, HIT['stamp1'] + .4), BREAK,
         (HIT['snap2'] - .05, HIT['stamp2'] + .4), (HIT['reply'][0] - .05, HIT['reply'][1] + .35), (HIT['snap3'] - .05, HIT['stamp3'] + .4),
         (HIT['gulp'] - .1, HIT['gulp'] + .5), (HIT['flip'][0] - .05, HIT['flip'][1] + .1), (HIT['wink'] - .1, HIT['wink'] + .5),
         (HIT['recall'] - .05, HIT['recall'] + .5)]
G = Groove(M, BEAT, LINES, meter=4, seed=7, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "cold LIGHT, beetle WINGS, secret CODE" — sol sol mi mi sol la la đô (theo Si giáng: 5 5 3 3 5 6 6 1')
G.theme([7, 7, 4, 4, 7, 9, 9, 12], [0, 1, 2, 3, 4, 6, 7, 8], every=14., first=False)
HOOK = dict(bass='bassn', comp='rhodes', lead='glock', kit='rim', energy=2, bpm=120, mood='playful')
G.sec('móc · bossa lấp lánh', 0, S0, 'bossa', 'Bb', 'song', **HOOK, cue=False, arc='open',
      what='Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — "My tummy can!", đuôi bùng sáng',
      emo='bất ngờ, tò mò', why='Điệu riêng của tập: bossa nova vào ngay giây 0 (rim clave, phím điện, bass gốc – năm) cho đêm vườn lấp lánh; glockenspiel là "tiếng của ánh sáng" xuyên suốt tập, nên móc giới thiệu nó trước. 120 BPM: phách của phim, vòng lặp khớp.')
G.mark('logo · nhạc hiệu 0,8 s', S0, S1, 'jingle', 'Bb', 'horn marimba bell', 3, mood='epic', arc='open', what='Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên',
       emo='phấn khích', why='Nhạc hiệu 0,8 s của kênh (kèn đồ chơi, marimba tí hon, chuông) ở nốt chủ Si giáng, nối thẳng vào cảnh sau.')
G.sec('ánh sáng lạnh', S1, MALLOW, 'float', 'Bb', 'song', bass='upright', arp='celesta', lead='vibes', kit='tri', energy=2,
      bpm=112, mood='magic', arc='build', what='"Let\'s zoom in!" Trong kính lớn, đèn đuôi của Blink sáng nhịp nhàng; Crumb chìa kẹo dẻo vào ánh đèn: "Fireflies make cold light!"',
      emo='kỳ diệu, tò mò', why='Lần đầu nhìn vào trong kính: rải lơ lửng 112 BPM (bản cũ 100 BPM), celesta rải như ánh sáng lạnh, vibraphone hát trong khoảng nghỉ lời, triangle.')
G.sec('kẹo dẻo · tíc tắc', MALLOW, P_BEETLE, 'skip', 'Bb', 'song', bass='pizzbass', comp='pizz', lead='bassoon', kit='wood', energy=2,
      bpm=112, mood='funny', arc='build', what='Tíc tắc… kẹo dẻo không chín, râu Crumb thành dấu hỏi; "Look! No fire!"; Crumb nhồm nhoàm ăn; chụp → sticker 1',
      emo='hài hước, chờ đợi', why='Trò thử kẹo dẻo là gag nhỏ: pizzicato nhảy chân sáo (bản cũ: rón rén), bassoon "bùm-bùm" đáp sau "No fire!", mõ gỗ giữ nhịp chờ; marimba chạy lên lúc chụp.')
G.sec('đom đóm là ruồi?', P_BEETLE, BREAK[0], 'bounce', 'Bb', 'song', bass='bassn', comp='pizz', lead='flute', kit='tom', energy=2, tr='pickup',
      bpm=126, mood='playful', arc='build', what='Sticker 1 bay lên ô; "Is a firefly a fly?" — bong bóng nghĩ hình con ruồi',
      emo='thắc mắc, tinh nghịch', why='Câu đố vui, giọng trưởng (bản cũ: nhịp tim hồi hộp Sol thứ 96 BPM): pop nảy 126 BPM, sáo hỏi, trống tom giữ nhịp tới chỗ khựng.')
G.mark('khựng trước "Nope!"', BREAK[0], BREAK[1], 'break', 'Bb', 'vibes', 1, mood='funny', arc='build', what='Bong bóng nghĩ phồng lên… khựng',
       emo='buồn cười, chờ', why='Khựng hài < 0,5 s ở giọng trưởng (một lớp mỏng còn lại, viết tay) để "Nope!" bật ra rõ.')
G.sec('họ bọ cánh cứng · đồng diễn', BREAK[1], P_CODE, 'hop', 'Bb', 'song', bass='bassn', comp='marimba', lead='mute', kit='bongo', energy=3,
      bpm=126, mood='bouncy', arc='build', what='"Nope!" Dot nhảy vào: "I\'m a little beetle!" — Blink và Dot cùng bật tấm cánh tách tách: "See? Beetle wing cases!"; chụp → sticker 2',
      emo='bất ngờ, vui', why='Đáp án bật ra thành màn đồng diễn: nảy lệch phách 126 BPM, marimba chặn hợp âm, bongo, trumpet bịt "wah" đáp theo mỗi cú bật cánh.')
G.sec('"No!" · Oh, okay, yes', P_CODE, CODE0, 'polka', 'Bb', 'song', bass='tuba', comp='accordion', lead='xylo', kit='comic', energy=2, tr='fill',
      bpm=116, mood='funny', arc='build', what='"Blink, any more secrets?" — "No!" (khoanh tay) nhưng đuôi tự nháy lộ… "Oh, okay, yes!"',
      emo='tinh nghịch, hài', why='Tật chối "No!… okay, yes" là gag tính cách: polka "oom-pah" 116 BPM ở giọng trưởng (bản cũ: rình rập Mi giáng), tuba, accordion, xylophone lí lắc như cười trộm (polka + kazoo đã quen ở 3 tập).')
G.sec('mật mã · hộp nhạc', CODE0, P_GLOW, 'twinkle', 'Bb', 'song', bass='bassn', arp='rhodes', lead='celesta', kit='rim', energy=2,
      bpm=116, mood='cute', arc='build', what='"Some fireflies flash a secret code!" Blink nháy ngắn-ngắn-dài, dải mật mã hiện dưới kính; một bạn ở xa nháy đáp',
      emo='kỳ diệu, bí ẩn vui', why='Mật mã ánh sáng là một câu nhạc: hộp nhạc 3+3+2 trên phím điện, rim click của bossa, celesta đáp đúng lúc bạn ở xa nháy lại.')
G.sec('cả vườn · điệp khúc 1', P_GLOW, HIT['snap3'], 'hero', 'Bb', 'song', bass='tuba', comp='piano', lead='horn', arp='strings', kit='epic', energy=3, tr='riser',
      bpm=120, mood='epic', arc='peak', what='Lùi ra toàn cảnh: "Light up, everyone!"; cả vườn nháy theo nhịp dế của Chirp, điệp khúc lần 1 "Cold light, beetle wings, secret code!" (đọc vào phách), ô sticker sáng theo từng cụm; Rollo lăn ngang mặt trăng',
      emo='phấn khích, vỡ oà', why='Cao trào của tập: dàn dây spiccato, kèn đồ chơi chơi giai điệu điệp khúc dưới câu để trẻ nhớ, timpani mở đầu, tiếng dế của Chirp mỗi phách, vỗ tay phách 2 và 4. 120 BPM vì cả vườn nháy đúng phách của hình.')
G.mark('chụp → sổ', HIT['snap3'], HIT['stamp3'], 'break', 'Bb', 'marimba harp', 2, mood='happy', arc='end', what='Kính chụp đám đom đóm, máy xuyên mặt kính, sticker 3 dán vào sổ',
       emo='háo hức', why='Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính.')
G.sec('sổ · bossa sáo', HIT['stamp3'], HIT['flip'][0], 'bossa', 'F', 'Fmaj7 Bbmaj7', bass='bassn', comp='pluck', lead='xylo', kit='rim', energy=2, cue=False,
      bpm=116, mood='happy', arc='end', what='Đủ ba sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang',
      emo='vui, thoả mãn', why='Sau cao trào là niềm vui thu hoạch: bossa của tập trở lại, ukulele gảy kiểu guitar bossa, xylophone đáp sau câu cửa miệng; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · ánh lóe trên kính', HIT['flip'][0], HIT['wink'], 'stride', 'Bb', 'Bb Gm Eb F', bass='tuba', comp='piano', lead='reed', kit='jazz', energy=2,
      bpm=112, mood='funny', arc='end', what='Lật trang về vườn đêm: ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp… "Is it winking at me?"',
      emo='ngờ vực, buồn cười', why='Gag cần nhạc nhẹ để nghe từng cú lóe: ragtime 112 BPM ở giọng trưởng (bản cũ: rón rén Sol thứ), clarinet hỏi "hử?" giữa các cú lóe, búng tay.')
G.sec('nháy đáp · vui', HIT['wink'], P_CH2, 'bossa', 'Bb', 'Bbmaj7 Eb', bass='bassn', comp='rhodes', lead='marimba', kit='rim', energy=3, tr='run',
      bpm=132, mood='bouncy', arc='end', what='Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng nhỏ nháy đáp ba lần rồi bay vòng lên vui sướng',
      emo='vui, ấm áp', why='Gag được giải: bossa nhanh nhất tập (132 BPM), marimba reo theo ba cú nháy đáp.')
G.sec('điệp khúc 2 · ba sticker', P_CH2, CTA0, 'bossa', 'Bb', 'song', bass='bassn', comp='marimba', lead='steel', kit='clap', energy=3, tr='fill',
      bpm=120, mood='happy', arc='end', what='Điệp khúc lần 2 "Cold light, beetle wings, secret code!": đốm sáng nhỏ nháy theo ba cụm, ba sticker bí mật bật lên trên trời',
      emo='vui, đọc theo', why='Bossa của tập ở cả ban (marimba chặn, vỗ tay): trống thép chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi kết', CTA0, LOOP0, 'bounce', 'Bb', 'song', bass='bassn', comp='harp', lead='toypiano', kit='pop', energy=2, tr='pickup',
      bpm=120, mood='cute', arc='end', what='"Can YOU blink a secret code?" (trẻ nháy mắt theo); chữ móc trở lại', emo='tinh nghịch, mời gọi',
      why='Nảy nhẹ 120 BPM, piano đồ chơi hát, đàn hạc đệm: câu hỏi gọn, ấm; chữ móc trở lại với hợp âm Si giáng.')
G.sec('nối vòng lặp', LOOP0, DUR, 'bossa', 'Bb', 'song', **HOOK, cue=False, arc='open', reprise=True,
      what='Đốm sáng phình thành vòng tròn, mở về khung đầu (Blink vụt qua kính)', emo='tò mò',
      why='Mở đầu của vòng sau: bossa của móc bắt đầu lại ngay trước điểm lặp, cùng 120 BPM, nên vòng lặp nghe liền một mạch.')
G.answer(end('L05') + .1, end('L09') + .03, end('L12') + .06, HIT['wink'])
G.play()


os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Glow-Code Bossa" (Si giáng trưởng, bossa nova — phím điện, rim clave, glockenspiel "tiếng của ánh sáng"; điệp khúc "Cold light, beetle wings, secret code!" ở kèn đồ chơi và trống thép)')

# — Móc: hợp âm Si giáng ở giây 0; đuôi bùng sáng: marimba chạy lên (dải cao, nhỏ, dưới "My tummy can!") —
M(bassn(46, .5), 0., 1.0); strum(marimba, (70, 74, 77, 82), 0., .3, .5); M(T._ting(mf(101), .5), 0., .12, .4)
seq(marimba, (82, 86, 89, 94), end('L02') + .03, .06, .2, .3, d=.3)            # sau "My tummy can!" (không đè lời)
# — Logo: nhạc hiệu 0,8 s của kênh, nốt chủ Si giáng —
_x = sting(1., root=70); _s = int(S0 * SR); mus[_s:_s + len(_x)] += _x * .9          # sting() trả về stereo
# — Bí mật 1: râu dấu hỏi = mô-típ bí mật (celesta, trước "Look! No fire!"); Blink cười "ha-ha" (xylophone, sau câu) —
secret(M, celesta, 82, HIT['ask'] + .02, .12, .35, .25)
seq(xylo, (82, 0, 86), end('L05') + .1, .12, .3, .3, d=.2)
for h in (HIT['snap1'], HIT['snap2'], HIT['snap3']):
    seq(marimba, (70, 74, 77, 82, 86), h + .04, .06, .28, .2, ramp=.1)              # "chụp": marimba chạy lên (ban nhạc kênh)
for h in (HIT['snap1'], HIT['snap2']): M(T.gliss(79, 100, .45, .22, 'harp'), h + .1, .45)
# — Bí mật 2: khựng (một lớp mỏng: vibraphone run run), tuba "bwomp" ngắn sau "Nope!"; tấm cánh = mô-típ bí mật (sau "wing cases") —
for k in range(4): M(T._ting(mf(86 if k % 2 else 89), .2, .5), BREAK[0] + .02 + k * .11, .07, .2)
M(tuba(46, .25, .9, -2.), end('L07') + .03, .5)
secret(M, xylo, 82, end('L09') + .03, .1, .35, .25)
# — Bí mật 3: "Okay, yes." ("hì", một nốt celesta sau câu); cả vườn: tiếng dế của Chirp giữ nhịp mỗi phách, timpani mở điệp khúc 1 —
M(celesta(86, .3), end('L12') + .05, .2, .3)
c0, c1 = HIT['chirp']; k = 0
while c0 + k * BEAT < c1:
    tc = c0 + k * BEAT; M(chirp(1.), tc, (.45 if k % 2 == 0 else .32) * (.45 if speaking(tc, .1) else 1.), .5); k += 1   # dưới lời: nhỏ lại
M(riser(.7, .7), HIT['wide'][0] - .1, .25)
M(timpani(46, .9), P_GLOW + .02, .3)                                                  # mở cảnh cả vườn (trước lời, không đè điệp khúc)
# — Điệp khúc: vỗ tay phách 2 và 4, trẻ vỗ theo —
for nm in ('L18', 'L19'):
    p0 = L[nm]['t'] + L[nm]['tune']['pre']; b = 60 / 120
    for kk in (1, 3, 5):
        M(clap(.9), p0 + kk * b, .16, -.2); M(clap(.7), p0 + kk * b + .012, .1, .25)
# — Chụp → sổ: đàn hạc qua mặt kính; sticker; Blink lao vào trang: xylophone trượt xuống —
M(T.gliss(81, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
ti = HIT['zoomOut'][1]; strum(harp, (65, 69, 72, 77), ti, .35, .9); M(celesta(89, 1.0), HIT['stamp3'] + .02, .3, .3)
seq(xylo, (89, 86, 82, 77, 74), HIT['gulp'] + .02, .05, .35, .1, d=.2)
M(celesta(94, .8), HIT['mini'] + .02, .3, .4)
M(T.gliss(77, 101, .45, .3, 'harp'), HIT['flip'][0] + .02, .7)                       # lật trang
# — Gag: nháy mắt: celesta chạy lên; chữ móc trở lại: hợp âm Si giáng nhỏ; nốt dẫn Fa → Si giáng ở 0,0 —
seq(celesta, (82, 86, 89), HIT['wink'] - .02, .1, .3, .3, d=.5)
strum(pluck, BBMAJ + (70,), HIT['recall'] + .45, .22, .8)
M(bassn(41, .3), DUR - BEAT / 2, .8)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 1,0 dưới câu theo phách, ≈ 0,8 dưới câu nói) —
LV = [(0, .85), (.3, .86), (S0, .95), (S1 + .1, .86)]
for l in LINES:
    LV += [(l['t'], .8 if not l.get('tune') else 1.0), (end(l['id']), .86)]
LV += [(HIT['ask'], .9), (HIT['snap1'], .9), (HIT['stamp1'] + .2, .86), (BREAK[0], .6), (HIT['clack'][0], .95), (HIT['snap2'], .9), (HIT['stamp2'] + .2, .86),
       (HIT['tattle'][0], .9), (HIT['reply'][0], .92), (HIT['wide'][0], .95), (HIT['snap3'], .9), (HIT['stamp3'] + .3, .85), (HIT['gulp'], .9), (HIT['gulp'] + .5, .85),
       (HIT['flip'][0], .85), (HIT['wink'], .92), (HIT['recall'], .9)]
LV = sorted(LV)
LEVEL = [LV[0]] + [(t, g) for (t, g) in LV[1:] if t > 0]
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, S0, 'high', 'night'), ('title', S0, S1, 'high', 'night'), ('cold', S1, MALLOW, 'normal', 'night'),
          ('mallow', MALLOW, P_BEETLE, 'normal', 'night'), ('riddle', P_BEETLE, BREAK[0], 'normal', 'night'), ('pause', BREAK[0], BREAK[1] + .01, 'calm', 'night'),
          ('beetle', BREAK[1] + .01, P_CODE, 'high', 'night'), ('no', P_CODE, CODE0, 'normal', 'night'), ('code', CODE0, HIT['wide'][0], 'calm', 'night'),
          ('chorus1', HIT['wide'][0], HIT['snap3'], 'peak', 'night'), ('snap3', HIT['snap3'], HIT['zoomIn'][0], 'high', 'night'),
          ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'), ('gag', HIT['flip'][1], HIT['wink'], 'calm', 'night'),
          ('joy', HIT['wink'], P_CH2, 'high', 'night'), ('chorus2', P_CH2, CTA0, 'high', 'night'), ('cta', CTA0, DUR, 'normal', 'night')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 4.}                 # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.5}                 # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def steps(d, n, v=1.):                          # bước chân kiến: tiếng "tách" nhỏ, cao, xen kẽ
    x = np.zeros(int(d * SR))
    for k_ in range(n):
        s = int(k_ * d / n * SR); b = bp(noise(.03), 2500, 7000) * env_exp(.03, .004) * (.5 + .3 * (k_ % 2)); x[s:s + len(b)] += b[:len(x) - s]
    return x * .4 * v
def beep(m, d, v=1.):                           # một cú nháy dài: nốt ngân tròn, có rung nhẹ, tắt mềm
    tt_ = t_(d + .25); f = mf(m) * (1 + .006 * np.sin(2 * np.pi * 6 * tt_))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .25 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    e = np.clip(np.minimum(tt_ / .02, 1), 0, 1) * np.where(tt_ < d, 1., np.exp(-(tt_ - d) / .07))
    return x * e * .16 * v
def roll(d, v=1.):                              # Rollo lăn viên tròn: "rù rù" trầm rất nhỏ, nhịp theo vòng lăn
    tt_ = t_(d); return lp(brown(d), 220) * (.6 + .4 * np.sin(2 * np.pi * 3.2 * tt_)) * np.minimum(1, np.minimum(tt_, d - tt_) / .3) * .5 * v
def hushroll(d, v=1.):                          # trống lăn rất nhỏ khi khựng (dải cao)
    tt_ = t_(d); return bp(noise(d), 2400, 7000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * tt_))) * np.minimum(1, tt_ / .1) * .05 * v
def nom(v=1.):                                  # "nhồm": Crumb ăn kẹo dẻo (hai tiếng bong bóng trầm, mềm)
    return mixl(T.bubble(360, .35, .1, 1.3), np.pad(T.bubble(300, .3, .1, 1.2), (int(.16 * SR), 0)), np.pad(T.bubble(330, .25, .08, 1.3), (int(.32 * SR), 0))) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'zip': lambda e: mixl(T.zip_(e.get('d', .4), 700, 2800, .5), T.swish(e.get('d', .4), .25, 900, 4200, True)),
    'flash': lambda e: mixl(T._ting(mf(e.get('m', 94)), .35, e.get('v', .5)), T.bubble(1800, .2 * e.get('v', .5), .05, 2.)),
    'startle': lambda e: mixl(T.boing(240, .35, .3, 2.4, 16.), T.whistle(600, 1400, .22, .07)),
    'land': lambda e: mixl(thump(.5, 160) * .4, T.plip(900, .4)),
    'turn': lambda e: T.swish(.25, .16, 1400, 4200, True),
    'flare': lambda e: mixl(T.sparkle(.6, .22, 96, 108, 7, 3, 'up'), T._ting(mf(106), .8, .22), np.pad(T.swell(.45, .1, 94, 108), (int(.02 * SR), 0))),   # dưới lời Blink: dải cao, nhỏ
    'glint': lambda e: mixl(T.tink(.55, 4200), T._ting(mf(101), .45, .28)),
    'slots': lambda e: T.pops(3, .08, 84, .32),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'logo': lambda e: T.sparkle(.5, .22, 91, 105, 6, 4, 'up'),
    'stingout': lambda e: T.swish(.3, .3, 3600, 700, False, .2, .3),
    'steps': lambda e: steps(e.get('d', 1.), e.get('n', 8), e.get('v', 1.)),
    'tick': lambda e: mixl(click(1.7 if e.get('n', 0) % 2 == 0 else 1.4, .5) * .45, T.block(98 if e.get('n', 0) % 2 == 0 else 93, .25)),
    'huh': lambda e: mixl(T.boing(300, .3, .22, 2.0, 12.), np.pad(T.blip(86, .3), (int(.1 * SR), 0)), np.pad(T.blip(91, .3), (int(.2 * SR), 0))),
    'munch': lambda e: nom(),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'slotstamp': lambda e: mixl(thump(.7, 120) * .55, hp(noise(.06), 1400) * env_exp(.06, .012) * .45, np.pad(T.ding(89 + 3 * e.get('n', 0), .35, .8), (int(.02 * SR), 0))),
    'bubble': lambda e: mixl(T.pops(3, .06, 79, .3), np.pad(T.bubble(500, .3, .12, 1.8), (int(.12 * SR), 0))),
    'hush': lambda e: hushroll(e.get('d', .5)),
    'pop': lambda e: mixl(pop(.6) * .5, np.pad(T.sparkle(.4, .22, 96, 108, 6, 9, 'down'), (int(.04 * SR), 0))),   # cùng lúc "Nope!": nhỏ, dải cao
    'hop': lambda e: mixl(T.boing(280, .35, .25, 2.4, 16.), T.swish(.3, .18, 900, 3600, True)),
    'clack': lambda e: mixl(clack(1.15 if e.get('n', 0) % 2 == 0 else .9, .9) * .6, T.block(84 if e.get('n', 0) % 2 == 0 else 79, .5), T.swish(.18, .12, 1500, 4500, e.get('n', 0) % 2 == 0)),
    'blush': lambda e: T.sparkle(.4, .25, 93, 105, 5, 2, 'up'),
    'code': lambda e: mixl(T._ting(mf(e.get('m', 93)), .3, .45), beep(e.get('m', 93), e.get('d', .18), .6)),
    'reply': lambda e: mixl(T._ting(mf(e.get('m', 86)), .4, .35), beep(e.get('m', 86), .14, .4)),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'roll': lambda e: roll(e.get('d', 2.)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'sync': lambda e: mixl(*(np.pad(T._ting(mf(m), .35, .12), (int(i * .012 * SR), 0)) for i, m in enumerate((94, 98, 101, 106))), T.sparkle(.3, .08, 98, 108, 4, e.get('n', 0), 'up')),   # dưới điệp khúc: dải cao
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6),
    'ding': lambda e: T.ding(e.get('m', 88), .4, .7),
    'count': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .35), T.block(91 + 2 * e.get('n', 0), .25)),
    'jump': lambda e: mixl(T.boing(220, .4, .35, 2.6, 14.), T.swish(.35, .22, 800, 3800, True)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'wink': lambda e: mixl(T.tink(.45, 4400), T.sparkle(.35, .18, 96, 106, 4, 5, 'up')),
    'badgepop': lambda e: mixl(pop(.5) * .3, T.bubble(900 + 300 * e.get('n', 0), .25, .06, 2.4), np.pad(T._ting(mf((94, 98, 101)[e.get('n', 0) % 3]), .3, .3), (int(.03 * SR), 0))),
    'recall': lambda e: SFX['titlepop'](e) * .6,                 # chữ móc trở lại giữa câu hỏi kết: một tiếng "ting" nhỏ ở dải cao
    'liftfly': lambda e: mixl(T._ting(mf(98), .4, .3), T.swish(.6, .14, 1600, 5200, True)),
    'glowiris': lambda e: mixl(T.swirl(.8, .4, 6, 700, 3000), T.revcymbal(.8, .28), T.sparkle(.8, .25, 89, 105, 8, 11, 'up')),
}
VERB = {'flash': .3, 'flare': .4, 'glint': .4, 'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'glowiris': .35, 'page': .3, 'swipe': .25, 'code': .45, 'reply': .5, 'sync': .45,
        'slotstamp': .3, 'wink': .4, 'pop': .3, 'chorus': .3, 'badgepop': .3}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    x = x * np.minimum(1, np.arange(len(x)) / (.0015 * SR))                         # tấn 1,5 ms: không có đỉnh nhọn khi mã hoá AAC
    if e['type'] == 'roll':                     # Rollo lăn từ phải sang trái trên mặt trăng: tiếng đi theo, chia khúc để đổi pan
        n = len(x); kk = 8
        for i in range(kk): add(fx, x[i * n // kk:(i + 1) * n // kk], e['t'] + i * n / kk / SR, .9, .6 - .9 * i / (kk - 1))
        continue
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); kk = min(len(x), NW - s0); snd[s0:s0 + kk] += x[:kk] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau DUR cộng vào đầu phim ----------
for kk in ('mus', 'fx'):
    b = B[kk]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[kk] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: vườn đêm (night: gió nhẹ, dế xa), trang sổ (paper_room) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=7)[:len(amb)]


# ---------- giọng (mọi câu là giọng TTS gốc, không hát; không vang phòng / lọc trên giọng Miss Loupe, QUALITY.md §9.10) ----------
vox = np.zeros(N)
def _lvl(y): a = np.abs(y); act = y[a > a.max() * .1] if len(y) else y; return 20 * np.log10(np.sqrt(np.mean(act ** 2)) + 1e-9) if len(act) else -99.
VY = {}
for Ln in LINES:
    y, sr = sf.read(os.path.join(HERE, 'voice', Ln['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    VY[Ln['id']] = soxr.resample(y, sr, SR)
LVL = {k_: _lvl(y) for k_, y in VY.items()}
MED = {w: float(np.median([LVL[l['id']] for l in LINES if l['who'] == w])) for w in {l['who'] for l in LINES}}
for Ln in LINES:
    y = VY[Ln['id']] * 10 ** (float(np.clip(MED[Ln['who']] - LVL[Ln['id']], -6, 6)) / 20)
    sg = Ln.get('tune') or {}; y = y * 10 ** ((EMO_DB.get(Ln.get('emo'), 0.) + (CHORUS_DB if sg.get('chorus') else 0.)) / 20)   # điệp khúc nói theo phách to hơn
    y = T.tplimit(y, 10 ** (-3.5 / 20))                          # chặn một đỉnh nhọn lẻ (L14 bản uốn: đỉnh −0,5 dB) để bước chuẩn hoá chung không hạ cả giọng
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −3 dB … cao trào +2,5 dB)


# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= .075 / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
mus *= energy_gain(len(mus))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]
# dưới 4 câu nói (không theo phách) nhạc lùi thêm −3,5 dB, áp sau bước cân mức chung nên không làm nhạc ở chỗ khác to lên (duck dưới câu nói ≥ 8 dB)
_sp = np.zeros(len(mus))
for l in LINES:
    if not l.get('tune'): _sp[int(l['t'] * SR):int((l['t'] + l['dur']) * SR)] = 1
mus *= (1 - (1 - 10 ** (-3.5 / 20)) * uniform_filter1d(_sp, int(.25 * SR)))[:, None]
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
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)          # 12: lời rõ có dư so với ngưỡng 10 dB của qa
print('speech_guard:', ', '.join(f'{k_} {s_:.1f} dB → −{c:.1f} dB' for k_, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Blink, Albie (không cho Miss Loupe: giọng cô khô như SHORT-015); lọc 8,5 kHz chỉ cho giọng được nâng cao độ (Blink +8)
_nl = np.zeros(N); _bl = np.zeros(N)
for Ln in LINES:
    if Ln['who'] != 'loupe': _nl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur']) * SR)] = 1
    if Ln['who'] == 'blink': _bl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur'] + .1) * SR)] = 1
_nl = uniform_filter1d(_nl, int(.03 * SR)); _bl = uniform_filter1d(_bl, int(.03 * SR))
vox = vox * (1 - _bl) + lp(vox, 8500, 4) * _bl
V = np.stack([vox, vox], 1) + T.verb(hp(vox * _nl, 250), .6, 4500) * .12
mix = mus + fx + amb + V
mix = np.tanh(mix * 1.1) / 1.1
mix, I_mix, ceil_db = T.master(mix, 10.5); print(f'master: {I_mix:.1f} LUFS, true-peak ceiling {ceil_db:.1f} dBFS')
nf = int(.02 * SR); mix[:nf] *= np.linspace(0, 1, nf)[:, None]
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
for k_, x in (('mus', mus), ('fx', fx), ('amb', amb), ('vox', V)): sf.write(os.path.join(HERE, 'out', f'stem_{k_}.wav'), x.astype(np.float32), SR, subtype='PCM_16')
print('out/mix.wav', f'{len(mix) / SR:.2f} s')
