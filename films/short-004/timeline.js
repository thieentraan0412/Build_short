// SHORT-004 · Ants Sniff With Their Antennae! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016,
// Task.md 23/11/2026 "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc.
// Tập A: lưới phim 4/4 ở 120 BPM, 24 ô nhịp = 48 s (bản 52 s cũ: nhạc hiệu 2 s + câu "Big secrets of tiny bugs!", cảnh sổ 10 s có
// "Can I hold the lens?" — "Not yet!"). Phim phát vòng lặp: kính của Miss Loupe nở ra, bên trong là khung đầu (vụn bánh tự bước đi).
// Bài hát của tập "Ant Parade" (Fa trưởng). Ba bí mật: kiến ngửi bằng râu, đi theo đường mùi, một số loài "chăn" rệp lấy giọt ngọt →
// điệp khúc "Sniff with antennae, follow the trail!" (lần 1 khi đàn kiến diễu hành trên đường mùi, lần 2 sau gag cây kem, ngay trước CTA).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765 — bản 52 s cũ đọc .9 —, câu cửa miệng .9, ngữ điệu TTS gốc).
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
export const DUR = at(24);
// phần của bài hát (mỗi phần một BPM ≥ 108): t0 và phách
const B112 = 60 / 112, B116 = 60 / 116;
const P_MEET = 4.65, P_MAP = 14.35, P_TRAIL = 17.75, P_FARM = 24.2, P_GAG = 30.4, P_CH2 = 41.6;
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0
export const PARTS = { P_MEET, P_MAP, P_TRAIL, P_FARM, P_GAG, P_CH2 };

