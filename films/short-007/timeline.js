// SHORT-007 · Fireflies Talk in Secret Light Codes! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016,
// Task.md 23/11/2026 "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc.
// Tập A: lưới phim 4/4 ở 120 BPM, 24 ô nhịp = 48 s (bản 44 s cũ: Miss Loupe đọc .9, không có điệp khúc). Phim phát vòng lặp: đốm sáng
// nhỏ bay về phía máy, phình thành vòng tròn sáng, mở về đúng khung đầu (Blink vụt qua kính).
// Bài hát của tập "Glow-Code Bossa" (Si giáng trưởng). Ba bí mật: ánh sáng lạnh (kẹo dẻo không chín), đom đóm là bọ cánh cứng (tấm cánh),
// mật mã ánh sáng → điệp khúc "Cold light, beetle wings, secret code!" (lần 1 khi cả vườn nháy theo nhịp dế, lần 2 sau gag, ngay trước CTA).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765 — bản 44 s cũ đọc .9 —, câu cửa miệng .9, ngữ điệu TTS gốc).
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
const B112 = 60 / 112, B126 = 60 / 126, B116 = 60 / 116;
const P_COLD = 3.8, P_BEETLE = 10.5, P_CODE = 18.1, P_GLOW = 26.0, P_GAG = 32.0, P_CH2 = 42.0;
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0
export const PARTS = { P_COLD, P_BEETLE, P_CODE, P_GLOW, P_GAG, P_CH2 };

export const HIT = {
  words: [0, .12],
  // móc (giữ nhịp của bản cũ): Blink vụt qua sát mặt kính (đuôi nháy chùm), Miss Loupe giật nảy; Blink đáp xuống mô rêu, quay ra máy,
  // "My tummy can!", đuôi bùng sáng; ánh trăng lóe trên vành kính (gài cho gag); ô "1 2 3"; logo lao vào kính (0,8 s)
  zip: [-.35, 1.15], burst: [-.05, .2, .45], startle: -.1, land: 1.15, turn: 1.45, flare: [2.3, 2.85], glint0: 2.45,
  titleOut: [2.55, 2.85], slots: 2.75, raise: 2.7, sting: [3.0, 3.8],
  // bí mật 1: Crumb chìa kẹo dẻo vào ánh đèn đuôi như hơ lửa, tíc tắc… kẹo không chín; Blink cười; Crumb ăn kẹo; chụp → sticker 1
  mallowIn: [4.55, 5.45], hold: [6.0, 8.0], ticks: [6.6, 7.0, 7.4], ask: 7.5, munch: 9.2, snap1: 9.75, fly1: [9.85, 10.4], stamp1: 10.45,
  // bí mật 2: bong bóng nghĩ con ruồi, khựng, "Nope!", Dot nhảy vào; Blink và Dot bật tấm cánh tách tách; chụp → sticker 2
  bubble: [10.85, 11.15], hush: [12.5, 12.98], bubblePop: 13.0, dotIn: [13.45, 13.9], clack: [15.3, 15.95, 16.45, 17.05],
  snap2: 17.5, fly2: [17.6, 18.05], stamp2: 18.1,
  // bí mật 3: "No, no!" nhưng đuôi tự nháy; "Oh, okay, yes!"; mật mã ngắn-ngắn-dài; đốm xa nháy đáp; lùi ra toàn cảnh: cả vườn nháy theo nhịp dế
  // (điệp khúc 1, cảnh đặc trưng), Rollo lăn ngang mặt trăng; chụp → sticker 3 → sổ
  away: 20.35, tattle: [20.95, 21.2, 21.45], code: [24.15, 24.45, 25.05], codeLong: .5, reply: [26.3, 26.7],
  wide: [26.45, 27.25], chirp: [27.25, 31.3], rollo: [27.4, 30.0],
  snap3: 31.35, zoomIn: [31.45, 31.75], zoomOut: [31.75, 32.1], stamp3: 32.25,
  // sổ: ô 1, 2 bay xuống trang; Blink bay vào; Albie đếm chân, há miệng; Blink lao vào trang đúng "go!"
  slotsDown: [32.1, 32.5], blinkIn: [32.55, 33.15], counts: [33.0, 33.2, 33.4], dive: [34.0, 34.45], gulp: 34.45, mini: 34.6,
  flip: [35.4, 35.9],
  // gag: ánh lóe trên kính, đốm sáng dưới cỏ nháy đáp; "Is it winking at me?"; Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng đáp ba lần
  glint1: 36.3, reply1: [36.65], glint2: 37.05, reply2: [37.4, 37.6], wink: 39.5, glint3: [39.55, 39.8, 40.05], reply3: [40.3, 40.5, 40.7], joy: [40.75, 41.45],
  // điệp khúc 2: đốm sáng nhỏ nháy theo ba cụm từ, ba sticker bật lên; câu hỏi kết; chữ móc trở lại; đốm sáng bay về máy, mở về khung đầu
  recall: 46.55, lift: 46.65, loop: [47.45, at(24)],
};
// Cảnh của tập A (qa.py đọc 'title' để nhận ra tập A và 'album' để đo cảnh sổ)
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.sting[0] },
  { id: 'title', t0: HIT.sting[0], t1: HIT.sting[1] },      // logo 0,8 s lồng vào cú lao vào kính
  { id: 'cold', t0: HIT.sting[1], t1: HIT.stamp1 },          // bí mật 1: ánh sáng lạnh
  { id: 'beetle', t0: HIT.stamp1, t1: HIT.stamp2 },          // bí mật 2: họ bọ cánh cứng, có "Nope!"
  { id: 'code', t0: HIT.stamp2, t1: HIT.zoomIn[0] },         // bí mật 3, cảnh đặc trưng và điệp khúc 1
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                   // gag, điệp khúc 2, câu hỏi kết, vòng lặp
];

