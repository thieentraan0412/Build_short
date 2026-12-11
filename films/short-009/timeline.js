// SHORT-009 · Is a Firefly a Fly? Nope! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở
// 120 BPM, 25 s, phát vòng lặp liền mạch: Fizz bay một vòng rồi đáp xuống chiếc lá đúng như khung đầu.
// Bài hát của tập "Sunset Counting Ska" (Rê trưởng; ska là điệu riêng của tập). Bí mật: ruồi có hai cánh; Blink có tấm cánh trùm lên hai cánh
// mỏng, nên Blink là bọ cánh cứng → điệp khúc "Count the wings to find the fly!" (giai điệu leo từng bậc như đang đếm: lần 1 trong kính, khi
// kính lùi ra thấy cả Fizz hai cánh lẫn Blink bốn cánh; lần 2 ngay sau gag, Fizz vỗ đúng hai cánh cho trẻ đếm).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ (trumpet) chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (26/11/2026) "Nice try, Fizz!" bỏ, điệp khúc lần 2 thay vào làm lời kết của gag; câu hỏi kết rút gọn để đọc chậm (≤ 2 s); hai câu của Blink
// đọc chậm (.68 / .7). 24 → 25 s.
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
export const DUR = 25;

// phần của bài hát (mỗi phần một BPM ≥ 108): A móc · B "Nope!" + "Let's zoom in!" · C đếm cánh ruồi · D tấm cánh của Blink · E điệp khúc 1
// · F sổ và gag (nói thường) · G điệp khúc 2 + câu hỏi kết
const P_ZOOM = 3.9, P_COUNT = 6.3, P_CASES = 8.72, P_CH1 = 13.25, P_ALB = 15.45, P_CH2 = 20.4;
const B126 = 60 / 126, B112 = 60 / 112, B116 = 60 / 116, B128 = 60 / 128;

