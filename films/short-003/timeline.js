// SHORT-003 · Crickets Have Ears on Their Legs?! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở
// 120 BPM, 12,5 ô nhịp (mỗi ô 2 s) = 25 s, phát vòng lặp liền mạch: vòng sóng âm từ cái tai ở chân Chirp mở ra đúng khung đầu.
// Bài hát của tập "Night Band Drum" (Fa trưởng; swing của ban nhạc đêm là điệu riêng của tập). Bí mật: tai dế nằm ở chân trước, mỏng như mặt
// trống, rung khi tiếng gáy vọng tới → điệp khúc "Ears on the legs, like a tiny drum!" (lần 1 trong kính lúc sóng âm làm mặt tai rung "bum";
// lần 2 khi Miss Loupe soi kính vào chân Chirp trên sân sổ, ngay trước câu hỏi kết).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (23/11/2026) "Each one is like a tiny drum!" thành điệp khúc 8 từ; Miss Loupe đi vào sân sổ (bản cũ hét "NOPE!" và hỏi câu kết khi cô
// không có trên hình), soi kính vào chân Chirp cho điệp khúc lần 2. 24 → 25 s.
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

// phần của bài hát (mỗi phần một BPM ≥ 108): A móc · B "Let's zoom in!" · C soi cái tai · D điệp khúc 1 · E "Hello" (và sổ, gag nói thường) · F "Oops!", điệp khúc 2 + câu hỏi
const P_ZOOM = 2.75, P_EARS = 4.3, P_CH1 = 6.5, P_HELLO = 10.0, P_CH2 = 18.2;

