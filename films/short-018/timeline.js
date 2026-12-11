// SHORT-018 · Six Arms... Is a Snowflake a Bug? — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8). Một nguồn thời gian cho hình, phụ đề,
// giọng nói, nhạc. Bản B (MR: viết lại câu móc của LONG-001 với móc và kết riêng), lưới phim 4/4 ở 120 BPM, 12 ô nhịp = 24 s, phát vòng lặp
// liền: cuối phim một bông tuyết mới rơi xuống kính của Miss Loupe, đúng khung đầu.
// Bài hát "Snowflake Two-Step" (Son trưởng, zydeco là điệu riêng của tập). Bí mật: bông tuyết là tinh thể băng sáu cánh; sáu cánh băng không phải
// sáu chân → điệp khúc "Six icy arms, not six legs!" (lần 1 sau "ICE!", lần 2 khi tuyết lại rơi lên bìa sổ Albie, ngay trước câu hỏi kết).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
import { song, resolveLines, cardsOf, cardClashes, resolveSong, STANDARD as STD } from '../../_shared/song.js';
import { VOICES, CATCH } from '../../_shared/voices.js';
export const STANDARD = STD;
// mốc từ thật của câu nói (voice/words.js, _shared/tools/wordtimes.py): phụ đề chạy chữ đúng lúc nói, cánh sáng đúng lúc Dot đọc số
const WORDT = await import('./voice/words.js').then(m => m.default).catch(() => ({}));
// độ dài thật của từng câu (voice/dur.js, tools/lines.mjs ghi từ voice/dur.json): câu theo phách lấy dur ở đây
const DURS = await import('./voice/dur.js').then(m => m.default).catch(() => ({}));
export const BPM = 120, BEAT = 60 / BPM, METER = 4, BAR = BEAT * METER;
export const at = (bar, beat = 0) => (bar * METER + beat) * BEAT;
export const PACE = .85;                                      // bản B: lời dẫn chậm hơn ~15 % (Miss Loupe dùng pace .85 của voices.js)
export const DUR = at(12);

// phần của bài hát (mỗi phần một BPM ≥ 108)
const P_COUNT = 2.8, P_ICE = 7.75, P_CH1 = 10.0, P_CH2 = 18.0, P_CTA = 21.25;
const B128 = 60 / 128, B112 = 60 / 112;

export const HIT = {
  words: [0, .12],
  // móc: bông tuyết vừa chạm kính ở khung 0 (vòng sáng); Miss Loupe giật mình nảy lùi; Dot ló lên ở vành kính bên phải; chữ móc rời đi
  land: 0, startle: [1.0, 1.5], dotPop: [2.4, 2.75], titleOut: [2.65, 3.0],
  // đếm: máy đẩy vào; mỗi số một cánh sáng (mốc thật: wordAt('L02', i)); đếm xong sáu cánh cùng nháy
  push1: [2.85, 3.3],
  // BZZT: máy lùi ra, Albie nhảy hai bước vào từ trái, trang giấy bấm "chuông"; dấu X cạnh kính đúng "Not a bug!"
  pull1: [5.4, 5.85], albieHops: [5.3, 5.55], buzz: 5.6, xmark: 6.7,
  // băng: đẩy vào kính, mặt kính tối lại; độ phóng trong kính 1 → 1,5; lưới lục giác lấp lánh; chữ ICE!
  push2: [7.45, 7.9], mag: [8.0, 8.6], hex: [8.4, 9.8], ice: 8.5,
  // điệp khúc 1: lùi ra hai người; sáu cánh nháy theo "Six icy arms"; Dot giơ sáu chân ở "not six legs"
  pull2: [9.75, 10.2],
  // gag: ngẩng lên trời, mây trôi khỏi mặt trời, nắng bừng; Spindle ló xuống ở mạng nhện góc trái; hạ máy về kính; sáu cánh co lại từng cánh;
  // thành giọt nước, trượt xuống, rơi "tách" lên má Miss Loupe; Dot nhìn mặt kính trống
  tiltUp: [13.0, 13.5], cloud: [13.15, 13.7], sun: 13.55, spindle: [13.1, 13.95], tiltDown: [13.85, 14.25],
  melt: [14.35, 15.2], slide: [15.25, 15.75], plip: 15.95, dotLook: 15.95,
  // điệp khúc 2: lùi ra rộng, tuyết lại rơi; ba bông tuyết đậu lên bìa tím của Albie; Dot nhảy lên đầu Albie, giơ sáu chân
  pull3: [17.55, 18.05], covers: [18.45, 18.95, 19.4], push3: [19.35, 19.85], dotJump: [19.5, 19.85],
  // CTA: đẩy vào Miss Loupe (chỉ ra người xem); bông tuyết mới rơi; máy về khung đầu; chữ móc trở lại
  push4: [20.95, 21.4], fall: [22.4, 24.0], home: [22.6, 23.9], recall: DUR - 1.1, loop: [DUR - .6, DUR],
};
export const SECS = [
  { id: 'hook', t0: 0, t1: P_COUNT }, { id: 'count', t0: P_COUNT, t1: HIT.pull1[0] }, { id: 'bzzt', t0: HIT.pull1[0], t1: P_ICE },
  { id: 'ice', t0: P_ICE, t1: P_CH1 }, { id: 'chorus1', t0: P_CH1, t1: HIT.tiltUp[0] }, { id: 'melt', t0: HIT.tiltUp[0], t1: P_CH2 },
  { id: 'chorus2', t0: P_CH2, t1: P_CTA }, { id: 'cta', t0: P_CTA, t1: DUR },
];

