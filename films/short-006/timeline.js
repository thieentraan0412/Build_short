// SHORT-006 · Ants Run a Tiny Cow Farm?! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở
// 120 BPM, 12,5 ô nhịp (mỗi ô 2 s) = 25 s, phát vòng lặp liền mạch: giọt ngọt nảy về phía máy, phình thành vòng tròn mật mở ra khung đầu.
// Bài hát của tập "Barnyard Hoedown" (Mi trưởng; đồng quê là điệu riêng của tập). Bí mật: một số loài kiến gõ râu lên rệp, rệp tiết ra giọt
// ngọt, như vắt sữa những con bò tí hon → điệp khúc "Tap, tap! Like milking tiny cows!" (lần 1 trong kính: hai cú gõ làm giọt ngọt "POP!";
// lần 2 trên chiếc lá khi Crumb gõ chú rệp lần nữa, ngay trước câu hỏi kết).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (23/11/2026) "Like milking tiny cows!" thành điệp khúc 6 từ (thêm "Tap, tap!": hai cú gõ râu làm giọt ngọt bật ra), nhắc lại ở gag; câu hỏi
// kết nhắc lại chữ "sweets" của câu móc. 22 → 25 s.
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

// phần của bài hát (mỗi phần một BPM ≥ 108): A móc · B "Let's zoom in!" · C gõ râu, giọt ngọt phồng · D điệp khúc 1 · E sổ và gag (nói thường)
// · F điệp khúc 2 + câu hỏi kết
const P_ZOOM = 3.4, P_TAP = 5.4, P_CH1 = 8.5, P_ALB = 12.85, P_CH2 = 19.0;
const B126 = 60 / 126;