// ---------- bài hát của tập: "Glow-Code Bossa", Si giáng trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'Bb', film: BPM,
  motif: '5:1 5:1 3:.5 3:.5 5:1',                              // câu mở của điệp khúc "COLD LIGHT, BEE-tle WINGS": hai đốm sáng bằng nhau rồi nhún xuống
  parts: [
    { t0: 0, bpm: 120, chords: 'Bb F' },                       // A · móc: "Could your tummy glow?" — "My tummy can!" (bossa)
    { t0: P_COLD, bpm: 112, chords: 'Bb Eb F Bb' },            // B · "Let's zoom in!", ánh sáng lạnh, kẹo dẻo
    { t0: P_BEETLE, bpm: 126, chords: 'Bb Gm Eb F' },          // C · "Is a firefly a fly?" "Nope!", Blink và Dot bật cánh
    { t0: P_CODE, bpm: 116, chords: 'Bb Eb Bb F' },            // D · "No, no!… Oh, okay, yes!", mật mã
    { t0: P_GLOW, bpm: 120, chords: 'Bb F Bb Eb' },            // E · cả vườn nháy, điệp khúc 1 (ô 28 Fa, ô 30 Si giáng)
    { t0: P_GAG, bpm: 124, chords: 'Bb Eb F Bb' },             // F · sổ và gag (không có câu theo phách)
    { t0: P_CH2, bpm: 120, chords: 'F Bb Eb F' },              // G · điệp khúc 2 (ô 42 Fa, ô 44 Si giáng: như lần 1) và câu hỏi kết
  ],
});
// "cold LIGHT, beetle WINGS, secret CODE!": ba cụm, từ thứ hai của mỗi cụm rơi đúng phách mạnh; leo lên Si giáng cao ở "CODE"
const CHORUS = { mode: 'sing', chorus: 'glowcode', notes: "5:1 5:1 3:.5 3:.5 5:1 6:.5 6:.5 1':1", lyr: 'Cold light bee-tle wings se-cret code' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Could your tummy glow?', em: ['tummy', 'glow'],
    tune: { mode: 'half-sing', at: .25, notes: "5:.5 5:.5 3:.5 5:.5 1':1" } },                         // câu móc: hỏi về chính trẻ, leo lên Si giáng cao
  { id: 'L02', emo: 'excited', emote: false, who: 'blink', text: 'My tummy can!', em: ['can'], pace: .85,
    why: 'tốc độ .85 (bản cũ 1: 4,8 âm tiết/s; giọng Blink nâng 8 nửa cung bằng đổi mẫu nên nói nhanh hơn tốc độ TTS ~37 %); không uốn ngữ điệu (emote: false): bản uốn bị base.en nghe "My turn we can" / "My time again"',
    tune: { mode: 'half-sing', at: 2.0, notes: '5:.5 5:.5 7:.5 5:1' } },
  { id: 'L03', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P_COLD, B112, .5) } },
  { id: 'L04', emo: 'surprised', who: 'loupe', text: 'Fireflies make cold light!', em: ['cold', 'light'],
    tune: { mode: 'sing-talk', at: hb(P_COLD, B112, 3), notes: "5:.5 5:.5 6:.5 1':.5 1':1", lyr: 'Fire-flies make cold light' } },
  { id: 'L05', emo: 'playful', emo_k: 1.3, who: 'blink', text: 'Look! No fire!', em: ['fire'],
    tune: { mode: 'half-sing', at: hb(P_COLD, B112, 8), notes: '5:.5 2:.5 5:1' } },
  { id: 'L06', emo: 'curious', who: 'loupe', text: 'Is a firefly a fly?', em: ['firefly', 'fly'],
    tune: { mode: 'half-sing', at: hb(P_BEETLE, B126, .5), notes: "3:.5 3:.5 5:.5 5:.5 6:.5 1':1", lyr: 'Is a fire-fly a fly' } },
  { id: 'L07', emo: 'playful', who: 'loupe', text: 'Nope!', catch: true, tune: { ...CATCH_TUNE.nope, at: hb(P_BEETLE, B126, 5.5) } },
  { id: 'L08', emo: 'proud', emote: false, who: 'blink', text: "I'm a little beetle!", em: ['beetle'],
    tune: { mode: 'half-sing', at: hb(P_BEETLE, B126, 7.5), notes: "5:.5 6:.5 5:.5 6:.5 1':.5 6:1", lyr: "I'm a lit-tle bee-tle" },
    pace: .8, why: 'tốc độ .8 (bản cũ 1: 6,7 âm tiết/s; ở .7 base.en nghe "Sewing a little beetle"); không uốn ngữ điệu (emote: false): uốn "proud" (kể cả emo_k .5) thì base.en nghe "I\'m a little bit of" / "Beethoven"' },
  { id: 'L09', emo: 'excited', who: 'loupe', text: 'See? Beetle wing cases!', em: ['beetle', 'wing', 'cases'], pace: .922,
    why: 'tốc độ .83 thay .765: ở .765 base.en nghe "beetle" thành "B-roll" (thử ở .83 và .9: cả hai Whisper nghe đúng)',
    tune: { mode: 'sing-talk', at: hb(P_BEETLE, B126, 10.5), notes: '6:.5 5:.5 6:.5 5:.5 5:.5 2:1', lyr: 'See bee-tle wing ca-ses' } },
  { id: 'L10', emo: 'curious', who: 'loupe', text: 'Blink, any more secrets?', em: ['secrets'],
    tune: { mode: 'half-sing', at: hb(P_CODE, B116, .5), notes: '5:.5 5:.5 6:.5 5:.5 3:.5 5:1', lyr: 'Blink a-ny more se-crets' } },
  { id: 'L11', emo: 'playful', emote: false, who: 'blink', t: 20.35, dur: .856, text: 'No, no!', pace: .85,          // tật chối của Blink: nói (không uốn ngữ điệu)
    was: 'No!', why: 'một chữ "No!" có xác suất nhận dạng thấp ở cả hai Whisper (< 0,5); "No, no!" rõ hơn, vẫn là thán từ, tốc độ .85 như các câu Blink khác' },
  { id: 'L12', emo: 'playful', who: 'blink', t: 21.75, dur: 1.346, text: 'Oh, okay, yes!', em: ['oh', 'yes'], pace: .8,
    was: 'Okay, yes.', why: 'tấm phụ đề 2 từ là quá ngắn ("okay" không phải thán từ); thêm "Oh," cho rõ lúc Blink chịu thua; tốc độ .8 như các câu Blink khác' },
  { id: 'L13', emo: 'surprised', who: 'loupe', text: 'Some fireflies flash a secret code!', em: ['flash', 'secret', 'code'],
    tune: { mode: 'sing-talk', at: hb(P_CODE, B116, 10.5), notes: '5:.5 5:.5 6:.5 5:.5 5:.5 6:.5 5:.5 5:1', lyr: 'Some fire-flies flash a se-cret code' } },
  { id: 'L14', emo: 'excited', who: 'blink', text: 'Light up, everyone!', em: ['light'], pace: .7,
    why: 'tốc độ .7 (bản cũ 1: 5,8 âm tiết/s; .75 vẫn 4,0); vào phách sớm hơn nửa phách để còn chỗ trước điệp khúc',
    tune: { mode: 'half-sing', at: 26.75, notes: "1':.5 1':.5 6:.5 1':.5 5:1", lyr: 'Light up eve-ry-one' } },
  { id: 'L18', emo: 'happy', who: 'loupe', text: 'Cold light, beetle wings, secret code!', em: ['cold', 'light', 'beetle', 'wings', 'secret', 'code'], tune: { ...CHORUS, at: 28.5 }, pace: .922,
    was: '(không có)', why: 'điệp khúc mới gom ba bí mật (chuẩn 11/2026b): trẻ đọc theo được, nhạc cụ chơi giai điệu dưới câu; lần 1 khi cả vườn nháy theo nhịp dế. Tốc độ .83: ở .765 base.en nghe "beetle wings" thành "be it all wings" và câu dài 3,2 s' },
  { id: 'L15', emo: 'proud', who: 'albie', t: 32.55, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L16', emo: 'curious', who: 'loupe', t: 37.85, dur: 1.607, text: 'Is it winking at me?', em: ['winking'] },      // gag: nói (hỏi, không khẳng định)
  { id: 'L19', emo: 'happy', who: 'loupe', text: 'Cold light, beetle wings, secret code!', em: ['cold', 'light', 'beetle', 'wings', 'secret', 'code'], tune: { ...CHORUS, at: 42.5 }, pace: .922,
    was: '(không có)', why: 'điệp khúc lần 2 trong 6 s cuối, ngay trước câu hỏi kết (chuẩn 11/2026b); tốc độ .83 như lần 1' },
  { id: 'L17', emo: 'happy', who: 'loupe', text: 'Can YOU blink a secret code?', say: 'Can you blink a secret code?', em: ['you', 'blink', 'code'], cta: true, pace: .878,
    tune: { mode: 'half-sing', at: 45.5, notes: "5:.5 5:.5 6:.5 5:.5 3:.5 6:.5 1':1", lyr: 'Can YOU blink a se-cret code' },
    was: 'Can YOU blink a secret code? (tốc độ .9)', why: 'câu hỏi kết cho trẻ làm theo; tốc độ .79 (ở .765 câu dài 2,04 s, quá 2 s; ở .83 dài 1,65 s nhưng 4,6 âm tiết/s; ở .79 dài 1,97 s); chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường' },
], { durs: DURS });
export const SECRET = { kw: ['cold', 'light', 'beetle', 'secret', 'code'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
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
// mốc theo lời thật (voice/words.js): Albie "đớp" đúng chữ "go!"; ba cụm của điệp khúc (cold light · beetle wings · secret code)
HIT.gulp = +(wordAt('L15', 4) + .08).toFixed(3); HIT.mini = +(HIT.gulp + .15).toFixed(3); HIT.dive = [+(HIT.gulp - .45).toFixed(3), HIT.gulp];
export const CH_WORDS = id => [0, 2, 4].map(w => +wordAt(id, w).toFixed(3));    // đầu ba cụm từ (cold, beetle, secret)
// nhịp nháy của cả vườn trong điệp khúc 1: mỗi phách từ đầu câu tới hết đoạn nhạc (chuỗi nhịp có chủ đích)
HIT.sync = Array.from({ length: 7 }, (_, k) => +(28.5 + k * BEAT).toFixed(3)).filter(t => t < HIT.snap3 - .2);

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — Blink đáp xuống: "My tummy can!", đuôi bùng sáng' },
  { id: 'setup', t0: HIT.titleOut[0], t1: L('L04').t, what: 'Ánh trăng lóe trên vành kính (gài cho gag); ba ô sticker trống; logo lao vào kính; "Let\'s zoom in!"' },
  { id: 'discovery', t0: L('L04').t, t1: HIT.flip[1], what: 'Kẹo dẻo không chín trong ánh đèn đuôi: "Fireflies make cold light!" "Look! No fire!" · "Is a firefly a fly?" "Nope!": Blink và Dot bật tấm cánh · "No, no!… Oh, okay, yes!": mật mã ngắn-ngắn-dài, đốm xa nháy đáp · cả vườn nháy theo nhịp dế (điệp khúc 1) · sổ: "Six legs? In you go!"' },
  { id: 'surprise', t0: HIT.flip[1], t1: L('L19').t, what: 'Gag: ánh lóe trên kính, đốm sáng dưới cỏ nháy đáp; "Is it winking at me?"; Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng đáp ba lần rồi bay lên vui sướng' },
  { id: 'payoff', t0: L('L19').t, t1: L('L17').t, what: 'Điệp khúc lần 2: đốm sáng nhỏ nháy theo ba cụm từ, ba sticker bí mật bật lên (nhạc cụ chơi giai điệu)' },
  { id: 'cta', t0: L('L17').t, t1: DUR, what: '"Can YOU blink a secret code?" (trẻ nháy mắt / bật đèn theo); chữ móc trở lại; đốm sáng mở về khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, vườn đêm; Blink vụt qua sát mặt kính, đuôi nháy chùm, máy đẩy theo; chữ móc ở trời', why: 'hành động ở khung 0, Miss Loupe giật nảy' },
  { t: HIT.land, kind: 'rung nhẹ: Blink đáp xuống mô rêu, quay ra máy', why: 'nhân vật chính ra mắt' },
  { t: HIT.flare[0], kind: 'đẩy vào: đuôi bùng sáng, cỏ ửng vàng', why: '"My tummy can!": bí ẩn thấy được' },
  { t: HIT.sting[0], kind: 'máy lao vào mặt kính, logo', why: 'nhận diện kênh ≤ 0,8 s' },
  { t: HIT.sting[1], kind: 'kính lớn r 310, trong kính: đèn đuôi', why: '"Let\'s zoom in!"' },
  { t: HIT.mallowIn[0] + .2, kind: 'lia trong kính theo Crumb cầm kẹo dẻo đi vào', why: 'đạo cụ của bí mật 1' },
  { t: HIT.hold[0] + .3, kind: 'phóng trong kính vào kẹo dẻo sát đèn đuôi', why: 'bí mật xảy ra: tíc tắc, kẹo không chín' },
  { t: HIT.ask + .1, kind: 'lia lên mặt Crumb, râu thành dấu hỏi', why: 'phản ứng hài' },
  { t: HIT.snap1, kind: 'chụp, sticker 1 bay lên ô', why: 'lấp ô 1' },
  { t: HIT.bubble[0], kind: 'kính lùi xa: bong bóng nghĩ con ruồi', why: '"Is a firefly a fly?"' },
  { t: HIT.bubblePop, kind: 'rung: bong bóng vỡ, "Nope!"', why: 'đáp án bật ra sau khoảng lặng' },
  { t: HIT.dotIn[0] + .2, kind: 'phóng vào: Dot nhảy vào cạnh Blink', why: 'họ hàng bọ cánh cứng' },
  { t: HIT.clack[0], kind: 'rung: hai bạn bật tấm cánh, chữ CLACK!', why: 'bí mật 2 xảy ra thành chuyển động' },
  { t: HIT.snap2, kind: 'chụp, sticker 2 bay lên ô', why: 'lấp ô 2' },
  { t: L('L10').t + .3, kind: 'phóng vào Blink', why: '"Blink, any more secrets?"' },
  { t: HIT.away, kind: 'rung: Blink quay đi, khoanh tay', why: 'tật chối "No, no!"' },
  { t: HIT.tattle[0], kind: 'phóng sát: đuôi tự nháy lộ', why: 'gag tính cách' },
  { t: HIT.code[0] - .3, kind: 'Blink bay lên, dải mật mã hiện dưới kính', why: 'bí mật 3: ngắn, ngắn, dài' },
  { t: HIT.wide[0], kind: 'đốm xa nháy đáp; kính lớn dần phủ khung, lùi ra toàn cảnh', why: 'mật mã có người đáp → cảnh đặc trưng' },
  { t: L('L18').t + .1, kind: 'toàn cảnh: cả vườn nháy theo từng cụm điệp khúc, ô sticker sáng theo', why: 'điệp khúc 1: trẻ đọc theo' },
  { t: 30.2, kind: 'máy trôi và đẩy dần, Rollo lăn ngang mặt trăng', why: 'trứng phục sinh' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.dive[0], kind: 'Albie đếm chân Blink bay quanh; đẩy nhẹ: Blink lao vào trang đúng "go!"', why: 'câu cửa miệng có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về vườn đêm', why: 'mở gag' },
  { t: HIT.glint1, kind: 'ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp', why: 'gag (đạo cụ đã gài ở móc và mỗi cú chụp)' },
  { t: L('L16').t, kind: 'đẩy vào Miss Loupe nghiêng về đốm sáng', why: '"Is it winking at me?"' },
  { t: HIT.wink, kind: 'lùi ra: Miss Loupe nháy mắt, kính lóe ba lần', why: 'gag được đáp' },
  { t: HIT.joy[0], kind: 'đốm sáng bay vòng lên vui sướng', why: 'kết gag' },
  { t: L('L19').t + .1, kind: 'đốm sáng nháy theo ba cụm, ba sticker bật lên trên trời', why: 'điệp khúc lần 2' },
  { t: L('L17').t, kind: 'đẩy chậm vào Miss Loupe hỏi; chữ móc trở lại', why: 'CTA' },
  { t: HIT.loop[0], kind: 'đốm sáng phình thành vòng tròn, mở về khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.2, shot: '1', frame: 'Medium · loop frame', dur: '1.2 s', line: '♪ Could your tummy glow?' },
  { t: 2.5, shot: '4', frame: 'Medium · tail flare', dur: '0.7 s', line: '♪ My tummy can!' },
  { t: 3.5, shot: '5', frame: 'Logo in the lens', dur: '0.8 s', line: '(BIG SECRETS of tiny bugs)' },
  { t: 7.2, shot: '8', frame: 'Big lens · marshmallow', dur: '1.5 s', line: '♪ Fireflies make cold light!' },
  { t: 12.0, shot: '12', frame: 'Big lens · thought bubble', dur: '1.5 s', line: '♪ Is a firefly a fly? Nope!' },
  { t: 15.8, shot: '15', frame: 'Big lens · wing cases', dur: '2.2 s', line: "♪ I'm a little beetle! See? Beetle wing cases!" },
  { t: 21.4, shot: '19', frame: 'Big lens · the tail tells', dur: '1.4 s', line: 'No, no! … Oh, okay, yes!' },
  { t: 29.6, shot: '23', frame: 'Wide · the garden flashes (chorus 1)', dur: '2.8 s', line: '♪ Cold light, beetle wings, secret code!' },
  { t: 34.2, shot: '27', frame: 'Album', dur: '1.4 s', line: 'Six legs? In you go!' },
  { t: 43.4, shot: '33', frame: 'Medium · badges pop (chorus 2)', dur: '3.2 s', line: '♪ Cold light, beetle wings, secret code!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng. run: chuỗi nhịp có chủ đích.
const CH1W = CH_WORDS('L18'), CH2W = CH_WORDS('L19');
export const EV = [
  // móc
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: 0, type: 'zip', d: .6, pan: .5 },
  ...HIT.burst.filter(t => t >= 0).map((t, i) => ({ t, type: 'flash', m: [94, 98][i], v: .5, pan: .3 })),
  { t: .05, type: 'startle', pan: -.3 },
  { t: HIT.land, type: 'land', pan: .2 },
  { t: HIT.turn, type: 'turn', pan: .2 },
  { t: HIT.flare[0], type: 'flare', pan: .2 },
  { t: HIT.glint0, type: 'glint', pan: -.4 },
  { t: HIT.slots, type: 'slots' },
  // logo
  { t: HIT.sting[0], type: 'zoom' },
  { t: HIT.sting[0] + .2, type: 'logo' },
  { t: HIT.sting[1] - .12, type: 'stingout' },                // máy xuyên qua mặt kính thành kính lớn
  // bí mật 1
  { t: HIT.mallowIn[0], type: 'steps', d: HIT.mallowIn[1] - HIT.mallowIn[0], n: 7, pan: -.5 },
  ...HIT.ticks.map((t, i) => ({ t, type: 'tick', n: i, run: 'ticks', pan: -.1 })),
  { t: HIT.ask + .15, type: 'huh', pan: -.3 },                // râu thành dấu hỏi (dấu ? bật lớn nhất ở +0,15 s)
  { t: HIT.munch, type: 'munch', pan: -.3 },
  { t: HIT.snap1, type: 'snap' }, { t: HIT.snap1 + .03, type: 'glint', pan: -.2 },
  { t: HIT.fly1[0], type: 'swipe', d: HIT.fly1[1] - HIT.fly1[0], lo: 1800, hi: 7000, pan: -.4 },
  { t: HIT.stamp1, type: 'slotstamp', n: 0, pan: -.3 },
  // bí mật 2
  { t: HIT.bubble[0], type: 'bubble', pan: -.3 },
  { t: HIT.hush[0], type: 'hush', d: HIT.hush[1] - HIT.hush[0] },
  { t: HIT.bubblePop, type: 'pop', pan: -.3 },
  { t: HIT.dotIn[0], type: 'hop', pan: -.4 },
  { t: HIT.dotIn[1], type: 'land', pan: -.3 },
  ...HIT.clack.map((t, i) => ({ t, type: 'clack', n: i, run: 'clacks', pan: [.3, -.3][i % 2] * .5 })),
  { t: HIT.snap2, type: 'snap' }, { t: HIT.snap2 + .03, type: 'glint', pan: -.2 },
  { t: HIT.fly2[0], type: 'swipe', d: HIT.fly2[1] - HIT.fly2[0], lo: 1800, hi: 7000, pan: 0 },
  { t: HIT.stamp2, type: 'slotstamp', n: 1, pan: 0 },
  // bí mật 3
  { t: HIT.away - .1, type: 'turn', pan: .2 },                // Blink quay phắt đi (tiếng vút đi trước động tác một chút)
  ...HIT.tattle.map((t, i) => ({ t, type: 'flash', m: 96 + 2 * i, v: .6, pan: .2, run: 'tattle' })),
  { t: HIT.tattle[2] + .3, type: 'blush', pan: .2 },
  ...HIT.code.map((t, i) => ({ t, type: 'code', m: i < 2 ? 93 : 89, d: i < 2 ? .18 : HIT.codeLong, pan: .2, run: 'code' })),
  ...HIT.reply.map((t, i) => ({ t, type: 'reply', m: [84, 86][i], pan: .6 })),
  { t: HIT.wide[0], type: 'swish', d: .7, v: .3, lo: 500, hi: 3000, up: false },
  { t: HIT.rollo[0], type: 'roll', d: HIT.rollo[1] - HIT.rollo[0], pan: .5 },   // trứng phục sinh: Rollo lăn ngang mặt trăng
  { t: L('L18').t + .05, type: 'chorus', pan: 0 },
  ...HIT.sync.map((t, i) => ({ t, type: 'sync', n: i, run: 'sync' })),
  { t: HIT.snap3, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp3, type: 'stamp' }, { t: HIT.stamp3 + .02, type: 'ding', m: 89 },
  // sổ
  { t: HIT.slotsDown[0], type: 'swipe', d: .4, lo: 1500, hi: 6000, pan: 0 },
  { t: HIT.slotsDown[1], type: 'slotstamp', n: 2, pan: -.2 },
  { t: HIT.blinkIn[0], type: 'zip', d: .5, pan: .6 },
  ...HIT.counts.map((t, i) => ({ t, type: 'count', n: i, run: 'albiecount', pan: .1 })),
  { t: HIT.dive[0], type: 'jump', pan: .2 },
  { t: HIT.gulp, type: 'gulp', pan: -.2 },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 91, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag
  ...[HIT.glint1, HIT.glint2, ...HIT.glint3].map((t, i) => ({ t, type: 'glint', n: i, pan: -.3, run: i < 2 ? 'glints12' : 'glints3' })),
  ...[...HIT.reply1, ...HIT.reply2].map((t, i) => ({ t, type: 'reply', m: 86 + (i % 3) * 2, pan: .5, run: 'replies12' })),
  ...HIT.reply3.map((t, i) => ({ t, type: 'reply', m: 86 + (i % 3) * 2, pan: .5, run: 'replies3' })),
  { t: HIT.wink - .05, type: 'wink', pan: -.3 },
  { t: HIT.joy[0], type: 'zip', d: .5, pan: .4 },
  // điệp khúc 2: đốm sáng nhỏ nháy và một sticker bật lên ở đầu mỗi cụm từ
  { t: L('L19').t + .05, type: 'chorus', pan: 0 },
  ...CH2W.map((t, i) => ({ t, type: 'badgepop', n: i, pan: [-.4, 0, .4][i] })),
  // câu hỏi kết; chữ móc trở lại; đốm sáng bay về máy, mở về khung đầu
  { t: L('L17').t - .3, type: 'swish', d: .4, v: .16, lo: 1600, hi: 5200, up: true, pan: .2 },   // máy đẩy vào Miss Loupe khi hỏi
  { t: HIT.recall, type: 'recall' },
  { t: HIT.lift, type: 'liftfly', pan: .2 },
  { t: HIT.loop[0], type: 'glowiris' },
  { t: HIT.loop[0] + .32, type: 'swish', d: .45, v: .2, lo: 900, hi: 4200, up: true, pan: .2 },   // vòng tròn sáng nở nhanh nhất ở giữa đường                        // đốm sáng phình thành vòng tròn, mở về khung đầu đúng điểm lặp
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
