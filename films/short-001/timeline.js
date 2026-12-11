// SHORT-001 · Bugs Hide Secret Senses in Their Legs! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016,
// Task.md 23/11/2026 "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc.
// Tập A: lưới phim 4/4 ở 120 BPM, 23 ô nhịp = 46 s (bản 52 s cũ: nhạc hiệu 2 s, câu "A butterfly lands on a flower.", cảnh sổ 8 s,
// lời dặn "Go outside with a grown-up…"). Phim phát vòng lặp: móc và gag cùng một sân khấu cây kem; cuối phim bàn chân The Giant lại
// lơ lửng trên cây kem mới, Flutter lại lơ lửng bên trái (khung đầu).
// Bài hát của tập "Garden Jig" (Đô trưởng). Ba bí mật: bướm nếm bằng chân, tai dế ở chân trước, ong chỉ đường bằng điệu nhảy →
// điệp khúc "Tasting feet and hearing legs!" (lần 1 ngay sau khi lộ tai dế, lần 2 sau gag "is it tasting me?", ngay trước câu hỏi kết).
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
export const DUR = at(23);
export const WAGGLE_DEG = 12;   // góc vạch nhảy so với trục đứng = góc đường bay so với hướng mặt trời (FACTS.md)
// phần của bài hát (mỗi phần một BPM ≥ 108): t0 và phách
const B108 = 60 / 108, B116 = 60 / 116, B126 = 60 / 126, B112 = 60 / 112, B132 = 60 / 132;
const P_LENS = 4.75, P_NIGHT = 12.1, P_CH1 = 20.05, P_HIVE = 24.0, P_MAP = 28.4, P_GAG = 32.55, P_CH2 = 40.6;
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0
export const PARTS = { P_LENS, P_NIGHT, P_CH1, P_HIVE, P_MAP, P_GAG, P_CH2 };

export const HIT = {
  words: [0, .12],
  // móc (giữ nhịp của bản cũ, HOOK.md): bàn chân The Giant lơ lửng trên cây kem từ khung đầu, ngón chân chạm thử "boop" → lấy đà → giẫm bẹp
  // → Miss Loupe bật lên từ góc dưới phải → chân vút đi → Flutter sà xuống chỗ kem bẹp và dậm chân (trong kính của cô, bàn chân lóe sáng)
  boop: .62, windup: [.9, 1.3], stomp: 1.5, lupIn: 1.6, footOut: 1.95, bfIn: 2.0, bfLand: 2.6, taps: [2.88, 3.12],
  titleOut: [2.3, 2.6], slots: 2.65, raise: 2.7,
  sting: [3.95, 4.75],                                          // logo 0,8 s lồng vào cú lao vào kính (titleSting)
  // bí mật 1 (kính lớn trên chỗ kem bẹp): "Let's zoom in!" phóng vào bàn chân → điểm nếm sáng theo từng bước dậm → vòi duỗi ra liếm kem "SWEET!"
  zoom: [5.15, 5.75], glow: 6.75, steps: [6.95, 7.3, 7.65, 8.0], tongue: [8.9, 9.7], sweet: 8.85, lick: [9.7, 10.4],
  snap1: 10.65, fly1: [10.75, 11.25], stamp1: 11.3, iris1: [11.35, 12.1],
  // bí mật 2 (đêm, kính lớn trên Chirp): Miss Loupe trượt vào; kính lên đầu "On its head?" → "Nope!" (dấu X) → tích… tắc → kính trượt
  // xuống chân trước → tai sáng lên, vòng âm hút vào tai → điệp khúc 1: Chirp nhấc chân "nghe" theo phách
  lupIn2: [12.1, 12.8], toHead: [14.0, 14.45], xmark: 15.95, think: [16.5, 17.05], toLeg: [16.55, 17.1], ear: 17.15, lift: [18.6, 19.15],
  snap2: 22.5, fly2: [22.6, 23.1], stamp2: 23.15, iris2: [23.2, 24.0],
  // bí mật 3 (tổ ong): bóng thoại rỗng; "so they dance!": Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong đang nhảy
  bubble: [24.15, 26.0], dance: 27.12,
  // cảnh đặc trưng: kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn ngang bãi cỏ
  pull: [28.4, 29.4], path: [29.1, 30.8], bloom: [30.6, 31.0], rollo: [29.5, 32.3], lensIn: [31.8, 32.45], snap3: 32.55,
  zoomIn: [32.65, 32.95], zoomOut: [32.95, 33.3], stamp3: 33.45,
  // sổ: ô 1, 2 bay xuống trang; Albie đếm chân con ong trên sticker 3 rồi "đớp" một Waggle tí hon đúng "go!"
  slotsDown: [33.3, 33.7], counts: [33.85, 34.1, 34.35], gulp: 35.5, mini: 35.65,
  flip: [36.3, 36.75],
  // gag: Flutter bay vào, đậu lên mặt kính của Miss Loupe, dậm chân nếm thử kính (mỗi bước một tiếng "tinh"), cuộn vòi "slurp"; cô cười
  bfIn2: [36.8, 38.1], land2: 38.1, tastes: [38.4, 38.7, 39.0, 39.3], slurp: 40.28,
  // điệp khúc 2: Flutter nhảy theo phách trên mặt kính, hai sticker bật lên theo lời; câu hỏi kết; về khung đầu
  ch2: [40.48, 43.46], home: [43.9, 45.9], lupOut: [45.7, 46.0], recall: 45.1, loop: [45.5, at(23)],
};
// Cảnh của tập A (qa.py đọc 'title' để nhận ra tập A và 'album' để đo cảnh sổ)
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.sting[0] },
  { id: 'title', t0: HIT.sting[0], t1: HIT.sting[1] },        // logo 0,8 s lồng vào cú lao vào kính
  { id: 'butterfly', t0: HIT.sting[1], t1: HIT.iris1[1] },    // bí mật 1
  { id: 'cricket', t0: HIT.iris1[1], t1: HIT.iris2[1] },      // bí mật 2, điệp khúc 1
  { id: 'bee', t0: HIT.iris2[1], t1: P_MAP },                 // bí mật 3
  { id: 'map', t0: P_MAP, t1: HIT.zoomIn[0] },                // cảnh đặc trưng + Rollo
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                    // gag, điệp khúc 2, câu hỏi kết, vòng lặp
];