export const HIT = {
  words: [0, .12],
  // móc (giữ nhịp của bản cũ): vụn bánh tự bước đi, ngón tay The Giant "ngửi" hai lần → Crumb bật lên, hất chữ móc → ô "1 2 3" →
  // Miss Loupe trồi lên từ góc dưới phải, kính giơ lên giữa khung → logo lao vào kính (0,8 s)
  sniff: [1.0, 1.3], pop: 1.75, titleOut: [2.05, 2.35], slots: 2.35, lupIn: 2.55, raise: 3.3, sting: [3.85, 4.65],
  // bí mật 1 (khu vườn): Crumb vác vụn bánh đi vào, Miss Loupe trượt tới; đặt vụn bánh xuống; kính phóng vào đầu râu, hạt mùi bay vào;
  // kiến thứ hai tới, hai râu chạm "tap, tap" (đúng hai chữ Tap); chụp → sticker 1
  walk1: [4.65, 5.7], lupIn2: [4.7, 5.15], put: [6.55, 6.9], zoom: 7.95, scent: 8.25, lensOut: 11.0, ant2: [11.0, 11.75],
  taps: [hb(P_MEET, B112, 14), hb(P_MEET, B112, 14.5)], ant2Out: [13.3, 13.85],
  snap1: 13.25, fly1: [13.35, 13.8], stamp1: 13.85, iris1: [13.85, 14.35],
  // bí mật 2 (đường mùi, cảnh đặc trưng): Crumb giơ tấm bản đồ → "Nope!" (dấu X) → lặng, kính hạ xuống đất → đường mùi sáng → kính trượt
  // dọc đường, đàn kiến diễu hành theo phách (điệp khúc 1) → Rollo lăn cắt ngang, cả đàn khựng → chụp → sticker 2
  map: 14.45, xmark: hb(P_MAP, B116, 5) - .03, rest: [17.15, 17.6], trail: 17.6, slide: [19.2, 23.05], rollo: [21.55, 22.95], freeze: [22.3, 22.8],
  snap2: 23.1, fly2: [23.2, 23.65], stamp2: 23.7, iris2: [23.7, 24.2],
  // bí mật 3 (chiếc lá có rệp): râu kiến chạm rệp → giọt ngọt → kiến hút; Spindle ló ra; giọt thứ hai rơi trúng vụn bánh của Crumb
  aphidTap: [24.6, 24.82], drop: 25.05, sip: 25.45, spindle: [26.3, 26.85], drop2: [29.45, 29.85],
  aim: [29.9, 30.2], snap3: 30.3, zoomIn: [30.4, 30.7], zoomOut: [30.7, 31.05], stamp3: 31.2,
  // sổ: ô 1, 2 bay xuống trang; Albie đếm chân con rệp trên sticker 3 rồi "đớp" một chú rệp tí hon đúng "go!"
  slotsDown: [31.05, 31.45], counts: [31.8, 32.05, 32.3], gulp: 33.45, mini: 33.6, flip: [34.15, 34.6],
  // gag: Crumb xin cầm kính ("Not yet, Crumb!"); Crumb đánh hơi thấy cây kem của tập 1, đi tới, vác bổng lên, lắc lư, đổ ụp lên mặt kính;
  // ngón tay The Giant thò xuống gỡ kem, "ngửi" hai lần (nối câu móc) rồi rút đi
  gagSniff: 37.85, gagWalk: [37.95, 38.7], lift: [38.85, 39.45], topple: 39.7, splat: 40.05, laugh: 40.45,
  finger: [40.7, 41.2], fsniff: [41.3, 41.6], fingerOut: [41.85, 42.35],
  // điệp khúc 2: đàn kiến diễu hành vào theo phách tới vệt kem; câu hỏi kết; chữ móc trở lại; kính nở ra khung đầu
  march2: [41.9, 45.0], recall: 46.3, loopIris: [46.75, at(24)],
};
// Cảnh của tập A (qa.py đọc 'title' để nhận ra tập A và 'album' để đo cảnh sổ)
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.sting[0] },
  { id: 'title', t0: HIT.sting[0], t1: HIT.sting[1] },        // logo 0,8 s lồng vào cú lao vào kính
  { id: 'meet', t0: HIT.sting[1], t1: HIT.iris1[1] },          // bí mật 1: râu
  { id: 'trail', t0: HIT.iris1[1], t1: HIT.iris2[1] },         // bí mật 2: đường mùi (cảnh đặc trưng), điệp khúc 1
  { id: 'farm', t0: HIT.iris2[1], t1: HIT.zoomIn[0] },         // bí mật 3: rệp
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                     // gag, điệp khúc 2, câu hỏi kết, vòng lặp
];

