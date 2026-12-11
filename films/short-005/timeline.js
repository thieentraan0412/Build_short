// SHORT-005 · How Ants Say Hello: Tap, Tap! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim valse 3/4
// ở 120 BPM (ô nhịp 1,5 s) ở móc; 25 s, phát vòng lặp liền mạch: một đám mây mùi bạc hà phồng ra, mở về đúng khung đầu (hai chú kiến chạm râu).
// Bài hát của tập "Tap-Tap Waltz" (La trưởng; valse là điệu riêng của tập). Bí mật: kiến chạm râu là để NGỬI; cả nhà kiến cùng một mùi →
// điệp khúc "Same smell? Same home!" (lần 1 trong kính khi hai mây mùi hoà vào nhau; lần 2 khi Miss Loupe lại soi kính lên Crumb và chị kiến
// chạm râu, ngay trước câu hỏi kết). Ô nhịp cuối của phần E kết đúng ở 25 s (Mi7 → La của khung đầu).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (23/11/2026) Bỏ câu "Hello, lens!" (Crumb vẫy cái kính, không lời) để có chỗ cho điệp khúc lần 2; câu hỏi kết đọc ở .765 (bản cũ .9).
import { song, resolveLines, cardsOf, cardClashes, resolveSong, STANDARD as STD } from '../../_shared/song.js';
import { VOICES, CATCH_TUNE } from '../../_shared/voices.js';
export const STANDARD = STD;
// mốc từ thật của câu nói (voice/words.js, _shared/tools/wordtimes.py ghi sau bước giọng): phụ đề chạy chữ đúng lúc nói
const WORDT = await import('./voice/words.js').then(m => m.default).catch(() => ({}));
// độ dài thật của từng câu (voice/dur.js, tools/lines.mjs ghi từ voice/dur.json): câu theo phách lấy dur ở đây
const DURS = await import('./voice/dur.js').then(m => m.default).catch(() => ({}));
export const BPM = 120, BEAT = 60 / BPM, METER = 3, BAR = BEAT * METER;
export const at = (bar, beat = 0) => (bar * METER + beat) * BEAT;
export const PACE = .85;                                      // bản B: lời dẫn chậm hơn ~15 % (Miss Loupe dùng pace .85 của voices.js)
export const DUR = 25;

// phần của bài hát (mỗi phần một BPM ≥ 108; valse 3/4 ở móc, trong kính, hai lần điệp khúc; nảy 4/4 khi Miss Loupe vào)
// A móc · B "Let's zoom in!" · C kính: râu là mũi · D điệp khúc 1 (rồi chú kiến lạ, sổ, gag nói thường) · E điệp khúc 2 + câu hỏi kết
const B126 = 60 / 126;
const P_ZOOM = 4.3, P_NOSE = 5.7, P_CH1 = 8.41, P_CH2 = +(DUR - 9 * B126).toFixed(4);   // P_CH2: ba ô valse 126 BPM kết đúng ở 25 s

