"""Âm thanh của SHORT-004 → out/mix.wav (48 kHz stereo) và stems (chuẩn 11/2026b theo SHORT-016, _shared/QUALITY.md §4, §8, §10).
python mix.py   (cần timeline.json + voice/*.wav từ tools/lines.mjs, _shared/tools/voice_regen.py; events.json từ core/render/events.mjs)
- Nhạc: "Ant Parade" (Fa trưởng; diễu hành và second-line là hai điệu riêng của tập từ lượt chống trùng 11/2026: đàn kiến là một đoàn diễu
  hành). Lớp nhịp theo cảnh _shared/audio/groove.py với song=TL['song'] (cảnh chồng câu theo phách dùng chords='song' và BPM của phần bài
  hát) + accomp=True + G.theme (chủ đề của tập = điệp khúc "Sniff with antennae, follow the trail!"). Không ai hát (§8.3): giai điệu điệp
  khúc do nhạc cụ hát chính của cảnh chơi.
- Âm thanh theo cảnh 4 lớp (§10): SCENES (năng lượng calm / normal / high / peak, lớp nền), EMO_DB, ambience.beds, out/scenes.json.
Mọi âm thanh tổng hợp bằng code; không dùng mẫu của bên thứ ba. Phim phát vòng lặp: nốt Đô (bậc năm) ở cuối dẫn về hợp âm Fa ở 0,0.
(23/11/2026) Dựng lại từ bản 52 s (lớp nhịp cũ, nhạc hiệu 2 s, duck .82): giữ màu nhạc của tập (ban kèn diễu hành đồ chơi, second-line,
glockenspiel, tuba), mô-típ bí mật và tiếng "moo" tí hon; bỏ các đoạn thám tử rình rập giọng Rê thứ (không hồi hộp, luôn giọng trưởng)."""
import os, sys, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio')); sys.path.insert(0, os.path.join(LIB, '_shared', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, thump, ding, pop, click, step, compress, add
from band import (fade, mf, pluck, marimba, bassn, kick, clap, bell, horn, pad, riser, glide, sting, pizz, xylo, tuba, tom, celesta, reed,
                  snare, harp, trombone, timpani, secret)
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
rng = np.random.default_rng(23)
def mixl(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
glock = lambda m, d=.6: T._ting(mf(m), d, 1.) * .5
LINES = TL['lines']; L = {l['id']: l for l in LINES}
end = lambda i: L[i]['t'] + L[i]['dur']
def speaking(t, pad_=.05): return any(l['t'] - pad_ <= t < l['t'] + l['dur'] + pad_ for l in LINES)
P_MEET, P_MAP, P_TRAIL, P_FARM, P_GAG, P_CH2 = [p['t0'] for p in TL['song']['parts']][1:]
S0, S1 = HIT['sting']
CH1 = L['L03']['t']; CH2 = L['L18']['t']
CTA0 = round(L['L16']['t'] - .13, 2)                     # cảnh câu hỏi kết bắt đầu ngay trước câu (cùng phần G của bài)
LOOP0 = round(end('L16') + .06, 2)                       # nhạc của móc bắt đầu lại ngay sau câu hỏi kết (nối vòng lặp)
COWS = L['L11']['t'] + 1.38                              # chữ "cows" (đúng như voice/words.js: TINY COWS! hiện ở đây)


# ---------- nhạc: "Ant Parade" — Fa trưởng, đàn kiến diễu hành; bảng cảnh (Sound Design Plan) theo bài hát ----------
# Điệu riêng của tập: DIỄU HÀNH (snare, tuba, glockenspiel, kèn đồ chơi) ở móc, hai lần điệp khúc, vòng lặp; SECOND-LINE (ban kèn diễu phố
# New Orleans: tuba, trombone chặn, snare lệch phách) khi Crumb ra mắt và ở trại rệp.
mus = B['mus']
def M(x, t, g=1., pan=0.): add(mus, x, t, g, pan)
def seq(inst, ns, t0, step_, g=1., pan=0., d=None, ramp=0.):
    for i, n in enumerate(ns):
        if n: M(inst(n, d) if d else inst(n), t0 + i * step_, g * (1 + ramp * i), pan)
def strum(inst, ns, t, g=.4, d=None, spread=.012):
    for k, n in enumerate(ns): M(inst(n, d) if d else inst(n), t + k * spread, g, -.3 + .6 * k / max(1, len(ns) - 1))
FMAJ, BBMAJ, CMAJ = (65, 69, 72), (70, 74, 77), (60, 64, 67)

AVOID = [(0, .3), (HIT['pop'] - .05, HIT['pop'] + .45), (S0 - .05, S1 + .1), (HIT['snap1'] - .05, HIT['stamp1'] + .4), (end('L09'), HIT['trail'] + .3),
         (HIT['snap2'] - .05, HIT['stamp2'] + .4), (HIT['drop'] - .05, HIT['drop'] + .6), (HIT['snap3'] - .05, HIT['stamp3'] + .4), (HIT['gulp'] - .1, HIT['gulp'] + .5),
         (HIT['flip'][0] - .05, HIT['flip'][1] + .1), (HIT['splat'] - .05, HIT['laugh'] + .35), (HIT['recall'] - .05, HIT['recall'] + .5)]
G = Groove(M, BEAT, LINES, meter=4, seed=4, avoid=AVOID, plan=True, song=TL['song'], accomp=True)
# chủ đề của tập (accomp): điệp khúc "SNIFF with an-TEN-nae, FOL-low the TRAIL" — đô đô mi sol la · sol mi rê đô (theo Fa: 1 1 3 5 6 · 5 3 2 1)
G.theme([0, 0, 4, 7, 9, 7, 4, 2, 0], [0, 1, 2, 3, 4, 7, 8, 9, 10], every=14., first=False)
HOOK = dict(bass='tuba', comp='pizz', lead='glock', kit='march', energy=2, bpm=120, mood='playful')
G.sec('móc · diễu hành nhón chân', 0, S0, 'march', 'F', 'song', **HOOK, cue=False, arc='open',
      what='Vụn bánh tự bước đi, ngón tay The Giant "ngửi" hai lần, Crumb bật lên nhấc bổng vụn bánh: "Could you smell with your fingers?" — "Ants can! Well, sort of!"',
      emo='tò mò, buồn cười', why='Ban kèn diễu hành đồ chơi là màu của tập (điệu riêng): pizzicato nhón chân theo vụn bánh, glockenspiel hát câu hỏi, snare diễu hành; Crumb bật lên là một nhát của cả ban (viết tay). 120 BPM: phách của phim, vòng lặp khớp.')
G.mark('logo · nhạc hiệu 0,8 s', S0, S1, 'jingle', 'F', 'horn marimba bell', 3, mood='epic', arc='open', what='Kính giơ lên giữa khung, logo lao vào kính',
       emo='háo hức', why='Nhạc hiệu 0,8 s của kênh (band.sting) ở Fa, khớp đúng cú lao vào kính (bản cũ: nhạc hiệu 2 s và câu "Big secrets of tiny bugs!").')
G.sec('Crumb ra mắt · second-line', S1, L['L06']['t'] - .1, 'secondline', 'F', 'song', bass='tuba', comp='trombone', lead='trumpet', kit='second', energy=2,
      bpm=112, mood='happy', arc='build', what='Crumb vác vụn bánh đi vào, Miss Loupe trượt tới: "This is Crumb, the ant!" — "Let\'s zoom in!"',
      emo='tự hào, háo hức', why='Màn ra mắt như một đoàn diễu phố: second-line 112 BPM (điệu riêng của tập), trombone chặn, trumpet đáp sau tên Crumb, snare lệch phách theo bước chân.')
G.sec('hạt mùi bay vào râu', L['L06']['t'] - .1, HIT['lensOut'], 'float', 'F', 'song', bass='bassn', comp='celesta', lead='flute', arp='harp', kit='tri', energy=2,
      bpm=112, mood='magic', arc='build', what='Kính lớn phóng vào đầu râu, hạt mùi bay từ vụn bánh vào râu: "Ants sniff with their antennae!"',
      emo='kỳ diệu, tò mò', why='Rải đàn hạc như hạt mùi lơ lửng, sáo hát, celesta lấp lánh, triangle; đàn hạc vuốt lên khi kính phóng (viết tay); mô-típ bí mật trên glockenspiel ngay sau câu.')
G.sec('tap, tap · nhảy chân sáo', HIT['lensOut'], P_MAP, 'skip', 'F', 'song', bass='pizzbass', comp='pluck', lead='xylo', kit='toy', energy=2, tr='bump',
      bpm=112, mood='playful', arc='build', what='Kiến thứ hai tới, hai râu chạm "tách tách": "Tap, tap, hello!"; chụp, sticker 1 bay lên ô',
      emo='vui, thân thiện', why='Ukulele nhảy chân sáo, xylophone hát, trống đồ chơi; hai tiếng chạm râu là hai tiếng "tinh" (tiếng động). Marimba chạy lên lúc chụp (tiếng "chụp" của kênh).')
G.sec('tấm bản đồ · "Nope!"', P_MAP, end('L09') + .01, 'stride', 'F', 'song', bass='tuba', comp='piano', lead='mute', kit='wood', energy=2, tr='bump',
      bpm=116, mood='funny', arc='build', what='Crumb giơ tấm bản đồ bé xíu: "So, they follow a map?" — "Nope!" (dấu X)',
      emo='tò mò, tinh nghịch', why='Ragtime 116 BPM ở giọng trưởng (bản cũ: thám tử rình rập Rê thứ), kèn bóp tiếng "wah" dò dẫm như một thám tử tí hon, mõ gỗ (ragtime + trombone đã quen ở 3 tập).')
G.mark('khựng · lặng trước đáp án', end('L09') + .01, P_TRAIL, 'break', 'F', 'tuba', 1, mood='funny', arc='build',
       what='Tuba "bwomp" sau "Nope!", kính hạ xuống mặt đất', emo='buồn cười, chờ', why='Khựng hài ≤ 1,2 s ở giọng trưởng: tuba trượt xuống (viết tay), một lớp mỏng còn lại để không lỗ im.')
G.sec('đường mùi sáng lên', P_TRAIL, CH1 - .02, 'twinkle', 'F', 'song', bass='bassn', comp='harp', lead='bell', arp='glock', kit='tri', energy=2,
      bpm=120, mood='magic', arc='build', what='Trong kính, một con đường sáng màu bạc hà hiện ra: "They follow a smell trail!"',
      emo='kỳ diệu, vỡ lẽ', why='Hộp nhạc lấp lánh 120 BPM, chuông hát, glockenspiel rải: đáp án sáng lên như con đường mùi; chuông lộ đáp án là tiếng đầu tiên sau khoảng lặng.')
G.sec('điệp khúc 1 · đàn kiến diễu hành', CH1 - .02, HIT['snap2'], 'march', 'F', 'song', bass='tuba', comp='strings', lead='xylo', kit='march', energy=3, tr='riser',
      bpm=120, mood='epic', arc='peak', what='Điệp khúc lần 1 "Sniff with antennae, follow the trail!" (đọc vào phách): kính trượt dọc đường mùi, đàn kiến diễu hành đúng phách; Rollo lăn cắt ngang, cả đàn khựng',
      emo='phiêu lưu, vỡ oà', why='Cao trào của tập: điệu diễu hành của tập ở 120 BPM (đàn kiến bước đúng phách phim), dàn dây spiccato, timpani mở đầu; xylophone chơi giai điệu điệp khúc dưới câu để trẻ nhớ; vỗ tay phách 2 và 4.')
G.mark('chụp → chiếc lá', HIT['snap2'], P_FARM, 'break', 'F', 'marimba harp', 2, mood='happy', arc='build', what='Chụp đường mùi, sticker 2 bay lên ô; kính lớn dần sang chiếc lá có rệp',
       emo='háo hức', why='Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt lên theo đường mùi bò lên thân cây.')
G.sec('trại rệp · second-line', P_FARM, COWS - .1, 'secondline', 'F', 'song', bass='tuba', comp='horn', lead='reed', kit='second', energy=2,
      bpm=112, mood='happy', arc='build', what='Râu kiến chạm rệp, giọt ngọt hiện ra, kiến hút: "Some ants keep tiny cows!"',
      emo='vui, ngạc nhiên', why='Second-line của tập trở lại ở trại rệp (lần này kèn đồng chặn, clarinet hát kiểu New Orleans); giọt ngọt là mô-típ bí mật trên xylophone, tuba "moo" tí hon (viết tay, trước câu).')
G.sec('TINY COWS · like milk', COWS - .1, HIT['snap3'], 'polka', 'F', 'song', bass='tuba', comp='accordion', lead='glock', kit='clap', energy=3, tr='fill',
      bpm=112, mood='funny', arc='build', what='Chữ TINY COWS!, Spindle ló ra; Crumb: "They give sweet drops, like milk!", giọt thứ hai rơi trúng vụn bánh',
      emo='phấn khích, buồn cười', why='Polka "oom-pah" vui, accordion và vỗ tay, glockenspiel hát như giọt ngọt; một nhịp trống dồn trước khi chụp.')
G.mark('chụp → sổ', HIT['snap3'], HIT['stamp3'], 'break', 'F', 'marimba harp', 2, mood='happy', arc='end', what='Kính chụp chú rệp, máy xuyên mặt kính, sticker 3 dán vào sổ',
       emo='háo hức', why='Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính.')
G.sec('sổ · ukulele nắng', HIT['stamp3'], HIT['flip'][0], 'sunny', 'F', 'F Bb C F', bass='bassn', comp='pluck', lead='accordion', kit='clap', energy=2, cue=False,
      bpm=124, mood='happy', arc='end', what='Đủ ba sticker; Albie đếm chân con rệp: "Six legs? In you go!", đớp một chú rệp tí hon', emo='tự hào, vui',
      why='Ukulele nắng 124 BPM, accordion hát; dưới giọng trầm của Albie lớp nhịp tự bỏ bass; xylophone trượt xuống khi Albie đớp (viết tay).')
G.sec('gag · Can I hold the lens?', HIT['flip'][0], HIT['gagSniff'], 'hop', 'F', 'F C Bb C', bass='pizzbass', comp='marimba', lead='steel', kit='toy', energy=2,
      bpm=124, mood='bouncy', arc='end', what='Lật trang về khu vườn: Crumb xin cầm kính — "Not yet, Crumb!" (Miss Loupe lắc kính)',
      emo='nài nỉ, tinh nghịch', why='Nảy lệch phách 124 BPM, trống thép (steel drum) hát như lời nài nỉ, marimba chặn; mạch mùa của kênh thành lý do của gag.')
G.sec('gag · I can carry it!', HIT['gagSniff'], HIT['splat'], 'gallop', 'F', 'F C', bass='tuba', comp='pizz', lead='kazoo', kit='comic', energy=3, tr='fill',
      bpm=132, mood='bouncy', arc='end', what='Crumb đánh hơi thấy cây kem của tập 1, đi tới, vác bổng lên, lắc lư rồi… đổ',
      emo='hồi hộp vui, buồn cười', why='Phi nước đại 132 BPM (cảnh nhanh nhất): kazoo hát như Crumb gồng mình, tuba và trống hài dồn lên tới cú đổ; trống dồn khi nhấc (viết tay).')
G.mark('khựng · bẹp!', HIT['splat'], HIT['laugh'], 'break', 'F', 'tuba pluck', 2, mood='funny', arc='end', what='Kem đổ ụp lên mặt kính: "bẹp!"', emo='bất ngờ, hài',
       why='Khựng hài 0,4 s để tiếng "bẹp!" vang rõ, rồi cả ban bật cười bằng một hợp âm Fa.')
G.sec('ngón tay ngửi kem', HIT['laugh'], P_CH2, 'stride', 'F', 'F Bb', bass='tuba', comp='piano', lead='horn', kit='brush', energy=2, tr='pickup',
      bpm=124, mood='funny', arc='end', what='Ngón tay The Giant thò xuống gỡ kem trên mặt kính và "ngửi" hai lần (nối câu móc)', emo='buồn cười, ấm',
      why='Ragtime piano chổi quét, kèn cor hát mềm như một cái nháy mắt: ngón tay biết ngửi đúng như câu hỏi ở đầu phim.')
G.sec('điệp khúc 2 · đàn kiến diễu hành vào', P_CH2, CTA0, 'march', 'F', 'song', bass='tuba', comp='strings', lead='xylo', kit='march', energy=3, tr='bump',
      bpm=120, mood='epic', arc='end', reprise=True, what='Điệp khúc lần 2: đàn kiến diễu hành vào theo phách tới vệt kem, sticker râu và đường mùi bật lên; "Sniff with antennae, follow the trail!"',
      emo='vui, đọc theo', why='Nhắc lại đúng nhạc của điệp khúc 1 (reprise): xylophone chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo.')
G.sec('câu hỏi kết', CTA0, LOOP0, 'bounce', 'F', 'song', bass='bassn', comp='harp', lead='celesta', kit='tri', energy=2,
      bpm=120, mood='cute', arc='end', what='"What can YOU smell right now?" (trẻ trả lời to); chữ móc trở lại', emo='tinh nghịch, mời gọi',
      why='Nảy nhẹ 120 BPM, celesta hát, đàn hạc đệm: câu hỏi gọn, ấm; chữ móc trở lại với hợp âm Fa.')
G.sec('nối vòng lặp', LOOP0, DUR, 'march', 'F', 'song', **HOOK, cue=False, arc='open', reprise=True,
      what='Kính nở ra, bên trong là khung đầu (vụn bánh tự bước đi)', emo='tò mò',
      why='Mở đầu của vòng sau: nhạc diễu hành của móc bắt đầu lại ngay trước điểm lặp, cùng 120 BPM, nên vòng lặp nghe liền một mạch.')
G.answer(end('L02') + .03, end('L06') + .03, end('L09') + .03, HIT['drop'], HIT['laugh'])
G.play()


os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
G.save(os.path.join(HERE, 'out', 'music.json'), color='"Ant Parade" (Fa trưởng, diễu hành + second-line — tuba, snare, glockenspiel, kèn đồ chơi; điệp khúc "Sniff with antennae, follow the trail!" ở xylophone)')

# — Móc: hợp âm Fa ở giây 0; Crumb bật lên = một nhát của cả ban (dải trầm + kèn ngắn, dưới câu hỏi đang đọc) —
M(tuba(41, .5), 0., .9); strum(pluck, FMAJ + (77,), 0., .26, .5); M(T._ting(mf(96), .5), 0., .12, .4)
tp = HIT['pop']; M(kick(), tp, .8); M(tuba(41, .5), tp, .8); M(T.cymbal(1.2, 1., 5000), tp, .1, .15)
for n in (77, 81, 84): M(horn(n, .25, .7), tp, .14)
seq(glock, (77, 81, 84, 89), end('L02') + .03, .07, .3, .25)                          # Crumb cười xong: glockenspiel chạy lên tới kính
# — Nhạc hiệu 0,8 s ở cú lao vào kính —
_x = sting(1., root=77); _s = int(S0 * SR); mus[_s:_s + len(_x)] += _x * .9          # sting() trả về stereo
# — Bí mật 1: đàn hạc vuốt lên khi kính phóng vào đầu râu (sau "Let's zoom in!"); mô-típ bí mật ngay sau câu "antennae" —
M(T.gliss(72, 96, .35, .2, 'harp'), end('L05') + .02, .7)
secret(M, glock, 77, end('L06') + .03, .15, .4, .3)
for h in (HIT['snap1'], HIT['snap2'], HIT['snap3']):
    seq(marimba, (77, 81, 84, 89, 93), h + .04, .06, .28, .2, ramp=.1)
for h in (HIT['snap1'], HIT['snap2']): M(T.gliss(79, 100, .45, .22, 'harp'), h + .1, .45)
# — Bí mật 2: tuba "bwomp" sau "Nope!"; timpani mở điệp khúc 1 —
M(tuba(45, .5, .7, bend=-4), end('L09') + .03, .5)
M(timpani(41, .9), CH1 + .1, .35); M(timpani(48, .6), CH1 + .1 + BEAT * 2, .2)
# — Điệp khúc: vỗ tay phách 2 và 4, trẻ vỗ theo —
for nm in ('L03', 'L18'):
    p0 = L[nm]['t'] + L[nm]['tune']['pre']; b = 60 / 120
    for k in (1, 3, 5):
        M(clap(.9), p0 + k * b + .25, .26, -.2); M(clap(.7), p0 + k * b + .262, .15, .25)
# — Bí mật 3: giọt ngọt = mô-típ bí mật (xylophone); tuba "moo" tí hon (trước câu); đàn hạc vuốt lên đường mùi bò lên thân cây —
secret(M, xylo, 77, HIT['drop'] + .02, .13, .4, .2, last=12)
M(tuba(41, .7, .75, bend=-2), HIT['sip'] - .05, .42)
M(T.gliss(72, 98, HIT['iris2'][1] - HIT['iris2'][0], .24, 'harp'), HIT['iris2'][0], .6)
M(celesta(91, .8), HIT['spindle'][0], .25, .6); M(celesta(86, .8), HIT['spindle'][0] + .18, .2, .6)   # Spindle ló ra
# — Chụp → sổ: đàn hạc qua mặt kính; sticker; Albie đớp: xylophone trượt xuống —
M(T.gliss(79, 100, HIT['zoomIn'][1] - HIT['zoomIn'][0], .28, 'harp'), HIT['zoomIn'][0], .9)
M(T.gliss(96, 79, HIT['zoomOut'][1] - HIT['zoomOut'][0], .2, 'harp'), HIT['zoomOut'][0], .7)
strum(harp, FMAJ + (77,), HIT['zoomOut'][1], .35, .9); M(celesta(96, 1.0), HIT['stamp3'] + .02, .3, .3)
seq(xylo, (101, 96, 93, 89, 84), HIT['gulp'] + .02, .05, .35, .1, d=.2)
M(T.gliss(76, 100, .45, .3, 'harp'), HIT['flip'][0] + .02, .7)
# — Gag: trống dồn trầm khi Crumb gồng nhấc cây kem (dưới câu "I can carry it!": tom trầm, nhỏ); bật cười: hợp âm Fa —
for i in range(10): M(tom(43 + i, .25 + .04 * i), HIT['lift'][0] + i * .06, .3, -.1)
tl = HIT['laugh']; strum(pluck, FMAJ + (77,), tl, .5, .8, .02); M(tuba(41, .6), tl, .8); M(kick(), tl, .7); M(T.cymbal(1.0, 1., 5000), tl, .1, .2)
# — Chữ móc trở lại: hợp âm Fa nhỏ; nốt dẫn Đô → Fa ở 0,0 —
strum(pluck, FMAJ + (77,), HIT['recall'] + .55, .24, .8)
M(tuba(36, .3), DUR - BEAT / 2, .8)

# — cường độ theo cảnh (chuyển mềm 0,3 s): dâng ở khám phá / bất ngờ, hạ dưới lời (≈ 1,0 dưới câu theo phách, ≈ 0,8 dưới câu nói) —
LV = [(0, .85), (.3, .86), (HIT['pop'], .95), (S0, .95), (S1 + .1, .86)]
for l in LINES:
    LV += [(l['t'], .8 if not l.get('tune') else 1.4 if l['id'] == 'L06' else 1.0), (end(l['id']), .86)]   # L06 nằm trong cảnh êm (−10 dB): nâng riêng để nhạc đệm dưới lời không tụt quá 8 dB
LV += [(HIT['snap1'], .88), (HIT['stamp1'] + .2, .85), (end('L09') + .02, .55), (HIT['trail'], .95), (HIT['snap2'], .9), (HIT['stamp2'] + .2, .86),
       (HIT['snap3'], .85), (HIT['stamp3'] + .3, .85), (HIT['gulp'], .9), (HIT['gulp'] + .5, .85), (HIT['flip'][0], .85),
       (HIT['splat'], .92), (HIT['recall'], .9)]
LV = sorted(LV)
LEVEL = [LV[0]] + [(t, g) for (t, g) in LV[1:] if t > 0]
tt = np.arange(len(mus)) / SR; lev = np.full(len(mus), LEVEL[0][1])
for (t, g), (_, g0) in zip(LEVEL[1:], LEVEL[:-1]): lev = np.where(tt >= t - .15, np.where(tt < t + .15, g0 + (g - g0) * (tt - t + .15) / .3, g), lev)
mus *= lev[:, None]


# ---------- thiết kế âm thanh theo cảnh: mỗi cảnh một mức năng lượng và một lớp nền (QUALITY.md §10) ----------
SCENES = [('hook', 0, S0, 'high', 'meadow'), ('title', S0, S1, 'high', 'meadow'), ('meet', S1, L['L06']['t'] - .1, 'normal', 'meadow'),
          ('scent', L['L06']['t'] - .1, HIT['lensOut'], 'calm', 'meadow'), ('taps', HIT['lensOut'], HIT['iris1'][1], 'normal', 'meadow'),
          ('map', HIT['iris1'][1], end('L09') + .01, 'normal', 'meadow'), ('pause', end('L09') + .01, HIT['trail'], 'calm', 'meadow'),
          ('trail', HIT['trail'], CH1 - .02, 'normal', 'meadow'), ('chorus1', CH1 - .02, HIT['snap2'], 'peak', 'meadow'), ('snap2', HIT['snap2'], P_FARM, 'high', 'meadow'),
          ('farm', P_FARM, COWS - .1, 'normal', 'meadow'), ('cows', COWS - .1, HIT['zoomIn'][0], 'high', 'meadow'), ('album', HIT['zoomIn'][0], HIT['flip'][1], 'normal', 'paper_room'),
          ('ask', HIT['flip'][1], HIT['gagSniff'], 'normal', 'meadow'), ('lift', HIT['gagSniff'], HIT['laugh'], 'high', 'meadow'), ('finger', HIT['laugh'], P_CH2, 'normal', 'meadow'),
          ('chorus2', P_CH2, CTA0, 'high', 'meadow'), ('cta', CTA0, DUR, 'normal', 'meadow')]
EDB = {'calm': -10., 'normal': -3., 'high': 1.5, 'peak': 4.}                # dB cho nhạc và nền (tiếng động: một nửa)
VDB = {'calm': -3.5, 'normal': 0., 'high': 1., 'peak': 2.5}                # giọng cũng theo cảnh, nhẹ hơn nhạc
def energy_gain(n, k=1., table=None):
    t_s = np.arange(n) / SR; g = np.zeros(n); table = table or EDB
    for _, a, b, en, _a in SCENES: g[(t_s >= a) & (t_s < b)] = table[en] * k
    g = uniform_filter1d(g, int(.5 * SR)); return 10 ** (g / 20)


# ---------- tiếng động theo sự kiện ----------
fx = B['fx']
def steps(d, n, v=1.):                          # bước chân bé xíu: tiếng "tách" nhỏ, cao, xen kẽ
    x = np.zeros(int(d * SR))
    for k in range(n):
        s = int(k * d / n * SR); b = bp(noise(.03), 2500, 7000) * env_exp(.03, .004) * (.5 + .3 * (k % 2)); x[s:s + len(b)] += b[:len(x) - s]
    return x * .35 * v
def sniff(v=1.):                                # "khịt": hơi thở hút vào ngắn, lọc dải
    tt_ = t_(.22); return bp(noise(.22), 900, 4000) * np.sin(np.pi * tt_ / .22) ** 2 * (1 + tt_ / .22) * v * .3
def buzzer(): tt_ = t_(.32); return fade(lp(np.sign(np.sin(2 * np.pi * 140 * tt_)), 1600) * .3, .005, .04)
def roll(d):                                    # viên tròn của Rollo: lộc cộc nhỏ mỗi vòng quay + tiếng lăn trầm
    x = lp(brown(d), 220) * .5 * np.minimum(1, t_(d) / .4) * np.minimum(1, (d - t_(d)) / .4)
    for k in range(int(d / .42)):
        s = int((k * .42 + .1) * SR); b = click(.55, .5) * .5; x[s:s + len(b)] += b[:len(x) - s]
    return x * .7
def march(n):                                   # một bước của cả đàn kiến (đúng phách): vài tiếng "tách" sát nhau, dải cao, nhỏ
    x = np.zeros(int(.12 * SR))
    for k in range(4):
        s = int((k * .018 + .004 * (n % 2)) * SR); b = bp(noise(.025), 3200, 8000) * env_exp(.025, .004) * (.6 + .1 * k); x[s:s + len(b)] += b[:len(x) - s]
    return x * .45
def stampN(n):
    return mixl(thump(.8, 95 + 18 * n) * .7, hp(noise(.07), 1200) * env_exp(.07, .012) * .6, T._ting(mf((79, 84, 88)[n % 3]), .35, .35))
SFX = {
    'titlepop': lambda e: mixl(T.bubble(1600, .5, .06, 2.4), np.pad(T._ting(mf(103), .5, .35), (int(.02 * SR), 0))),
    'wordpop': lambda e: mixl(T.boing(220 + 120 * e.get('n', 0), .35, .3, 2.4, 16.), np.pad(pop(.6) * .45, (int(.02 * SR), 0)), T.bubble(1300 + 500 * e.get('n', 0), .35, .05, 2.4)),
    'steps': lambda e: steps(e.get('d', 1.), e.get('n', 8), e.get('v', 1.)),
    'sniff': lambda e: sniff(e.get('v', 1.)),
    'popup': lambda e: mixl(T.boing(200, .5, .4, 2.4, 14.), np.pad(pop(.6) * .5, (int(.03 * SR), 0))),
    'blip': lambda e: T.blip(e.get('m', 88), .3),
    'slots': lambda e: T.pops(3, .08, 84, .32),
    'swipe': lambda e: T.swipe(e.get('d', .3), e.get('v', .32), True, e.get('lo', 1500), e.get('hi', 5500)),
    'swish': lambda e: T.swish(e.get('d', .45), e.get('v', .4), e.get('lo', 350), e.get('hi', 2600), e.get('up', True)),
    'zoom': lambda e: mixl(riser(.4, .8), T.whistle(420, 1250, .4, .12)),
    'logo': lambda e: T.sparkle(.5, .22, 91, 105, 6, 4, 'up'),
    'logopop': lambda e: mixl(T.bubble(1500, .3, .05, 2.4), T.tink(.12, 4800)),
    'stingout': lambda e: T.swish(.3, .3, 3600, 700, False, .2, .3),
    'thud': lambda e: mixl(thump(.6, 90) * .6, T.paper(.15, .25, 3, 2)),                   # vụn bánh đặt xuống đất
    'punch': lambda e: T.swish(.25, .3, 1500, 6000, True, .85, .1),
    'scent': lambda e: mixl(T.sparkle(e.get('d', 2.) * .5, .3, 88, 103, 8, 3, 'up'), np.pad(T.sparkle(.8, .2, 91, 108, 6, 5), (int(.9 * SR), 0))),
    'swishout': lambda e: T.swish(.5, .45, 400, 2800, False),
    'tap': lambda e: mixl(click(.6, .4) * .5, T._ting(mf(e.get('m', 91)), .4, .35)),
    'textpop': lambda e: T.textpop(.7, 86 + 2 * e.get('n', 0)),
    'snap': lambda e: mixl(click(1., .25) * .8, np.pad(click(.8, .2) * .5, (int(.045 * SR), 0)), np.pad(T.sparkle(.45, .3, 93, 108, 6, 7, 'up'), (int(.06 * SR), 0))),
    'slotstamp': lambda e: mixl(thump(.7, 120) * .55, hp(noise(.06), 1400) * env_exp(.06, .012) * .45, np.pad(T.ding(89 + 3 * e.get('n', 0), .35, .8), (int(.02 * SR), 0))),
    'lensgrow': lambda e: mixl(T.swirl(e.get('d', .5), .45, 6, 900, 3600), T.sparkle(.45, .3, 91, 108, 6, 9, 'up')),
    'paper': lambda e: T.paper(.3, .4, 4, 2),
    'buzzer': lambda e: buzzer(),
    'reveal': lambda e: mixl(bell(84, .8), bell(91, .5), np.pad(T.sparkle(.7, .3, 91, 108, 7, 2, 'up'), (int(.05 * SR), 0))),
    'glide': lambda e: T.swish(e.get('d', 4.), .14, 300, 1800, True, .5, .5),
    'march': lambda e: march(e.get('n', 0)),
    'chorus': lambda e: mixl(T.sparkle(.55, .2, 92, 104, 5, 3, 'up'), T.tink(.3)),
    'roll': lambda e: roll(e.get('d', 1.8)),
    'freeze': lambda e: mixl(T.blip(91, .3), np.pad(T.blip(84, .25), (int(.12 * SR), 0))),
    'climb': lambda e: mixl(T.swirl(e.get('d', .5), .35, 5, 700, 3000), T.swish(e.get('d', .5), .25, 600, 3000, True)),
    'drop': lambda e: mixl(T.plip(900, .45), np.pad(T.sparkle(.5, .3, 91, 103, 4, 8), (int(.04 * SR), 0))),
    'sip': lambda e: mixl(glide(2400, 1700, .3, .12), bp(noise(.3), 3000, 6500) * np.sin(np.pi * t_(.3) / .3) * .06) if e.get('hi') else mixl(glide(900, 380, .3, .25), bp(noise(.3), 600, 2200) * np.sin(np.pi * t_(.3) / .3) * .12),
    'fall': lambda e: T.whistle(1400, 500, e.get('d', .35), e.get('v', .25)),
    'boing': lambda e: T.boing(e.get('f0', 150), .5, .3 * e.get('v', .5) / .5, 2.2, 14.),
    'zoomin': lambda e: mixl(T.swish(e.get('d', .3), .42, 600, 5200, True, .15, .25), riser(e.get('d', .3), .4)),
    'zoomout': lambda e: mixl(T.swish(e.get('d', .35), .3, 500, 3800, False, .25, .2), np.pad(T.paper(.3, .35, 5, 4), (int(.1 * SR), 0))),
    'page': lambda e: mixl(T.paper(.35, .45, 5, 1), T.bubble(520, .3, .09)),
    'stamp': lambda e: stampN(e.get('n', 2)),
    'ding': lambda e: T.ding(e.get('m', 88), e.get('v', .4), .7),
    'count': lambda e: mixl(T.blip(84 + 3 * e.get('n', 0), .35), T.block(91 + 2 * e.get('n', 0), .25)),
    'gulp': lambda e: mixl(T.paper(.3, .45, 5, 2), T.boing(170, .45, .4, 2.2, 14.), np.pad(T.bubble(420, .35, .12, 1.4), (int(.08 * SR), 0))),
    'pops': lambda e: T.pops(e.get('n', 6), e.get('step', .035), e.get('m', 84), e.get('v', .5)),
    'flip': lambda e: mixl(T.paper(e.get('d', .5), .5, 7, 3), T.swish(e.get('d', .5), .22, 700, 3200, True)),
    'hop': lambda e: T.boing(260, .3, .2, 2.4, 16.),                                       # Crumb nhảy lên xin cầm kính (nhỏ, trước câu)
    'wiggle': lambda e: mixl(T.tink(.12, 4200), np.pad(T.tink(.1, 3700), (int(.12 * SR), 0))),   # kính lắc "chưa được" (dải cao)
    'windup': lambda e: T.windup(e.get('d', .5), .22),
    'wobble': lambda e: T.wobble(110, .6, .3, 7, .2),
    'splat': lambda e: T.splat(.6, 3),
    'tink': lambda e: T.tink(.35, e.get('f', 3800)),
    'squeak': lambda e: mixl(glide(1400, 2200, .18, .2, .1), np.pad(glide(2000, 1300, .15, .15, .1), (int(.2 * SR), 0))),
    'badgepop': lambda e: mixl(pop(.5) * .35, T.bubble(900 + 300 * e.get('n', 0), .3, .06, 2.4), np.pad(T.tink(.14, 4600 + 400 * e.get('n', 0)), (int(.03 * SR), 0))),
    'recall': lambda e: SFX['titlepop'](e) * .6,                 # chữ móc trở lại giữa câu hỏi kết: một tiếng "ting" nhỏ ở dải cao
    'ringiris': lambda e: mixl(T.swirl(.7, .4, 6, 700, 3000), T.revcymbal(.7, .3)),
}
VERB = {'scent': .5, 'reveal': .45, 'lensgrow': .5, 'climb': .4, 'tink': .4, 'swipe': .25, 'pops': .25, 'page': .3, 'zoom': .3, 'stamp': .15, 'drop': .4,
        'chorus': .3, 'titlepop': .3, 'ding': .4, 'flip': .3, 'count': .45, 'slotstamp': .3, 'badgepop': .3, 'ringiris': .3}
missing = sorted({e['type'] for e in EV} - SFX.keys())
if missing: sys.exit(f'mix.py: no sound for event types {missing}')
snd = np.zeros(NW)
for e in EV:
    x = SFX[e['type']](e)
    x = x * np.minimum(1, np.arange(len(x)) / (.0015 * SR))                         # tấn 1,5 ms: không có đỉnh nhọn khi mã hoá AAC
    if e['type'] == 'roll':                     # Rollo lăn từ phải sang trái: tiếng đi theo, chia khúc để đổi pan
        n = len(x); k = 8
        for i in range(k): add(fx, x[i * n // k:(i + 1) * n // k], e['t'] + i * n / k / SR, .9, .6 - .9 * i / (k - 1))
        continue
    add(fx, x, e['t'], 1., e.get('pan', 0))
    if e['type'] in VERB: s0 = int(e['t'] * SR); k = min(len(x), NW - s0); snd[s0:s0 + k] += x[:k] * VERB[e['type']]
fx += T.verb(snd, 1.1) * .35
fx *= energy_gain(len(fx), .5)[:, None]                  # tiếng động theo năng lượng cảnh (một nửa mức của nhạc)


# ---------- vòng lặp: phần dư sau DUR cộng vào đầu phim ----------
for k in ('mus', 'fx'):
    b = B[k]; tail = b[N0:].copy(); b[:len(tail)] += tail; B[k] = b[:N].copy()
mus, fx = B['mus'], B['fx']


# ---------- Lớp 4 – nền theo bối cảnh: vườn ban ngày sát mặt đất (meadow), trang sổ (paper_room) ----------
amb = B['amb']; amb += AMB.beds(DUR, [(a, b, nm) for _, a, b, _e, nm in SCENES], speaking=speaking, seed=4)[:len(amb)]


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
mus, GUARD = T.speech_guard(mus, fx, vox, LINES, 12.)          # 12: lời rõ có dư so với ngưỡng 10 dB của qa (bản đầu 11,1–11,5 dB)
print('speech_guard:', ', '.join(f'{k} {s_:.1f} dB → −{c:.1f} dB' for k, s_, c in GUARD) or 'không câu nào phải hạ')
# vang phòng nhỏ cho Crumb, Albie (không cho Miss Loupe: giọng cô khô như SHORT-015); lọc 8,5 kHz chỉ cho giọng được nâng cao độ (Crumb)
_nl = np.zeros(N); _cr = np.zeros(N)
for Ln in LINES:
    if Ln['who'] != 'loupe': _nl[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur']) * SR)] = 1
    if Ln['who'] == 'crumb': _cr[int(Ln['t'] * SR):int((Ln['t'] + Ln['dur'] + .1) * SR)] = 1
_nl = uniform_filter1d(_nl, int(.03 * SR)); _cr = uniform_filter1d(_cr, int(.03 * SR))
vox = vox * (1 - _cr) + lp(vox, 8500, 4) * _cr
V = np.stack([vox, vox], 1) + T.verb(hp(vox * _nl, 250), .6, 4500) * .12
mix = mus + fx + amb + V
mix = np.tanh(mix * 1.1) / 1.1
mix, I_mix, ceil_db = T.master(mix, 10.5); print(f'master: {I_mix:.1f} LUFS, true-peak ceiling {ceil_db:.1f} dBFS')
nf = int(.02 * SR); mix[:nf] *= np.linspace(0, 1, nf)[:, None]
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
for k, x in (('mus', mus), ('fx', fx), ('amb', amb), ('vox', V)): sf.write(os.path.join(HERE, 'out', f'stem_{k}.wav'), x.astype(np.float32), SR, subtype='PCM_16')
print('out/mix.wav', f'{len(mix) / SR:.2f} s')