// ---------- bài hát của tập: "Ant Parade", Fa trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'F', film: BPM,
  motif: '1:.5 1:.5 3:.5 5:.5 6:1',                            // câu mở của điệp khúc "SNIFF with an-TEN-nae": hai tiếng khịt rồi râu dựng lên
  parts: [
    { t0: 0, bpm: 120, chords: 'F Bb' },                        // A · móc: "Could you smell with your fingers?" — "Ants can! Well, sort of!"
    { t0: P_MEET, bpm: 112, chords: 'F Bb C F' },               // B · Crumb ra mắt, kính vào đầu râu, "Tap, tap, hello!"
    { t0: P_MAP, bpm: 116, chords: 'Bb F' },                    // C · tấm bản đồ, "Nope!"
    { t0: P_TRAIL, bpm: 120, chords: 'Bb F F C' },              // D · đường mùi + điệp khúc 1 (ô 10 Fa, ô 11 Đô)
    { t0: P_FARM, bpm: 112, chords: 'Bb F F C' },               // E · trại rệp
    { t0: P_GAG, bpm: 124, chords: 'F C Bb C' },                // F · sổ và gag (không có câu theo phách)
    { t0: P_CH2, bpm: 120, chords: 'Bb F C F' },                // G · điệp khúc 2 (ô 21 Fa, ô 22 Đô: như lần 1) và câu hỏi kết
  ],
});
// "SNIFF with an-TEN-nae, FOL-low the TRAIL!": hai tiếng khịt, leo lên Rê ở "-nae", nghỉ ở dấu phẩy, đi xuống về Fa ở "trail"
const CHORUS = { mode: 'sing', chorus: 'sniff', notes: '1:.5 1:.5 3:.5 5:.5 6:1 r:.5 5:.5 3:.5 2:.5 1:1' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Could you smell with your fingers?', em: ['smell', 'fingers'],
    tune: { mode: 'half-sing', at: .25, notes: "3:.5 3:.5 5:.5 5:.5 6:.5 5:.5 1':1" } },                 // câu móc: hỏi, leo lên Fa cao
  { id: 'L02', emo: 'excited', emote: false, who: 'crumb', text: 'Ants can! Well, sort of!', em: ['ants'],
    tune: { mode: 'half-sing', at: 2.5, notes: "1':.5 5:.5 r:.5 6:.5 5:.5 5:1" } },
  { id: 'L04', emo: 'happy', who: 'loupe', text: 'This is Crumb, the ant!', em: ['crumb', 'ant'],
    tune: { mode: 'half-sing', at: hb(P_MEET, B112, 1), notes: "5:.5 3:.5 1':1 6:.5 5:1.5" } },
  { id: 'L05', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P_MEET, B112, 5) } },
  { id: 'L06', emo: 'surprised', who: 'loupe', text: 'Ants sniff with their antennae!', em: ['sniff', 'antennae'],
    tune: { mode: 'sing-talk', at: hb(P_MEET, B112, 8), notes: '5:.5 3:.5 5:.5 6:.5 5:.5 3:.5 5:1' } },
  { id: 'L07', emo: 'excited', emo_k: .6, who: 'crumb', text: 'Tap, tap, hello!', em: ['tap', 'hello'],
    tune: { mode: 'half-sing', at: hb(P_MEET, B112, 14), notes: "5:.5 5:.5 3:.5 1':1" } },
  { id: 'L08', emo: 'curious', emo_k: 1.15, who: 'crumb', text: 'So, they follow a map?', em: ['follow'],
    tune: { mode: 'half-sing', at: hb(P_MAP, B116, 1), notes: '5:.5 5:.5 6:.5 5:.5 3:.5 5:1' } },
  { id: 'L09', emo: 'playful', who: 'loupe', text: 'Nope!', catch: true, tune: { ...CATCH_TUNE.nope, at: hb(P_MAP, B116, 5) } },
  { id: 'L10', emo: 'surprised', who: 'loupe', text: 'They follow a smell trail!', em: ['smell', 'trail'],
    tune: { mode: 'sing-talk', at: 18.0, notes: "3:.5 5:.5 5:.5 6:.5 5:.5 1':1" } },
  { id: 'L03', emo: 'happy', who: 'loupe', text: 'Sniff with antennae, follow the trail!', em: ['sniff', 'antennae', 'trail'], tune: { ...CHORUS, at: 20.25 },
    was: 'Big secrets of tiny bugs! (câu của nhạc hiệu 2 s, đã bỏ)', why: 'điệp khúc mới gom bí mật 1 và 2 (chuẩn 11/2026b): đọc theo được, nhạc cụ chơi giai điệu dưới câu; logo 0,8 s không lời' },
  { id: 'L11', emo: 'surprised', who: 'loupe', text: 'Some ants keep tiny cows!', em: ['ants', 'cows'],
    tune: { mode: 'half-sing', at: hb(P_FARM, B112, 3), notes: "5:.5 5:.5 3:.5 5:.5 6:.5 1':1.5" } },
  { id: 'L17', emo: 'excited', who: 'crumb', text: 'They give sweet drops, like milk!', em: ['sweet', 'milk'],
    tune: { mode: 'half-sing', at: hb(P_FARM, B112, 7.5), notes: "3:.5 5:.5 6:.5 5:1 3:.5 1':1" },
    was: '(không có)', why: 'nói rõ nghĩa ẩn dụ "tiny cows" cho trẻ 4–8 tuổi (QUALITY.md §3); nguồn: kiến "milk" giọt ngọt (honeydew) từ rệp (FACTS.md §4)' },
  { id: 'L12', emo: 'proud', who: 'albie', t: 31.45, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L13', emo: 'curious', who: 'crumb', t: 34.85, dur: 1.343, text: 'Can I hold the lens?', em: ['lens'] },          // gag: nói (mạch mùa)
  { id: 'L14', emo: 'playful', who: 'loupe', t: 36.45, dur: 1.38, text: 'Not yet, Crumb!', em: ['yet'],
    was: 'Not yet!', why: 'tấm phụ đề 2 từ là quá ngắn (không phải thán từ); thêm tên Crumb cho ấm' },
  { id: 'L15', emo: 'excited', who: 'crumb', t: 38.8, dur: 1.042, text: 'I can carry it!', em: ['carry'] },
  { id: 'L18', emo: 'happy', who: 'loupe', text: 'Sniff with antennae, follow the trail!', em: ['sniff', 'antennae', 'trail'], tune: { ...CHORUS, at: 42.25 } },
  { id: 'L16', emo: 'happy', who: 'loupe', text: 'What can YOU smell right now?', say: 'What can you smell right now?', em: ['you', 'smell'], cta: true,
    tune: { mode: 'half-sing', at: 45.25, notes: "5:.5 5:.5 6:.5 5:.5 3:.5 1':1" },
    was: 'What can YOU smell right now? (tốc độ .9)', why: 'câu hỏi kết cho trẻ trả lời to; đọc ở tốc độ lời dẫn .765 như SHORT-015, vẫn ≤ 2 s; chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường' },
], { durs: DURS });
export const SECRET = { kw: ['smell', 'antennae', 'trail', 'cows'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
const L = id => LINES.find(l => l.id === id);
// hết đoạn nhạc của câu id (nốt cuối của tune): hình nhảy theo điệp khúc chạy hết đoạn nhạc, không dừng khi lời hết
export const spanEnd = id => { const l = L(id), ns = (l.sung || l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return l.t + r[w][0];
  const n = ((l.sung || l.tune || {}).notes || []).find(n => n.w === w); return n ? l.t + n.t : l.t;
};
// mốc theo lời thật (voice/words.js): hai râu chạm đúng hai chữ "Tap"; Albie "đớp" đúng chữ "go!"
HIT.taps = [+(wordAt('L07', 0) + .04).toFixed(3), +(wordAt('L07', 1) + .04).toFixed(3)];
HIT.gulp = +(wordAt('L12', 4) + .08).toFixed(3); HIT.mini = +(HIT.gulp + .15).toFixed(3);
// điệp khúc: mốc từng phách của phần 120 BPM (đàn kiến bước, râu nhún, vỗ tay đúng phách)
export const CH_BEATS = (id, n = 7) => { const l = L(id), p0 = Math.ceil((l.t + l.tune.pre) / BEAT - 1e-6) * BEAT; return Array.from({ length: n }, (_, k) => +(p0 + k * BEAT).toFixed(3)); };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Vụn bánh tự bước đi, ngón tay The Giant "ngửi" hai lần, Crumb bật lên nhấc bổng vụn bánh: "Could you smell with your fingers?"' },
  { id: 'setup', t0: HIT.titleOut[0], t1: L('L06').t, what: '"Ants can! Well, sort of!"; ba ô sticker trống; logo lao vào kính; Crumb ra mắt: "This is Crumb, the ant!"; "Let\'s zoom in!"' },
  { id: 'discovery', t0: L('L06').t, t1: HIT.flip[1], what: 'Hạt mùi bay vào đầu râu · hai râu chạm "Tap, tap, hello!" · "So, they follow a map?" "Nope!": đường mùi sáng trong kính, đàn kiến diễu hành (điệp khúc 1), Rollo lăn ngang · chiếc lá: rệp nhả giọt ngọt, "Some ants keep tiny cows!" "They give sweet drops, like milk!" · sổ: "Six legs? In you go!"' },
  { id: 'surprise', t0: HIT.flip[1], t1: L('L18').t, what: 'Gag: "Can I hold the lens?" "Not yet, Crumb!" → Crumb vác bổng cây kem của tập 1, kem đổ ụp lên kính; ngón tay The Giant thò xuống "ngửi" kem' },
  { id: 'payoff', t0: L('L18').t, t1: L('L16').t, what: 'Điệp khúc lần 2: đàn kiến diễu hành vào theo phách tới vệt kem, sticker râu và đường mùi bật lên (nhạc cụ chơi giai điệu)' },
  { id: 'cta', t0: L('L16').t, t1: DUR, what: '"What can YOU smell right now?" (trẻ trả lời to); chữ móc trở lại; kính nở ra khung đầu (vụn bánh tự bước đi)' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, sát mặt đất; vụn bánh tự bước đi, chữ móc ở trời', why: 'hành động ở khung 0' },
  { t: HIT.sniff[0], kind: 'máy đẩy nhẹ, ngón tay cúi xuống "ngửi"', why: 'phản ứng gắn với câu hỏi' },
  { t: HIT.pop, kind: 'giật máy: Crumb bật lên hất chữ móc', why: 'bất ngờ: dưới vụn bánh là một chú kiến' },
  { t: HIT.lupIn + .2, kind: 'Miss Loupe trồi lên, máy lùi', why: 'bí ẩn chưa giải, chuẩn bị lao vào kính' },
  { t: HIT.sting[0], kind: 'logo lao vào kính', why: 'nhận diện kênh ≤ 0,8 s' },
  { t: HIT.sting[1], kind: 'khu vườn: Crumb vác vụn bánh đi vào, máy lia theo', why: 'Crumb ra mắt' },
  { t: HIT.put[0], kind: 'máy đẩy vào Crumb đặt vụn bánh xuống', why: 'chuẩn bị soi râu' },
  { t: HIT.zoom, kind: 'kính phóng vào đầu râu', why: '"Let\'s zoom in!" → bí mật 1' },
  { t: 10.0, kind: 'lia trong kính dọc đường hạt mùi, đầu râu lóe sáng', why: 'bí mật xảy ra thành chuyển động' },
  { t: HIT.ant2[0], kind: 'kính rút về, máy đẩy về phía hai con kiến', why: 'kiến thứ hai tới' },
  { t: HIT.taps[0], kind: 'hai râu chạm, chữ TAP, TAP!', why: '"Tap, tap, hello!"' },
  { t: HIT.iris1[0], kind: 'chụp, sticker 1 bay lên ô; kính lớn dần lấp khung', why: 'lấp ô 1, chuyển cảnh qua kính' },
  { t: HIT.map + .3, kind: 'đẩy vào Crumb giơ tấm bản đồ', why: '"So, they follow a map?"' },
  { t: HIT.xmark, kind: 'giật máy, dấu X trên bản đồ', why: '"Nope!"' },
  { t: HIT.rest[0], kind: 'kính hạ xuống mặt đất', why: 'khoảng lặng trước đáp án' },
  { t: HIT.trail, kind: 'đường mùi sáng trong kính, phóng trong kính', why: 'bí mật 2' },
  { t: HIT.slide[0], kind: 'lia dài theo kính trượt dọc đường mùi', why: 'cảnh đặc trưng: đàn kiến diễu hành (điệp khúc 1)' },
  { t: HIT.rollo[0] + .3, kind: 'Rollo lăn cắt ngang, cả đàn khựng "!"', why: 'trứng phục sinh, bất ngờ' },
  { t: HIT.iris2[0], kind: 'chụp, sticker 2 bay lên ô; kính lớn dần → chiếc lá', why: 'lấp ô 2, chuyển cảnh qua kính' },
  { t: HIT.drop, kind: 'phóng trong kính vào chỗ râu chạm rệp, giọt ngọt', why: 'bí mật 3' },
  { t: 27.0, kind: 'đẩy máy, chữ TINY COWS!', why: '"Some ants keep tiny cows!"' },
  { t: 28.5, kind: 'lia xuống Crumb, giọt thứ hai rơi trúng vụn bánh', why: '"They give sweet drops, like milk!"' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[0], kind: 'Albie đếm chân con rệp, máy đẩy khi đớp', why: '"Six legs? In you go!" nói trong lúc có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về khu vườn có cây kem', why: 'mở gag' },
  { t: 36.4, kind: 'đẩy vào Miss Loupe lắc kính', why: '"Not yet, Crumb!"' },
  { t: HIT.gagWalk[0], kind: 'lia theo Crumb đánh hơi tới cây kem', why: 'đạo cụ gài từ tập 1' },
  { t: HIT.lift[0] + .2, kind: 'ngẩng lên: Crumb vác bổng cây kem', why: '"I can carry it!"' },
  { t: HIT.splat, kind: 'rung máy, kem đổ ụp lên kính', why: 'gag' },
  { t: HIT.finger[0] + .2, kind: 'đẩy vào kính: ngón tay The Giant "ngửi" kem', why: 'nối câu móc "smell with your fingers"' },
  { t: L('L18').t + .2, kind: 'lùi ra: đàn kiến diễu hành vào theo phách, sticker bật lên', why: 'điệp khúc lần 2' },
  { t: L('L16').t, kind: 'đẩy vào Miss Loupe hỏi; chữ móc trở lại', why: 'CTA' },
  { t: HIT.loopIris[0], kind: 'kính nở ra khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.2, shot: '1', frame: 'Medium, ground level · loop frame', dur: '1.5 s', line: '♪ Could you smell with your fingers?' },
  { t: 2.0, shot: '3', frame: 'Medium · Crumb pops up', dur: '1.2 s', line: '♪ Ants can! Well, sort of!' },
  { t: 9.6, shot: '8', frame: 'Big lens · antenna', dur: '3 s', line: '♪ Ants sniff with their antennae!' },
  { t: 12.4, shot: '11', frame: 'Medium · tap, tap', dur: '1.5 s', line: '♪ Tap, tap, hello!' },
  { t: 17.0, shot: '14', frame: 'Medium · Nope!', dur: '0.9 s', line: '♪ So, they follow a map? Nope!' },
  { t: 20.8, shot: '17', frame: 'Lens slides along the trail (chorus 1)', dur: '3.8 s', line: '♪ Sniff with antennae, follow the trail!' },
  { t: 27.2, shot: '21', frame: 'Leaf with aphids', dur: '1.5 s', line: '♪ Some ants keep tiny cows!' },
  { t: 32.2, shot: '24', frame: 'Album', dur: '3.1 s', line: 'Six legs? In you go!' },
  { t: 40.2, shot: '29', frame: 'Medium · ice cream on the lens', dur: '0.7 s', line: 'I can carry it!' },
  { t: 43.4, shot: '31', frame: 'Medium · ant parade (chorus 2)', dur: '2.7 s', line: '♪ Sniff with antennae, follow the trail!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng. run: chuỗi nhịp có chủ đích.
const CH1B = CH_BEATS('L03', 7), CH2B = CH_BEATS('L18', 7);
export const EV = [
  // móc
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: 0, type: 'steps', d: 1.0, n: 10, pan: -.2 },
  ...HIT.sniff.map((t, i) => ({ t, type: 'sniff', pan: .3, run: 'hooksniff' })),
  { t: HIT.pop, type: 'popup' }, { t: HIT.pop + .1, type: 'blip', m: 91, pan: -.1 },
  { t: HIT.slots, type: 'slots' },
  { t: HIT.lupIn, type: 'swipe', d: .3, pan: .6 },
  { t: HIT.raise, type: 'swish', d: .4, v: .25, lo: 900, hi: 3600, up: true, pan: .3 },
  // logo
  { t: HIT.sting[0], type: 'zoom' },
  { t: HIT.sting[0] + .1, type: 'logo' },
  { t: HIT.sting[0] + .24, type: 'logopop' },
  { t: HIT.sting[1] - .2, type: 'stingout' },
  // bí mật 1
  { t: HIT.walk1[0], type: 'steps', d: HIT.walk1[1] - HIT.walk1[0], n: 12, pan: -.3 },
  { t: HIT.lupIn2[0] + .05, type: 'swipe', d: .4, lo: 900, hi: 4500, pan: .6 },
  { t: HIT.put[1] - .05, type: 'thud' },
  { t: HIT.zoom - .05, type: 'punch' },
  { t: HIT.zoom + .15, type: 'scent', d: 2.0 },                     // hạt mùi bay vào đầu râu
  { t: HIT.lensOut, type: 'swishout', pan: .4 },
  { t: HIT.ant2[0], type: 'steps', d: HIT.ant2[1] - HIT.ant2[0], n: 8, pan: .5 },
  ...HIT.taps.map((t, i) => ({ t, type: 'tap', m: [91, 95][i], run: 'taps' })),
  { t: HIT.taps[0] + .02, type: 'textpop', n: 0, pan: -.2 },  // chữ TAP, TAP!
  { t: HIT.ant2Out[0], type: 'steps', d: HIT.ant2Out[1] - HIT.ant2Out[0], n: 6, v: .7, pan: .6 },
  { t: HIT.snap1, type: 'snap' },
  { t: HIT.fly1[0], type: 'swipe', d: HIT.fly1[1] - HIT.fly1[0], lo: 1800, hi: 7000, pan: -.4 },
  { t: HIT.stamp1, type: 'slotstamp', n: 0, pan: -.3 },
  { t: HIT.iris1[0], type: 'lensgrow', d: HIT.iris1[1] - HIT.iris1[0] },
  // bí mật 2
  { t: HIT.map, type: 'paper' },
  { t: HIT.xmark, type: 'buzzer' },
  { t: HIT.rest[0], type: 'swish', d: .4, v: .22, lo: 600, hi: 2400, up: false, pan: .2 },
  { t: HIT.trail, type: 'reveal' },                           // đáp án là tiếng đầu tiên sau khoảng lặng
  { t: HIT.trail + .45, type: 'textpop', n: 1, pan: .2 },     // chữ SMELL TRAIL!
  { t: HIT.slide[0], type: 'glide', d: HIT.slide[1] - HIT.slide[0] },
  ...CH1B.map((t, i) => ({ t, type: 'march', n: i, run: 'march1', pan: -.3 + .1 * i })),   // đàn kiến diễu hành theo phách (điệp khúc 1)
  { t: L('L03').t + .05, type: 'chorus', pan: 0 },
  { t: HIT.rollo[0], type: 'roll', d: HIT.rollo[1] - HIT.rollo[0] },
  { t: HIT.freeze[0], type: 'freeze' }, { t: HIT.freeze[1], type: 'steps', d: .3, n: 4, pan: .2 },
  { t: HIT.snap2, type: 'snap' },
  { t: HIT.fly2[0], type: 'swipe', d: HIT.fly2[1] - HIT.fly2[0], lo: 1800, hi: 7000, pan: 0 },
  { t: HIT.stamp2, type: 'slotstamp', n: 1, pan: 0 },
  { t: HIT.iris2[0], type: 'climb', d: HIT.iris2[1] - HIT.iris2[0] },   // đường mùi bò lên thân cây, kính lớn dần → chiếc lá
  // bí mật 3
  ...HIT.aphidTap.map((t, i) => ({ t, type: 'tap', m: 88 + 3 * i, run: 'aphidtap' })),
  { t: HIT.drop, type: 'drop' }, { t: HIT.sip, type: 'sip', hi: 1 },
  { t: HIT.spindle[0], type: 'blip', m: 79, pan: .7 },
  { t: wordAt('L17', 2) + .02, type: 'blip', m: 98, pan: -.3 },        // Crumb nhún ở chữ "sweet" (dải cao, dưới lời)
  { t: HIT.drop2[0], type: 'fall', d: HIT.drop2[1] - HIT.drop2[0], v: .18 }, { t: HIT.drop2[1], type: 'drop' }, { t: HIT.drop2[1] + .05, type: 'boing', v: .4 },
  { t: HIT.aim[0], type: 'swish', d: .3, v: .2, lo: 1500, hi: 4800, up: true, pan: .4 },
  { t: HIT.snap3, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp3, type: 'stamp' }, { t: HIT.stamp3 + .02, type: 'ding', m: 85 },
  // sổ
  { t: HIT.slotsDown[0], type: 'swipe', d: .4, lo: 1500, hi: 6000, pan: 0 },
  { t: HIT.slotsDown[1], type: 'slotstamp', n: 2, pan: -.2 },
  ...HIT.counts.map((t, i) => ({ t, type: 'count', n: i, run: 'albiecount', pan: .1 })),
  { t: HIT.gulp, type: 'gulp', pan: -.2 },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 89, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag
  { t: L('L13').t - .1, type: 'hop', pan: -.3 },
  { t: L('L14').t + .1, type: 'wiggle', pan: .4 },             // Miss Loupe lắc kính "chưa được"
  { t: HIT.gagSniff, type: 'sniff', pan: -.3, v: .7 },
  { t: HIT.gagWalk[0], type: 'steps', d: HIT.gagWalk[1] - HIT.gagWalk[0], n: 9, pan: -.2 },
  { t: HIT.lift[0], type: 'windup', d: HIT.lift[1] - HIT.lift[0] },
  { t: HIT.lift[1] - .05, type: 'wobble' },
  { t: HIT.topple, type: 'fall', d: HIT.splat - HIT.topple },
  { t: HIT.splat, type: 'splat' }, { t: HIT.splat + .02, type: 'tink', f: 3800 },
  { t: HIT.laugh, type: 'boing', v: .45 },
  { t: HIT.finger[0], type: 'swish', d: HIT.finger[1] - HIT.finger[0], v: .25, lo: 500, hi: 2400, up: false, pan: .3 },
  ...[HIT.fsniff[0], HIT.fsniff[1]].map(t => ({ t, type: 'sniff', pan: .3, v: .8, run: 'fingersniff' })),
  { t: HIT.fingerOut[0], type: 'squeak', pan: .3 },
  // điệp khúc 2: đàn kiến diễu hành vào theo phách, sticker bật lên đúng chữ "antennae", "trail"
  { t: L('L18').t + .05, type: 'chorus', pan: 0 },
  ...CH2B.map((t, i) => ({ t, type: 'march', n: i, run: 'march2', pan: -.5 + .12 * i })),
  { t: wordAt('L18', 2), type: 'badgepop', n: 0, pan: -.4 }, { t: wordAt('L18', 5), type: 'badgepop', n: 1, pan: .4 },
  // câu hỏi kết; chữ móc trở lại; kính nở ra khung đầu
  { t: HIT.recall, type: 'recall' },
  { t: HIT.loopIris[0], type: 'ringiris' },
  { t: HIT.loopIris[0] + .45, type: 'swish', d: .5, v: .2, lo: 900, hi: 4200, up: true, pan: .2 },   // kính nở nhanh nhất ở giữa đường
  { t: HIT.loopIris[0] + .85, type: 'tink', f: 4600 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
