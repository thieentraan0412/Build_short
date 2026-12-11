// SHORT-020 · Is a Spider a Bug? Nope! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8). Một nguồn thời gian duy nhất
// cho hình, phụ đề, giọng nói, nhạc. Tập A (mở SERIES-002 "Is It a Bug?"), Spindle ra mắt: lưới phim 4/4 ở 120 BPM, 23 ô nhịp = 46 s,
// phát vòng lặp: khung cuối là đúng khung đầu (Spindle thả mình lộn ngược trước kính của Miss Loupe trên bàn của Albie).
// Ba bí mật: 8 chân (Dot đếm), 2 phần thân (so với 3 của Dot), nhiều loài nhện có 8 mắt (tám Miss Loupe phản chiếu). Cả tập là một
// chữ "Nope!": Albie "BZZT! Not a bug!", sticker bằng tơ bị nhổ ra, "Is it my turn yet?" — "Nope!".
// KHÔNG AI HÁT (QUALITY.md §8.3): Miss Loupe nói bằng giọng SHORT-015 (af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// Câu của cô vào đúng phách của bài (tune); bài hát nằm ở nhạc nền (nhạc cụ chơi giai điệu điệp khúc dưới câu điệp khúc và ở khoảng trống).
// Spindle không có `home` trong voices.js (không có câu theo phách): hai câu của cô là câu nói.
import { song, resolveLines, cardsOf, cardClashes, resolveSong, STANDARD as STD } from '../../_shared/song.js';
import { VOICES, CATCH_TUNE } from '../../_shared/voices.js';
export const STANDARD = STD;
// mốc từ thật của câu nói (voice/words.js, _shared/tools/wordtimes.py ghi sau bước giọng): phụ đề chạy chữ đúng lúc nói
const WORDT = await import('./voice/words.js').then(m => m.default).catch(() => ({}));
// độ dài thật của từng câu (voice/dur.js, tools/lines.mjs ghi từ voice/dur.json): câu theo phách lấy dur ở đây
const DURS = await import('./voice/dur.js').then(m => m.default).catch(() => ({}));
export const BPM = 120, BEAT = 60 / BPM, METER = 4, BAR = BEAT * METER;
export const at = (bar, beat = 0) => (bar * METER + beat) * BEAT;
export const PACE = 1;                                        // tập A: câu nói ở tốc độ chuẩn của giọng (Miss Loupe: pace .85 của voices.js)

export const DUR = at(23);
// phần của bài hát (mỗi phần một BPM, ≥ 108): t0 và phách
const B126 = 60 / 126, B116 = 60 / 116, B124 = 60 / 124, B112 = 60 / 112;
export const P = { legs: 3.8, body: 13.4, ch1: 18.2, eyes: 21.7, alb: 27.4, ch2: 40.0 };
const hb = (t0, b, k) => +(t0 + k * b).toFixed(3);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0