// ---------- bài hát của tập: "Barnyard Hoedown", Mi trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'E', film: BPM,
  motif: '5:1 5:1 r:.5 3:.5 5:.5 6:.5',                       // câu mở của điệp khúc "TAP, TAP! like MILK-ing": hai cú gõ đứng rồi leo lên
  parts: [
    { t0: 0, bpm: 120, chords: 'E B' },                       // A · móc: "What if your pet made you sweets?" (đồng quê)
    { t0: P_ZOOM, bpm: 126, chords: 'A E' },                  // B · "Let's zoom in!"
    { t0: P_TAP, bpm: 112, chords: 'E C#m A B' },             // C · trong kính: râu gõ, giọt ngọt phồng
    { t0: P_CH1, bpm: 120, chords: 'E A' },                   // D · điệp khúc 1 (vào ở nửa sau phách 3; "-ing" rơi đúng phách 3 trên La)
    { t0: P_ALB, bpm: 116, chords: 'A E' },                   // E · sổ và gag (nói thường, không theo bài)
    { t0: P_CH2, bpm: 120, chords: 'E A E B' },               // F · điệp khúc 2 (cùng chỗ trong ô nhịp như lần 1, "-ing" trên La) và câu hỏi kết (dừng ở bậc 5 trên Si, về Mi ở khung đầu)
  ],
});
// "TAP, TAP! like MILK-ing TI-ny COWS!": hai cú gõ đứng ở Si, nghỉ nửa phách (giọt ngọt "POP!"), leo lên Đô thăng ở "-ing", rơi về Mi ở "COWS";
// lần 1 ở 9,25 s, lần 2 ở 19,25 s: cùng chỗ trong ô nhịp (cách nhau đúng 5 ô), "-ing" rơi đúng phách 3 trên hợp âm La
const CHORUS = { mode: 'sing', chorus: 'cows', notes: '5:1 5:1 r:.5 3:.5 5:.5 6:.5 5:.5 3:.5 1:1' };
const CH_SAY = 'Tap, tap! Like milking tiny cows!';

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'What if your pet made you sweets?', em: ['pet', 'sweets'],
    tune: { mode: 'half-sing', at: .25, notes: "5:.5 5:.5 6:.5 5:.5 3:.5 5:.5 1':1" } },              // câu móc (lời dẫn trong 3 s đầu): hỏi, nảy lên Mi cao ở "SWEETS"
  { id: 'L02', emo: 'proud', who: 'crumb', t: 2.35, dur: .903, text: 'My pet does!', em: ['pet'], pace: 1 },   // "Mine does!" bị base.en nghe "Mind us"
  { id: 'L03', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: P_ZOOM + B126 } },
  { id: 'L04', emo: 'surprised', who: 'loupe', text: 'Some ants tap aphids for sweet drops!', em: ['tap', 'aphids', 'sweet'],
    tune: { mode: 'sing-talk', at: P_TAP, notes: '5:.5 5:.5 6:.5 5:.5 3:.5 2:.5 3:1 1:1.5' } },       // khám phá: rõ từ, "Some" giữ phạm vi của nguồn
  { id: 'L05', emo: 'excited', who: 'loupe', text: 'Tap, tap! Like milking tiny cows!', em: ['tap', 'milking', 'cows'], say: CH_SAY, tune: { ...CHORUS, at: 9.25 },
    was: 'Like milking tiny cows!', why: 'thành điệp khúc 6 từ: "Tap, tap!" là hai cú gõ râu làm giọt ngọt bật ra (bí mật thành chuyển động), "like" giữ phép so sánh của nguồn (FACTS.md §2); nhắc lại ở gag để trẻ đọc theo' },
  { id: 'L06', emo: 'proud', who: 'albie', t: 13.9, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L07', emo: 'excited', who: 'crumb', t: 17.75, dur: .857, text: 'Wait! Come back!', em: ['wait'], pace: 1 },   // "Hey! Come back!" bị nghe "Okay, come back"
  { id: 'L09', emo: 'happy', who: 'loupe', text: 'Tap, tap! Like milking tiny cows!', em: ['tap', 'milking', 'cows'], say: CH_SAY, tune: { ...CHORUS, at: 19.25 } },
  { id: 'L08', emo: 'happy', who: 'loupe', text: 'What sweets would YOUR pet make?', say: 'What sweets would your pet make?', em: ['sweets', 'your'], cta: true,
    was: 'What would YOUR pet make? (tốc độ .9)', why: 'thêm "sweets" của câu móc (từ khoá của bí mật trong câu hỏi kết, qa_musical); đọc ở tốc độ lời dẫn .765 thay .9 (chậm, rõ cho trẻ 4–8 tuổi), vẫn ≤ 2 s; `say` chữ thường để Kokoro không đánh vần YOUR',
    tune: { mode: 'half-sing', at: 22.5, notes: '3:.5 5:.5 5:.5 6:.5 5:.5 5:1.5' } },              // câu hỏi kết: dừng ở bậc 5 (chưa giải), vòng lặp về Mi
], { durs: DURS });
export const SECRET = { kw: ['tap', 'aphids', 'sweet', 'drops', 'cows'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại ("sweets")
const L = id => LINES.find(l => l.id === id);
// lúc từ thứ w của câu id bắt đầu / kết thúc (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune, rồi chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  return +(l.t + l.dur * w / l.text.split(/\s+/).length).toFixed(3);
};
export const wordEnd = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][1]).toFixed(3);
  const ns = ((l.tune || {}).notes || []).filter(n => n.w === w); if (ns.length) return +(l.t + ns.at(-1).t + Math.min(.3, ns.at(-1).d)).toFixed(3);
  return +(l.t + l.dur * (w + 1) / l.text.split(/\s+/).length).toFixed(3);
};
const endOf = id => +(L(id).t + L(id).dur).toFixed(3);
const r3 = x => +x.toFixed(3);

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối)
const CT1 = [wordAt('L05', 0), wordAt('L05', 1)], CT2 = [wordAt('L09', 0), wordAt('L09', 1)];   // hai cú gõ đúng chữ "Tap, tap!"
const POP = r3(Math.max(wordEnd('L05', 1) + .04, CT1[1] + .3));                                // giọt ngọt bật ra trong chỗ nghỉ sau "tap!"
export const HIT = {
  words: [0, .12], crash: [0, .4], titleOut: [2.3, 2.65],
  // móc: giọt ngọt đã bật lên ở khung 0 (cú gõ ở −0,4 s, cuối phim nối về đây), bay vòng qua lưng rệp vào tay Crumb; Crumb ôm, quay ra máy
  // ("My pet does!"), rồi nuốt chửng
  tap0: -.4, pop0: -.3, catch0: 1.05, hug0: [1.3, 1.6], turn0: 2.15, turnBack: 3.3, gulp: [3.4, 3.75],
  // Miss Loupe nhảy vào giữa đàn rệp bên trái, rồi bật về phía máy với kính lớn
  lensIn: [3.0, 3.4], zoom: [4.85, 5.35],
  // trong kính: râu gõ lên trán rệp đúng chữ "tap", rệp khúc khích; giọt ngọt phồng dần từ chữ "sweet"
  taps: [wordAt('L04', 2), r3(wordAt('L04', 2) + .4)], get giggle() { return [r3(this.taps[0] + .05), r3(this.taps[0] + .8)]; },
  swell: [r3(wordAt('L04', 5) - .1), r3(POP - .05)],
  // hết câu giải thích: kính lùi từ đuôi rệp ra thấy cả râu Crumb lẫn giọt ngọt (cho hai cú gõ của điệp khúc)
  wide: r3(endOf('L04') - .05),
  // điệp khúc 1: hai cú gõ đúng "Tap, tap!" → "POP!" → giọt bay vòng qua lưng rệp vào tay Crumb, ôm; đốm bò và chuông ở "milking tiny cows",
  // (chuông "CLONK!" khi đốm bò hiện ra, chữ CLONK! giữ đủ 2 s trước cú chụp)
  chTaps: CT1, pop: POP, fly: [POP, r3(POP + .55)], merge: r3(POP + .55), hug2: [r3(POP + .75), r3(POP + 1.05)], pull: [r3(POP + .5), r3(POP + 1.0)],
  cow: [r3(wordAt('L05', 3) - .1), r3(wordAt('L05', 3) + .4)], clonk: r3(wordAt('L05', 3) + .05),
  // nhịp "ồ": Crumb ôm giọt ngọt, nhắm mắt lấp lánh; rệp nháy mắt; rồi đốm bò tắt
  get aww() { return [r3(Math.max(endOf('L05'), this.clonk + .5) + .05), r3(Math.max(endOf('L05'), this.clonk + .5) + .55)]; },
  get cowOff() { return [r3(this.aww[1] - .1), r3(this.aww[1] + .2)]; },
  get wink() { return [r3(this.aww[0] + .3), r3(this.aww[0] + .6)]; },
  // chụp → match cut thành sticker → trang sổ
  snap: P_ALB, zoomIn: [P_ALB + .1, P_ALB + .4], zoomOut: [P_ALB + .4, P_ALB + .75], stamp: P_ALB + .9,
  // sổ: Albie đếm chân bằng đầu trang ("Six legs?"); Crumb chạy vào, khom người, nhảy ùm vào trang đúng chữ "go!"
  counts: [wordAt('L06', 0), wordAt('L06', 1)], run: [14.3, 15.0], crouch: [15.0, 15.25],
  get jump() { return [r3(this.splash - .5), this.splash]; }, splash: r3(Math.max(15.6, wordAt('L06', 4))), get mini() { return r3(this.splash + .4); },
  flip: [16.45, 16.9],
  // gag: Crumb đội giọt ngọt; giọt trượt, nảy tưng tưng, trúng kính, nảy về lưng rệp
  walkG: [16.9, 17.5], slip: 17.55, bounce: [18.0, 18.4], hitLens: 18.7, home: 19.05,
  // điệp khúc 2: Crumb gõ râu lên chú rệp đúng "Tap, tap!" (rệp khúc khích, giọt ngọt trên lưng nảy), đốm bò và chuông ở "milking tiny cows";
  // Miss Loupe vỗ tay theo
  ch2Taps: CT2, cow2: [r3(wordAt('L09', 3) - .1), r3(wordAt('L09', 3) + .4)], clonk2: r3(wordAt('L09', 3) + .05),
  get cow2Off() { return [r3(L('L08').t + .2), r3(L('L08').t + .5)]; },
  // câu hỏi kết: máy đẩy vào Miss Loupe; chữ móc trở lại; giọt ngọt nảy về phía máy, phình thành vòng tròn mật (vòng lặp)
  get recall() { return r3(Math.min(endOf('L08') + .05, DUR - .7)); }, get lift() { return this.recall; }, get loop() { return [r3(Math.max(this.recall + .2, DUR - .5)), DUR]; },
};
export const SECS = [
  { id: 'stem', t0: 0, t1: HIT.zoomIn[0] },                    // chiếc lá: móc → kính lớn → điệp khúc 1 → nhịp "ồ" (một cảnh liền)
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },         // sổ: sticker, Albie đếm chân, Crumb nhảy ùm vào trang
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                     // lại chiếc lá: giọt ngọt nảy, điệp khúc 2, câu hỏi, vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: 2.9, what: 'Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb; "What if your pet made you sweets?" — Crumb ôm giọt ngọt, quay ra: "My pet does!"' },
  { id: 'setup', t0: 2.9, t1: L('L04').t, what: 'Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let\'s zoom in!", kính lớn bật lên' },
  { id: 'discovery', t0: L('L04').t, t1: HIT.snap, what: 'Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng ở đuôi · điệp khúc 1: hai cú gõ "Tap, tap!" → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"' },
  { id: 'surprise', t0: HIT.snap, t1: L('L09').t, what: 'Sticker; Albie đếm chân: "Six legs? In you go!", Crumb nhảy ùm vào trang · gag: giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!", "Wait! Come back!", trúng kính Miss Loupe, nảy về lưng rệp' },
  { id: 'payoff', t0: L('L09').t, t1: L('L08').t, what: 'Điệp khúc 2: Crumb gõ chú rệp lần nữa, rệp khúc khích, đốm bò và chuông hiện lại; Miss Loupe vỗ tay theo (trẻ đọc theo), nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L08').t, t1: DUR, what: '"What sweets would YOUR pet make?" Miss Loupe quay ra hỏi; chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, ngang chiếc lá; máy lao vào, giọt ngọt bật lên, chữ móc ở giữa phía trên', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.catch0, kind: 'đẩy nhanh vào Crumb chụp giọt ngọt', why: 'nhân vật phản ứng bằng hành động' },
  { t: HIT.turn0, kind: 'Crumb ôm giọt ngọt quay ra máy, máy lùi nhẹ', why: '"My pet does!": bí ẩn (thú cưng làm ra kẹo?)' },
  { t: HIT.zoom[0], kind: 'Miss Loupe nhảy vào từ bên trái, kính lớn bật lên giữa khung', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.taps[0], kind: 'phóng trong kính vào râu Crumb và trán rệp: gõ, rệp khúc khích', why: 'bí mật 1: kiến gõ râu lên rệp' },
  { t: HIT.swell[0] + .2, kind: 'lia trong kính sang đuôi rệp, phóng ×1,8: giọt ngọt phồng dần', why: '"sweet drops": thấy giọt ngọt ra đời' },
  { t: HIT.wide, kind: 'kính lùi ra ×0,92 thấy cả râu Crumb lẫn giọt ngọt ở đuôi: hai cú gõ đúng "Tap, tap!" → POP!', why: 'điệp khúc 1: bí mật thành nhịp, khoảnh khắc wow' },
  { t: HIT.cow[0] + .2, kind: 'phóng nhẹ vào chú rệp: đốm bò và chuông bật lên, CLONK!; rồi phóng vào Crumb ôm giọt ngọt (nhịp "ồ")', why: 'nói rõ phép so sánh "tiny cows"' },
  { t: HIT.snap, kind: 'kính "chụp" → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.run[0], kind: 'Crumb chạy vào trang sổ từ bên phải', why: 'câu cửa miệng có hành động' },
  { t: HIT.splash, kind: 'đẩy nhẹ: Crumb nhảy ùm vào trang đúng "go!", gợn sóng', why: '"In you go!"' },
  { t: HIT.flip[0], kind: 'lật trang về chiếc lá', why: 'mở gag' },
  { t: HIT.slip, kind: 'rung máy, BOING!: giọt ngọt trượt khỏi đầu Crumb', why: 'gag: giọt ngọt nảy như quả bóng' },
  { t: L('L09').t + .1, kind: 'đẩy vào giữa Crumb và chú rệp: gõ râu lần nữa đúng "Tap, tap!"', why: 'điệp khúc 2: trẻ đọc theo, nhạc chơi giai điệu' },
  { t: HIT.cow2[0] + .2, kind: 'đốm bò và chuông hiện lại trên chú rệp, CLONK!; Miss Loupe vỗ tay', why: 'nhắc lại phép so sánh' },
  { t: L('L08').t, kind: 'lia trái, đẩy vào Miss Loupe quay ra hỏi', why: 'câu hỏi kết cho trẻ trả lời to' },
  { t: HIT.lift, kind: 'chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.15, shot: '1', frame: 'Medium, leaf height · loop frame', dur: '1.0 s', line: '♪ What if your pet made you sweets?' },
  { t: 2.6, shot: '3', frame: 'Medium · Crumb turns', dur: '0.9 s', line: 'My pet does!' },
  { t: 4.2, shot: '4', frame: 'Medium · Miss Loupe hops in', dur: '1.9 s', line: "♪ Let's zoom in!" },
  { t: 6.5, shot: '6', frame: 'Big lens: tap, tap', dur: '1.3 s', line: '♪ Some ants tap aphids for sweet drops!' },
  { t: 8.4, shot: '7', frame: 'Big lens: the drop swells', dur: '1.0 s', line: '♪ …for sweet drops!' },
  { t: 10.0, shot: '9', frame: 'Big lens: POP!', dur: '0.8 s', line: '♪ Tap, tap! (POP!)' },
  { t: 11.2, shot: '10', frame: 'Big lens: tiny cow', dur: '1.2 s', line: '♪ Like milking tiny cows!' },
  { t: 15.2, shot: '14', frame: 'Album · splash', dur: '0.9 s', line: 'Six legs? In you go!' },
  { t: 18.0, shot: '16', frame: 'Medium · the drop bounces', dur: '1.4 s', line: 'Wait! Come back!' },
  { t: 21.3, shot: '18', frame: 'Medium · chorus 2', dur: '3.2 s', line: '♪ Tap, tap! Like milking tiny cows!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng.
// run: chuỗi nhịp có chủ đích (bước chân kiến, hai cú gõ của điệp khúc, Albie đếm, giọt ngọt nảy) — qa_musical.py không tính là lặp máy móc.
export const EV = [
  // móc: chữ bật, máy lao vào; giọt ngọt bay lên rồi rơi vào tay Crumb; Crumb ôm, quay ra, nuốt chửng
  { t: 0, type: 'titlepop' },
  { t: 0, type: 'crash', d: .4 },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: .02, type: 'boing', f0: 260, v: .45, pan: -.1 },              // giọt ngọt bật lên (cú "pop" ở −0,3 s nằm cuối phim)
  { t: HIT.catch0, type: 'plip', pan: -.2 },
  { t: HIT.hug0[0], type: 'squish', pan: -.2 },
  { t: HIT.turn0, type: 'turn', pan: -.2 },
  { t: HIT.titleOut[0], type: 'shrink' },
  { t: HIT.lensIn[0], type: 'hop', pan: -.6 },
  { t: HIT.lensIn[1], type: 'land', pan: -.5 },
  { t: HIT.turnBack, type: 'blip', m: 86, pan: -.2 },
  { t: HIT.gulp[1] + .05, type: 'slurp', pan: -.2 },                  // "ực" sau câu cửa miệng (không đè lên lời)
  { t: HIT.zoom[0], type: 'zoom' },
  { t: r3(HIT.taps[1] + .47), type: 'lenspan', pan: .3 },           // kính lia sang đuôi rệp
  { t: HIT.wide, type: 'lenspan', up: false, pan: -.1 },             // kính lùi ra thấy cả râu lẫn đuôi
  // trong kính: gõ (chuỗi), cười khúc khích, giọt phồng; điệp khúc 1: hai cú gõ (chuỗi), "POP!", giọt bay và nhập vào tay Crumb; đốm bò, CLONK!
  ...HIT.taps.map((t, i) => ({ t, type: 'tap', m: [91, 95][i], run: 'taps1', pan: -.05 })),
  { t: HIT.giggle[0] + .1, type: 'giggle', pan: .1 },
  { t: HIT.swell[0], type: 'swell', d: HIT.swell[1] - HIT.swell[0], pan: .1 },
  { t: L('L05').t + .1, type: 'chorus', pan: 0 },
  ...HIT.chTaps.map((t, i) => ({ t, type: 'tap', m: [93, 98][i], v: .8, run: 'chtaps1', pan: -.05 })),
  { t: HIT.pop, type: 'pop', pan: .1 },
  { t: HIT.pop + .03, type: 'textpop', m: 91 },
  { t: HIT.merge, type: 'plip', pan: -.3 },
  { t: HIT.hug2[0], type: 'squish', pan: -.3 },
  { t: HIT.cow[0], type: 'pops', n: 5, step: .07, m: 84, v: .3 },
  { t: HIT.clonk, type: 'clonk', pan: .15 },
  { t: HIT.aww[0] + .05, type: 'aww', pan: -.2 },
  { t: HIT.wink[0], type: 'wink', pan: .2 },
  { t: HIT.cowOff[0], type: 'poof', pan: .1 },
  // chụp → sticker → sổ
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp - .3, type: 'swipe', d: .3, lo: 1800, hi: 8000, pan: .7 },
  { t: HIT.stamp, type: 'stamp' },
  { t: HIT.stamp + .02, type: 'ding', m: 88 },
  // Albie đếm chân; Crumb chạy vào (chuỗi bước), nhảy ùm vào trang
  ...HIT.counts.map((t, i) => ({ t, type: 'countA', n: i, run: 'albiecount' })),
  { t: HIT.run[0], type: 'steps', d: HIT.run[1] - HIT.run[0], n: 10, run: 'run', pan: .6 },
  { t: HIT.jump[0], type: 'jump', pan: .3 },
  { t: HIT.splash, type: 'splash', pan: .1 },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 91, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag: giọt ngọt nảy tưng tưng (chuỗi), trúng kính, về lưng rệp
  { t: HIT.walkG[0], type: 'steps', d: HIT.walkG[1] - HIT.walkG[0], n: 7, run: 'walk', pan: -.4 },
  { t: HIT.slip, type: 'boing', f0: 180, v: .6, run: 'bounce', pan: -.2 },
  { t: HIT.slip + .02, type: 'textpop', m: 86 },
  ...HIT.bounce.map((t, i) => ({ t, type: 'boing', f0: [230, 300][i], v: .45, run: 'bounce', pan: [0, .3][i] })),
  { t: HIT.hitLens, type: 'tink', pan: -.5 },
  { t: HIT.home, type: 'plip', pan: .1 },
  // điệp khúc 2: gõ râu (chuỗi), rệp khúc khích, đốm bò, CLONK!; Miss Loupe vỗ tay
  { t: L('L09').t + .1, type: 'chorus', pan: 0 },
  ...HIT.ch2Taps.map((t, i) => ({ t, type: 'tap', m: [93, 98][i], v: .8, run: 'chtaps2', pan: .05 })),
  { t: HIT.ch2Taps[1] + .3, type: 'giggle', pan: .2 },
  { t: HIT.cow2[0], type: 'pops', n: 5, step: .07, m: 86, v: .3 },
  { t: HIT.clonk2, type: 'clonk', v: .85, pan: .15 },
  { t: HIT.cow2Off[0], type: 'poof', pan: .1 },
  // câu hỏi kết: máy lia trái, đẩy vào Miss Loupe; chữ móc trở lại; giọt nảy về phía máy, vòng tròn mật mở ra khung đầu
  { t: r3(L('L08').t - .25), type: 'push', d: .7, pan: -.3 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.lift + .05, type: 'boing', f0: 340, v: .4, pan: 0 },
  { t: HIT.loop[0], type: 'dropiris', d: DUR - HIT.loop[0] },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
