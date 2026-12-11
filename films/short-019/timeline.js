// SHORT-019 · Ladybugs Nap in a Big Cozy Pile! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8). Một nguồn thời gian duy nhất cho hình,
// phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở 120 BPM, 12 ô nhịp (mỗi ô 2 s) = 24 s, phát vòng lặp liền: khung cuối là đúng khung đầu
// (Dot vừa giật mình tỉnh trên đỉnh đống bọ rùa, số "1", "2", "3" bật trên ba bạn).
// Bài hát của tập "Ladybug Pile Doo-Wop" (Sol trưởng, doo-wop 12/8 là điệu riêng của tập). Bí mật: một số loài bọ rùa ngủ đông thành đàn,
// từ vài con tới vài trăm con, để an toàn trước cái lạnh, suốt mùa đông (FACTS.md) → điệp khúc "Pile up! Nap all winter!" (lần 1 trong kính,
// hai bạn lăn lên đỉnh đống rồi cả đống ngủ; lần 2 sau khi Dot ngủ gật và được đắp chăn lá, ngay trước câu hỏi kết).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc). Dot: pace riêng (chậm, ngái ngủ).
import { song, resolveLines, cardsOf, cardClashes, resolveSong, STANDARD as STD } from '../../_shared/song.js';
import { VOICES, CATCH_TUNE } from '../../_shared/voices.js';
export const STANDARD = STD;
// mốc từ thật của câu nói (voice/words.js, _shared/tools/wordtimes.py ghi sau bước giọng): phụ đề chạy chữ đúng lúc nói
const WORDT = await import('./voice/words.js').then(m => m.default).catch(() => ({}));
// độ dài thật của từng câu (voice/dur.js, tools/lines.mjs ghi từ voice/dur.json): câu theo phách lấy dur ở đây
const DURS = await import('./voice/dur.js').then(m => m.default).catch(() => ({}));
export const BPM = 120, BEAT = 60 / BPM, METER = 4, BAR = BEAT * METER;
export const at = (bar, beat = 0) => (bar * METER + beat) * BEAT;
export const PACE = .85;                                      // bản B: lời dẫn chậm hơn ~15 % (Miss Loupe dùng pace .85 của voices.js)
export const DUR = at(12);
// phần của bài hát (mỗi phần một BPM ≥ 108): t0 và phách
const B126 = 60 / 126, B108 = 60 / 108, B124 = 60 / 124;
export const P = { zoom: 3.2, lens: 4.6, ch1: 10.6, gag: 12.8, ch2: 18.2 };
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0

// mốc hành động: hình (film.js), tiếng (EV, mix.py) và nhạc cùng đọc
export const HIT = {
  words: [0, .12],
  // móc (khung 0 = khung cuối): số "1", "2" còn trên hai bạn; Dot ngả lưng xuống đống như xuống nệm, cả đống nảy; Miss Loupe giật mình rồi cười;
  // đống lắng xuống, dấu "?"
  flop: [.8, 1.3], bounce: [1.3, 2.1], startle: .95, puzzle: [2.0, 2.9], titleOut: [2.1, 2.4],   // câu móc nói hết 2,26 s, cùng lúc chữ móc (không phụ đề khi chữ móc trên hình)
  // "Let's zoom in!": Miss Loupe bước tới miệng hốc, nâng kính → kính lớn bật lên
  step: [3.05, 3.75], zoom: [4.15, 4.65],
  // trong kính: lia dọc đống bọ rùa sâu vào hốc; HUNDREDS!; lùi ra thấy miệng hốc: gió tuyết thổi ngang, đống nằm yên
  glide: [4.9, 8.2], hundreds: 7.45, pull: [8.2, 8.9], gusts: [8.75, 9.75],
  // điệp khúc 1 trong kính: hai bạn lăn lên đỉnh ("Pile up!"), cả đống nhắm mắt, chữ "z" ("Nap all winter!")
  pileUp: [10.62, 10.92], napZ: [11.3, 12.6],
  // kính hạ xuống → Dot trên đỉnh đống đếm bạn (39, 40 rồi 41, 42 theo lời), gục đầu, ngủ gật, ngáy; Spindle ló xuống; Miss Loupe đắp lá
  lensDown: [12.55, 13.0], tap39: 13.35, tap40: 13.75, nod: [16.2, 16.6], snores: [16.7, 17.35], spindle: [16.75, 17.45], tuck: [17.35, 17.95],
  // điệp khúc 2: cả đống phập phồng theo nhịp; CTA: vòng sáng mời đếm; chữ móc trở lại; Dot giật mình hất chăn lá, "One, two..." (vòng lặp)
  glows: [20.3, 22.0], recall: 22.15, wake: [22.3, 22.65], loop: [23.6, at(12)],
};
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.zoom[0] },                    // khúc gỗ đổ, đống bọ rùa, Dot ngả xuống
  { id: 'lens', t0: HIT.zoom[0], t1: HIT.lensDown[1] },      // kính lớn: đống bọ rùa, HUNDREDS!, gió tuyết, điệp khúc 1
  { id: 'gag', t0: HIT.lensDown[1], t1: DUR },               // Dot đếm, ngủ gật; điệp khúc 2; CTA; vòng lặp
];