// ---------- bài hát của tập: "Snowflake Two-Step", Son trưởng ----------
export const SONG = song({
  key: 'G', film: BPM,
  motif: "5:.5 5:.5 3:.5 1':1",                               // câu mở của điệp khúc: "Six i-cy ARMS" (Rê Rê Si Son cao)
  parts: [
    { t0: 0, bpm: 120, chords: 'G D' },                       // A · móc: "Six arms... is it a bug?" (zydeco)
    { t0: P_COUNT, bpm: 128, chords: 'G C' },                 // B · Dot đếm (nảy lệch phách); BZZT nằm cuối phần này (không có câu theo phách)
    { t0: P_ICE, bpm: 112, chords: 'C G' },                   // C · "It's a tiny ice crystal!" (hộp nhạc lấp lánh)
    { t0: P_CH1, bpm: 120, chords: 'G C D G' },               // D · điệp khúc 1 (zydeco); gag nằm cuối phần này
    { t0: P_CH2, bpm: 120, chords: 'G C D G' },               // E · điệp khúc 2 (cùng hợp âm ở ô của điệp khúc)
    { t0: P_CTA, bpm: 120, chords: 'G D' },                   // F · câu hỏi kết, vòng lặp
  ],
});
// "SIX i-cy ARMS, not six LEGS!": Rê Rê Si Son cao (ở "ARMS", phách mạnh, hợp âm Son), nghỉ nửa phách, Mi Mi Rê (ở "six", hợp âm Đô)
const CHORUS = { mode: 'sing', chorus: 'icy', notes: "5:.5 5:.5 3:.5 1':1 r:.5 6:.5 6:.5 5:2", lyr: 'Six i-cy arms not six legs' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
const L01dur = DURS.L01 ?? 2.28, L03dur = DURS.L03 ?? 1.62, L06dur = DURS.L06 ?? 1.78;
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Six arms... is it a bug?', em: ['arms', 'bug'],
    tune: { mode: 'half-sing', at: .5, notes: '5:1 3:1 r:.5 5:.5 5:.5 6:.5 7:.5' } },                       // câu móc: hỏi, dừng ở bậc 7 (treo)
  { id: 'L02', emo: 'excited', who: 'dot', pace: .8, text: 'One, two, three, four, five, six!', em: ['six'],
    tune: { mode: 'half-sing', at: +(P_COUNT + B128).toFixed(4), notes: "5:1 5:1 6:1 6:1 7:1 1':1" } },   // đếm: mỗi số một phách, đi lên
  { id: 'L03', emo: 'playful', who: 'albie', t: 5.95, dur: L03dur, text: CATCH.bzzt, say: 'Buzz! Not a bug!', asr: 'Buzz! Not a bug!', em: ['not', 'bug'], catch: true,
    why: 'Kokoro đánh vần "BZZT" thành "B-Z-Z-T" (small.en nghe từng chữ cái); "Buzz!" qua cả hai Whisper (thử 05/12/2026), phụ đề giữ đúng câu cửa miệng. Từ nhấn "Not" + "bug" (nhấn tương phản: NOT a bug); không nhấn "BZZT" vì Whisper nghe "Buzz", qa không tìm ra từ khoá' },
  { id: 'L04', emo: 'calm', who: 'loupe', text: "It's a tiny ice crystal!", em: ['ice', 'crystal'],
    tune: { mode: 'sing-talk', at: +(P_ICE + B112 / 2).toFixed(4), notes: "5:.5 5:.5 5:.5 6:.5 1':.5 7:.5 5:.5" } },
  { id: 'L05', emo: 'happy', who: 'loupe', text: 'Six icy arms, not six legs!', em: ['six', 'icy', 'arms', 'legs'], tune: { ...CHORUS, at: 10.25 },
    was: 'Six arms are not six legs. (Albie, đề cương)', why: 'thành điệp khúc của Miss Loupe: thêm "icy" (bí mật: đó là băng), trẻ đọc theo được hai lần' },
  { id: 'L06', emo: 'surprised', emo_k: 1.2, who: 'dot', pace: .8, t: 16.05, dur: L06dur, text: 'Now... zero arms!', em: ['zero'],
    was: '...Zero arms.', why: '"Zero arms." chỉ 2 từ (tấm phụ đề quá ngắn); "Um..." bị nghe "and", "Oops!" bị base.en nghe "Loops" (thử 05/12/2026)' },
  { id: 'L07', emo: 'happy', who: 'loupe', text: 'Six icy arms, not six legs!', em: ['six', 'icy', 'arms', 'legs'], tune: { ...CHORUS, at: 18.25 } },
  { id: 'L08', emo: 'happy', who: 'loupe', text: 'Can YOU count its arms?', say: 'Can you count its arms?', em: ['you', 'count', 'arms'], cta: true,
    tune: { mode: 'half-sing', at: 21.5, notes: '3:.5 4:.5 5:1 6:1 5:1.5' } },
], { durs: DURS });
export const SECRET = { kw: ['arms', 'ice', 'icy', 'legs', 'six'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
const L = id => LINES.find(l => l.id === id);
export const lineOf = L;
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.sung || l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return l.t + r[w][0];
  const n = ((l.sung || l.tune || {}).notes || []).find(n => n.w === w); return n ? l.t + n.t : l.t + l.dur * w / 6;
};
// Dot đếm: lúc cánh thứ i sáng (từ thứ i của L02)
export const COUNT = [0, 1, 2, 3, 4, 5].map(i => +wordAt('L02', i).toFixed(3));
// điệp khúc: "Six icy arms" (từ 0–2) và "not six legs" (từ 3–5)
export const CHW = id => ({ arms: [wordAt(id, 0), wordAt(id, 2) + .45], legs: [wordAt(id, 3), spanEnd(id)] });

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: 2.9, what: 'Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?"; cô giật mình nảy lùi; Dot ló lên ở vành kính' },
  { id: 'setup', t0: 2.9, t1: HIT.pull1[0], what: 'Máy đẩy vào kính: Dot giơ chân chỉ từng cánh, "One, two, three, four, five, six!", mỗi số một cánh sáng' },
  { id: 'discovery', t0: HIT.pull1[0], t1: HIT.tiltUp[0], what: 'Albie nhảy vào: "BZZT! Not a bug!" · kính phóng vào tâm: lưới lục giác của băng, "It\'s a tiny ice crystal!" (ICE!) · điệp khúc 1: sáu cánh nháy, Dot giơ sáu chân' },
  { id: 'surprise', t0: HIT.tiltUp[0], t1: P_CH2, what: 'Nắng ló ra (mặt trời gài từ cảnh BZZT): sáu cánh co lại, bông tuyết thành giọt nước rơi "tách" lên má Miss Loupe; Dot: "Now... zero arms!"' },
  { id: 'payoff', t0: P_CH2, t1: L('L08').t, what: 'Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie; điệp khúc 2, Dot nhảy lên Albie giơ sáu chân; nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L08').t, t1: DUR, what: '"Can YOU count its arms?" (trẻ đáp "Six!"): bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'cận kính: bông tuyết vừa chạm mặt kính, vòng sáng', why: 'hành động ở khung 0, chữ móc' },
  { t: HIT.startle[0], kind: 'rung máy, Miss Loupe giật mình nảy lùi', why: 'phản ứng bằng hành động' },
  { t: HIT.dotPop[0], kind: 'lia nhẹ sang phải: Dot ló lên ở vành kính', why: 'bí ẩn: ai sẽ đếm?' },
  { t: HIT.push1[0], kind: 'đẩy vào sát kính', why: 'Dot bắt đầu đếm: vào bí mật' },
  { t: 4.35, kind: 'kính lia theo cánh đang đếm, Dot nhún theo số', why: 'không đứng hình khi đếm' },
  { t: HIT.pull1[0], kind: 'lùi ra trung: hàng rào, trời có mây che mặt trời; Albie nhảy vào', why: 'câu cửa miệng có hành động; gài mặt trời cho gag' },
  { t: HIT.xmark, kind: 'đẩy nhẹ vào Albie, dấu X cạnh kính', why: '"Not a bug!"' },
  { t: HIT.push2[0], kind: 'đẩy vào kính, mặt kính tối lại', why: 'vào tâm băng' },
  { t: HIT.mag[0] + .35, kind: 'độ phóng trong kính 1 → 1,5: lưới lục giác, chữ ICE!', why: '"ice crystal" xảy ra thành hình' },
  { t: HIT.pull2[0], kind: 'lùi ra hai người: kính + Dot; sáu cánh nháy', why: 'điệp khúc 1' },
  { t: 11.75, kind: 'lia sang Dot giơ sáu chân', why: '"not six legs"' },
  { t: HIT.tiltUp[0], kind: 'ngẩng lên trời: mây trôi, nắng bừng; Spindle ló xuống', why: 'bất ngờ (đạo cụ đã gài)' },
  { t: HIT.tiltDown[0], kind: 'hạ về cận kính: tia nắng, sáu cánh co lại', why: 'gag xảy ra trên đạo cụ to' },
  { t: HIT.slide[0], kind: 'lia xuống theo giọt nước, "tách" lên má', why: 'gag (tiếp)' },
  { t: L('L06').t, kind: 'đẩy vào Dot nhìn mặt kính trống', why: 'kết gag bằng câu đếm' },
  { t: HIT.pull3[0], kind: 'lùi ra rộng: tuyết lại rơi', why: 'mở điệp khúc 2' },
  { t: HIT.push3[0], kind: 'đẩy vào bìa tím của Albie có ba bông tuyết; Dot nhảy lên', why: 'điệp khúc 2: trẻ đọc theo, thấy sáu cánh trên nền tối' },
  { t: HIT.push4[0], kind: 'đẩy vào Miss Loupe chỉ ra người xem', why: 'CTA' },
  { t: HIT.home[0], kind: 'ngẩng theo bông tuyết rơi, về khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.2, shot: '1', frame: 'Close · the snowflake lands on the lens', dur: '1.0 s', line: '♪ Six arms... is it a bug?' },
  { t: 1.2, shot: '2', frame: 'Close · startled hop', dur: '1.2 s', line: '' },
  { t: 2.6, shot: '3', frame: 'Close · Dot peeks', dur: '0.7 s', line: '' },
  { t: 4.6, shot: '5', frame: 'Lens · Dot counts the arms', dur: '1.1 s', line: '♪ One, two, three, four, five, six!' },
  { t: 6.4, shot: '6', frame: 'Medium · Albie BZZT', dur: '1.2 s', line: 'BZZT! Not a bug!' },
  { t: 8.9, shot: '9', frame: 'Lens x1.5 · ICE!', dur: '1.4 s', line: "♪ It's a tiny ice crystal!" },
  { t: 12.3, shot: '11', frame: 'Two-shot · six legs', dur: '1.3 s', line: '♪ Six icy arms, not six legs!' },
  { t: 14.7, shot: '13', frame: 'Lens · the sun melts the arms', dur: '1.0 s', line: '' },
  { t: 16.8, shot: '15', frame: 'Close · Dot', dur: '1.5 s', line: 'Now... zero arms!' },
  { t: 20.2, shot: '17', frame: 'Medium · flakes on Albie', dur: '1.6 s', line: '♪ Six icy arms, not six legs!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue ở SOUND.md.
// run: chuỗi nhịp có chủ đích (Dot đếm, cánh co lại khi tan, bông tuyết đậu bìa) — qa_musical.py không tính là lặp máy móc.
const CH1 = CHW('L05'), CH2 = CHW('L07');
export const MELT = [0, 1, 2, 3, 4, 5].map(i => +(HIT.melt[0] + i * .16).toFixed(3));   // cánh co lại: cánh 6 → 1
export const EV = [
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: HIT.land + .02, type: 'land', pan: .05 },
  { t: HIT.startle[0], type: 'startle', pan: -.1 },
  { t: HIT.dotPop[0], type: 'dotpop', pan: .35 },
  { t: HIT.push1[0], type: 'push', d: HIT.push1[1] - HIT.push1[0] },
  ...COUNT.map((t, i) => ({ t: +(t + .04).toFixed(3), type: 'count', n: i, run: 'count', pan: [0, .3, .3, 0, -.3, -.3][i] })),
  { t: +(COUNT[5] + .55).toFixed(3), type: 'allglow', pan: 0 },
  { t: HIT.pull1[0], type: 'pull', d: HIT.pull1[1] - HIT.pull1[0] },
  { t: HIT.albieHops[0], type: 'hop', pan: -.5 }, { t: HIT.albieHops[1], type: 'hop', pan: -.35, v: .8 },
  { t: HIT.buzz, type: 'buzzer', pan: -.3 },
  { t: HIT.xmark, type: 'xmark', pan: .25 },
  { t: HIT.push2[0], type: 'push', d: HIT.push2[1] - HIT.push2[0], v: .8 },
  { t: HIT.mag[0], type: 'magnify', d: HIT.mag[1] - HIT.mag[0] },
  { t: HIT.hex[0], type: 'hex', d: HIT.hex[1] - HIT.hex[0] },
  { t: HIT.ice, type: 'textpop', n: 0, m: 88 },
  { t: HIT.pull2[0], type: 'pull', d: HIT.pull2[1] - HIT.pull2[0], v: .8 },
  { t: +(CH1.arms[0] + .05).toFixed(3), type: 'chorus' },
  { t: +(CH1.legs[0] + .05).toFixed(3), type: 'legs', pan: .3 },
  { t: HIT.tiltUp[0], type: 'tilt', d: HIT.tiltUp[1] - HIT.tiltUp[0] },
  { t: HIT.spindle[0], type: 'spindle', d: HIT.spindle[1] - HIT.spindle[0], pan: -.55 },
  { t: HIT.cloud[0], type: 'cloud', d: HIT.cloud[1] - HIT.cloud[0], pan: .4 },
  { t: HIT.sun, type: 'sun', pan: .35 },
  { t: HIT.tiltDown[0], type: 'tilt', d: HIT.tiltDown[1] - HIT.tiltDown[0], v: .7 },
  ...MELT.map((t, i) => ({ t, type: 'melt', n: i, run: 'melt', pan: [-.3, -.3, 0, .3, .3, 0][i] })),
  { t: HIT.slide[0], type: 'slide', d: HIT.slide[1] - HIT.slide[0] },
  { t: HIT.plip, type: 'plip', pan: -.05 },
  { t: +(L('L06').t + L('L06').dur + .02).toFixed(3), type: 'giggle', pan: -.45 },
  { t: HIT.pull3[0], type: 'snow', d: 1.2 },
  ...HIT.covers.map((t, i) => ({ t, type: 'cover', n: i, run: 'covers', pan: -.35 + .1 * i })),
  { t: +(HIT.dotJump[0] + .1).toFixed(3), type: 'dotjump', pan: -.2 }, { t: HIT.dotJump[1], type: 'hop', pan: -.3, v: .6 },
  { t: +(CH2.arms[0] + .05).toFixed(3), type: 'chorus' },
  { t: +(CH2.legs[0] + .05).toFixed(3), type: 'legs', pan: -.25, v: .8 },
  { t: HIT.push4[0], type: 'push', d: HIT.push4[1] - HIT.push4[0], v: .6 },
  { t: HIT.fall[0], type: 'fall', d: HIT.fall[1] - HIT.fall[0] },
  { t: HIT.recall, type: 'recall' },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