// ---------- bài hát của tập: "Garden Jig", Đô trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'C', film: BPM,
  motif: "5:.5 3:.5 1':1 7:.5 6:.5 5:1 1':1.5",               // câu điệp khúc "TAST-ing FEET and HEAR-ing LEGS!": nhảy lên Đô cao hai lần
  parts: [
    { t0: 0, bpm: 120, chords: 'C F' },                        // A · móc: cây kem, "Can you taste with your feet?" — "Butterflies can!"
    { t0: P_LENS, bpm: 108, chords: 'F C G7 C' },               // B · kính trên chỗ kem bẹp: điểm nếm ở bàn chân, "Sweet! Time to eat!"
    { t0: P_NIGHT, bpm: 116, chords: 'C Am F G' },              // C · đêm: tai dế ở đâu? "Nope!", tai ở chân trước
    { t0: P_CH1, bpm: 126, chords: 'C,G7 C' },                  // D · điệp khúc lần 1
    { t0: P_HIVE, bpm: 112, chords: 'F C Bb C' },               // E · tổ ong: không nói được, nên nhảy
    { t0: P_MAP, bpm: 132, chords: 'C F G C' },                 // F · bản đồ điệu nhảy (cao trào)
    { t0: P_GAG, bpm: 124, chords: 'C F G7 C' },                // G · sổ và gag (không có câu theo phách: cảnh nhạc ở đây có BPM riêng)
    { t0: P_CH2, bpm: 126, chords: 'C,G7 C' },                  // H · điệp khúc lần 2 và câu hỏi kết (cùng BPM, cùng hợp âm như lần 1)
  ],
});
const CHORUS = { mode: 'sing', chorus: 'feet', notes: "5:.5 3:.5 1':1 7:.5 6:.5 5:1 1':1.5" };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Can you taste with your feet?', em: ['taste', 'feet'],
    tune: { mode: 'half-sing', at: .5, notes: "3:.5 4:.5 5:.5 5:.5 6:.5 1':1.5" } },            // câu móc: hỏi, leo lên Đô cao
  { id: 'L02', emo: 'excited', who: 'loupe', text: 'Butterflies can!', em: ['butterflies'],
    tune: { mode: 'half-sing', at: 2.5, notes: "5:.5 5:.5 6:.5 1':1" } },
  { id: 'L05', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P_LENS, B108, .5) } },
  { id: 'L06', emo: 'surprised', who: 'loupe', text: 'Tiny taste spots on its feet!', em: ['taste', 'feet'],
    was: 'Tiny taste spots on its feet tell it right away:', why: 'gọn lại cho trẻ 4–8 tuổi và cho giọng .765 (câu cũ 2,7 s ở .9); "right away" đã thấy trên hình: vòi duỗi ra ngay',
    tune: { mode: 'sing-talk', at: hb(P_LENS, B108, 3), notes: "3:.5 4:.5 5:.5 5:.5 4:.5 3:.5 1':1" } },
  { id: 'L07', emo: 'excited', who: 'loupe', text: 'Sweet! Time to eat!', em: ['sweet', 'eat'],
    tune: { mode: 'half-sing', at: hb(P_LENS, B108, 7.5), notes: "1':1 r:.5 5:.5 6:.5 5:1.5" } },
  { id: 'L09', emo: 'curious', who: 'loupe', text: 'Where are its ears?', say: 'Where... are its ears?', em: ['ears'],   // Kokoro đọc liền "where are" thành "wear"
    tune: { mode: 'half-sing', at: hb(P_NIGHT, B116, .5), notes: "6:.5 5:.5 5:.5 1':1.5" } },
  { id: 'L10', emo: 'curious', who: 'loupe', text: 'On its head?', em: ['head'],
    tune: { mode: 'half-sing', at: hb(P_NIGHT, B116, 4), notes: "6:.5 5:.5 1':1.5" } },
  { id: 'L11', emo: 'playful', who: 'loupe', text: 'Nope!', catch: true, tune: { ...CATCH_TUNE.nope, at: hb(P_NIGHT, B116, 7.5) } },
  { id: 'L12', emo: 'surprised', who: 'loupe', text: "A cricket's ears are on its front legs!", em: ['ears', 'front', 'legs'],
    tune: { mode: 'sing-talk', at: hb(P_NIGHT, B116, 10), notes: '6:.5 5:.5 6:.5 6:.5 7:.5 6:.5 5:.5 4:.5 5:1' } },
  { id: 'L08', emo: 'happy', who: 'loupe', text: 'Tasting feet and hearing legs!', em: ['tasting', 'feet', 'hearing', 'legs'], tune: { ...CHORUS, at: P_CH1 },
    was: '(không có)', why: 'điệp khúc mới gom hai bí mật ở chân (chuẩn 11/2026b): đọc theo được, nhạc cụ chơi giai điệu dưới câu' },
  { id: 'L13', emo: 'calm', who: 'loupe', text: "Honeybees can't talk,", em: ['talk'],
    tune: { mode: 'sing-talk', at: hb(P_HIVE, B112, .5), notes: "5:.5 6:.5 5:.5 1':.5 6:1" } },
  { id: 'L14', emo: 'excited', who: 'loupe', text: 'so they dance!', say: 'So... they dance!', em: ['dance'],
    why: '"so they dance!" ở .765: base.en nghe "I saw they dance", small.en nghe "And so they dance"; "So... they dance!" qua cả hai',
    tune: { mode: 'half-sing', at: hb(P_HIVE, B112, 4.5), notes: "5:.5 6:.5 1':1.5" } },
  { id: 'L15', emo: 'proud', who: 'loupe', text: 'The dance shows the way!', em: ['dance', 'way'],
    off: 'cảnh đặc trưng kéo xa cả khu vườn (bản đồ nhìn từ trên cao): Miss Loupe đứng ngoài khung, kính của cô vào khung ở cuối cảnh để chụp',
    tune: { mode: 'sing-talk', at: hb(P_MAP, B132, 2), notes: '3:.5 5:.5 5:.5 5:.5 6:1.5' } },
  { id: 'L16', emo: 'proud', who: 'albie', t: 33.75, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L18', emo: 'playful', who: 'loupe', t: 38.25, dur: 2.002, text: 'Hey... is it tasting me?', em: ['tasting', 'me'] },   // gag: nói (ngạc nhiên, buồn cười)
  { id: 'L19', emo: 'happy', who: 'loupe', text: 'Tasting feet and hearing legs!', em: ['tasting', 'feet', 'hearing', 'legs'], tune: { ...CHORUS, at: P_CH2 } },
  { id: 'L20', emo: 'happy', who: 'loupe', text: 'Can YOUR feet taste ice cream?', say: 'Can your feet taste ice cream?', em: ['your', 'feet', 'taste'], cta: true, pace: 1,
    was: 'Go outside with a grown-up, and look closely!', why: 'CTA cụ thể ≤ 2 s cho trẻ trả lời to ("No!"), gắn với bí mật và với cây kem của câu móc; lời dặn cũ 3,1 s ở .765. Đọc ở .9 (pace 1): ở .765 câu dài 2,2 s (> 2 s)',
    tune: { mode: 'half-sing', at: hb(P_CH2, B126, 7), notes: "5:.5 6:.5 5:.5 5:.5 3:.5 1':1.5" } },
], { durs: DURS });
export const SECRET = { kw: ['taste', 'feet', 'ears', 'legs', 'dance', 'way'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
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
// điệp khúc: mốc từng phách (để Chirp nhấc chân, Flutter nhảy, sticker bật lên đúng phách)
export const CH_BEATS = (id, n = 6) => { const l = L(id), p0 = l.t + l.tune.pre; return Array.from({ length: n }, (_, k) => +(p0 + k * B126).toFixed(3)); };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Bàn chân The Giant giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp, dậm chân: "Can you taste with your feet?"' },
  { id: 'setup', t0: HIT.titleOut[0], t1: L('L06').t, what: '"Butterflies can!"; ba ô sticker trống; logo lao vào kính; "Let\'s zoom in!"' },
  { id: 'discovery', t0: L('L06').t, t1: HIT.flip[1], what: 'Điểm nếm sáng ở bàn chân, vòi liếm kem SWEET! · đêm: "On its head? Nope!", tai dế ở chân trước, điệp khúc lần 1 · tổ ong: không nói được nên nhảy · bản đồ: điệu nhảy là đường bay thật, Rollo lăn qua · sổ: "Six legs? In you go!"' },
  { id: 'surprise', t0: HIT.flip[1], t1: L('L19').t, what: 'Gag: Flutter đậu lên kính và nếm... chính Miss Loupe: "Hey... is it tasting me?"' },
  { id: 'payoff', t0: L('L19').t, t1: L('L20').t, what: 'Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên (nhạc cụ chơi giai điệu)' },
  { id: 'cta', t0: L('L20').t, t1: DUR, what: '"Can YOUR feet taste ice cream?" (trẻ đáp "No!"); chữ móc trở lại; bàn chân The Giant lại lơ lửng trên cây kem (khung đầu)' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, cây kem; bàn chân lơ lửng, chữ móc ở trời', why: 'hành động ở khung 0' },
  { t: HIT.stomp, kind: 'rung máy, cú giẫm bẹp', why: 'bất ngờ: chân giẫm vào kem' },
  { t: HIT.lupIn, kind: 'Miss Loupe bật lên, máy đẩy nhẹ', why: 'phản ứng; trong kính bàn chân Flutter lóe sáng' },
  { t: HIT.raise, kind: 'kính giơ lên giữa khung', why: 'bí ẩn chưa giải, chuẩn bị lao vào kính' },
  { t: HIT.sting[0], kind: 'logo lao vào kính → kính lớn', why: 'nhận diện kênh ≤ 0,8 s, vào bí mật 1' },
  { t: HIT.zoom[0], kind: 'phóng trong kính vào bàn chân Flutter', why: '"Let\'s zoom in!"' },
  { t: HIT.glow, kind: 'điểm nếm sáng theo từng bước dậm', why: 'bí mật 1 xảy ra thành chuyển động' },
  { t: HIT.tongue[0], kind: 'lia trong kính lên đầu, vòi duỗi ra liếm kem', why: '"Sweet! Time to eat!"' },
  { t: HIT.snap1, kind: 'chụp, sticker 1 bay lên ô', why: 'lấp ô 1' },
  { t: HIT.iris1[0], kind: 'kính lớn dần lấp khung → đêm', why: 'chuyển cảnh qua kính' },
  { t: HIT.lupIn2[0] + .4, kind: 'Miss Loupe trượt vào, kính lớn trên Chirp', why: '"Where are its ears?"' },
  { t: HIT.toHead[0], kind: 'kính lên đầu Chirp', why: '"On its head?"' },
  { t: HIT.xmark, kind: 'dấu X, máy giật nhẹ', why: '"Nope!"' },
  { t: HIT.toLeg[0], kind: 'kính trượt xuống chân trước, phóng to', why: 'đoán lại: tích… tắc' },
  { t: HIT.ear, kind: 'tai sáng, vòng âm hút vào tai', why: 'bí mật 2: tai ở chân trước' },
  { t: P_CH1, kind: 'lùi trong kính: Chirp nhấc chân "nghe" theo phách', why: 'điệp khúc lần 1: trẻ đọc theo' },
  { t: HIT.snap2, kind: 'chụp, sticker 2 bay lên ô', why: 'lấp ô 2' },
  { t: HIT.iris2[0], kind: 'kính lớn dần → tổ ong', why: 'chuyển cảnh qua kính' },
  { t: HIT.bubble[0] + .4, kind: 'bóng thoại rỗng, máy đẩy vào Waggle', why: '"Honeybees can\'t talk,"' },
  { t: HIT.dance, kind: 'Waggle nhảy, kính bám theo con ong', why: '"so they dance!"' },
  { t: HIT.pull[0], kind: 'kéo xa từ tổ ra cả khu vườn', why: 'khoảnh khắc wow: điệu nhảy là đường bay thật' },
  { t: HIT.bloom[0], kind: 'bông hoa đích nở, chữ THE DANCE SHOWS THE WAY!', why: '"The dance shows the way!"' },
  { t: HIT.lensIn[0], kind: 'kính của Miss Loupe vào khung, chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[0], kind: 'Albie đếm chân con ong', why: '"Six legs? In you go!" nói trong lúc có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về cây kem', why: 'mở gag' },
  { t: HIT.land2, kind: 'đẩy vào kính: Flutter đậu lên mặt kính', why: 'gag: người đi soi bị soi lại' },
  { t: HIT.slurp, kind: 'Miss Loupe hoa mắt cười, máy rung nhẹ', why: 'bất ngờ, buồn cười' },
  { t: L('L19').t + .2, kind: 'lùi ra, sticker bật lên theo lời', why: 'điệp khúc lần 2: trẻ đọc theo, nhạc chơi giai điệu' },
  { t: L('L20').t, kind: 'đẩy vào Miss Loupe hỏi; bàn chân hạ xuống, chữ móc trở lại', why: 'CTA và vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.2, shot: '1', frame: 'Medium · loop frame', dur: '1.3 s', line: '♪ Can you taste with your feet?' },
  { t: 1.6, shot: '2', frame: 'Medium · stomp!', dur: '1.4 s', line: '♪ Can you taste with your feet?' },
  { t: 4.15, shot: '5', frame: 'Logo in the lens', dur: '0.8 s', line: '(BIG SECRETS of tiny bugs)' },
  { t: 7.0, shot: '7', frame: 'Big lens · taste spots', dur: '2.2 s', line: '♪ Tiny taste spots on its feet!' },
  { t: 9.4, shot: '8', frame: 'Big lens · SWEET!', dur: '1.7 s', line: '♪ Sweet! Time to eat!' },
  { t: 16.35, shot: '13', frame: 'Big lens · Nope!', dur: '0.6 s', line: '♪ On its head? Nope!' },
  { t: 20.4, shot: '16', frame: 'Big lens · ear (chorus 1)', dur: '2 s', line: '♪ Tasting feet and hearing legs!' },
  { t: 27.7, shot: '20', frame: 'Hive · waggle dance', dur: '1.3 s', line: '♪ so they dance!' },
  { t: 31.4, shot: '22', frame: 'Extreme wide · Find Rollo!', dur: '1.6 s', line: '♪ The dance shows the way!' },
  { t: 38.3, shot: '26', frame: 'Medium · tasting the lens', dur: '2.1 s', line: 'Hey... is it tasting me?' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng. run: chuỗi nhịp có chủ đích.
export const EV = [
  // móc (giữ cue của bản cũ, HOOK.md)
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: 0, type: 'flutter', d: .45, v: .45, pan: -.6 },             // Flutter lơ lửng bên trái, tròn mắt
  { t: HIT.boop, type: 'boop' },                                    // ngón chân chạm thử kem
  { t: HIT.windup[0], type: 'windup', d: HIT.windup[1] - HIT.windup[0] },
  { t: 1.32, type: 'drop', d: .18 },
  { t: HIT.stomp, type: 'stomp' }, { t: HIT.stomp, type: 'splat' }, { t: HIT.stomp + .03, type: 'wobble' },
  ...[[1.62, 1300], [1.78, 1650], [1.94, 1100]].map(([t, f]) => ({ t, type: 'plip', f, run: 'drops' })),             // giọt kem văng (chuỗi có chủ đích)
  { t: HIT.lupIn, type: 'swipe', d: .28, pan: .5 },
  { t: HIT.footOut + .05, type: 'zip', pan: -.2 },
  { t: HIT.bfIn, type: 'flutter', d: .6, pan: -.4 },
  { t: HIT.bfLand, type: 'land' },
  ...HIT.taps.map((t, i) => ({ t: t + .02, type: 'tink', f: 4200 + 600 * i, v: .22, run: 'hooktaps' })),
  { t: HIT.slots, type: 'slots' },
  // logo
  { t: HIT.sting[0], type: 'zoom' },
  { t: HIT.sting[0] + .1, type: 'logo' },
  { t: HIT.sting[0] + .24, type: 'logopop' },
  { t: HIT.sting[1] - .2, type: 'stingout' },
  // bí mật 1
  { t: HIT.zoom[0], type: 'punch' },
  { t: HIT.glow, type: 'sparkle' },
  ...HIT.steps.map((t, i) => ({ t, type: 'taste', n: i, run: 'tastesteps', pan: -.2 + .13 * i })),
  { t: HIT.sweet + .02, type: 'textpop', n: 0, pan: .2 },          // chữ SWEET!
  { t: HIT.tongue[0], type: 'uncurl', d: HIT.tongue[1] - HIT.tongue[0], pan: .2 },
  { t: HIT.lick[0], type: 'slurp', hi: 1, pan: .2 },                // vòi liếm kem (dải cao: câu "Sweet! Time to eat!" đang nói)
  { t: HIT.snap1, type: 'snap' },
  { t: HIT.fly1[0], type: 'swipe', d: HIT.fly1[1] - HIT.fly1[0], lo: 1800, hi: 7000, pan: -.4 },
  { t: HIT.stamp1, type: 'slotstamp', n: 0, pan: -.3 },
  { t: HIT.iris1[0], type: 'nightfall', d: HIT.iris1[1] - HIT.iris1[0] },
  // bí mật 2
  { t: HIT.lupIn2[0], type: 'swipe', d: HIT.lupIn2[1] - HIT.lupIn2[0], lo: 800, hi: 5000, pan: .6 },
  { t: HIT.toHead[0], type: 'swish', d: HIT.toHead[1] - HIT.toHead[0], v: .25, lo: 900, hi: 3600, up: true, pan: .2 },
  { t: HIT.xmark, type: 'buzzer', pan: .1 },
  { t: HIT.xmark + .05, type: 'textpop', n: 1, pan: -.2 },         // chữ NOPE!
  { t: HIT.think[0], type: 'block', m: 79, run: 'think' }, { t: HIT.think[0] + .4, type: 'block', m: 74, run: 'think' },
  { t: HIT.toLeg[0], type: 'swish', d: HIT.toLeg[1] - HIT.toLeg[0], v: .3, up: false, pan: -.2 },
  { t: HIT.ear - .05, type: 'punchin' },
  { t: HIT.ear, type: 'reveal' },
  { t: HIT.ear + .05, type: 'textpop', n: 2, pan: .2 },            // chữ EARS ON ITS LEGS!
  { t: HIT.lift[0], type: 'slide', d: HIT.lift[1] - HIT.lift[0] },
  { t: P_CH1 + .05, type: 'chorus', pan: 0 },
  ...CH_BEATS('L08', 6).slice(1).map((t, i) => ({ t, type: 'earpulse', n: i, run: 'ch1ears', pan: -.15 })),   // Chirp nhấc chân "nghe" theo phách
  { t: HIT.snap2, type: 'snap' },
  { t: HIT.fly2[0], type: 'swipe', d: HIT.fly2[1] - HIT.fly2[0], lo: 1800, hi: 7000, pan: 0 },
  { t: HIT.stamp2, type: 'slotstamp', n: 1, pan: 0 },
  { t: HIT.iris2[0], type: 'buzzin', d: HIT.iris2[1] - HIT.iris2[0] },
  // bí mật 3
  { t: HIT.bubble[0], type: 'pop', v: .5 },
  ...[0, 1, 2, 3, 4, 5].map(i => ({ t: +(HIT.bubble[0] + .34 + i * .2).toFixed(3), type: 'blip', m: [88, 86, 84][i % 3], run: 'dots' })),
  { t: HIT.dance, type: 'stamp' },
  { t: HIT.dance + .02, type: 'textpop', n: 3, pan: 0 },          // chữ DANCE!
  { t: HIT.dance + .3, type: 'waggle', d: P_MAP - HIT.dance - .4, pan: .1 },
  // bản đồ
  { t: HIT.pull[0], type: 'pullback' },
  { t: HIT.path[0] + .3, type: 'buzzby', d: 1.6 },
  { t: HIT.bloom[0], type: 'bloom' },
  { t: HIT.bloom[0] + .4, type: 'textpop', n: 4, pan: -.3 },       // chữ THE DANCE SHOWS THE WAY!
  { t: HIT.rollo[0], type: 'roll', d: HIT.rollo[1] - HIT.rollo[0] },
  { t: HIT.lensIn[0], type: 'swipe', d: HIT.lensIn[1] - HIT.lensIn[0], lo: 900, hi: 4000, pan: .5 },
  { t: HIT.snap3, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp3, type: 'stamp' }, { t: HIT.stamp3 + .02, type: 'ding', m: 85 },
  // sổ
  { t: HIT.slotsDown[0], type: 'swipe', d: .4, lo: 1500, hi: 6000, pan: 0 },
  { t: HIT.slotsDown[1], type: 'slotstamp', n: 2, pan: -.2 },
  ...HIT.counts.map((t, i) => ({ t, type: 'count', n: i, run: 'albiecount', pan: .1 })),
  { t: HIT.gulp - .45, type: 'buzzshort', d: .42, pan: .4 },       // Waggle tí hon bay vào trang
  { t: HIT.gulp, type: 'gulp', pan: -.2 },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 89, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag
  { t: HIT.bfIn2[0], type: 'flutter', d: HIT.bfIn2[1] - HIT.bfIn2[0], pan: .7 },
  { t: HIT.land2, type: 'tap' }, { t: HIT.land2 + .01, type: 'tink', f: 3800 },
  ...HIT.tastes.map((t, i) => ({ t, type: 'tink', f: [4300, 3600, 4100, 4600][i], v: .2, run: 'lenstaste' })),
  { t: HIT.slurp, type: 'slurp', pan: 0 },
  // điệp khúc 2: Flutter nhảy theo phách trên kính (mỗi phách một tiếng "tinh"), hai sticker bật lên theo lời
  { t: L('L19').t + .05, type: 'chorus', pan: 0 },
  ...CH_BEATS('L19', 6).slice(1).map((t, i) => ({ t, type: 'tink', f: [3900, 4400, 3600, 4700, 4100][i], v: .16, run: 'ch2hops' })),   // Flutter nhảy trên mặt kính theo phách
  { t: wordAt('L19', 1), type: 'badgepop', n: 0, pan: -.4 }, { t: wordAt('L19', 4), type: 'badgepop', n: 1, pan: .4 },
  // câu hỏi kết; bàn chân hạ xuống; Flutter bay về chỗ cũ; chữ móc trở lại; Miss Loupe nhảy ra (nối sang khung đầu)
  { t: HIT.home[0], type: 'flutter', d: 1.4, v: .7, pan: -.5 },
  { t: HIT.home[0] + .6, type: 'drop', d: .5 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.lupOut[0], type: 'swish', d: HIT.lupOut[1] - HIT.lupOut[0], v: .3, lo: 600, hi: 3200, up: false, pan: .5 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