// ---------- bài hát của tập: "Ladybug Pile Doo-Wop", Sol trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'G', film: BPM,
  motif: "5:.5 6:.5 r:.5 1':.5 6:.5 5:.5 3:1",                 // câu điệp khúc: "PILE up! (nghỉ) NAP all WIN-ter!" — Rê–Mi, Sol cao rơi về Si như cái ngáp
  parts: [
    { t0: 0, bpm: 120, chords: 'G Em C D' },                   // A · móc: vòng doo-wop I–vi–IV–V
    { t0: P.zoom, bpm: 126, chords: 'C D' },                   // B · "Let's zoom in!"
    { t0: P.lens, bpm: 108, chords: 'G C Em D' },              // C · trong kính: đống bọ rùa, gió tuyết (chậm nhất phim, vẫn ≥ 108)
    { t0: P.ch1, bpm: 124, chords: 'G,C D' },                  // D · điệp khúc lần 1
    { t0: P.gag, bpm: 116, chords: 'C G Am D' },               // E · gag: Dot đếm, ngủ gật (không có câu theo phách)
    { t0: P.ch2, bpm: 124, chords: 'G,C D G Em' },             // F · điệp khúc lần 2 (cùng nhịp, cùng hợp âm ở ô của điệp khúc) và câu hỏi kết
  ],
});
// "PILE up! NAP all WIN-ter!": Rê–Mi, nghỉ, Sol cao rơi Mi–Rê–Si
const CHORUS = { mode: 'sing', chorus: 'nap', notes: "5:.5 6:.5 r:.5 1':.5 6:.5 5:.5 3:1" };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Could you sleep in a pile of friends?', em: ['sleep', 'pile', 'friends'],
    tune: { mode: 'half-sing', at: .5, notes: '3:.5 4:.5 5:.5 5:.25 5:.25 6:.5 5:.5 6:1' } },             // câu móc: leo lên, hỏi lại ở Mi
  { id: 'L02', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P.zoom, B126, .5) } },
  { id: 'L03', emo: 'calm', who: 'loupe', text: 'Some ladybugs nap in a big pile!', em: ['ladybugs', 'nap', 'pile'],
    tune: { mode: 'sing-talk', at: P.lens, notes: "5:.5 3:.5 5:.5 5:.5 3:.5 5:.5 6:.5 5:.5 1':1" } },   // giải thích: rõ từ
  { id: 'L04', emo: 'calm', who: 'loupe', text: 'Together, they keep safe from the cold!', em: ['together', 'safe', 'cold'],
    was: 'Together, safe from the cold!', why: 'base.en nghe "safe from" thành "save from" (05/12/2026); thêm "they keep" thì cả hai Whisper nghe đúng',
    tune: { mode: 'half-sing', at: hb(P.lens, B108, 5.5), notes: "5:.5 6:.5 5:.5 r:.5 5:.5 6:.5 1':.5 6:.5 5:.5 3:.5" } },   // lý do: đi lên "safe", đáp về Si
  { id: 'L05', emo: 'happy', who: 'loupe', text: 'Pile up! Nap all winter!', em: ['pile', 'nap', 'winter'], tune: { ...CHORUS, at: P.ch1 } },
  { id: 'L06', emo: 'calm', who: 'dot', t: 14.1, dur: 2.06, pace: .8, text: 'Forty-one... forty-two... and...', say: 'Forty-one! Forty-two! And...', em: ['forty-two'],
    was: 'Forty-one... forty-two... (say: "Forty one... forty two...")', why: 'Kokoro bf_isabella +3,5 nửa cung đọc "Forty-one..." thành tiếng mà Whisper nghe "I’ve already won" / "A 41-42"; '
      + 'dấu chấm than tách hai số thì cả hai Whisper nghe "41, 42" (thử 14 cách, 05/12/2026). Thêm "and..." (Dot ngủ gật trước khi kịp nói số 43): phụ đề đủ 3 từ, cả hai Whisper nghe đúng' },   // gag: nói
  { id: 'L07', emo: 'happy', who: 'loupe', text: 'Pile up! Nap all winter!', em: ['pile', 'nap', 'winter'], tune: { ...CHORUS, at: P.ch2 } },
  { id: 'L08', emo: 'happy', who: 'loupe', text: 'Can YOU count this pile?', say: 'Can you count this pile?', em: ['you', 'count', 'pile'], cta: true,
    was: 'Can YOU count the ladybugs? (pace .9)', why: 'CTA ≤ 2 s mà vẫn chậm: câu cũ ở .81 nói 4,0 âm tiết/s (Vocal QC), ở .72–.75 dài 2,03–2,15 s; "How many ladybugs?" ở .765 nói 4,25 âm tiết/s, '
      + 'chậm hơn thì small.en nghe "lay debugs"; "Count the ladybug pile!" không phải câu hỏi (qa.py: câu hỏi kết cho trẻ). "Can YOU count this pile?" ở .765: 1,69 s, 3,2 âm tiết/s, '
      + 'cả hai Whisper nghe đúng (thử 15 cách, 05/12/2026). Câu hỏi trẻ trả lời bằng cách đếm; Dot đếm ngay sau đó',
    tune: { mode: 'half-sing', at: hb(P.ch2, B124, 4.5), notes: "5:.5 1':.5 6:.5 5:.5 6:1" } },      // CTA: câu hỏi + việc làm thật (đếm)
  { id: 'L09', emo: 'startled', who: 'dot', t: 22.4, dur: 1.489, pace: .8, text: 'One, two, three...', em: ['one'],
    was: 'One, two...', why: 'Whisper nghe "One, two..." thành "1, 2, 3" / "1, 2, 8" (tự đếm tiếp); "One, two, three..." thì cả hai Whisper nghe đúng' },   // vòng lặp: giật mình, đếm lại
], { durs: DURS });
export const SECRET = { kw: ['pile', 'nap', 'winter', 'ladybugs', 'cold'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
const L = id => LINES.find(l => l.id === id);
// hết đoạn nhạc của câu id (nốt cuối của tune): hình nhảy theo điệp khúc chạy hết đoạn nhạc, không dừng khi lời hết
export const spanEnd = id => { const l = L(id), ns = (l.sung || l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune / chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return l.t + r[w][0];
  const n = ((l.sung || l.tune || {}).notes || []).find(n => n.w === w); if (n) return l.t + n.t;
  const k = l.text.split(/\s+/).length; return l.t + l.dur * w / k;
};
// mốc đếm của Dot (hình bật số theo mốc từ thật): 41, 42 trong L06; 1, 2 trong L09 (khung cuối = khung đầu)
export const COUNT = { n41: wordAt('L06', 0) + .05, n42: wordAt('L06', 1) + .05, n1: wordAt('L09', 0) + .03, n2: wordAt('L09', 1) + .03, n3: wordAt('L09', 2) + .03 };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[1], what: 'Dot (vừa đếm "1, 2") ngả lưng xuống đống bọ rùa như xuống nệm, cả đống nảy; "Could you sleep in a pile of friends?"' },
  { id: 'setup', t0: HIT.titleOut[1], t1: HIT.glide[0], what: 'Miss Loupe bước tới miệng hốc gỗ: "Let\'s zoom in!", kính lớn bật lên' },
  { id: 'discovery', t0: HIT.glide[0], t1: HIT.lensDown[1], what: 'Trong kính: lia dọc đống bọ rùa ngủ ("Some ladybugs nap in a big pile!") · HUNDREDS! · gió tuyết ngoài hốc, đống nằm yên ("Together, safe from the cold!") · điệp khúc 1: hai bạn lăn lên đỉnh, cả đống ngủ' },
  { id: 'surprise', t0: HIT.lensDown[1], t1: L('L07').t, what: 'Gag: Dot đếm bạn 39, 40, "Forty-one... forty-two... and...", gục đầu ngủ gật, ngáy; Spindle ló xuống; Miss Loupe đắp chăn lá' },
  { id: 'payoff', t0: L('L07').t, t1: L('L08').t, what: 'Điệp khúc 2: cả đống phập phồng theo nhịp, Miss Loupe đung đưa; nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L08').t, t1: DUR, what: '"Can YOU count this pile?": vòng sáng mời đếm; chữ móc trở lại; Dot giật mình hất lá, "One, two, three..." như khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, khúc gỗ đổ phủ tuyết, hốc đầy bọ rùa, máy đặt cao đẩy chậm', why: 'khung nối vòng lặp: Dot vừa đếm "1, 2"; chữ móc nảy' },
  { t: HIT.flop[0], kind: 'rung nhẹ: Dot ngả lưng xuống đống, cả đống nảy', why: 'phản ứng bằng hành động: ngủ trong đống bạn' },
  { t: HIT.puzzle[0], kind: 'máy lùi nhẹ, dấu "?" trên Miss Loupe', why: 'bí ẩn: trong hốc có bao nhiêu bạn?' },
  { t: HIT.step[0], kind: 'máy hạ, lia theo Miss Loupe bước tới miệng hốc', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.zoom[0], kind: 'kính lớn bật lên giữa khung', why: 'bí mật xảy ra trong kính' },
  { t: 5.6, kind: 'lia trong kính sâu vào hốc', why: '"Some ladybugs nap in a big pile!" thành hình: đống nối dài' },
  { t: HIT.hundreds, kind: 'phóng thêm trong kính, chữ HUNDREDS!', why: 'wow: đếm không xuể' },
  { t: HIT.pull[0] + .2, kind: 'phóng nhỏ lại trong kính: thấy miệng hốc, gió tuyết thổi ngang', why: 'lý do: an toàn trước cái lạnh' },
  { t: P.ch1 + .1, kind: 'đẩy trong kính vào đỉnh đống', why: 'điệp khúc 1 diễn bằng hành động: hai bạn lăn lên, cả đống ngủ' },
  { t: HIT.lensDown[0], kind: 'kính hạ xuống, cận Dot trên đỉnh đống', why: 'mở gag: Dot đếm bạn' },
  { t: 15.0, kind: 'máy trôi theo Dot đếm chậm dần', why: 'gag: mí mắt nặng, gục đầu' },
  { t: HIT.nod[1], kind: 'rung nhẹ khi gục; Spindle ló xuống ở góc hốc', why: 'bất ngờ: Dot ngủ gật giữa chừng; trứng phục sinh' },
  { t: HIT.tuck[0], kind: 'máy lùi: Miss Loupe đắp chiếc lá', why: 'đạo cụ gài từ khung đầu' },
  { t: P.ch2 + .1, kind: 'máy đung đưa theo nhịp, cả đống phập phồng', why: 'điệp khúc 2: trẻ đọc theo' },
  { t: HIT.glows[0], kind: 'đẩy vào đống, vòng sáng trên vài bạn', why: 'CTA: mời trẻ đếm' },
  { t: HIT.recall, kind: 'máy về khung đầu, chữ móc trở lại, Dot giật mình', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: .1, shot: '1', frame: 'Medium · loop frame: Dot counted "1, 2"', dur: '0.8 s', line: '♪ Could you sleep in a pile of friends?' },
  { t: 1.2, shot: '2', frame: 'Medium · Dot flops onto the pile', dur: '1.2 s', line: '(boing!)' },
  { t: 3.5, shot: '4', frame: 'Medium · step to the hollow', dur: '1.1 s', line: "♪ Let's zoom in!" },
  { t: 6.3, shot: '6', frame: 'Big lens: the pile goes on', dur: '1.9 s', line: '♪ Some ladybugs nap in a big pile!' },
  { t: 8.0, shot: '7', frame: 'Big lens: HUNDREDS!', dur: '0.9 s', line: '(so many!)' },
  { t: 9.4, shot: '8', frame: 'Big lens: snow wind outside', dur: '1.4 s', line: '♪ Together, safe from the cold!' },
  { t: 11.6, shot: '9', frame: 'Big lens: chorus 1, z z z', dur: '2.1 s', line: '♪ Pile up! Nap all winter!' },
  { t: 14.8, shot: '11', frame: 'Close · Dot counts', dur: '1.4 s', line: 'Forty-one... forty-two... and...' },
  { t: 17.0, shot: '12', frame: 'Close · asleep, Spindle peeks', dur: '1.0 s', line: '(snore... snore...)' },
  { t: 19.0, shot: '14', frame: 'Medium · chorus 2 under a leaf blanket', dur: '2.1 s', line: '♪ Pile up! Nap all winter!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (Dot đếm, hai bạn lăn lên đỉnh, chữ "z", ngáy) — qa_musical.py không tính là lặp máy móc.
const ch2Breaths = [0, 1, 2, 3].map(k => +(P.ch2 + k * 2 * B124).toFixed(3));
export const EV = [
  // móc: chữ bật; Dot ngả lưng xuống đống (nệm "boing", tuyết "phụp"); bọ rùa lắc; Miss Loupe giật mình; dấu "?"
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: HIT.flop[0], type: 'flop', pan: .25 },
  { t: HIT.flop[1] - .02, type: 'bounce', pan: .25 },
  { t: HIT.startle, type: 'startle', pan: -.35 },
  { t: HIT.bounce[0] + .25, type: 'jiggle', n: 2, pan: .25 },                // cả đống lắc lư (một cue, hai nhịp pop trong mix.py)
  { t: HIT.puzzle[0] + .12, type: 'puzzle', pan: -.3 },                       // dấu "?" hiện rõ sau 0,12 s (av_sync)
  // "Let's zoom in!": bước trên tuyết; kính bật
  { t: HIT.step[0], type: 'steps', d: HIT.step[1] - HIT.step[0], pan: -.1 },
  { t: HIT.zoom[0], type: 'zoom', d: HIT.zoom[1] - HIT.zoom[0] },
  // trong kính: lia; HUNDREDS!; lùi ra; gió tuyết; điệp khúc 1: hai bạn lăn lên đỉnh; chữ "z"
  { t: HIT.glide[0], type: 'glide', d: 1.2, pan: -.3 },
  { t: HIT.hundreds, type: 'textpop', n: 0, m: 84 },
  { t: HIT.pull[0], type: 'pull', d: HIT.pull[1] - HIT.pull[0], pan: .2 },
  { t: HIT.gusts[0], type: 'gust', d: .7, pan: .6 }, { t: HIT.gusts[1] - .2, type: 'gust', d: .6, v: .8, pan: -.5 },
  { t: L('L05').t + .1, type: 'chorus', pan: 0 },
  { t: HIT.pileUp[0], type: 'tumble', n: 0, run: 'tumble', pan: -.25 }, { t: HIT.pileUp[1], type: 'tumble', n: 1, run: 'tumble', pan: .25 },
  { t: HIT.napZ[0], type: 'zees', n: 3, step: .35, pan: 0 },                   // ba chữ "z" (một cue, ba nốt celesta)
  // kính hạ → gag: Dot chạm từng bạn đếm 39, 40 (im) rồi 41, 42 (nói); gục đầu; ngáy; Spindle; đắp lá
  { t: HIT.lensDown[0], type: 'lensdown', d: HIT.lensDown[1] - HIT.lensDown[0] },
  { t: HIT.tap39, type: 'count', n: 0, run: 'count', pan: .2 }, { t: HIT.tap40, type: 'count', n: 1, run: 'count', pan: .25 },
  { t: COUNT.n41, type: 'count', n: 2, run: 'count', pan: .3 }, { t: COUNT.n42, type: 'count', n: 3, run: 'count', pan: .35 },
  { t: HIT.nod[0], type: 'yawn', d: HIT.nod[1] - HIT.nod[0], pan: .3 },
  { t: HIT.nod[1], type: 'nod', pan: .3 },
  { t: HIT.snores[0], type: 'snore', n: 0, run: 'snore', pan: .3 }, { t: HIT.snores[1], type: 'snore', n: 1, run: 'snore', pan: .3 },
  { t: HIT.spindle[0], type: 'silk', d: HIT.spindle[1] - HIT.spindle[0], pan: -.5 },
  { t: HIT.tuck[0], type: 'leaf', d: HIT.tuck[1] - HIT.tuck[0], pan: .1 },
  { t: HIT.tuck[1] - .05, type: 'tuck', pan: .2 },
  // điệp khúc 2: đống phập phồng theo nhịp (thở)
  { t: L('L07').t + .1, type: 'chorus', pan: 0 },
  { t: ch2Breaths[0], type: 'breaths', n: ch2Breaths.length, step: +(2 * B124).toFixed(4), pan: 0 },   // cả đống thở theo nhịp (một cue)
  // CTA: vòng sáng mời đếm; chữ móc trở lại; Dot giật mình, lá bay; số "1", "2"
  ...[0, 1, 2].map(k => ({ t: +(HIT.glows[0] + .12 + .45 * k).toFixed(3), type: 'glow', n: k, run: 'glows', pan: -.3 + .3 * k })),   // vòng sáng sáng hẳn sau 0,12 s (av_sync)
  { t: HIT.recall, type: 'recall' },
  { t: HIT.wake[0], type: 'wake', pan: .25 },
  { t: COUNT.n1, type: 'count', n: 4, run: 'count2', pan: .2 }, { t: COUNT.n2, type: 'count', n: 5, run: 'count2', pan: .3 }, { t: COUNT.n3, type: 'count', n: 6, run: 'count2', pan: .4 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