// mốc hành động: hình (film.js), tiếng (EV, mix.py) và nhạc cùng đọc
export const HIT = {
  words: [0, .12],
  // móc: Spindle (vừa thả xuống từ cuối phim) nảy trên sợi tơ, lộn ngược, mặt đối mặt với kính → Miss Loupe giật mình nhảy lùi (vẫn cười);
  // Dot ló ra sau lưng Albie; Spindle xoay một vòng trên sợi tơ, chỉ chân về phía trang sổ; hai dấu hỏi; ba ô sticker trống hiện ra
  spring: [0, 1.1], startle: [.12, .62], dotPeek: [1.0, 1.4], twirl: [1.75, 2.3], puzzle: [2.2, 2.9],
  titleOut: [2.55, 2.85], slots: 2.75, raise: 2.7,
  sting: [3.0, 3.8],                                          // logo 0,8 s lồng vào cú lao vào kính (titleSting)
  // bí mật 1: kính lớn trên bàn: Spindle đứng (đã lật lại) giữa bàn, Dot nhảy dọc tám chân, đếm; Dot giơ 6 chân, Spindle vẫy 8 chân
  sixUp: null, eightUp: null,                                 // điền từ mốc từ thật bên dưới (wordAt)
  snap1: 13.45, fly1: [13.5, 13.95], stamp1: 14.0,
  // bí mật 2: kính lùi ra, Dot và Spindle đứng cạnh nhau; số 1-2-3 bật trên Dot, 1-2 trên Spindle
  snap2: 17.6, fly2: [17.65, 18.1], stamp2: 18.15,
  // điệp khúc lần 1: về bàn, cả nhóm nhún theo tarantella; ô 1, 2 nảy theo lời, ô 3 còn "?"
  back: [18.15, 18.55],
  // bí mật 3: Spindle thả mình xuống ngay trước kính lớn (thẳng người) → cận mặt: tám mắt, mỗi mắt một Miss Loupe tí hon; Spindle chớp từng mắt
  lensUp: 21.15, drop2: [21.7, 22.25], snap3: 27.15, zoomIn: [27.25, 27.55], zoomOut: [27.55, 27.9], stamp3: 28.0,
  // sổ: Spindle thả xuống trang, đứng cạnh ba sticker; Albie đếm chân → "BZZT! Not a bug!": trang bật, Spindle vọt lên theo sợi tơ như yo-yo
  hopIn: [28.15, 28.65], bzzt: null, yoyo: null, flip: [31.2, 31.65],
  // gag: Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán vào trang của Albie; Albie đớp, nhai, "PTOO!" nhổ ra;
  // sticker bay dính lên mặt kính của Miss Loupe; "Is it my turn yet?" — "Nope!" (Miss Loupe bóc sticker ra, dấu X)
  weave: [31.8, 33.2], sneak: [33.2, 33.7], gulp: 33.9, chew: [33.9, 34.5], spit: 34.55, flyLens: [34.6, 35.05], splat: 35.05,
  peel: [37.35, 37.85], giggle: 38.2, swing: [38.65, 39.8],
  // điệp khúc lần 2 → CTA: cả nhóm nhảy, ba sticker bật lên; "Spider legs... six or eight?": Spindle vẫy tám chân;
  // Spindle kéo tơ vọt lên khỏi khung rồi thả xuống lại, chữ móc trở lại (khung đầu)
  wiggle: null, zipUp: [45.15, 45.5], recall: 45.4, dropBack: [45.5, 46.0], loop: [45.5, 46.0],
  // trứng phục sinh: Mr. Rollo ló ra trên bậu cửa sổ (trong nhà), sau cuốn sách nhỏ: ở điệp khúc 1, cuối gag và lúc CTA
  spindle: true, rollo: [[18.8, 20.8], [37.8, 39.9], [43.2, 44.9]],
};
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.sting[0] },
  { id: 'title', t0: HIT.sting[0], t1: HIT.sting[1] },      // logo 0,8 s lồng vào cú lao vào kính (qa.py nhận ra tập A)
  { id: 'legs', t0: HIT.sting[1], t1: HIT.stamp1 },          // bí mật 1: Dot đếm 8 chân
  { id: 'body', t0: HIT.stamp1, t1: HIT.stamp2 },            // bí mật 2: 3 phần thân và 2 phần thân
  { id: 'chorus', t0: HIT.stamp2, t1: P.eyes },              // điệp khúc lần 1
  { id: 'eyes', t0: P.eyes, t1: HIT.zoomIn[0] },             // bí mật 3: tám Miss Loupe trong tám mắt
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },       // sổ: "BZZT! Not a bug!"
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                   // sticker bằng tơ, "Is it my turn yet?" — "Nope!", điệp khúc 2, CTA, vòng lặp
];