// ---------- bài hát của tập: "Night Band Drum", Fa trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'F', film: BPM,
  motif: '5:.5 5:.5 3:.5 6:1',                                // câu mở của điệp khúc "EARS on the LEGS": nhạc chơi lại ở hai lần điệp khúc
  parts: [
    { t0: 0, bpm: 120, chords: 'F C' },                       // A · móc: "What if your ears were on your knees?" (swing đêm)
    { t0: P_ZOOM, bpm: 132, chords: 'Bb C' },                 // B · "Let's zoom in!"
    { t0: P_EARS, bpm: 112, chords: 'F Dm Bb C' },            // C · trong kính: cái tai ở ống chân sáng lên
    { t0: P_CH1, bpm: 120, chords: 'Am F' },                  // D · điệp khúc 1 ("on" trên La thứ, "like", "DRUM" trên Fa), sóng âm làm mặt tai rung
    { t0: P_HELLO, bpm: 108, chords: 'Bb F' },                // E · "Hello, little ears!"; sổ và gag sau đó nói thường, không theo bài
    { t0: P_CH2, bpm: 120, chords: 'C Am F C' },              // F · "Oops! Sorry!" (nói), điệp khúc 2 ("on", "like" trên Đô / La thứ, "DRUM" trên Fa) và câu hỏi kết; Đô dẫn về Fa ở khung đầu
  ],
});
// "EARS on the LEGS, like a TI-ny DRUM!": đứng ở Đô, nhảy lên Rê ở "LEGS", rơi bậc thang xuống Fa ở "DRUM" (mặt trống nảy); lần 1 ở 6,75 s, lần 2 ở 19,75 s:
// cả hai vào ở nửa phách trước một phách mạnh, "DRUM" rơi đúng phách mạnh trên hợp âm Fa
const CHORUS = { mode: 'sing', chorus: 'drum', notes: '5:.5 5:.5 3:.5 6:1 5:.5 3:.5 3:.5 2:.5 1:1' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
// điệp khúc lần 2 vào ở nửa sau phách 4 của ô 9 ("DRUM" rơi đúng phách 1 ô 11); câu hỏi kết sau điệp khúc ít nhất 0,15 s, không sớm hơn 22,75 s
const CH_SAY = 'Ears on the legs, like a tiny drum!';
const CH2_AT = 19.75, CTA_AT = Math.max(22.75, Math.ceil((CH2_AT - .12 + (DURS.L11 ?? 2.97) + .15 + .12) / .25 - .01) * .25);
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'What if your ears were on your knees?', em: ['ears', 'knees'],
    tune: { mode: 'half-sing', at: .25, notes: "3:.5 5:.5 5:.5 1':.5 6:.5 5:.5 3:.5 5:1.5" } },       // câu móc: hỏi chính trẻ, nảy lên Fa cao ở "EARS"
  { id: 'L02', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: 3.0 } },
  { id: 'L03', emo: 'surprised', who: 'loupe', text: 'Its ears are on its front legs!', em: ['ears', 'legs'],   // "its" thay "cricket's" (Whisper nghe "Cricut's")
    tune: { mode: 'sing-talk', at: 4.3, notes: '5:.5 5:.5 3:.5 5:.5 5:.5 6:.5 3:1' } },               // khám phá: rõ từ, theo kính lia dọc ống chân
  { id: 'L04', emo: 'excited', who: 'loupe', text: 'Ears on the legs, like a tiny drum!', em: ['ears', 'legs', 'drum'], say: CH_SAY, tune: { ...CHORUS, at: 6.75 },
    was: 'Each one is like a tiny drum!', why: 'thành điệp khúc 8 từ (vị trí của tai + phép so sánh mặt trống), nhắc lại ở cuối phim để trẻ đọc theo; giữ chữ "like" (so sánh, FACTS.md §2); không phẩy sau "Ears" (có phẩy thì câu dài 3,14 s, quá ô của giai điệu 2,75 s)' },
  { id: 'L05', emo: 'happy', who: 'loupe', text: 'Hello, little ears!', em: ['ears'],
    tune: { mode: 'half-sing', at: 10.28, notes: '5:.5 3:.5 5:.5 6:.5 5:1' } },                         // nhịp "ồ": thì thầm với cái chân
  { id: 'L06', emo: 'proud', who: 'albie', t: 13.2, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L07', emo: 'curious', emote: false, who: 'albie', t: 15.75, dur: 1.483, text: 'Ears on its head?', em: ['head'], pace: 1 },
  { id: 'L08', emo: 'startled', who: 'loupe', t: 17.45, dur: .628, text: 'NOPE!', pace: 1 },
  { id: 'L09', emo: 'playful', who: 'loupe', t: 18.28, dur: 1.207, text: "Oops! I'm sorry!", em: ['sorry'], pace: 1,
    was: 'Oops! Sorry!', why: 'tấm phụ đề 2 từ mà "Sorry!" không phải thán từ (qa_musical: 3–7 từ); bản cũ cả hai Whisper nghe "oops" với xác suất < 0,5' },
  { id: 'L11', emo: 'happy', who: 'loupe', text: 'Ears on the legs, like a tiny drum!', em: ['ears', 'legs', 'drum'], say: CH_SAY, tune: { ...CHORUS, at: CH2_AT } },
  { id: 'L10', emo: 'happy', who: 'loupe', text: 'Where are YOUR ears?', say: 'Where are your ears?', em: ['your', 'ears'], cta: true,
    was: 'Where are YOUR ears? (tốc độ .9, Miss Loupe không có trên hình)', why: 'đọc ở tốc độ lời dẫn .765 thay .9 (chậm, rõ cho trẻ 4–8 tuổi), vẫn ≤ 2 s; Miss Loupe hỏi khi đang đứng cạnh Chirp',
    tune: { mode: 'half-sing', at: CTA_AT, notes: '3:.5 5:.5 5:.5 5:1' } },                             // câu hỏi kết: dừng ở bậc 5 (chưa giải), vòng lặp về Fa
], { durs: DURS });
export const SECRET = { kw: ['ears', 'legs', 'drum'] };      // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
const L = id => LINES.find(l => l.id === id);
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune, rồi chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  return +(l.t + l.dur * w / l.text.split(/\s+/).length).toFixed(3);
};
const endOf = id => +(L(id).t + L(id).dur).toFixed(3);
// mặt tai rung "bum" đúng chữ "LEGS", "TI-ny" và "DRUM" của điệp khúc (cách nhau ≥ 0,3 s)
const hits = id => { const ts = [wordAt(id, 3), wordAt(id, 6), wordAt(id, 7)]; for (let i = 1; i < ts.length; i++) ts[i] = Math.max(ts[i], +(ts[i - 1] + .3).toFixed(3)); return ts; };

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối)
const D1 = hits('L04'), D2 = hits('L11');
export const HIT = {
  // móc: máy lao vào Chirp; vòng sóng chạm tai, cái đầu gối giật lên trước, Chirp ngó xuống đầu gối; gáy đáp; lại vểnh chân nghe; kéo xa
  crash: [0, .45], words: [0, .12], hear: at(0, 1), kneeLook: [.52, .8], answer: .8, answerEnd: 1.7, listen2: 1.75, pull: 2.45, lensIn: 2.6, titleOut: [2.55, 2.9],
  zoom: 3.6,
  // trong kính: cái tai sáng lên đúng chữ "ears"; kính lia dọc ống chân (đầu gối → tai) trong lúc giải thích
  glow: wordAt('L03', 1), scan: [wordAt('L03', 1) + .25, endOf('L03')],
  // điệp khúc 1: kính lùi theo sóng âm; mỗi cú "bum" mặt tai rung đúng chữ nhấn; chữ TINY DRUM! bật ở chữ "tiny"
  drumIn: L('L04').t, drumHit: D1, drumText: +(D1[1] - .05).toFixed(3),
  lensOut: +(Math.max(endOf('L04'), D1[2] + .35) + .05).toFixed(3),
  // nhịp "ồ": máy đẩy vào, Miss Loupe nhảy lên mép mũ nấm, "Hello, little ears!"; Chirp khúc khích, tai lóe sáng; "chụp"
  get push() { return this.lensOut; }, get bend() { return +(this.lensOut + .1).toFixed(3); },
  giggle: +(endOf('L05') + .08).toFixed(3), get laugh() { return +(this.giggle + .2).toFixed(3); },
  snap: 12.15, zoomIn: [12.25, 12.55], zoomOut: [12.55, 12.9], stamp: 13.05,
  // sổ: Albie đếm chân trên sticker bằng đầu trang ("Six legs?"), nảy lên đúng "go!"; Chirp nhảy tới; Miss Loupe đi vào từ bên phải
  counts: [wordAt('L06', 0), wordAt('L06', 1)], go: wordAt('L06', 4), hop: 15.35, hopLand: 15.8, loupeIn: [16.15, 16.95],
  // gag: "NOPE!" to quá, Chirp bịt chặt hai đầu gối; "Oops! Sorry!"; Chirp hé mắt
  nope: L('L08').t, cover: +(L('L08').t + .1).toFixed(3), peek: +(L('L09').t + .5).toFixed(3),
  // điệp khúc 2: Miss Loupe giơ kính lên chân Chirp, Chirp vểnh chân; mặt tai rung "bum" theo điệp khúc trong kính
  lensUp: [+(L('L11').t - .35).toFixed(3), +(L('L11').t + .15).toFixed(3)], ch2Hit: D2, ch2End: +(endOf('L11') + .1).toFixed(3),
  // câu hỏi kết: Chirp khoe cái tai (ta-da); chữ móc trở lại; Chirp lại vểnh chân về tiếng gáy xa; vòng sóng mở ra khung đầu
  show: +(L('L10').t + .15).toFixed(3), recall: +(endOf('L10') + .05).toFixed(3),
  get listen3() { return +(this.recall + .3).toFixed(3); }, get far3() { return [0, .22, .48].map(k => +Math.min(this.recall + .4 + k, DUR - .15).toFixed(3)); },
  get ring() { return +Math.min(this.recall + .45, DUR - .5).toFixed(3); }, loop: DUR,
};
export const SECS = [
  { id: 'night', t0: 0, t1: HIT.pull },                        // móc: cận Chirp trên sân khấu nấm
  { id: 'lens', t0: HIT.pull, t1: HIT.lensOut },               // kéo xa, kính soi cái tai, điệp khúc 1
  { id: 'wow', t0: HIT.lensOut, t1: HIT.zoomIn[0] },           // nhịp "ồ": "Hello, little ears!"
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.hop },             // sổ: sticker, Albie đếm chân
  { id: 'gag', t0: HIT.hop, t1: DUR },                         // Chirp nhảy tới, "NOPE!", điệp khúc 2, câu hỏi, vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: 2.85, what: 'Máy lao vào Chirp đang vểnh chân nghe; vòng sóng chạm tới, cái đầu gối giật lên trước, Chirp ngó xuống đầu gối; "What if your ears were on your knees?"' },
  { id: 'setup', t0: 2.85, t1: L('L03').t, what: 'Máy kéo xa, Miss Loupe trượt vào: "Let\'s zoom in!", kính phóng vào ống chân trước' },
  { id: 'discovery', t0: L('L03').t, t1: HIT.lensOut, what: 'Cái tai ở ống chân sáng lên, kính lia dọc chân · điệp khúc 1: sóng âm từ con dế xa bay tới, mặt tai rung "bum" như mặt trống, chữ TINY DRUM!' },
  { id: 'surprise', t0: HIT.lensOut, t1: L('L11').t, what: '"Hello, little ears!" Chirp khúc khích; sticker; Albie đếm chân; "Ears on its head?" → "NOPE!" to quá, Chirp bịt… đầu gối; "Oops! Sorry!"' },
  { id: 'payoff', t0: L('L11').t, t1: L('L10').t, what: 'Miss Loupe soi kính vào chân Chirp: mặt tai rung theo điệp khúc lần 2 (trẻ đọc theo), nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L10').t, t1: DUR, what: '"Where are YOUR ears?" Chirp khoe cái tai ở chân; chữ móc trở lại; Chirp lại vểnh chân nghe, vòng sóng mở ra khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'máy lao vào Chirp trên mũ nấm, chữ móc ở giữa phía trên', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.answer, kind: 'đẩy nhẹ: Chirp gáy đáp, nốt nhạc bật lên', why: 'nhân vật phản ứng bằng hành động' },
  { t: HIT.pull, kind: 'kéo xa, lộ sân khấu nấm; Miss Loupe trượt vào', why: 'đặt không gian, người dẫn vào' },
  { t: HIT.zoom, kind: 'kính phóng ×3,6 vào ống chân trước', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.glow, kind: 'cái tai sáng lên; kính lia dọc ống chân từ đầu gối xuống tai', why: 'bí mật 1: tai ở chân trước' },
  { t: HIT.drumIn, kind: 'kính lùi theo sóng âm từ con dế xa (×3,6 → ×2,6)', why: 'điệp khúc 1: thấy tiếng bay tới' },
  { t: HIT.drumHit[1], kind: 'mặt tai rung "bum", chữ TINY DRUM! nảy lên', why: 'bí mật 2: mỏng như mặt trống' },
  { t: HIT.lensOut, kind: 'kính rời chân, máy đẩy vào; Miss Loupe nhảy lên mép mũ nấm', why: 'nhịp "ồ": "Hello, little ears!"' },
  { t: HIT.snap, kind: 'kính "chụp" → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[1], kind: 'đẩy vào Albie, đầu trang đếm chân trên sticker; nảy lên đúng "go!"', why: 'câu cửa miệng có hành động' },
  { t: HIT.hop, kind: 'Chirp nhảy vào sân sổ, máy lia theo', why: 'mở gag' },
  { t: HIT.loupeIn[0], kind: 'lia phải: Miss Loupe đi vào', why: 'người nói của "NOPE!" có trên hình' },
  { t: HIT.nope, kind: 'rung máy, chữ NOPE! bay vào; Chirp bịt chặt hai đầu gối', why: 'gag: tai ở chân nên bịt… đầu gối' },
  { t: L('L09').t, kind: 'đẩy vào Miss Loupe ngượng ngùng; Chirp hé mắt', why: '"Oops! Sorry!"' },
  { t: HIT.lensUp[0], kind: 'trang sổ trượt lên, máy nâng và đẩy vào: kính của Miss Loupe soi vào chân Chirp, mặt tai rung trong kính', why: 'điệp khúc 2: trẻ đọc theo, nhạc chơi giai điệu' },
  { t: L('L10').t, kind: 'đẩy vào: Chirp khoe cái tai ở chân, Miss Loupe quay ra hỏi', why: 'câu hỏi kết cho trẻ trả lời to' },
  { t: HIT.recall, kind: 'chữ móc trở lại; Chirp vểnh chân về tiếng gáy xa, vòng sóng mở ra khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.15, shot: '1', frame: 'Close, low angle · loop frame', dur: '0.8 s', line: '♪ What if your ears were on your knees?' },
  { t: 1.1, shot: '2', frame: 'Close · Chirp chirps back', dur: '1.6 s', line: '(chirp, chirp!)' },
  { t: 3.3, shot: '3', frame: 'Wide, pull back', dur: '1.1 s', line: "♪ Let's zoom in!" },
  { t: 5.6, shot: '5', frame: 'Lens pans down the leg', dur: '2.4 s', line: '♪ Its ears are on its front legs!' },
  { t: 8.9, shot: '7', frame: 'Lens: the wave hits the ear', dur: '1.0 s', line: '♪ Ears on the legs, like a tiny drum!' },
  { t: 10.9, shot: '8', frame: 'Medium, push · hello', dur: '2.3 s', line: '♪ Hello, little ears!' },
  { t: 14.4, shot: '10', frame: 'Album · counting legs', dur: '1.9 s', line: 'Six legs? In you go!' },
  { t: 18.3, shot: '13', frame: 'Gag · NOPE! knees covered', dur: '1.2 s', line: 'Ears on its head? NOPE!' },
  { t: 21.4, shot: '15', frame: 'Gag · the lens on the leg (chorus 2)', dur: '2.8 s', line: '♪ Ears on the legs, like a tiny drum!' },
  { t: 23.6, shot: '16', frame: 'Gag · question, the ear shown', dur: '1.2 s', line: '♪ Where are YOUR ears?' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (Chirp gáy đáp, nốt bật, vòng sóng + "bum" của mặt tai, tiếng gáy xa cuối phim, Albie đếm) — qa_musical.py
// không tính là lặp máy móc.
export const EV = [
  // móc: chữ bật; máy lao vào; tiếng gáy xa; vòng sóng chạm tai, đầu gối giật; Chirp gáy đáp (chuỗi), nốt nhạc bật; vểnh chân; kéo xa; Miss Loupe trượt vào
  { t: 0, type: 'titlepop' },
  { t: 0, type: 'crash', d: .45 },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: 0, type: 'farchirp', pan: .75 },
  { t: HIT.hear, type: 'hear' },
  { t: HIT.hear + .02, type: 'twitch', pan: .1 },
  ...[0, 1, 2, 3].map(i => ({ t: HIT.answer + i * .25, type: 'chirp', run: 'answer', pan: -.15 })),
  ...[0, 1, 2].map(i => ({ t: HIT.answer + .08 + i * .3, type: 'notepop', run: 'notes', m: [84, 88, 91][i] })),
  { t: HIT.listen2, type: 'legup' },
  { t: 2.0, type: 'farchirp', pan: .75 },
  { t: HIT.pull, type: 'pullback' },
  { t: HIT.titleOut[0], type: 'shrink' },
  { t: HIT.lensIn, type: 'swipe', d: .45, pan: .6 },
  { t: 3.4, type: 'tink', pan: .1 },
  // soi: kính phóng; cái tai sáng; kính lia dọc chân; sóng âm (gáy xa) bay tới, mặt tai "bum" (chuỗi, dải trầm dưới lời); TINY DRUM!
  { t: HIT.zoom, type: 'zoom' },
  { t: HIT.glow, type: 'sparkle' },
  { t: HIT.scan[0], type: 'scan', d: HIT.scan[1] - HIT.scan[0], pan: .2 },
  { t: HIT.drumIn, type: 'swish', d: .5, v: .25, lo: 1200, hi: 5000, up: false, pan: .3 },
  { t: L('L04').t + .1, type: 'chorus', pan: 0 },
  ...HIT.drumHit.map((t, i) => ({ t: t - .45, type: 'farchirp', run: 'wave1', pan: .6, v: .7 })),
  ...HIT.drumHit.map((t, i) => ({ t, type: 'drum', run: 'drum1', v: i === 2 ? 1 : .7 })),
  { t: HIT.drumText, type: 'textpop', m: 86 },
  { t: HIT.lensOut, type: 'swishout', pan: .4 },
  { t: HIT.push + .2, type: 'push', d: .7 },
  // nhịp "ồ": cô nhảy lên mép mũ nấm; Chirp khúc khích, tai lóe sáng; cười; "chụp" → match cut → trang sổ
  { t: HIT.bend, type: 'swish', d: .35, v: .18, lo: 300, hi: 1500, up: false, pan: .3 },
  { t: HIT.giggle, type: 'giggle', pan: -.2 },
  { t: HIT.giggle + .05, type: 'sparkle', v: .4 },
  { t: HIT.laugh, type: 'boing', v: .35 },
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  // sổ: sticker dán; Albie đếm chân (chuỗi), nảy lên ở "go!"; Chirp nhảy tới; Miss Loupe đi vào
  { t: HIT.zoomOut[1] + .05, type: 'page' },
  { t: HIT.stamp, type: 'stamp' },
  { t: HIT.stamp + .02, type: 'ding', m: 89 },
  ...HIT.counts.map((t, i) => ({ t, type: 'countA', n: i, run: 'albiecount' })),
  { t: HIT.go, type: 'gohop', pan: -.3 },
  { t: HIT.hop, type: 'hop', pan: .5 },
  { t: HIT.hopLand, type: 'land', pan: .3 },
  { t: HIT.loupeIn[0], type: 'steps', d: HIT.loupeIn[1] - HIT.loupeIn[0], pan: .6 },
  // gag: chữ NOPE! bay vào, màn hình rung; trang Albie phần phật; Chirp bịt chặt đầu gối; "Oops! Sorry!"; hé mắt
  { t: HIT.nope - .14, type: 'nope', pan: .4 },                             // chữ bay vào ngay trước tiếng hét (không đè lên lời)
  { t: +(L('L08').t + L('L08').dur + .03).toFixed(3), type: 'pages', d: .4, pan: -.3 },   // trang Albie phần phật sau tiếng hét
  { t: HIT.cover, type: 'squeeze', pan: .1 },
  { t: HIT.peek, type: 'blip', m: 88, pan: .1 },
  // điệp khúc 2: kính giơ lên chân Chirp, Chirp vểnh chân; sóng âm từ trăng, mặt tai "bum" theo điệp khúc (chuỗi)
  { t: HIT.lensUp[0] - .25, type: 'pageup', d: .45 },                       // trang sổ trượt lên khỏi khung
  { t: HIT.lensUp[0], type: 'lensup', d: HIT.lensUp[1] - HIT.lensUp[0], pan: .3 },
  { t: HIT.lensUp[0] + .1, type: 'legup', pan: .1 },
  { t: L('L11').t + .1, type: 'chorus', pan: 0 },
  ...HIT.ch2Hit.map((t, i) => ({ t: t - .45, type: 'farchirp', run: 'wave2', pan: .6, v: .7 })),
  ...HIT.ch2Hit.map((t, i) => ({ t, type: 'drum', run: 'drum2', v: i === 2 ? .9 : .65 })),
  // câu hỏi kết: Chirp khoe cái tai (ta-da); chữ móc trở lại; vểnh chân về tiếng gáy xa (chuỗi); vòng sóng âm mở ra khung đầu
  { t: HIT.show, type: 'show', pan: .1 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.listen3, type: 'legup', pan: .1 },
  ...HIT.far3.map((t, i) => ({ t, type: 'farchirp', run: 'far3', pan: .75, v: [.8, .9, 1][i] })),
  { t: HIT.ring, type: 'ringiris', d: DUR - HIT.ring },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