// ---------- bài hát của tập: "Sunset Counting Ska", Rê trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'D', film: BPM,
  motif: '1:.75 2:.25 3:.75 4:.25 5:.75 6:.25 5:1.5',         // điệp khúc "COUNT the WINGS to FIND the FLY!": leo từng bậc như đếm 1, 2, 3…
  parts: [
    { t0: 0, bpm: 120, chords: 'D G' },                       // A · móc: "Which one is a fly?" (đọc vào phách) – "Me, me! I'm a firefly!"
    { t0: P_ZOOM, bpm: 126, chords: 'G Em' },                 // B · "Nope!" – "Let's zoom in!" ("in" phách 1 trên Mi thứ)
    { t0: P_COUNT, bpm: 112, chords: 'D A' },                 // C · trong kính: đếm cánh ruồi "A fly has two wings."
    { t0: P_CASES, bpm: 116, chords: 'D G A D' },             // D · trong kính: tấm cánh của Blink – "So I'm a beetle!"
    { t0: P_CH1, bpm: 128, chords: 'D G' },                   // E · điệp khúc 1 ("Count" phách 1 trên Rê, "find" phách 3)
    { t0: P_ALB, bpm: 116, chords: 'G D' },                   // F · sổ và gag (nói thường, không theo bài)
    { t0: P_CH2, bpm: 128, chords: 'D G A D' },               // G · điệp khúc 2 (cùng chỗ trong ô nhịp như lần 1) và câu hỏi kết (dừng trên La, về Rê ở khung đầu)
  ],
});
// "COUNT the WINGS to FIND the FLY!": Rê – Mi – Fa♯ – Sol – La – Si – La, mỗi chữ một bậc đi lên như đếm (nhịp chấm dôi của bài đồng dao),
// "fly" ngân trên La chờ câu trả lời
const CHORUS = { mode: 'sing', chorus: 'count', notes: '1:.75 2:.25 3:.75 4:.25 5:.75 6:.25 5:1.5' };
const CH_TEXT = 'Count the wings to find the fly!';
const CH_WHY = 'điệp khúc 7 từ: chính cách phân biệt của nguồn ("a single pair of wings distinguishes most true flies from other insects with \'fly\' in their names", FACTS.md §6); giai điệu leo từng bậc như đang đếm, trẻ đọc theo và đếm theo';

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Which one is a fly?', em: ['fly'],
    tune: { mode: 'half-sing', at: .25, notes: "5:.5 5:.5 6:.5 5:.5 1':1" } },                              // câu móc: câu đố, nảy lên Rê cao ở "FLY"
  { id: 'L02', emo: 'excited', who: 'blink', t: 2.35, dur: 1.83, text: "Me, me! I'm a firefly!", em: ['me', 'firefly'], pace: .68,
    was: "Me! I'm a firefly! (tốc độ 1)", why: 'Blink đọc chậm .68 (ở tốc độ 1 là 5 âm tiết/s, nhanh với trẻ 4–8 tuổi); ở .68–.75 Kokoro thêm tiếng thở đầu câu, small.en nghe "To me…": "Me, me!" (Blink giành nhận) qua cả hai Whisper, 3,9 âm tiết/s' },
  { id: 'L03', emo: 'playful', who: 'loupe', t: 4.38, dur: .628, text: 'Nope!', catch: true },
  { id: 'L04', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: +(P_ZOOM + 6 * B126 / 2).toFixed(4) } },
  { id: 'L05', emo: 'happy', who: 'loupe', text: 'A fly has two wings.', em: ['two', 'wings'],
    tune: { mode: 'sing-talk', at: +(P_COUNT + B112).toFixed(4), notes: '3:.5 5:.5 5:.5 6:.5 5:1.5' } },     // đếm: "TWO WINGS" là hai số 1, 2
  { id: 'L06', emo: 'surprised', who: 'loupe', text: 'Blink has wing cases on top!', em: ['wing', 'cases', 'top'],
    tune: { mode: 'sing-talk', at: +(P_CASES + B116 / 2).toFixed(4), notes: "5:.5 5:.5 6:.5 5:.5 3:.5 5:.5 1':1" } },   // tấm cánh bật lên ở "WING CASES"
  { id: 'L07', emo: 'proud', who: 'blink', t: 11.49, dur: 1.398, text: "So I'm a beetle!", em: ['beetle'], pace: .7,
    was: "So I'm a beetle! (tốc độ 1)", why: 'Blink đọc chậm .7 (ở tốc độ 1 là 5,3 âm tiết/s); .7 qua cả hai Whisper (.68 thì base.en nghe "obedient")' },
  { id: 'L11', emo: 'happy', who: 'loupe', text: CH_TEXT, em: ['count', 'wings', 'fly'], tune: { ...CHORUS, at: P_CH1 },
    was: 'Blink has wing cases on top! / A fly has two wings. (không có điệp khúc)', why: CH_WHY },
  { id: 'L08', emo: 'proud', who: 'albie', t: 16.45, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L12', emo: 'happy', who: 'loupe', text: CH_TEXT, em: ['count', 'wings', 'fly'], tune: { ...CHORUS, at: P_CH2 },
    was: 'Nice try, Fizz!', why: 'điệp khúc lần 2 thay câu "Nice try, Fizz!" làm lời kết của gag (Fizz giả làm bọ cánh cứng không được: đếm cánh là ra ruồi), để điệp khúc nằm trong 6 s cuối mà phim vẫn 25 s' },
  { id: 'L10', emo: 'happy', who: 'loupe', text: 'How many wings on a fly?', em: ['wings', 'fly'], cta: true, pace: .8,
    tune: { mode: 'half-sing', at: +(P_CH2 + 5.5 * B128).toFixed(4), notes: "5:.5 6:.5 5:.5 6:.5 5:.5 5:.5 2':1" },   // trẻ đáp to "Two!"; dừng trên La, vòng lặp về Rê
    was: 'How many wings does a fly have? (tốc độ .9)', why: 'câu hỏi kết cho trẻ trả lời to ("Two!"); câu cũ ở .765 dài 2,29 s (quá 2 s), ở .9 là 4,6 âm tiết/s; câu gọn hơn đọc .72 dài 1,95 s, 3,9 âm tiết/s' },
], { durs: DURS });
export const SECRET = { kw: ['wings', 'fly', 'cases', 'beetle'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại ("wings", "fly")
const L = id => LINES.find(l => l.id === id);
// lúc từ thứ w của câu id bắt đầu / kết thúc (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune, rồi chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  return +(l.t + l.dur * w / l.text.split(/\s+/).length).toFixed(3);
};
export const endOf = id => +(L(id).t + L(id).dur).toFixed(3);
const r3 = x => +x.toFixed(3);

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối)
export const HIT = {
  words: [0, .12], titleOut: [2.05, 2.35],          // chữ móc rời đi đúng lúc Blink giành nhận (phụ đề của câu hiện từ chữ đầu)
  // móc: Fizz vừa đáp cạnh Blink (chạm lá ở 0,08 s; cú bay tới bắt đầu từ cuối phim), cọ chân; Blink bắt chước cọ theo; Blink giành nhận "Me, me!"
  land: .08, rub: [.55, 1.3], copy: [.85, 1.95], claim: r3(L('L02').t + .05),
  // Miss Loupe bật vào đúng "Nope!"; Blink xìu
  hopIn: [r3(L('L03').t - .42), r3(L('L03').t - .02)], deflate: r3(endOf('L03') + .05),
  // "Let's zoom in!" → kính lớn
  raise: [r3(L('L04').t), r3(L('L04').t + .45)], zoom: [r3(endOf('L04') + .02), r3(endOf('L04') + .52)],
  // trong kính: Fizz xoè cánh; số 1, 2 bật đúng chữ "two", "wings"; lia sang Blink; tấm cánh bật (1, 2) ở "wing", "cases"; cánh mỏng mở (3, 4) ở "on", "top"
  get spread() { return r3(wordAt('L05', 1) - .05); }, get count2() { return [wordAt('L05', 3), wordAt('L05', 4)]; },
  pan: [r3(endOf('L05') - .1), r3(L('L06').t + .45)],
  get cases() { return r3(wordAt('L06', 2) - .05); }, get wings() { return r3(wordAt('L06', 4) - .1); },
  get count4() { return [wordAt('L06', 2), wordAt('L06', 3), wordAt('L06', 4), wordAt('L06', 5)]; },
  proud: r3(L('L07').t - .1),
  // điệp khúc 1: kính lùi ra thấy cả hai; Fizz vỗ hai cánh đúng "wings" (số 1, 2 nảy lại), "fly": Fizz nhún chào, Blink chỉ sang Fizz
  get ch1() { return [r3(L('L11').t), r3(endOf('L11'))]; }, get ch1w() { return [wordAt('L11', 2), wordAt('L11', 6)]; },
  // chụp → match cut thành sticker → trang sổ
  snap: P_ALB, zoomIn: [r3(P_ALB + .1), r3(P_ALB + .4)], zoomOut: [r3(P_ALB + .4), r3(P_ALB + .75)], stamp: r3(P_ALB + .9),
  // sổ: Blink bay vào; Albie đếm chân bằng trang giấy, "đớp" đúng chữ "go!" khi Blink lao vào trang
  blinkIn: [r3(P_ALB + 1.0), r3(P_ALB + 1.6)], counts: [.05, .35, .65].map(k => r3(L('L08').t + k)),
  get gulp() { return r3(Math.max(L('L08').t + 1.7, wordAt('L08', 4))); }, get dive2() { return [r3(this.gulp - .4), this.gulp]; }, get mini() { return r3(this.gulp + .2); },
  flip: [r3(endOf('L08') + .05), r3(endOf('L08') + .5)],
  // gag: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng, chỉ ra một tia "xì"
  get lift() { return [r3(this.flip[1] + .05), r3(this.flip[1] + .35)]; }, get strain() { return [this.lift[1], r3(this.lift[1] + .45)]; },
  get fizzle() { return r3(this.strain[1] + .03); },
  // điệp khúc 2: Miss Loupe chỉ Fizz; Fizz vỗ hai cánh đúng "wings" (số 1, 2), "fly": Fizz nhún chào; Blink cười
  get ch2() { return [r3(L('L12').t), r3(endOf('L12'))]; }, get ch2w() { return [wordAt('L12', 2), wordAt('L12', 6)]; },
  // câu hỏi kết; Fizz cất cánh (vỗ đúng hai cánh), bay một vòng, đáp về khung đầu; chữ móc trở lại; Miss Loupe nhảy ra trái
  get takeoff() { return r3(L('L10').t + .55); }, recall: r3(DUR - .95), exit: [r3(DUR - .5), r3(DUR - .05)], loop: [r3(DUR - .62), DUR],
};
export const SECS = [
  { id: 'leaf', t0: 0, t1: HIT.zoomIn[0] },                    // chiếc lá lúc hoàng hôn: móc → "Nope!" → kính lớn đếm cánh → điệp khúc 1 (một cảnh liền)
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },         // sổ: sticker, Albie đếm chân, Blink lao vào trang
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                     // lại chiếc lá: Fizz bắt chước, điệp khúc 2, câu hỏi, vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: r3(HIT.titleOut[1] + .3), what: 'Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ chân; Blink bắt chước: "Which one is a fly?"; chữ móc rời đi đúng lúc Blink giành nhận' },
  { id: 'setup', t0: r3(HIT.titleOut[1] + .3), t1: L('L05').t, what: 'Blink giành nhận "Me, me! I\'m a firefly!" — Miss Loupe bật vào: "Nope!", Blink xìu; "Let\'s zoom in!", kính lớn bật về phía máy' },
  { id: 'discovery', t0: L('L05').t, t1: HIT.snap, what: 'Trong kính: Fizz xoè cánh, số 1, 2: "A fly has two wings." · lia sang Blink: tấm cánh bật (1, 2), cánh mỏng mở (3, 4): "Blink has wing cases on top!" · Blink: "So I\'m a beetle!" · điệp khúc 1 "Count the wings to find the fly!": kính lùi ra thấy cả hai' },
  { id: 'surprise', t0: HIT.snap, t1: L('L12').t, what: 'Sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang · gag: Fizz bắt chước, nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì"' },
  { id: 'payoff', t0: L('L12').t, t1: L('L10').t, what: 'Điệp khúc 2: Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), trẻ đếm và đọc theo; nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L10').t, t1: DUR, what: '"How many wings on a fly?" (trẻ đáp "Two!"): Fizz vỗ hai cánh, bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, chiếc lá lúc hoàng hôn; Fizz vừa đáp cạnh Blink, chữ móc ở giữa phía trên', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.copy[0], kind: 'máy đẩy vào: Blink bắt chước Fizz cọ chân', why: 'nhân vật phản ứng bằng hành động' },
  { t: HIT.claim, kind: 'máy lia sang Blink: giơ chân giành nhận, đuôi bùng sáng', why: 'câu đoán sai: bí ẩn chưa giải' },
  { t: HIT.hopIn[0], kind: 'máy lùi ra: Miss Loupe bật vào từ trái, rung máy ở "Nope!"', why: '"Nope!": câu đoán sai bị bác' },
  { t: HIT.zoom[0], kind: 'kính lớn bật về phía máy', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.count2[0], kind: 'trong kính: Fizz xoè hai cánh, số 1, 2 bật lên', why: 'bí mật 1 xảy ra thành chuyển động: đếm cánh ruồi' },
  { t: HIT.pan[0] + .2, kind: 'lia trong kính sang Blink', why: 'so sánh: đến lượt Blink' },
  { t: HIT.cases, kind: 'rung nhẹ: tấm cánh bật (1, 2), cánh mỏng mở (3, 4)', why: 'bí mật 2: tấm cánh trùm lên hai cánh mỏng' },
  { t: HIT.proud, kind: 'phóng trong kính vào mặt Blink, chữ BEETLE!', why: 'Blink vỡ lẽ' },
  { t: L('L11').t + .1, kind: 'kính lùi ra thấy cả Fizz và Blink; Fizz vỗ hai cánh ở "wings"', why: 'điệp khúc 1: đếm cánh để tìm ruồi' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[1], kind: 'Blink bay vào, Albie đếm chân bằng trang giấy', why: 'câu cửa miệng có hành động' },
  { t: HIT.dive2[0], kind: 'đẩy nhẹ: Blink lao vào trang đúng "go!", trang gợn sáng', why: '"In you go!"' },
  { t: HIT.flip[0] + .2, kind: 'lật trang về chiếc lá, máy đẩy vào Fizz nhấc cánh', why: 'mở gag: Fizz bắt chước Blink' },
  { t: HIT.fizzle, kind: 'rung máy, FIZZ!: đuôi Fizz chỉ ra một tia "xì"', why: 'bất ngờ: ruồi không có tấm cánh, cũng không phát sáng' },
  { t: L('L12').t + .3, kind: 'lùi ra thấy cả ba: Miss Loupe chỉ Fizz, Fizz vỗ hai cánh, số 1, 2', why: 'điệp khúc 2: trẻ đếm và đọc theo, nhạc chơi giai điệu' },
  { t: L('L10').t, kind: 'đẩy vào Miss Loupe quay ra hỏi; Fizz cất cánh', why: 'câu hỏi kết cho trẻ trả lời to' },
  { t: HIT.recall, kind: 'chữ móc trở lại; Fizz bay một vòng, đáp về khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.15, shot: '1', frame: 'Medium, the leaf at sunset · loop frame', dur: '0.9 s', line: '♪ Which one is a fly?' },
  { t: 2.6, shot: '3', frame: 'Medium · Blink claims', dur: '1.6 s', line: "Me, me! I'm a firefly!" },
  { t: 4.2, shot: '4', frame: 'Medium · Miss Loupe hops in', dur: '2.2 s', line: 'Nope!' },
  { t: 7.6, shot: '6', frame: 'Big lens: count the fly\'s wings', dur: '1.2 s', line: '♪ A fly has two wings.' },
  { t: 10.4, shot: '8', frame: 'Big lens: Blink\'s wing cases', dur: '1.4 s', line: '♪ Blink has wing cases on top!' },
  { t: 11.8, shot: '9', frame: 'Big lens · BEETLE!', dur: '1.5 s', line: "So I'm a beetle!" },
  { t: 13.9, shot: '10', frame: 'Big lens: both of them (chorus 1)', dur: '2.4 s', line: '♪ Count the wings to find the fly!' },
  { t: 17.0, shot: '12', frame: 'Album', dur: '1.5 s', line: 'Six legs? In you go!' },
  { t: 19.9, shot: '15', frame: 'Medium · FIZZ!', dur: '0.9 s', line: '(fizz…)' },
  { t: 21.4, shot: '16', frame: 'Medium · chorus 2, Fizz flaps two wings', dur: '2.0 s', line: '♪ Count the wings to find the fly!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng.
// run: chuỗi nhịp có chủ đích (số đếm cánh, Albie đếm chân, Fizz vỗ cánh theo điệp khúc) — qa_musical.py không tính là lặp máy móc.
export const EV = [
  // móc: chữ bật; Fizz đáp (tiếng vo ve tới từ cuối phim); cọ chân; Blink bắt chước, nhún; Blink giành nhận, đuôi bùng sáng
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: HIT.land, type: 'land', pan: -.2 },
  { t: .1, type: 'buzzout', pan: -.2 },
  { t: HIT.rub[0], type: 'rub', d: HIT.rub[1] - HIT.rub[0], pan: -.25 },
  { t: HIT.copy[0], type: 'rub', d: HIT.copy[1] - HIT.copy[0], v: .7, pan: .25 },
  { t: 1.97, type: 'hop', pan: .25 },
  { t: HIT.claim, type: 'tadasmall', pan: .25 },
  { t: HIT.titleOut[0], type: 'shrink' },
  // Miss Loupe bật vào, "Nope!", Blink xìu
  { t: HIT.hopIn[0], type: 'zip', d: .4, pan: -.6 },
  { t: HIT.hopIn[1], type: 'landL', pan: -.5 },
  { t: HIT.deflate, type: 'deflate', pan: .25 },                  // tiếng xì hơi sau chữ "Nope!" (không chồng lời)
  // kính: giơ lên, bật về phía máy
  { t: HIT.raise[0], type: 'swish', d: .4, v: .25, lo: 900, hi: 3800, up: true, pan: -.3 },
  { t: HIT.zoom[0], type: 'zoom' },
  // đếm cánh: Fizz xoè cánh, vo ve; 1, 2; lia sang Blink; tấm cánh bật; cánh mỏng mở; 1–4 cao dần
  { t: HIT.spread, type: 'buzz', d: .6, v: .6, pan: -.2 },
  ...HIT.count2.map((t, i) => ({ t, type: 'count', n: i, run: 'count', pan: [-.3, .1][i] })),
  { t: HIT.pan[0], type: 'swish', d: .5, v: .3, lo: 900, hi: 3600, up: true, pan: .3 },
  { t: HIT.cases, type: 'clack', pan: .2 },
  { t: HIT.wings, type: 'unfold', pan: .2 },
  ...HIT.count4.map((t, i) => ({ t, type: 'count', n: i + 2, run: 'count', pan: [-.2, .2, -.1, .3][i] })),
  { t: HIT.proud, type: 'sparkle', pan: .2 },
  { t: r3(HIT.proud + .05), type: 'textpop', m: 91 },
  // điệp khúc 1: kính lùi ra; Fizz vỗ hai cánh ở "wings"; nhún chào ở "fly"
  { t: r3(L('L11').t + .1), type: 'chorus', pan: 0 },
  { t: r3(L('L11').t - .05), type: 'widen', d: .5 },
  { t: HIT.ch1w[0], type: 'flap', n: 0, run: 'flaps1', pan: -.25 }, { t: r3(HIT.ch1w[0] + .25), type: 'flap', n: 1, run: 'flaps1', pan: -.15 },
  { t: HIT.ch1w[1], type: 'hop', pan: -.2 },
  // chụp → sticker → sổ
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: r3(HIT.stamp - .3), type: 'swipe', d: .3, lo: 1800, hi: 8000, pan: .7 },
  { t: HIT.stamp, type: 'stamp' },
  { t: r3(HIT.stamp + .02), type: 'ding', m: 88 },
  // Blink bay vào, Albie đếm chân (chuỗi), lao vào trang đúng "go!"
  { t: HIT.blinkIn[0], type: 'zip', d: .5, pan: .6 },
  ...HIT.counts.map((t, i) => ({ t, type: 'countA', n: i, run: 'albiecount' })),
  { t: HIT.dive2[0], type: 'jump', pan: .2 },
  { t: HIT.gulp, type: 'gulp' },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 91, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag: Fizz nhấc cánh, gồng, "xì"; Blink khúc khích
  { t: HIT.lift[0], type: 'buzz', d: .3, v: .6, pan: -.2 },
  { t: HIT.strain[0], type: 'strain', d: HIT.strain[1] - HIT.strain[0], pan: -.2 },
  { t: HIT.fizzle, type: 'fizzle', pan: -.2 },
  { t: r3(HIT.fizzle + .03), type: 'textpop', m: 86 },
  { t: r3(HIT.fizzle + .25), type: 'giggle', pan: .35 },
  // điệp khúc 2: Miss Loupe chỉ Fizz; Fizz vỗ đúng hai cánh (chuỗi), nhún chào ở "fly"
  { t: r3(L('L12').t + .1), type: 'chorus', pan: 0 },
  { t: HIT.ch2w[0], type: 'flap', n: 0, run: 'flaps2', pan: -.25 }, { t: r3(HIT.ch2w[0] + .25), type: 'flap', n: 1, run: 'flaps2', pan: -.15 },
  { t: HIT.ch2w[1], type: 'hop', pan: -.2 },
  // câu hỏi; Fizz cất cánh, bay một vòng, đáp về khung đầu (tiếng đáp ở 0,08 s đầu phim); chữ móc trở lại; Miss Loupe nhảy ra trái
  { t: r3(L('L10').t - .2), type: 'push', d: .6, pan: -.3 },
  { t: HIT.takeoff, type: 'buzzloop', d: r3(DUR - HIT.takeoff + .1), pan: 0 },
  { t: HIT.recall, type: 'recall' },
  { t: r3(HIT.exit[0] + .15), type: 'hopout', pan: -.6 },                // tiếng theo đoạn nhảy nhanh nhất (av_sync đo ở giữa cú nhảy)
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
