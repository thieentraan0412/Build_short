"""Âm thanh của SHORT-010 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Rewind Pond Hop" (Mi giáng trưởng; samba là điệu riêng của tập từ lượt chống trùng 11/2026). Lớp nhịp theo cảnh
  _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài hát) + accomp=True +
  G.theme (chủ đề của tập = điệp khúc "Big eyes, tiny eyes, flying backwards!"). Không ai hát (§8.3): giai điệu điệp khúc do nhạc cụ
  hát chính của cảnh chơi (kèn trumpet ở lần 1, trống thép ở lần 2).
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Mọi âm thanh tổng hợp bằng code; không dùng mẫu của bên thứ ba. Phim phát vòng lặp: nốt Si giáng (bậc năm) ở cuối dẫn về hợp âm Mi giáng ở 0,0.
(26/11/2026) Dựng lại từ bản 44 s (lớp nhịp cũ, duck .82): giữ màu nhạc của tập (samba lễ hội nghìn Crumb, mô-típ bốn nốt của Zip đi lên khi
bay tới và đi NGƯỢC xuống khi bay lùi, rón rén của Crumb là pizzicato + bassoon, làn mưa nốt toy piano ở các ô mắt)."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, thump, pop, click, clack, compress, add
from band import mf, pluck, marimba, bassn, celesta, harp, xylo, trumpet, trombone, tuba, pizz, toypiano, riser, sting, clap, timpani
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
P_ZOOM, P_RING, P_SNEAK, P_NOPE, P_EYES, P_CH1, P_GAG, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
S0, S1 = HIT['sting']
CH1 = L['L17']['t']; CH2 = L['L18']['t']
BREAK = (round(end('L06') + .01, 3), round(L['L07']['t'] - .01, 3))   # khựng hài trước "Nope!"
HOVER0 = round(end('L08') + .02, 3)                      # Zip đứng yên giữa trời (sau câu "It can even fly backwards!")
EYE1 = round(end('L09') + .03, 3)                        # Crumb ló vào mắt kép (sau câu "Each eye has thousands of tiny eyes!")
LOTS0 = round(L['L11']['t'] - .3, 2)                     # "That's a lot of Crumbs!" (kính lùi ra)
CH2S = round(CH2 - .03, 2)                               # cảnh điệp khúc 2 bắt đầu ngay trước câu
CTA0 = round(L['L16']['t'] - .13, 2)                     # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần I của bài)
LOOP0 = round(end('L16') + .06, 2)                       # nhạc rón rén của móc bắt đầu lại ngay sau câu hỏi kết (nối vòng lặp)


# ---------- nhạc: "Rewind Pond Hop" — Mi giáng trưởng; bảng cảnh (Sound Design Plan) theo bài hát ----------
# Điệu riêng của tập: SAMBA (surdo, tamborim, agogô) ở "Nope!" bay lùi, lễ hội nghìn Crumb, sổ và điệp khúc 2.
# Mô-típ bốn nốt của Zip (Mi♭–Sol–Si♭–Mi♭): đi lên khi Zip bay tới, đi NGƯỢC xuống (đảo thứ tự) khi Zip bay lùi.
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
MOTIF = (75, 79, 82, 87)                                           # Mi♭ Sol Si♭ Mi♭: Zip bay tới; đảo ngược = Zip bay lùi
EBMAJ = (63, 67, 70, 75)

AVOID = [(0, .3), (S0 - .05, S1 + .1), (HIT['zipUp'][0] - .05, HIT['zipUp'][0] + .4), (HIT['eyesGlow'][0] + .25, HIT['eyesGlow'][0] + .8),
         (HIT['caught'] - .05, HIT['caught'] + .6), (HIT['snap1'] - .05, HIT['stamp1'] + .4), BREAK, (end('L07'), end('L07') + .45),
         (HIT['snap2'] - .05, HIT['stamp2'] + .4), (HIT['dive'][0] - .05, HIT['dive'][0] + .5), (HIT['refl'][0] - .05, HIT['refl'][1] + .2),
         (HIT['out'][0] - .05, HIT['out'][0] + .5), (HIT['snap3'] - .05, HIT['stamp3'] + .5), (HIT['gulp'] - .1, HIT['gulp'] + .5),
         (HIT['flip'][0] - .05, HIT['flip'][1] + .1), (HIT['pout'][0] - .05, HIT['pout'][0] + .6), (HIT['zipOut'][0] - .05, HIT['zipOut'][1] + .2),
         (HIT['boo'] - .05, HIT['boo'] + .5), (HIT['recall'] - .05, HIT['recall'] + .5)]
G = Groove(M, BEAT, LINES, meter=4, seed=10, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "BIG eyes, TI-ny eyes, FLY-ing BACK-wards" — 5 1' 6 5 3 6 6 4 3 (theo Mi giáng), nhịp móc kép cho khoảng trống ngắn
G.theme([7, 12, 9, 7, 4, 9, 9, 5, 4], [0, .5, 1.5, 2, 2.5, 3.5, 4, 4.5, 5], every=14., first=False)
TIP = dict(bass='pizzbass', comp='bassoon', lead='pizz', kit='wood', energy=2, bpm=120, mood='funny')   # rón rén của Crumb: nhảy chân sáo, vui (không rình rập)
G.sec('móc · Crumb rón rén', 0, S0, 'skip', 'Eb', 'song', **TIP, cue=False, arc='open',
      what='Crumb nhón chân rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?"',
      emo='tinh nghịch, bất ngờ', why='Nhảy chân sáo 120 BPM (phách của phim, vòng lặp khớp): pizzicato hát nhón từng bước, bassoon đệm như đang nín cười. Trẻ thấy Crumb, Miss Loupe thì không, nên nhạc "rình" cùng trẻ; sáo và glockenspiel chạy mô-típ bốn nốt đi lên khi Zip vụt lên (viết tay).')
G.mark('logo · nhạc hiệu 0,8 s', S0, S1, 'jingle', 'Eb', 'horn marimba bell', 3, mood='epic', arc='open', what='Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên',
       emo='háo hức', why='Nhạc hiệu 0,8 s của kênh (band.sting) ở Mi giáng, khớp đúng cú lao vào kính.')
G.sec('bí mật 1 · mắt chiếm gần hết đầu', S1, P_RING, 'quest', 'Eb', 'song', bass='upright', comp='harp', lead='glock', kit='tri', energy=2,
      bpm=108, mood='magic', arc='build', what='"Let\'s zoom in!" — kính soi đầu Zip: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu: "Its eyes cover most of its head!"',
      emo='kỳ diệu, tò mò', why='Phiêu lưu 108 BPM, đàn hạc đệm, glockenspiel hát như tia lấp lánh trên mắt; đàn hạc vuốt lên khi vòm mắt sáng viền (viết tay, nhỏ dưới lời).')
G.sec('Crumb đi một vòng, mắt theo mãi', P_RING, HIT['stamp1'], 'bounce', 'Eb', 'song', bass='tuba', comp='pizz', lead='reed', kit='comic', energy=2,
      bpm=116, mood='funny', arc='build', what='Vòng nhìn loang quanh Zip; Crumb rón rén đi một vòng, con ngươi của Zip theo mãi: "So it sees almost all around!"; chụp → sticker 1',
      emo='buồn cười, bị bắt quả tang', why='Pop nảy 116 BPM: mỗi lần con ngươi trượt theo là một nốt marimba (viết tay); clarinet cười khúc khích khi Crumb bị bắt gặp, trumpet bịt "bị bắt rồi".')
G.sec('bí mật 2 · "Can I sneak up on it?"', HIT['stamp1'], BREAK[0], 'gallop', 'Eb', 'song', bass='upright', comp='pizzbass', lead='bassoonlo', kit='brush', energy=2, tr='fill',
      bpm=120, mood='bouncy', arc='build', what='Crumb thì thầm: "Can I sneak up on it?" rồi rón rén tới gần Zip từ phía sau', emo='tinh nghịch, háo hức',
      why='Phi ngựa nhịp kép 120 BPM ở giọng trưởng, chổi trống nhỏ dưới lời (không nhịp tim hồi hộp): câu hỏi thì thầm vẫn nổi lên và trẻ háo hức đoán.')
G.mark('khựng trước "Nope!"', BREAK[0], BREAK[1], 'break', 'Eb', 'vibes', 1, mood='funny', arc='build', what='Crumb nhún xuống, sắp vồ… khựng hài',
       emo='tinh nghịch, chờ', why='Khựng hài < 0,8 s ở giọng trưởng (một lớp mỏng: vibraphone run run, trống lăn thì thầm, viết tay) để "Nope!" bật ra rõ.')
G.sec('"Nope!" · Zip bay lùi', BREAK[1], HOVER0, 'samba', 'Eb', 'song', bass='bassn', comp='marimba', lead='xylo', kit='samba', energy=3,
      bpm=132, mood='bouncy', arc='build', what='"Nope!" — Zip bay lùi vụt đi, Crumb vồ trượt; "It can even fly backwards!" Zip bay tới, bay lùi lần nữa',
      emo='bất ngờ, phấn khích', why='Điệu riêng của tập vào lần đầu: samba 132 BPM (surdo, tamborim, agogô) cho màn bay tới – bay lùi; mô-típ của Zip chạy NGƯỢC xuống mỗi lần Zip bay lùi và đi lên khi bay tới (viết tay), nghe ra "tua ngược".')
G.sec('đứng yên giữa trời', HOVER0, HIT['stamp2'], 'float', 'Ab', 'Ab Fm', bass='bassn', comp='harp', lead='vibes', kit='none', energy=2,
      bpm=108, mood='magic', arc='build', what='Zip đứng yên giữa trời trên đầu Crumb, cánh mờ nhoè; Crumb nhảy với; chụp → sticker 2', emo='ngạc nhiên, lơ lửng',
      why='Rải lơ lửng 108 BPM, không trống: nhạc "đứng yên" cùng Zip; vibraphone ngân như cánh rung, rồi hát giai điệu đặc trưng của tập.')
G.sec('vào mắt kép', HIT['stamp2'], P_CH1, 'twinkle', 'Eb', 'song', bass='bassn', comp='celesta', lead='toypiano', kit='tri', energy=2, tr='pickup',
      bpm=108, mood='cute', arc='peak', what='Kính đẩy vào vòm mắt và phình ra phủ cả khung: tổ ong hàng nghìn ô, "Each eye has thousands of tiny eyes!"',
      emo='kinh ngạc', why='Hộp nhạc lấp lánh 108 BPM: toy piano và celesta nhỏ như từng ô mắt; đàn hạc vuốt lên dài theo cú đẩy vào mắt (viết tay).')
G.sec('hàng nghìn Crumb tí hon', P_CH1, round(CH1 - .03, 2), 'samba', 'Eb', 'song', bass='bassn', comp='pluck', lead='marimba', kit='samba', energy=3, tr='riser',
      bpm=124, mood='happy', arc='peak', what='Crumb ló vào, mỗi ô mắt hiện một Crumb tí hon: "Hi there, everybody!" — nghìn Crumb vẫy tay theo',
      emo='vui sướng, buồn cười', why='Lễ hội samba 124 BPM (ukulele chặn như cavaquinho, marimba hát), như một lễ hội nghìn Crumb; làn mưa nốt toy piano lan từ giữa ra khi các hình phản chiếu hiện lên (viết tay).')
G.sec('điệp khúc 1 · nghìn Crumb nhảy', round(CH1 - .03, 2), LOTS0, 'hero', 'Eb', 'song', bass='tuba', comp='strings', lead='trumpet', kit='epic', energy=3, tr='swell',
      bpm=124, mood='epic', arc='peak', what='Điệp khúc lần 1 "Big eyes, tiny eyes, flying backwards!" (đọc vào phách): nghìn Crumb nhảy theo ba cụm từ (giơ tay · nhón chân · ngả người lùi), ô sticker sáng theo; Crumb thè lưỡi',
      emo='phấn khích, vỡ oà', why='Cao trào của tập: dàn dây spiccato, trumpet chơi giai điệu điệp khúc dưới câu để trẻ nhớ, timpani mở đầu, vỗ tay phách 2 và 4.')
G.sec('"That\'s a lot of Crumbs!"', LOTS0, HIT['snap3'], 'stride', 'Ab', 'song', bass='tuba', comp='piano', lead='trombone', kit='march', energy=2, tr='drop',
      bpm=124, mood='funny', arc='peak', what='Kính lùi ra; Miss Loupe cười: "That\'s a lot of Crumbs!"; Zip và Crumb cùng cười', emo='buồn cười',
      why='Ragtime piano cho câu đùa, trombone "wah" cười theo; đàn hạc vuốt xuống khi kính lùi ra (viết tay).')
G.mark('chụp → sổ', HIT['snap3'], HIT['stamp3'], 'break', 'Eb', 'marimba harp', 2, mood='happy', arc='end', what='Kính "chụp", máy xuyên mặt kính, sticker 3 dán vào sổ',
       emo='háo hức', why='Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính.')
G.sec('sổ · samba', HIT['stamp3'], HIT['flip'][0], 'samba', 'Eb', 'Eb Bb', bass='bassn', comp='marimba', lead='horn', kit='samba', energy=2, cue=False,
      bpm=116, mood='epic', arc='end', what='Đủ ba sticker; Zip bay lùi vào; Albie: "Six legs? In you go!", Zip lao vào trang đúng "go!"', emo='tự hào, vui',
      why='Samba của tập trở lại ở sổ, 116 BPM, kèn đồ chơi đáp: đủ ba bí mật là một lễ hội nhỏ; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.')
G.sec('gag · "Can I hold the lens now?"', HIT['flip'][0], HIT['notice'], 'sunny', 'Ab', 'Ab Db Ab Eb', bass='bassn', comp='pluck', lead='accordion', kit='brush', energy=2, tr='fill',
      bpm=112, mood='happy', arc='end', what='Crumb xin cầm kính; Miss Loupe nháy mắt: "Not yet, Crumb!"; Crumb cười trừ', emo='nũng nịu, vui',
      why='Ukulele nắng 112 BPM ở La giáng, accordion hát vui; trombone "wah-WAH" đi lên tinh nghịch khi Crumb cười trừ (viết tay).')
G.sec('gag · lại rón rén', HIT['notice'], P_CH2, 'skip', 'Eb', 'Eb Bb', **TIP, cue=False, arc='end', reprise=True,
      what='Crumb thấy Zip trên ngọn cỏ nến, lại rón rén tới; Zip bay lùi vụt ra khỏi khung phải; "One, two, three…"', emo='tinh nghịch, vui',
      why='Nhạc rón rén của móc trở lại y nguyên (reprise): cùng mạch "Crumb đi rình". Mô-típ của Zip chạy ngược xuống khi Zip bay lùi ra (viết tay).')
G.sec('"…boo!" · giật bắn', P_CH2, CH2S, 'hop', 'Eb', 'song', bass='bassn', comp='pluck', lead='flute', kit='bongo', energy=3, tr='fill',
      bpm=124, mood='funny', arc='end', what='Crumb hét "boo!" vào chỗ trống; đúng lúc đó Zip vào lại từ khung trái, đuôi chạm Crumb; Crumb giật bắn, ngã ngồi cười',
      emo='háo hức → bất ngờ vui', why='Nảy lệch phách 124 BPM: "boo!" là cú chặn cả dàn hợp âm Mi giáng trưởng (viết tay), còi trượt lên khi Crumb giật bắn; sáo cười theo.')
G.sec('điệp khúc 2 · ba sticker', CH2S, CTA0, 'samba', 'Eb', 'song', bass='bassn', comp='marimba', lead='steel', kit='samba', energy=3, tr='riser',
      bpm=124, mood='happy', arc='end', what='Điệp khúc lần 2 "Big eyes, tiny eyes, flying backwards!": ba sticker bí mật bật lên trên trời theo ba cụm, Crumb nhảy theo, Zip bay lùi một vòng',
      emo='vui, đọc theo', why='Samba của tập ở cả ban (marimba chặn, vỗ tay): trống thép chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi kết', CTA0, LOOP0, 'polka', 'Eb', 'song', bass='tuba', comp='pluck', lead='kazoo', kit='toy', energy=2, tr='pickup',
      bpm=124, mood='playful', arc='end', what='"Can YOU see who\'s behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại',
      emo='vui, mời gọi', why='Polka 124 BPM, kazoo cười; dưới câu hỏi kết nhạc nhỏ lại để trẻ trả lời; chữ móc trở lại với hợp âm Mi giáng.')
G.sec('lại rón rén (nối vòng lặp)', LOOP0, DUR, 'skip', 'Eb', 'Eb Bb', **TIP, cue=False, arc='open', reprise=True,
      what='Crumb lại nhón chân rón rén sau lưng Miss Loupe (đúng khung đầu)', emo='tinh nghịch',
      why='Mở đầu của vòng sau: nhạc rón rén của móc bắt đầu lại ngay sau câu hỏi kết, cùng 120 BPM, nên vòng lặp nghe liền một mạch. Phần kết của tập là polka ở cảnh trước.')
G.motif(HOVER0 + .25, 'vibes', .9)                                                   # giai điệu đặc trưng ở khoảng trống khi Zip đứng yên giữa trời
G.answer(HIT['peek'] + .3, HIT['caught'], HIT['pout'][0], HIT['giggle'][0] + .05)
G.play()


os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Rewind Pond Hop" (Mi giáng trưởng, lễ hội samba nghìn Crumb; mô-típ bốn nốt của Zip đi lên khi bay tới, đi ngược xuống khi bay lùi; điệp khúc "Big eyes, tiny eyes, flying backwards!" ở trumpet và trống thép)')

# — Móc: hợp âm Mi giáng ở giây 0; con ngươi trượt: celesta; Zip vụt lên: mô-típ đi lên (glockenspiel, dải cao, nhỏ dưới lời) —
M(bassn(39, .5), 0., 1.0); strum(pluck, EBMAJ, 0., .3, .5); M(glock(94, .5), 0., .1, .4)
M(celesta(94, .4), HIT['peek'] + .02, .16, .2); M(celesta(99, .4), HIT['peek'] + .14, .12, .2)
seq(glock, [m + 12 for m in MOTIF], HIT['zipUp'][0], .07, .2, .1, d=.35)
# — Nhạc hiệu 0,8 s ở cú lao vào kính —
_x = sting(1., root=75); _s = int(S0 * SR); mus[_s:_s + len(_x)] += _x * .9          # sting() trả về stereo
# — Bí mật 1: vòm mắt sáng viền: đàn hạc vuốt lên (nhỏ, dưới lời); tia lấp lánh trên đỉnh đầu: celesta; con ngươi trượt theo Crumb: marimba —
M(T.gliss(75, 99, .5, .26, 'harp'), HIT['eyesGlow'][0] + .3, .5)
seq(celesta, (94, 98, 101), HIT['seam'][0], .1, .14, .3, d=.4)
for i, h in enumerate(HIT['peeks']): M(marimba(86 + 3 * i, .4), h + .01, .2, -.3 + .3 * i)
seq(lambda m, d: trumpet(m, d, mute=1), (79, 75), end('L05') + .04, .16, .24, .2, d=.18)   # "bị bắt quả tang": trumpet bịt hai nốt đi xuống (sau lời)
for h in (HIT['snap1'], HIT['snap2']):
    seq(marimba, (75, 79, 82, 87, 91), h + .04, .06, .28, .2, ramp=.1)              # "chụp": marimba chạy lên (ban nhạc kênh)
    M(T.gliss(79, 100, .45, .22, 'harp'), h + .1, .45)
# — Bí mật 2: khựng (một lớp mỏng: vibraphone run run); Zip bay lùi = mô-típ đảo ngược đi xuống (xylophone, sau "Nope!");
#   bay tới = đi lên; lần lùi thứ hai nhỏ, ở dải cao (dưới lời) —
for k in range(4): M(T._ting(mf(87 if k % 2 else 91), .2, .5), BREAK[0] + .02 + k * .12, .07, .2)
seq(xylo, MOTIF[::-1], end('L07') + .02, .08, .32, .3, d=.25)
seq(glock, [m + 12 for m in MOTIF], HIT['fwd'][0], .07, .13, -.2, d=.3)
seq(glock, [m + 12 for m in MOTIF[::-1]], HIT['back2'][0], .07, .13, .3, d=.3)
M(T.whistle(700, 1500, .3, .9, .02), HIT['reach'], .08, 0)
# — Bí mật 3: đẩy vào mắt: đàn hạc vuốt lên dài (nhỏ, dưới lời); "1000s!": celesta; hình phản chiếu: làn mưa nốt toy piano lan từ giữa ra —
M(T.gliss(70, 101, HIT['dive'][1] - HIT['dive'][0], .26, 'harp', 1.1), HIT['dive'][0], .45)
strum(celesta, (87, 91, 94, 99), HIT['k1000'][0] + .03, .12, .8, .03)
rng = np.random.default_rng(10); RAIN = (87, 89, 91, 94, 96, 99, 101, 103)
for k in range(26):
    tk = HIT['refl'][0] + (HIT['refl'][1] - HIT['refl'][0]) * (k / 26) ** .8 + rng.uniform(0, .03)
    M(toypiano(int(rng.choice(RAIN)), .3), tk, .1 * (1 - .4 * k / 26), rng.uniform(-.7, .7))
for k in range(10): M(toypiano(int(rng.choice(RAIN[2:])), .25), HIT['wave'][0] + .6 + k * .1, .06, -.6 + .12 * k)   # làn sóng vẫy tay
M(timpani(51, .8), CH1 - .25, .22)                                                    # mở điệp khúc 1 (trước lời)
M(T.gliss(99, 75, HIT['out'][1] - HIT['out'][0], .2, 'harp'), HIT['out'][0], .55)
# — Điệp khúc: vỗ tay phách 2 và 4, trẻ vỗ theo —
for nm in ('L17', 'L18'):
    p0 = L[nm]['t'] + L[nm]['tune']['pre']; b = 60 / 124
    for kk in (1, 3, 5):
        M(clap(.9), p0 + kk * b, .15, -.2); M(clap(.7), p0 + kk * b + .012, .09, .25)
# — Chụp → sổ: marimba chạy lên; đàn hạc vuốt; sticker; Zip lao vào trang: xylophone trượt xuống; lật trang —
seq(marimba, (75, 79, 82, 87, 91), HIT['snap3'] + .04, .07, .4, .2, ramp=.1)
M(T.gliss(82, 101, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(97, 80, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
strum(harp, EBMAJ, HIT['zoomOut'][1], .35, .9); M(celesta(94, 1.0), HIT['stamp3'] + .02, .3, .3)
seq(xylo, (94, 91, 87, 82, 79), HIT['gulp'] + .02, .05, .3, .1, d=.2)
M(celesta(99, .8), HIT['mini'] + .02, .3, .4)
M(T.gliss(77, 101, .45, .3, 'harp'), HIT['flip'][0] + .02, .7)
# — Gag: Crumb xìu: trombone "wah-WAH" đi lên (sau "Not yet, Crumb!"); Zip bay lùi ra khung phải: mô-típ ngược; "boo!": cú chặn hợp âm Mi giáng;
#   giật bắn: còi trượt lên; điệp khúc 2, cụm "flying backwards": mô-típ ngược ở dải cao khi Zip bay lùi —
M(trombone(56, .55, 1., 3.), end('L14') + .03, .4, .1)
seq(xylo, MOTIF[::-1], HIT['zipOut'][0] + .02, .08, .36, .6, d=.25)
for m in EBMAJ: M(trumpet(m + 12, .35), HIT['boo'] + .01, .12, .1)
M(trombone(51, .35, 1.), HIT['boo'] + .01, .22, -.1); M(T.whistle(500, 1700, .32, 1., .02), HIT['jump'], .1, .2)
# — Chữ móc trở lại (sau câu hỏi kết): hợp âm Mi giáng nhỏ; nốt dẫn Si giáng → Mi giáng ở 0,0 —
strum(pluck, EBMAJ, max(HIT['recall'], end('L16') + .05), .2, .8)
M(bassn(46, .3), DUR - BEAT / 2, .8)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 1,0 dưới câu theo phách, ≈ 0,8 dưới câu nói) —
LV = [(0, .85), (.3, .86), (S0, .95), (S1 + .1, .86)]
for l in LINES:
    LV += [(l['t'], .8 if not l.get('tune') else 1.0), (end(l['id']), .86)]
LV += [(HIT['caught'] + .1, .9), (HIT['snap1'], .9), (HIT['stamp1'] + .2, .86), (BREAK[0], .6), (HIT['back1'][0] + .5, .95), (HIT['snap2'], .9), (HIT['stamp2'] + .2, .86),
       (HIT['refl'][0], .92), (HIT['out'][0], .92), (HIT['snap3'], .9), (HIT['stamp3'] + .3, .85), (HIT['gulp'], .9), (HIT['gulp'] + .5, .85),
       (HIT['flip'][0], .85), (HIT['boo'] + .25, .92)]
LV = sorted(LV)
LEVEL = [LV[0]] + [(t, g) for (t, g) in LV[1:] if t > 0]
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, S0, 'high', 'pond'), ('title', S0, S1, 'high', 'pond'), ('eyes', S1, P_RING, 'normal', 'pond'),
          ('ring', P_RING, HIT['stamp1'], 'normal', 'pond'), ('sneak', HIT['stamp1'], BREAK[0], 'normal', 'pond'), ('pause', BREAK[0], BREAK[1] + .01, 'calm', 'pond'),
          ('nope', BREAK[1] + .01, HOVER0, 'high', 'pond'), ('hover', HOVER0, HIT['stamp2'], 'calm', 'pond'), ('dive', HIT['stamp2'], P_CH1, 'normal', 'pond'),
          ('crumbs', P_CH1, round(CH1 - .03, 2), 'high', 'pond'), ('chorus1', round(CH1 - .03, 2), LOTS0, 'peak', 'pond'), ('lots', LOTS0, HIT['snap3'], 'normal', 'pond'),
          ('snap3', HIT['snap3'], HIT['zoomIn'][0], 'high', 'pond'), ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'),
          ('gag', HIT['flip'][1], HIT['notice'], 'calm', 'pond'), ('tiptoe', HIT['notice'], P_CH2, 'normal', 'pond'), ('boo', P_CH2, CH2S, 'high', 'pond'),
          ('chorus2', CH2S, CTA0, 'high', 'pond'), ('cta', CTA0, DUR, 'normal', 'pond')]
EDB = {'calm': -8., 'normal': -3., 'high': 1.5, 'peak': 4.}                 # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3., 'normal': 0., 'high': 1., 'peak': 2.5}                 # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def roll(d, v=1.):                              # Rollo lăn viên tròn trên bờ xa: "rù rù" trầm rất nhỏ, nhịp theo vòng lăn
    tt_ = t_(d); return lp(brown(d), 220) * (.6 + .4 * np.sin(2 * np.pi * 3.2 * tt_)) * np.minimum(1, np.minimum(tt_, d - tt_) / .3) * .5 * v
def hushroll(d, v=1.):                          # trống lăn rất nhỏ khi khựng (dải cao)
    tt_ = t_(d); return bp(noise(d), 2400, 7000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * tt_))) * np.minimum(1, tt_ / .1) * .05 * v
def deflate(v=1.):                              # xìu: "phù" xì hơi nhỏ (trombone "wah-WAH" viết tay đi cùng)
    d = .45; tt_ = t_(d); return bp(noise(d), 500, 2500) * np.exp(-tt_ * 5) * .3 * v
def hoverhum(d, v=1.):                          # cánh chuồn chuồn rì rì khi đứng yên giữa trời: gió đập ~30 lần/giây, dải cao, rất nhỏ
    tt_ = t_(d); x = bp(noise(d), 1900, 5200) * (.55 + .45 * np.sin(2 * np.pi * 30 * tt_)) * np.minimum(1, tt_ / .15) * np.minimum(1, (d - tt_) / .2)
    return x * .3 * v
def raspberry(v=1.):                            # lè lưỡi "pbbt": răng cưa trầm rung nhanh
    d = .38; tt_ = t_(d); f = 120 * (1 - .15 * tt_ / d); ph = np.cumsum(f) / SR
    x = lp(2 * (ph % 1) - 1, 1600) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 34 * tt_))) * np.minimum(1, tt_ / .02) * np.minimum(1, (d - tt_) / .08)
    return x * .3 * v
def tipfx(n, v=1.):                             # nhón chân: tiếng gỗ nhỏ cao, hai nốt luân phiên
    return mixl(T.block(91 + 3 * (n % 2), .2 * v), np.pad(T.blip(98 + 3 * (n % 2), .1 * v, .05), (int(.01 * SR), 0)))
def rewindfx(d, v=1.):                          # Zip bay lùi: "zíp" trượt xuống + tiếng "tua ngược" (răng cưa nhanh dần, dải cao)
    tt_ = t_(d); f = 2400 - 1300 * tt_ / d; ph = np.cumsum(14 + 30 * tt_ / d) / SR
    tape = bp(noise(d), 2200, 6500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * ph))) * np.minimum(1, np.minimum(tt_ / .03, (d - tt_) / .08)) * .12
    return mixl(T.zip_(d, 2800, 700, .45), T.swish(d, .22, 4200, 900, False), tape) * v
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(101), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'tiptoe': lambda e: tipfx(e.get('n', 0), e.get('v', 1.)),
    'peek': lambda e: mixl(T.blip(96 + 2 * e.get('n', 0), .28), np.pad(T.tink(.18), (int(.05 * SR), 0))),
    'zip': lambda e: mixl(T.zip_(e.get('d', .4), 700, 2800, .5), T.swish(e.get('d', .4), .25, 900, 4200, True)),
    'rewind': lambda e: rewindfx(e.get('d', .45), e.get('v', 1.)),
    'startle': lambda e: mixl(T.boing(240, .35, .3, 2.4, 16.), T.whistle(600, 1400, .22, .07)),
    'bump': lambda e: mixl(thump(.5, 140) * .45, T.boing(160, .25, .2, 1.6, 12.)),
    'turn': lambda e: T.swish(.25, .16, 1400, 4200, True),
    'slots': lambda e: T.pops(3, .08, 84, .32),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'logo': lambda e: T.sparkle(.5, .22, 91, 105, 6, 4, 'up'),
    'stingout': lambda e: T.swish(.3, .3, 3600, 700, False, .2, .3),
    'shine': lambda e: T.sparkle(.6, .22, 93, 106, 7, 2, 'up'),
    'sparkle': lambda e: T.sparkle(.5, .24, 95, 107, 6, 5, 'up'),
    'ring': lambda e: T.swell(e.get('d', .7), .24, 82, 100),
    'giggle': lambda e: T.giggle(4, .5 * e.get('v', 1.), e.get('m', 86), .1, 3),
    'roll': lambda e: roll(e.get('d', 2.), .8),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'swipe': lambda e: T.swipe(e.get('d', .3), .32, True, e.get('lo', 1500), e.get('hi', 5500)),
    'slotstamp': lambda e: mixl(thump(.7, 120) * .55, hp(noise(.06), 1400) * env_exp(.06, .012) * .45, np.pad(T.ding(89 + 3 * e.get('n', 0), .35, .8), (int(.02 * SR), 0))),
    'hush': lambda e: hushroll(e.get('d', .5)),
    'jump': lambda e: mixl(T.boing(220, .4, .35, 2.6, 14.), T.swish(.35, .22, 800, 3800, True)),
    'flop': lambda e: mixl(thump(.55, 130) * .5, T.splat(.22, 2)) * e.get('v', 1.),
    'hover': lambda e: hoverhum(e.get('d', 1.5), .7),
    'hop': lambda e: mixl(T.boing(280, .35, .25, 2.4, 16.), T.swish(.3, .18, 900, 3600, True)),
    'dive': lambda e: mixl(riser(e.get('d', 1.7), .35), T.swish(e.get('d', 1.7), .18, 1500, 5200, True, .4, .3)),   # dưới câu L09: dải cao, nhỏ
    'facets': lambda e: T.pops(12, .07, 96, .14),
    'pop': lambda e: mixl(T.bubble(1400, .35, .06, 2.6), np.pad(T.ding(96, .25, .7), (int(.03 * SR), 0))),
    'popup': lambda e: mixl(T.boing(200, .4, .35, 2.4, 14.), T.swish(.35, .2, 700, 3200, True)),
    'reflect': lambda e: T.pops(10, .09, 98, .14),
    'wave': lambda e: T.pops(8, .1, 93, .16, True),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'dance': lambda e: mixl(T.pops(4, .05, 96 + 2 * e.get('n', 0), .16), T.sparkle(.3, .1, 98, 108, 4, e.get('n', 0), 'up')),   # dưới điệp khúc: dải cao
    'raspberry': lambda e: raspberry(.9),
    'zoomback': lambda e: T.swish(e.get('d', .9), .3, 4200, 500, False, .4, .3),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: mixl(thump(.8, 110) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6),
    'ding': lambda e: T.ding(e.get('m', 88), e.get('v', .4), .7),
    'count': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .35), T.block(91 + 2 * e.get('n', 0), .25)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'deflate': lambda e: deflate(.8),
    'huh': lambda e: mixl(T.boing(300, .3, .22, 2.0, 12.), np.pad(T.blip(86, .3), (int(.1 * SR), 0)), np.pad(T.blip(91, .3), (int(.2 * SR), 0))),
    'tap': lambda e: mixl(T.tink(.35), T.block(88, .3)),
    'boing': lambda e: mixl(T.boing(180, .55, .45, 2.8, 16.), T.surprise(.35)),
    'badgepop': lambda e: mixl(pop(.5) * .3, T.bubble(900 + 300 * e.get('n', 0), .25, .06, 2.4), np.pad(T._ting(mf((94, 98, 101)[e.get('n', 0) % 3]), .3, .3), (int(.03 * SR), 0))),
    'scurry': lambda e: T.scurry(e.get('d', 1.4), .4, 91, 4),
    'land': lambda e: mixl(thump(.45, 170) * .35, T.plip(1100, .35)),
    'recall': lambda e: SFX['titlepop'](e) * .6,                 # chữ móc trở lại giữa câu hỏi kết: một tiếng "ting" nhỏ ở dải cao
}
VERB = {'zoom': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'page': .3, 'swipe': .25, 'count': .45, 'sparkle': .4, 'shine': .4, 'pop': .3, 'slotstamp': .3,
        'reflect': .4, 'chorus': .3, 'badgepop': .3, 'dance': .3}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    x = x * np.minimum(1, np.arange(len(x)) / (.0015 * SR))                         # tấn 1,5 ms: không có đỉnh nhọn khi mã hoá AAC
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); kk = min(len(x), NW - s0); snd[s0:s0 + kk] += x[:kk] * VERB[e['type']]
fx += T.verb(snd, 1.3) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau DUR cộng vào đầu phim ----------
for kk in ('mus', 'fx'):
    b = B[kk]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[kk] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: bờ ao buổi sáng (pond: nước vỗ, ếch xa), trang sổ (paper_room) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=10)[:len(amb)]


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
    y = T.tplimit(y, 10 ** (-3.5 / 20))                          # chặn một đỉnh nhọn lẻ để bước chuẩn hoá chung không hạ cả giọng (SHORT-007)
    s = int(Ln['t'] * SR); e = min(N, s + len(y)); vox[s:e] += y[:e - s]
vox = norm(compress(norm(vox, .9), thr=.22, ratio=2.5), .85)
vox = vox * energy_gain(len(vox), 1., VDB)                 # giọng theo năng lượng cảnh (êm −3 dB … cao trào +2,5 dB)


# ---------- trộn: nhạc lùi dưới giọng (dưới câu theo phách lùi ít hơn), lời rõ ≥ 11 dB, master −14 LUFS ----------
def rms(x): x = x[np.abs(x).max(1) > 1e-4] if x.ndim > 1 else x[np.abs(x) > 1e-4]; return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.
_e = np.sqrt(uniform_filter1d((mus ** 2).mean(1), int(.6 * SR)) + 1e-14); _ref = np.percentile(_e[_e > 1e-5], 70)
mus = mus * uniform_filter1d(np.clip((_ref / np.maximum(_e, 1e-7)) ** .5, 1, 4), int(.3 * SR))[:, None]   # không có lỗ im của nhạc
mus *= .075 / max(rms(mus), 1e-9); fx *= .55 / max(np.abs(fx).max(), 1e-9); amb *= .022 / max(rms(amb), 1e-9)
mus *= energy_gain(len(mus))[:, None]; amb *= energy_gain(len(amb), .6)[:, None]
# dưới câu nói (không theo phách) nhạc lùi thêm −3,5 dB, áp sau bước cân mức chung nên không làm nhạc ở chỗ khác to lên (duck dưới câu nói ≥ 8 dB)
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
# vang phòng nhỏ cho Crumb, Albie (không cho Miss Loupe: giọng cô khô như SHORT-015); lọc 8,5 kHz chỉ cho giọng được nâng cao độ (Crumb +5)
_nl = np.zeros(N); _bl = np.zeros(N)
for Ln in LINES:
    if Ln['who'] != 'loupe': _nl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur']) * SR)] = 1
    if Ln['who'] == 'crumb': _bl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur'] + .1) * SR)] = 1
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