// ---------- bài hát của tập: "Eight-Leg Tarantella", Sol trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'G', film: BPM,
  motif: '5:.5 5:1 4:.5 2:1',                                  // câu mở của điệp khúc ("EIGHT legs, TWO parts"): hai nốt đứng rồi bước xuống
  parts: [
    { t0: 0, bpm: 120, chords: 'G D7' },                       // A · móc (Spindle hỏi)
    { t0: P.legs, bpm: 126, chords: 'G C D7 G' },              // B · Dot đếm 8 chân, "Bugs have six legs…"
    { t0: P.body, bpm: 116, chords: 'G C D7 G' },              // C · 3 phần thân và 2 phần thân
    { t0: P.ch1, bpm: 124, chords: 'D7 G' },                   // D · điệp khúc lần 1
    { t0: P.eyes, bpm: 112, chords: 'G G C D7' },              // E · tám mắt, tám Miss Loupe
    { t0: P.alb, bpm: 132, chords: 'C D7 G G' },               // F · sổ, BZZT, gag (không có câu theo phách)
    { t0: P.ch2, bpm: 124, chords: 'D7 G' },                   // G · điệp khúc lần 2 (cùng nhịp, cùng hợp âm với D)
  ],
});
// Bản nhạc của điệp khúc: nhạc cụ chơi dưới câu điệp khúc (groove.py) và ở khoảng trống (G.theme)
const CHORUS = { mode: 'sing', chorus: 'eightlegs', notes: '5:.5 5:1 r:.5 4:.5 2:1 r:.5 3:.5 2:.5 1:1' };   // "EIGHT legs, TWO parts? NOT a BUG!": đứng, bước xuống, đáp về Sol

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js. say: chữ đưa vào TTS
// khi chữ gốc bị đọc / nghe sai; asr: chữ Whisper phải nghe ra (tiếng tượng thanh). em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối.
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', emo_k: 1.4, who: 'spindle', t: .3, dur: 1.847, pace: .72, text: 'Is a spider a bug?', em: ['spider', 'bug'],
    why: 'tốc độ chuẩn của Spindle (.95) đọc 5,8 âm tiết/s (> 4,0 cho trẻ 4–8 tuổi): .684, cả hai Whisper đúng' },   // móc: Spindle lộn ngược, hy vọng
  { id: 'L02', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P.legs, B126, .5) } },
  { id: 'L03', emo: 'excited', who: 'dot', pace: .8, text: 'One, two, three, four, five, six, seven, eight legs!', say: 'One... two... three... four... five... six... seven... eight legs!', em: ['eight', 'legs'],
    why: 'đếm chậm, mỗi số một nhịp (QUALITY.md §9.7: mỗi số ≥ 0,35 s; dấu phẩy cho các số cách nhau 0,28–0,36 s, dấu "..." cho 0,36–0,52 s), hình bật số theo mốc từ thật',
    tune: { mode: 'sing-talk', at: hb(P.legs, B126, 3.5), notes: '1:.75 2:.75 3:.75 4:.75 5:.75 6:.75 5:.5 5:.25 6:.5 5:1' } },   // đếm leo lên theo phách
  { id: 'L04', emo: 'calm', who: 'loupe', text: 'Bugs have six legs. Spiders have eight!', em: ['six', 'eight'],
    tune: { mode: 'sing-talk', at: hb(P.legs, B126, 13), notes: '5:.5 5:.5 3:.5 5:1 r:.5 5:.5 6:.5 4:.5 5:1.5' } },   // giải thích: rõ từ
  { id: 'L05', emo: 'calm', who: 'loupe', text: 'Bugs have three body parts. Spiders have two!', em: ['three', 'parts', 'two'],
    tune: { mode: 'sing-talk', at: hb(P.body, B116, .5), notes: '3:.5 3:.5 5:.5 5:.5 6:.5 5:1 r:.5 6:.5 5:.5 6:.5 4:1.5' } },
  { id: 'L06', emo: 'happy', who: 'loupe', text: 'Eight legs, two parts? Not a bug!', em: ['eight', 'two', 'bug'], tune: { ...CHORUS, at: P.ch1 } },
  { id: 'L07', emo: 'surprised', who: 'loupe', text: 'Wow! Eight of me!', em: ['eight'],
    tune: { mode: 'half-sing', at: hb(P.eyes, B112, 1.5), notes: "1':1 r:.5 5:.5 6:.5 5:1" } },                     // bất ngờ vui: reo lên rồi nảy
  { id: 'L08', emo: 'curious', who: 'loupe', text: 'Many spiders have eight eyes!', em: ['eight', 'eyes'],
    tune: { mode: 'half-sing', at: hb(P.eyes, B112, 6), notes: "5:.5 5:.5 3:.5 5:.5 6:.5 5:.5 1':1.5" } },
  { id: 'L09', emo: 'proud', who: 'albie', t: 29.45, dur: 1.62, text: 'BZZT! Not a bug!', say: 'Buzz! Not a bug!', asr: 'Buzz! Not a bug!', em: ['not'], catch: true,
    why: 'Kokoro đánh vần "BZZT"/"Bzzt" thành B-Z-Z-T (2,65 s, base.en nghe "BeZT", small.en nghe "B-Z-Z-T"): đọc "Buzz!" (cả hai Whisper đúng, 1,62 s), tiếng còi "bzzt" là tiếng động; phụ đề giữ câu cửa miệng của kênh' },   // sổ: câu cửa miệng có hành động (trang bật)
  { id: 'L14', emo: 'excited', who: 'dot', t: 32.25, dur: 1.533, pace: .889, text: 'Wow! A silk sticker!', em: ['silk'],
    was: 'Wow, a silk sticker!', why: 'gag dài 4,4 s không lời: Dot reo lên lúc Spindle dệt xong; "Wow," ở .72–.765 base.en nghe "stick area", "Wow!" ở .8 cả hai Whisper đúng' },
  { id: 'L10', emo: 'happy', emo_k: .5, who: 'spindle', t: 35.4, dur: 1.741, pace: .72, text: 'Is it my turn yet?',
    why: 'tốc độ chuẩn đọc 5,2 âm tiết/s: .684; emo playful nâng giọng Spindle lên 183 Hz (gần Miss Loupe 2 nửa cung): happy, uốn nhẹ .5; bỏ từ nhấn (từ nhấn của câu hỏi không nổi)' },           // gag: câu cửa miệng của Spindle
  { id: 'L11', emo: 'playful', who: 'loupe', t: 37.35, dur: .628, text: 'Nope!', catch: true },                           // gag: bóc sticker ra
  { id: 'L12', emo: 'happy', who: 'loupe', text: 'Eight legs, two parts? Not a bug!', em: ['eight', 'two', 'bug'], tune: { ...CHORUS, at: hb(P.ch2, B124, .5) } },
  { id: 'L13', emo: 'happy', who: 'loupe', t: 43.15, dur: 1.891, pace: .9223, text: 'Spider legs, six or eight?', em: ['legs', 'eight'], cta: true,
    was: 'Spider legs... six or eight?', why: 'dấu "..." làm câu dài 2,5 s (> 2 s) và base.en nghe thừa "and" ở đầu câu; bỏ dấu, đọc .83 (ở .81 base.en nghe thừa "A" ở đầu câu; .83 cả hai Whisper đúng, 1,89 s)' },   // CTA: trẻ trả lời to "Eight!"
], { durs: DURS });
export const SECRET = { kw: ['eight', 'legs', 'two', 'parts', 'eyes', 'spider', 'spiders'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
const L = id => LINES.find(l => l.id === id);
// hết đoạn nhạc của câu id (nốt cuối của tune): hình nhảy theo điệp khúc chạy hết đoạn nhạc, không dừng khi lời hết
export const spanEnd = id => { const l = L(id), ns = (l.sung || l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune / chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.sung || l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  const nw = l.text.split(/\s+/).length; return +(l.t + l.dur * (w + .3) / nw).toFixed(3);
};
// Dot đếm: hình bật số đúng lúc giọng đọc số (mốc từ thật); tám chân
export const DOTCOUNT = [0, 1, 2, 3, 4, 5, 6, 7].map(i => wordAt('L03', i));
HIT.sixUp = wordAt('L04', 2); HIT.eightUp = wordAt('L04', 6);
// phần thân: "three" → ba số trên Dot, "two" → hai số trên Spindle
export const PARTS = [0, 1, 2].map(k => +(wordAt('L05', 2) + k * .22).toFixed(3)).concat([0, 1].map(k => +(wordAt('L05', 7) + k * .24).toFixed(3)));
// tám hình phản chiếu bật lên theo "Eight" (L07), tám mắt chớp lần lượt trong L08
export const EYEPOP = [0, 1, 2, 3, 4, 5, 6, 7].map(k => +(wordAt('L07', 1) + k * .1).toFixed(3));
export const BLINKS = [0, 1, 2, 3, 4, 5, 6, 7].map(k => +(L('L08').t + .25 + k * .26).toFixed(3));
// sổ: Albie gõ trang theo chân Spindle (3 nhịp) rồi "BZZT!" đúng lúc nói
export const ALBCOUNT = [0, 1, 2].map(k => +(HIT.hopIn[1] + .1 + k * .22).toFixed(3));
HIT.bzzt = +(L('L09').t + .08).toFixed(3); HIT.yoyo = [HIT.bzzt, +(HIT.bzzt + 1.2).toFixed(3)];
HIT.wiggle = [wordAt('L13', 0), +(L('L13').t + L('L13').dur + .2).toFixed(3)];

// 6 nhịp kể chuyện (Task.md mục C)
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Spindle lộn ngược trên sợi tơ trước kính: "Is a spider a bug?"; Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay chỉ vào sổ' },
  { id: 'setup', t0: HIT.titleOut[0], t1: L('L03').t, what: 'Ba ô sticker trống; logo lao vào kính; "Let\'s zoom in!": Spindle đứng trên bàn, Dot cạnh chân' },
  { id: 'discovery', t0: L('L03').t, t1: HIT.flip[1], what: 'Dot đếm 8 chân · 6 chân và 8 chân · 3 phần thân và 2 phần thân · điệp khúc 1 · tám Miss Loupe trong tám mắt · sổ: "BZZT! Not a bug!"' },
  { id: 'surprise', t0: HIT.flip[1], t1: L('L12').t, what: 'Spindle dệt sticker bằng tơ, lén dán vào sổ; Albie đớp rồi nhổ "PTOO!", sticker dính lên kính; "Is it my turn yet?" — "Nope!"' },
  { id: 'payoff', t0: L('L12').t, t1: L('L13').t, what: 'Điệp khúc lần 2: hai dữ kiện thành câu điệp khúc để nhớ (nhạc cụ chơi giai điệu), ba sticker bật lên' },
  { id: 'cta', t0: L('L13').t, t1: DUR, what: '"Spider legs... six or eight?": Spindle vẫy tám chân; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu)' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, bàn của Albie, máy đẩy vào; Spindle nảy trên sợi tơ trước kính', why: 'hành động ở khung 0: nhân vật mới lộn ngược, chữ móc nảy' },
  { t: HIT.startle[0], kind: 'rung nhẹ, Miss Loupe nhảy lùi', why: 'phản ứng bằng hành động trong 1 s đầu' },
  { t: HIT.twirl[0], kind: 'đẩy vào Spindle xoay trên tơ, chỉ chân về trang sổ', why: 'bí ẩn chưa giải: cô muốn vào sổ' },
  { t: HIT.sting[0], kind: 'logo lao vào kính → kính lớn trên bàn', why: 'nhận diện kênh ≤ 0,8 s, vào thẳng bí mật 1' },
  { t: 5.0, kind: 'đẩy vào chân trái của Spindle, Dot bắt đầu đếm', why: 'người nói (Dot) trên hình, bí mật bắt đầu "xảy ra"' },
  { t: 7.0, kind: 'lia trong kính theo Dot nhảy sang chân bên phải', why: 'kính không đứng quá 3 s trong lúc đếm' },
  { t: 9.0, kind: 'lùi ra, chữ 8 LEGS!', why: 'chốt số chân vừa đếm' },
  { t: 11.0, kind: 'lia sang Dot giơ 6 chân (số 6), chữ 6 vs 8', why: 'so sánh 6 và 8 bằng hình' },
  { t: HIT.snap1, kind: 'chụp, sticker 1 bay lên ô', why: 'lấp ô 1 "8 LEGS"' },
  { t: 13.2, kind: 'kính đặt hai bạn cạnh nhau, đẩy vào Dot', why: 'ba số 1-2-3 bật trên thân Dot' },
  { t: 15.2, kind: 'lia sang Spindle', why: 'hai số 1-2 bật trên thân Spindle' },
  { t: HIT.back[0], kind: 'chụp, sticker 2 bay lên ô; về bàn rộng', why: 'điệp khúc lần 1: cả nhóm nhún, ô 1, 2 nảy theo lời' },
  { t: 19.2, kind: 'đẩy nhẹ vào nhóm đang nhảy', why: 'giữ nhịp đổi hình trong điệp khúc' },
  { t: HIT.drop2[0], kind: 'Spindle thả xuống ngay trước kính lớn', why: 'mở cảnh đặc trưng' },
  { t: 22.0, kind: 'lao vào mặt Spindle: tám mắt, tám Miss Loupe', why: 'khoảnh khắc wow: cảnh đặc trưng' },
  { t: 24.2, kind: 'lia trong kính dọc hàng mắt, mắt chớp lần lượt', why: '"many spiders have eight eyes": đếm được tám mắt' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.hopIn[0], kind: 'Spindle thả xuống trang, đẩy vào Albie', why: '"BZZT! Not a bug!" nói trong lúc có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về bàn, Spindle dệt tơ', why: 'mở gag: đạo cụ là sticker bằng tơ' },
  { t: HIT.gulp, kind: 'đẩy vào Albie đớp, nhai, nhổ', why: 'gag: "PTOO!"' },
  { t: HIT.splat, kind: 'rung, sticker dính lên kính của Miss Loupe', why: 'bất ngờ buồn cười' },
  { t: 37.3, kind: 'đẩy vào Miss Loupe bóc sticker, dấu X', why: '"Nope!": câu trả lời của cả tập' },
  { t: HIT.swing[0], kind: 'lùi ra: Spindle đu tơ vào giữa nhóm', why: 'dẫn vào điệp khúc cuối' },
  { t: 40.0, kind: 'cả nhóm nhảy, ba sticker bật lên', why: 'điệp khúc lần 2: trẻ đọc theo' },
  { t: 42.8, kind: 'đẩy vào Spindle vẫy tám chân', why: 'CTA: trẻ đếm và trả lời to' },
  { t: HIT.zipUp[0], kind: 'Spindle vọt lên khỏi khung, thả xuống lại; chữ móc trở lại', why: 'vòng lặp liền về khung đầu' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: .4, shot: '1', frame: 'Medium · desk · loop frame', dur: '2.6 s', line: 'Is a spider a bug?' },
  { t: 6.4, shot: '5', frame: 'Big lens · Dot counts', dur: '3.4 s', line: 'One, two, three… eight legs!' },
  { t: 10.6, shot: '7', frame: 'Big lens · 6 vs 8', dur: '2.9 s', line: '♪ Bugs have six legs. Spiders have eight!' },
  { t: 15.6, shot: '10', frame: 'Big lens · 3 vs 2 parts', dur: '3.6 s', line: '♪ Bugs have three body parts…' },
  { t: 18.6, shot: '11', frame: 'Wide · chorus 1', dur: '3.4 s', line: '♪ Eight legs, two parts? Not a bug!' },
  { t: 22.6, shot: '14', frame: 'Big lens · 8 eyes', dur: '2.0 s', line: '♪ Wow! Eight of me!' },
  { t: 29.0, shot: '17', frame: 'Album · BZZT', dur: '1.8 s', line: 'BZZT! Not a bug!' },
  { t: 32.0, shot: '18', frame: 'Medium · silk sticker', dur: '1.4 s', line: '(weaving)' },
  { t: 35.2, shot: '20', frame: 'Medium · sticker on lens', dur: '1.5 s', line: 'Is it my turn yet?' },
  { t: 43.6, shot: '24', frame: 'Medium · CTA', dur: '1.9 s', line: 'Spider legs... six or eight?' },
];

// sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (Dot đếm, số phần thân, tám hình phản chiếu, tám mắt chớp, nhảy theo phách) — qa_musical.py không tính là lặp máy móc.
const DANCE = (t0, b) => [1, 2, 3, 4, 5].map(k => +(t0 + .1 + k * b).toFixed(3));
export const EV = [
  // móc
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: .02, type: 'silkboing', pan: -.05 },                                    // sợi tơ nảy như lò xo
  { t: HIT.startle[0], type: 'startle', pan: .3 },                              // Miss Loupe giật mình nhảy lùi
  { t: HIT.startle[1] - .05, type: 'land', pan: .3 },
  { t: HIT.dotPeek[0], type: 'popup', pan: -.35 },
  { t: HIT.twirl[0], type: 'twirl', d: HIT.twirl[1] - HIT.twirl[0], pan: 0 },
  { t: HIT.puzzle[0], type: 'huh', pan: .1 },
  { t: HIT.slots, type: 'slots' },
  // logo, bí mật 1
  { t: HIT.sting[0], type: 'zoom' },
  { t: HIT.sting[0] + .1, type: 'logo' },
  { t: HIT.sting[0] + .24, type: 'logopop' },
  { t: HIT.sting[1] - .2, type: 'stingout' },
  { t: L('L03').t - .25, type: 'hopL', pan: -.3 },                              // Dot nhảy tới chân thứ nhất
  ...DOTCOUNT.map((t, i) => ({ t, type: 'count', n: i, run: 'dotcount', pan: -.5 + i / 7 })),
  { t: DOTCOUNT[7] + .45, type: 'textpop', n: 0, pan: 0 },                      // chữ 8 LEGS!
  { t: HIT.sixUp, type: 'sixpop', pan: -.3 },                                   // Dot giơ sáu chân
  { t: HIT.eightUp, type: 'legwave', pan: .3 },                                 // Spindle vẫy tám chân
  { t: HIT.snap1, type: 'snap' },
  { t: HIT.fly1[0], type: 'swipe', d: HIT.fly1[1] - HIT.fly1[0], lo: 1800, hi: 7000, pan: -.4 },
  { t: HIT.stamp1, type: 'slotstamp', n: 0, pan: -.3 },
  // bí mật 2
  { t: 12.75, type: 'lensslide', d: .45, pan: 0 },
  ...PARTS.map((t, i) => ({ t, type: 'partpop', n: i, run: 'parts', pan: i < 3 ? -.3 : .3 })),
  { t: PARTS[3] - .9, type: 'textpop', n: 1, pan: .2 },                        // chữ 3 vs 2
  { t: HIT.snap2, type: 'snap' },
  { t: HIT.fly2[0], type: 'swipe', d: HIT.fly2[1] - HIT.fly2[0], lo: 1800, hi: 7000, pan: 0 },
  { t: HIT.stamp2, type: 'slotstamp', n: 1, pan: 0 },
  // điệp khúc lần 1
  { t: P.ch1, type: 'chorus', pan: 0 },
  ...[0, 1].map(i => ({ t: wordAt('L06', i * 2), type: 'slotbounce', n: i, pan: -.3 + .3 * i })),   // ô 1, 2 nảy theo "Eight legs", "two parts"
  { t: wordAt('L06', 4) + .05, type: 'qpop', pan: .3 },
  ...DANCE(P.ch1, B124).map((t, i) => ({ t, type: 'tap', n: i, run: 'dance1', pan: i % 2 ? -.3 : .3 })),
  { t: HIT.back[0], type: 'lensdown', d: HIT.back[1] - HIT.back[0], pan: .2 },   // kính thu về sân khấu
  // bí mật 3
  { t: HIT.lensUp, type: 'lensup', d: P.eyes - HIT.lensUp, pan: .2 },           // máy lao vào kính của Miss Loupe
  { t: HIT.drop2[0], type: 'silkdrop', d: HIT.drop2[1] - HIT.drop2[0], pan: .1 },
  { t: HIT.drop2[1], type: 'silkboing', pan: .1 },
  ...EYEPOP.map((t, i) => ({ t, type: 'eyepop', n: i, run: 'eyes', pan: -.35 + .1 * i })),
  { t: EYEPOP[7] + .45, type: 'textpop', n: 2, pan: 0 },                       // chữ 8 EYES!
  ...BLINKS.map((t, i) => ({ t, type: 'wink', n: i, run: 'blinks', pan: -.35 + .1 * i })),
  { t: HIT.snap3, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp3, type: 'stamp' }, { t: HIT.stamp3 + .02, type: 'ding', m: 91 },
  // sổ
  { t: HIT.hopIn[0], type: 'silkdrop', d: HIT.hopIn[1] - HIT.hopIn[0], pan: .2 },
  { t: HIT.hopIn[1], type: 'land', pan: .2 },
  ...ALBCOUNT.map((t, i) => ({ t, type: 'count', n: 8 + i, run: 'albiecount', pan: -.2 + .15 * i })),
  { t: HIT.bzzt, type: 'bzzt', pan: 0 },
  { t: HIT.yoyo[0] + .05, type: 'yoyo', d: HIT.yoyo[1] - HIT.yoyo[0], pan: .2 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag
  { t: HIT.weave[0], type: 'weave', d: HIT.weave[1] - HIT.weave[0], pan: .1 },
  { t: HIT.weave[1] - .05, type: 'sparkle', pan: .1 },
  { t: HIT.sneak[0], type: 'tiptoe', d: HIT.sneak[1] - HIT.sneak[0], pan: -.1 },
  { t: HIT.sneak[1], type: 'stick', pan: -.25 },
  { t: HIT.gulp, type: 'gulp', pan: -.3 },
  { t: HIT.chew[0] + .08, type: 'chew', d: HIT.chew[1] - HIT.chew[0] - .1, pan: -.3 },
  { t: HIT.spit, type: 'ptoo', pan: -.3 },
  { t: HIT.flyLens[0], type: 'whoosh', d: HIT.flyLens[1] - HIT.flyLens[0], pan: 0 },
  { t: HIT.splat, type: 'splat', pan: .3 },
  { t: L('L11').t + .05, type: 'nope', pan: .2 },
  { t: HIT.peel[0] + .1, type: 'peel', d: HIT.peel[1] - HIT.peel[0], pan: .3 },
  { t: HIT.giggle, type: 'giggle', pan: -.1 },
  { t: HIT.swing[0], type: 'whee', d: HIT.swing[1] - HIT.swing[0], pan: -.2 },
  { t: HIT.swing[1] - .05, type: 'land', pan: 0 },
  // điệp khúc lần 2, CTA, vòng lặp
  { t: P.ch2, type: 'chorus', pan: 0 },
  ...[0, 1, 2].map(i => ({ t: wordAt('L12', [0, 2, 6][i]), type: 'badgepop', n: i, pan: -.4 + .4 * i })),   // ba sticker bật lên theo từ khoá
  ...DANCE(P.ch2, B124).map((t, i) => ({ t, type: 'tap', n: i, run: 'dance2', pan: i % 2 ? -.3 : .3 })),
  { t: HIT.wiggle[0], type: 'wiggle', d: HIT.wiggle[1] - HIT.wiggle[0], pan: .1 },
  { t: HIT.zipUp[0], type: 'zipup', d: HIT.zipUp[1] - HIT.zipUp[0], pan: 0 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.dropBack[0], type: 'silkdrop', d: HIT.dropBack[1] - HIT.dropBack[0], pan: -.05 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