// ---------- bài hát của tập: "Tap-Tap Waltz", La trưởng; mỗi phần một BPM, một nhịp và một vòng hợp âm ----------
export const SONG = song({
  key: 'A', film: BPM,
  motif: '3:1 5:2 6:1 5:1',                                   // câu điệp khúc "SAME smell? SAME home!": mi–sol, la–sol (câu hỏi rồi câu đáp)
  parts: [
    { t0: 0, bpm: 120, meter: 3, chords: 'A E7' },              // A · móc: chạm râu "tách, tách" đúng hai phách "pa-pa"; "What if you said hello with a sniff?"
    { t0: P_ZOOM, bpm: 132, chords: 'D E7' },                   // B · Miss Loupe nhảy vào: "Let's zoom in!" (nảy 4/4)
    { t0: P_NOSE, bpm: 108, meter: 3, chords: 'A D' },          // C · trong kính: "Their antennae are like noses!" (valse lơ lửng)
    { t0: P_CH1, bpm: 126, meter: 3, chords: 'A D E7 A' },      // D · điệp khúc 1 (valse phong cầm); chú kiến lạ, sổ, gag sau đó nói thường, không theo bài
    { t0: P_CH2, bpm: 126, meter: 3, chords: 'A D E7' },        // E · điệp khúc 2 (cùng hợp âm ở hai ô của điệp khúc) và câu hỏi kết trên Mi7 → La ở khung đầu
  ],
});
// "SAME smell? SAME home!": "Same" rơi đúng phách 1 của hai ô (La, Rê), "smell" leo lên như câu hỏi, "home" về Sol như câu đáp
const CHORUS = { mode: 'sing', chorus: 'smell', notes: '3:1 5:2 6:1 5:1' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'What if you said hello with a sniff?', em: ['hello', 'sniff'], pace: .76,
    why: 'lời dẫn .765 đọc 9 âm tiết trong 2,0 s có tiếng (4,5 âm tiết/s, > 4,0): pace riêng .76 (tốc độ .684, như L09 của SHORT-016)',
    tune: { mode: 'half-sing', at: .25, notes: '3:.5 3:.5 3:.5 5:.5 6:.5 5:.5 4:.5 3:.5 2:1' } },        // câu móc: hỏi chính trẻ (lời dẫn ngoài hình ở móc)
  { id: 'L02', emo: 'proud', who: 'crumb', text: "That's how I say hi!", em: ['how'], pace: 1,   // Crumb giữ tốc độ chuẩn (chậm hơn thì Kokoro thêm "uh" đầu câu)
    why: 'từ nhấn "how" thay "hi" (vocal_qc: đỉnh cao độ của "hi" thấp hơn cả câu 1 nửa cung, vì "hi" rơi xuống cuối câu); thử ngắt "…" trước "hi" để chậm lại thì không đổi tốc độ đo được → bỏ',
    tune: { mode: 'half-sing', at: 3.0, notes: "5:.5 1':.5 7:.5 6:.5 5:.5" } },
  { id: 'L03', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: P_ZOOM + 60 / 132 } },
  { id: 'L04', emo: 'surprised', who: 'loupe', text: 'Their antennae are like noses!', em: ['antennae', 'noses'],
    tune: { mode: 'sing-talk', at: P_NOSE + 60 / 108 / 2, notes: '5:.5 5:.5 6:.5 5:.5 3:.5 4:.5 3:.5 2:.5' } },   // khám phá: rõ từ
  { id: 'L05', emo: 'excited', who: 'loupe', text: 'Same smell? Same home!', em: ['smell', 'home'], tune: { ...CHORUS, at: P_CH1 } },
  { id: 'L06', emo: 'curious', who: 'crumb', t: 11.25, dur: 1.002, text: "Hey, who's that?", em: ['who'], pace: 1 },
  { id: 'L07', emo: 'playful', who: 'loupe', t: 13.05, dur: .628, text: 'Nope!', em: ['nope'], catch: true },
  { id: 'L08', emo: 'proud', who: 'albie', t: 15.3, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L10', emo: 'playful', who: 'crumb', t: 19.05, dur: 1.288, text: "You don't smell like home!", em: ['smell', 'home'], pace: 1 },
  { id: 'L12', emo: 'happy', who: 'loupe', text: 'Same smell? Same home!', em: ['smell', 'home'], tune: { ...CHORUS, at: P_CH2 } },
  { id: 'L11', emo: 'happy', who: 'loupe', text: 'How do YOU say hi?', say: 'How do you say hi?', em: ['you', 'hi'], cta: true,
    was: 'How do YOU say hi? (tốc độ .9)', why: 'đọc ở tốc độ lời dẫn .765 thay .9 (ở .9 là 4,2 âm tiết/s, nhanh với trẻ 4–8 tuổi), vẫn ≤ 2 s; chữ thường cho TTS (chữ in hoa có thể bị đánh vần)',
    tune: { mode: 'half-sing', at: +(P_CH2 + 5 * B126).toFixed(4), notes: "1':.5 7:.5 5:1 6:.5 2':1" } },   // câu hỏi kết: vào ở phách 3 ô Rê, "YOU" đúng phách 1 ô Mi7, đuôi đi lên
], { durs: DURS });
export const SECRET = { kw: ['antennae', 'sniff', 'smell', 'home', 'hi'] };   // từ khoá của bí mật (sticker "Sniff to say hi"): phụ đề nhấn, CTA nhắc lại
const L = id => LINES.find(l => l.id === id);
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune, rồi chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  return +(l.t + l.dur * w / l.text.split(/\s+/).length).toFixed(3);
};
const endOf = id => +(L(id).t + L(id).dur).toFixed(3);
const r3 = x => +x.toFixed(3);

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối). Cú chạm râu ở móc rơi đúng hai phách "pa-pa" của điệu valse.
export const HIT = {
  // móc: máy lao vào hai chú kiến; chạm râu "tách, tách"; hít hít; Crumb quay ra phía người xem; chữ móc rời đi
  crash: [0, .4], words: [0, .12], tap0: [at(0, 1), at(0, 2)], sniff0: [at(1), at(1, .6)], turn0: 2.3, titleOut: [2.55, 2.9],
  // Crumb quay lại chị kiến; Miss Loupe trượt vào từ phải; kính lớn
  get turnBack() { return r3(endOf('L02') + .06); }, lensIn: 3.75, zoom: P_NOSE, clouds: P_NOSE + .2,
  // trong kính: đầu râu chạm đúng chữ "antennae" và "noses" (kính phóng vào hai đầu râu); làn mùi bay vào đầu râu; "ding-dong"
  tapZ: [wordAt('L04', 1), wordAt('L04', 4)], wisp: [r3(endOf('L04') - .55), r3(endOf('L04') + .05)], match: r3(endOf('L04') + .03),
  // điệp khúc 1: hai mây mùi hoà vào nhau ở chữ "Same" thứ nhất, đập lên ở chữ "Same" thứ hai (kính lùi); dụi đầu, tim nhỏ
  ch1: [wordAt('L05', 0), wordAt('L05', 2)], get nuzzle() { return [r3(endOf('L05') + .05), r3(endOf('L05') + .45)]; }, get hearts() { return r3(this.nuzzle[0] + .1); },
  // chú kiến lạ: đi tới từ trái; Crumb quay sang; kính trượt sang trái; chạm râu; làn mùi cam; lóe cam, dấu X; "Nope!"; nhún vai, đi về
  stranger: [10.5, 11.25], turn1: [11.0, 11.3], lensSlide: [11.4, 11.9], tapS: [12.4, 12.65], wispS: [12.65, 12.9], clash: 12.9,
  nope: L('L07').t, shrug: 13.5, leave: [13.8, 14.7],
  // kính quay lại chỗ Crumb và chị kiến, "chụp" cú chạm râu → match cut thành sticker → trang sổ
  back: [13.8, 14.1], tapB: 14.12, snap: 14.16, zoomIn: [14.26, 14.56], zoomOut: [14.56, 14.9], stamp: 15.05,
  // sổ: Albie đếm chân trên sticker bằng đầu trang ("Six legs?"), nảy lên đúng "go!"; Crumb ló vào vẫy sticker của mình; lật trang
  counts: [wordAt('L08', 0), wordAt('L08', 1)], go: wordAt('L08', 4), peek: [15.95, 16.35], flip: [17.65, 18.1],
  // gag: Crumb lon ton tới cái kính dựng trên cành, vẫy, chạm râu vào mặt kính "squeak, squeak"; râu xoăn tít; hít hít; Miss Loupe bật cười
  walkG: [18.1, 18.5], glass: [18.65, 18.9], curl: [18.95, 20.1], sniffG: 19.0, get laugh() { return r3(endOf('L10') + .02); },
  // điệp khúc 2: Miss Loupe bật lên, kính trùm hai cái đầu (mây mùi bạc hà lại hiện); Crumb và chị kiến chạm râu đúng hai chữ "Same"; tim
  get lensUp() { return [r3(endOf('L10') - .05), r3(L('L12').t + .1)]; }, taps2: [wordAt('L12', 0), wordAt('L12', 2)], get hearts2() { return r3(endOf('L12') + .02); },
  // câu hỏi kết: Crumb quay ra vẫy người xem, Miss Loupe chỉ ra; chữ móc trở lại; Miss Loupe bay lên; mây mùi phồng ra, mở về khung đầu
  get wave() { return r3(L('L11').t + .05); }, recall: 24.15, lift: [24.2, 24.6], puff: [24.45, DUR], loop: DUR,
};
export const SECS = [
  { id: 'twig', t0: 0, t1: HIT.zoom },                          // móc + Miss Loupe vào
  { id: 'lens', t0: HIT.zoom, t1: HIT.stranger[0] },            // kính ngửi: râu là mũi, điệp khúc 1, dụi đầu
  { id: 'stranger', t0: HIT.stranger[0], t1: HIT.zoomIn[0] },   // chú kiến lạ: "Nope!"
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },          // sổ: sticker, Albie đếm chân
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                      // Crumb chào cái kính; điệp khúc 2; câu hỏi; vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[1], what: 'Máy lao vào cành cây: Crumb và chị kiến chạm râu "tách, tách", hít hít; "What if you said hello with a sniff?"; Crumb quay ra người xem' },
  { id: 'setup', t0: HIT.titleOut[1], t1: L('L04').t, what: '"That\'s how I say hi!" · Miss Loupe trượt vào: "Let\'s zoom in!", kính lớn bật lên trên hai cái đầu' },
  { id: 'discovery', t0: L('L04').t, t1: HIT.stranger[0], what: 'Trong kính: mây mùi quanh mỗi chú kiến, đầu râu chạm đúng chữ "antennae", "noses" · làn mùi bay vào đầu râu, "ding-dong" · điệp khúc 1: hai mây mùi hoà vào nhau, dụi đầu, tim' },
  { id: 'surprise', t0: HIT.stranger[0], t1: L('L12').t, what: 'Chú kiến lạ trông y hệt mà mây mùi cam: "Hey, who\'s that?" → "Nope!" · sticker, Albie đếm chân · gag: Crumb chạm râu vào mặt kính "squeak", râu xoăn: "You don\'t smell like home!"' },
  { id: 'payoff', t0: L('L12').t, t1: L('L11').t, what: 'Miss Loupe lại soi kính lên hai cái đầu: Crumb và chị kiến chạm râu đúng hai chữ "Same", điệp khúc lần 2 (trẻ đọc theo), nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L11').t, t1: DUR, what: '"How do YOU say hi?" (trẻ đáp to); Crumb vẫy người xem; chữ móc trở lại; mây mùi phồng ra, mở về khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'máy lao vào cành cây, chữ móc ở giữa phía trên; hai đầu râu chạm "tách"', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.sniff0[0], kind: 'đẩy tiếp, Crumb nảy lên theo tiếng hít', why: 'nhân vật phản ứng bằng hành động' },
  { t: HIT.lensIn, kind: 'máy hạ xuống ngang tầm kiến; Miss Loupe trượt vào từ phải', why: 'người dẫn vào, đặt không gian' },
  { t: HIT.zoom, kind: 'kính lớn (r 300) bật lên trên hai cái đầu, máy nghiêng xuống', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.tapZ[0], kind: 'phóng trong kính vào hai đầu râu đang chạm', why: 'bí mật 1: râu là mũi' },
  { t: HIT.match, kind: 'kính lùi ra thấy cả hai mây mùi; "ding-dong", chữ SAME SMELL!', why: 'bí mật 2: cùng mùi' },
  { t: HIT.ch1[1], kind: 'hai mây mùi hoà làm một, đẩy nhẹ', why: 'điệp khúc 1: "Same home!"' },
  { t: HIT.lensSlide[0], kind: 'kính và máy trượt sang trái theo chú kiến lạ', why: 'bất ngờ: chú kiến trông y hệt' },
  { t: HIT.clash, kind: 'đầu râu lóe cam, dấu X, rung kính', why: '"Nope!": khác mùi' },
  { t: HIT.zoomIn[0], kind: 'kính "chụp" → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[1], kind: 'Albie đếm chân trên sticker bằng đầu trang; nảy lên đúng "go!"', why: 'câu cửa miệng có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về cành cây', why: 'mở gag' },
  { t: HIT.glass[0], kind: 'đẩy máy: Crumb chạm râu vào mặt kính, "squeak!"', why: 'gag: ngửi cái kính' },
  { t: HIT.lensUp[0], kind: 'Miss Loupe bật lên, kính trùm hai cái đầu, máy đẩy vào', why: 'điệp khúc 2: mây mùi lại hiện' },
  { t: HIT.taps2[1], kind: 'chạm râu lần hai, tim bật lên', why: 'trẻ đọc theo "Same home!"' },
  { t: L('L11').t, kind: 'Crumb quay ra vẫy, Miss Loupe chỉ người xem', why: 'câu hỏi kết cho trẻ trả lời to' },
  { t: HIT.recall, kind: 'chữ móc trở lại; mây mùi bạc hà phồng ra mở về khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.6, shot: '1', frame: 'Medium, ant height · loop frame', dur: '1.5 s', line: '♪ What if you said hello with a sniff?' },
  { t: 3.2, shot: '2', frame: 'Medium · Crumb to camera', dur: '1.3 s', line: "♪ That's how I say hi!" },
  { t: 4.6, shot: '3', frame: 'Medium · Miss Loupe in', dur: '1.6 s', line: "♪ Let's zoom in!" },
  { t: 6.6, shot: '5', frame: 'Lens: antenna tips', dur: '1.2 s', line: '♪ Their antennae are like noses!' },
  { t: 9.2, shot: '6', frame: 'Lens: same smell', dur: '1.8 s', line: '♪ Same smell? Same home!' },
  { t: 13.2, shot: '9', frame: 'Lens: the stranger', dur: '1.4 s', line: "Hey, who's that? Nope!" },
  { t: 16.4, shot: '11', frame: 'Album · counting legs', dur: '1.9 s', line: 'Six legs? In you go!' },
  { t: 19.6, shot: '13', frame: 'Medium · squeak, curl', dur: '1.6 s', line: "You don't smell like home!" },
  { t: 21.8, shot: '15', frame: 'Lens on the pair (chorus 2)', dur: '1.3 s', line: '♪ Same smell? Same home!' },
  { t: 23.7, shot: '16', frame: 'Medium · question, wave', dur: '1.2 s', line: '♪ How do YOU say hi?' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (cặp "tách, tách" của đầu râu, hít hít, Albie đếm) — qa_musical.py không tính là lặp máy móc.
export const EV = [
  // móc: chữ móc bật; máy lao vào; hai đầu râu chạm "tách, tách" (đúng phách pa-pa); hít hít; Crumb quay ra, nảy lên
  { t: 0, type: 'titlepop' },
  { t: 0, type: 'crash', d: .4 },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  ...HIT.tap0.map((t, i) => ({ t, type: 'tap', m: [91, 95][i], pan: .05, run: 'tap0' })),
  ...HIT.sniff0.map(t => ({ t, type: 'sniff', pan: .1, run: 'sniff0' })),
  { t: HIT.turn0, type: 'turn', pan: -.2 },
  { t: HIT.titleOut[0], type: 'shrink' },
  // Miss Loupe trượt vào; Crumb quay lại chị kiến; kính lớn; mây mùi hiện
  { t: HIT.lensIn, type: 'swipe', d: .45, pan: .6 },
  { t: HIT.turnBack, type: 'blip', m: 86, pan: -.2 },
  { t: HIT.zoom, type: 'zoom' },
  { t: HIT.clouds, type: 'puffin', pan: .1 },
  // trong kính: hai cú chạm đầu râu (dải cao, dưới lời), làn mùi, "ding-dong"
  ...HIT.tapZ.map((t, i) => ({ t, type: 'tap', m: [93, 96][i], v: .7, pan: .05, run: 'tapZ' })),
  { t: HIT.wisp[0], type: 'wisp', d: HIT.wisp[1] - HIT.wisp[0], pan: .2 },
  { t: HIT.match, type: 'dingdong' },
  { t: L('L05').t + .1, type: 'chorus', pan: 0 },
  { t: HIT.ch1[0], type: 'pops', n: 6, step: .035, m: 86, v: .3 },   // chữ SAME SMELL! bật ra
  { t: HIT.ch1[1], type: 'merge', pan: .05 },                         // hai mây mùi hoà làm một
  // nhịp "ồ": dụi đầu, tim nhỏ
  { t: HIT.nuzzle[0], type: 'nuzzle', pan: .05 },
  { t: HIT.hearts, type: 'hearts' },
  // chú kiến lạ: bước tới; Crumb quay sang; kính trượt; chạm râu; làn mùi cam; "bonk" (dấu X); nhún vai; đi về
  { t: HIT.stranger[0], type: 'steps', d: HIT.stranger[1] - HIT.stranger[0], n: 9, pan: -.6 },
  { t: HIT.turn1[0], type: 'turn', pan: -.3 },
  { t: HIT.lensSlide[0], type: 'slide', d: .5, pan: -.3 },
  ...HIT.tapS.map((t, i) => ({ t, type: 'tap', m: [93, 96][i], v: .8, pan: -.3, run: 'tapS' })),
  { t: HIT.wispS[0], type: 'wisp', d: HIT.wispS[1] - HIT.wispS[0], pan: -.4 },
  { t: HIT.clash, type: 'bonk', pan: -.3 },
  { t: HIT.shrug, type: 'shrug', pan: -.4 },
  { t: HIT.leave[0], type: 'steps', d: HIT.leave[1] - HIT.leave[0], n: 9, pan: -.7 },
  { t: HIT.back[0], type: 'slideback', d: .3, pan: .3 },
  { t: HIT.tapB, type: 'tink', pan: .05 },
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  // sổ: sticker dán; Albie đếm chân (chuỗi), nảy lên ở "go!"; Crumb ló vào; lật trang
  { t: HIT.zoomOut[1] + .03, type: 'page' },
  { t: HIT.stamp, type: 'stamp' },
  { t: HIT.stamp + .02, type: 'ding', m: 88 },
  ...HIT.counts.map((t, i) => ({ t, type: 'countA', n: i, run: 'albiecount' })),
  { t: HIT.go, type: 'gohop', pan: -.3 },
  { t: HIT.peek[0], type: 'peek', pan: .6 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag: Crumb lon ton tới cái kính; "squeak, squeak"; râu xoăn tít; hít hít; Miss Loupe bật cười
  { t: HIT.walkG[0], type: 'steps', d: HIT.walkG[1] - HIT.walkG[0], n: 6, pan: -.3 },
  ...HIT.glass.map((t, i) => ({ t, type: 'squeak', v: [.8, 1][i], pan: .1 })),
  { t: HIT.glass[1] + .08, type: 'boing', f0: 300, v: .4, pan: -.1 },
  { t: HIT.sniffG, type: 'sniff', v: .7, pan: -.1 },
  { t: HIT.laugh, type: 'giggle', pan: .2 },
  // điệp khúc 2: Miss Loupe bật lên với kính; mây mùi hiện; hai cú chạm râu đúng hai chữ "Same"; tim
  { t: HIT.lensUp[0], type: 'lensup', d: HIT.lensUp[1] - HIT.lensUp[0], pan: .2 },
  { t: L('L12').t + .1, type: 'chorus', pan: 0 },
  ...HIT.taps2.map((t, i) => ({ t, type: 'tap', m: [93, 96][i], v: .75, pan: .05, run: 'taps2' })),
  { t: HIT.hearts2, type: 'hearts' },
  // câu hỏi kết: Crumb vẫy (ta-da nhỏ); chữ móc trở lại; Miss Loupe bay lên; mây mùi phồng ra đúng điểm lặp
  { t: HIT.wave, type: 'wave', pan: -.2 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.lift[0], type: 'liftoff', d: HIT.lift[1] - HIT.lift[0], pan: .4 },
  { t: HIT.puff[0], type: 'puffiris', d: DUR - HIT.puff[0] },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
