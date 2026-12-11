// SHORT-008 · A Light That Doesn't Get Hot?! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở
// 120 BPM, 12,5 ô nhịp (mỗi ô 2 s) = 25 s, phát vòng lặp liền mạch: ánh sáng đuôi Blink nở thành vòng tròn, mở về đúng khung đầu.
// Bài hát của tập "Campfire Glow" (La giáng trưởng; disco là điệu riêng của tập: tiệc que phát sáng). Bí mật: trong đèn đuôi đom đóm, những
// thứ tí hon trộn vào nhau và bật thành ánh sáng, gần như không nóng → điệp khúc "Mix, pop, glow! Almost no heat!" (lần 1 trong buồng sáng:
// "mix" một tia, "pop" một tia to, "glow" buồng sáng bừng lên, "almost no heat" nhiệt kế chỉ nhích một nấc; lần 2 ở trại sau cú bùng chói:
// đuôi Blink nháy ba nhịp, Miss Loupe hơ tay, tay vẫn lạnh).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ (trumpet) chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (23/11/2026) "Light with almost no heat!" thành điệp khúc "Mix, pop, glow! Almost no heat!" ×2; "Watch this!" → "Watch me shine!" (tấm 2 từ);
// câu hỏi kết đọc .765 thay .9. 22 → 25 s.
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

// phần của bài hát (mỗi phần một BPM ≥ 108): A móc · B "Let's zoom in!" · C trong buồng sáng · D điệp khúc 1 · E sổ và gag (nói thường)
// · F điệp khúc 2 + câu hỏi kết
const P_ZOOM = 3.6, P_MIX = 5.5, P_CH1 = 8.8, P_ALB = 12.65, P_CH2 = 19.85;
const B128 = 60 / 128, B112 = 60 / 112;

// ---------- bài hát của tập: "Campfire Glow", La giáng trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'Ab', film: BPM,
  motif: '1:1 3:1 5:1 6:.5 5:.5 5:.5 1:1.5',                // điệp khúc "MIX, POP, GLOW! al-MOST no HEAT!": ba bậc leo lên như ánh sáng bừng lên, rồi hạ về
  parts: [
    { t0: 0, bpm: 120, chords: 'Ab Db' },                     // A · móc: "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!"
    { t0: P_ZOOM, bpm: 128, chords: 'Db Ab' },                // B · "Let's zoom in!" (disco)
    { t0: P_MIX, bpm: 112, chords: 'Ab Fm Db Eb' },           // C · trong buồng sáng: "Tiny bits mix together and make light!"
    { t0: P_CH1, bpm: 120, chords: 'Ab Eb Db Eb' },           // D · điệp khúc 1 ("Mix" rơi phách 1 trên La giáng, "glow" và "no" trên Mi giáng)
    { t0: P_ALB, bpm: 116, chords: 'Db Ab' },                 // E · sổ và gag (nói thường, không theo bài)
    { t0: P_CH2, bpm: 120, chords: 'Eb Ab Eb Db' },           // F · điệp khúc 2 (cùng chỗ trong ô nhịp như lần 1) và câu hỏi kết (dừng trên Rê giáng, về La giáng ở khung đầu)
  ],
});
// "MIX, POP, GLOW! al-MOST no HEAT!": La giáng – Đô – Mi giáng đi lên mỗi phách một bậc (ánh sáng bừng), Fa – Mi giáng – Mi giáng – La giáng
// hạ về; nhịp theo đúng nhịp đọc của bản nói (mix 0 · pop .5 · glow 1,0 · almost 1,5 · no 1,95 · heat 2,15 s)
const CHORUS = { mode: 'sing', chorus: 'glow', notes: '1:1 3:1 5:1 6:.5 5:.5 5:.5 1:1.5' };
const CH_TEXT = 'Mix, pop, glow! Almost no heat!', CH_SAY = 'Mix, pop, glow, almost no heat!';   // say: không dừng sau "glow!" (2,99 → 2,73 s)

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Could you glow without getting hot?', em: ['glow', 'hot'],
    tune: { mode: 'half-sing', at: .25, notes: "5:.5 5:.5 6:.5 5:.5 3:.5 5:.5 6:.5 1':1" } },             // câu móc: hỏi trong lúc hơ tay, nảy lên La giáng cao ở "HOT"
  { id: 'L02', emo: 'playful', who: 'blink', t: 2.68, dur: .914, text: 'Watch me shine!', em: ['shine'], pace: 1,
    was: 'Watch this!', why: 'tấm phụ đề 2 từ không phải thán từ (qa_musical "Số từ mỗi tấm"); "Watch me glow!" bị base.en nghe "Watch me go" (giọng Blink +8 nửa cung), "Watch me shine!" qua cả hai Whisper; khoe rồi lại chối "I\'m not glowing!" ở gag' },
  { id: 'L03', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: P_ZOOM + B128 } },
  { id: 'L04', emo: 'surprised', who: 'loupe', text: 'Tiny bits mix together and make light!', em: ['mix', 'light'],
    tune: { mode: 'sing-talk', at: P_MIX + B112 / 2, notes: '5:.5 5:.5 6:.5 5:.5 3:.5 2:.5 3:.5 6:.5 5:.5 3:1' } },   // khám phá: rõ từ, các tia sáng "pop" nhanh dần
  { id: 'L05', emo: 'excited', who: 'loupe', text: CH_TEXT, em: ['mix', 'pop', 'glow', 'heat'], say: CH_SAY, tune: { ...CHORUS, at: 9.0 },
    was: 'Light with almost no heat!', why: 'thành điệp khúc 6 từ: "mix, pop, glow" là ba nhịp của bí mật thấy được trong buồng sáng (trộn → tia sáng → bừng sáng), "almost no heat" giữ đúng chữ "minimal heat" của nguồn (FACTS.md §2, không nói "no heat at all"); nhắc lại ở gag để trẻ đọc theo' },
  { id: 'L06', emo: 'proud', who: 'albie', t: 13.75, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L07', emo: 'happy', who: 'loupe', t: 16.57, dur: 1.728, text: "You're so bright, Blink!", em: ['bright'] },
  { id: 'L08', emo: 'playful', who: 'blink', t: 18.51, dur: 1.15, text: "I'm not glowing!", em: ['not'], pace: .8,          // tật chối của Blink: nói
    why: 'tốc độ .8 (ở 1,0 là 4,8 âm tiết/s, ở .85 là 4,1: nhanh với trẻ 4–8 tuổi; .8 vẫn qua cả hai Whisper); nhấn "not" (chỗ chối) thay "glowing": ở cuối câu cao độ đi xuống, từ nhấn chỉ +0,1 nửa cung' },
  { id: 'L10', emo: 'happy', who: 'loupe', text: CH_TEXT, em: ['mix', 'pop', 'glow', 'heat'], say: CH_SAY, tune: { ...CHORUS, at: 20.0 } },
  { id: 'L09', emo: 'happy', who: 'loupe', text: 'What would YOU light up?', say: 'What would you light up?', em: ['you', 'light'], cta: true, pace: .76,
    was: 'What would YOU light up? (tốc độ .9)', why: 'câu hỏi kết cho trẻ trả lời to; tốc độ .684 (ở .765 là 4,2 âm tiết/s, quá 4,0), vẫn ≤ 2 s; `say` chữ thường để Kokoro không đánh vần YOU',
    tune: { mode: 'half-sing', at: 23.0, notes: "5:.5 5:.5 6:.5 5:.5 1':1" } },                         // câu hỏi kết: leo lên La giáng cao (Rê giáng), vòng lặp về La giáng
], { durs: DURS });
export const SECRET = { kw: ['mix', 'light', 'glow', 'heat'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại ("light")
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
export const endOf = id => +(L(id).t + L(id).dur).toFixed(3);
const r3 = x => +x.toFixed(3);

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối)
const MIX0 = wordAt('L04', 2), LIGHT0 = wordAt('L04', 6);            // các tia sáng trong lúc giải thích: từ chữ "mix" tới chữ "light", nhanh dần
const POPS4 = [0, .3, .55, .75, .9, 1].map(k => r3(MIX0 + (LIGHT0 - MIX0) * k));
// lúc vang của 6 từ điệp khúc trong bản nói (đo trên voice/L05.wav = L10.wav bằng năng lượng và độ hữu thanh, 23/11/2026; mốc của Whisper lệch
// 0,1–0,3 s ở "pop", "glow"): Mix · pop · glow · almost · no · heat. Đổi lời / tốc độ điệp khúc thì đo lại.
const CHW = [.02, .52, 1.0, 1.58, 1.97, 2.18], chw = (id, w) => r3(L(id).t + CHW[w]);
const CH1 = [0, 1, 2].map(w => chw('L05', w)), CH2 = [0, 1, 2].map(w => chw('L10', w));   // "Mix", "pop", "glow" của hai lần điệp khúc
export const HIT = {
  words: [0, .12], titleOut: [2.3, 2.65],
  // móc: Miss Loupe hơ tay, run; băng mọc trên tay, cô giật nảy, vẩy tay; Blink khúc khích; "Watch me shine!", đuôi bùng sáng
  frost: [.7, 1.15], jolt: 1.2, shake: [1.25, 1.9], giggle0: 1.35, get flare() { return [r3(wordAt('L02', 2)), r3(wordAt('L02', 2) + .6)]; },
  // "Let's zoom in!": giơ kính → bật về phía máy với kính lớn → lao vào trong đèn đuôi
  raise: [3.95, 4.5], zoom: [r3(endOf('L03') + .02), r3(endOf('L03') + .52)], get dive() { return [this.zoom[1], r3(this.zoom[1] + .55)]; },
  // buồng sáng: mỗi lần giọt vàng + bong bóng xanh gặp cánh quạt hồng là một tia sáng "pop!" (nhanh dần theo câu giải thích);
  // điệp khúc 1: "Mix" một tia, "pop" một tia to, "glow" buồng sáng bừng lên; "almost" nhiệt kế trượt vào; "heat" vạch đỏ chỉ nhích một nấc
  pops: [...POPS4, r3(CH1[0]), r3(CH1[1])], bloom: r3(CH1[2]),
  therm: [r3(chw('L05', 3) - .3), r3(chw('L05', 3) + .15)], tick: r3(chw('L05', 5) + .05),
  // lùi ra khỏi đèn đuôi: Blink nháy mắt (nhịp "ồ")
  get out() { return [r3(Math.max(endOf('L05'), this.tick + .5) + .1), r3(Math.max(endOf('L05'), this.tick + .5) + .6)]; },
  get wink() { return [r3(this.out[1] - .05), r3(this.out[1] + .25)]; },
  // chụp → match cut thành sticker → trang sổ
  snap: P_ALB, zoomIn: [P_ALB + .1, P_ALB + .4], zoomOut: [P_ALB + .4, P_ALB + .75], stamp: P_ALB + .9,
  // sổ: Blink bay vào; Albie đếm chân bằng trang giấy, há miệng, "đớp" đúng chữ "go!" khi Blink lao vào trang
  blinkIn: [13.5, 14.1], counts: [.05, .4, .75].map(k => r3(L('L06').t + k)),             // ba nhịp đếm trong lúc nói "Six legs?"
  get gulp() { return r3(Math.max(15.2, wordAt('L06', 4))); }, get dive2() { return [r3(this.gulp - .4), this.gulp]; }, get mini() { return r3(this.gulp + .2); },
  flip: [16.15, 16.6],
  // gag: "You're so bright, Blink!" → Blink ngượng che mặt → "I'm not glowing!" → đuôi bùng chói, Miss Loupe nheo mắt
  shy: [17.55, 17.9], get blaze() { return [r3(wordAt('L08', 2) - .1), r3(endOf('L08') + .2)]; }, get squint() { return r3(this.blaze[0] + .15); },
  // điệp khúc 2: Miss Loupe lại chìa tay hơ; đuôi Blink nháy đúng "Mix", "pop", "glow"; "almost no heat": lấp lánh băng trên tay, cô bật cười
  ch2: CH2.map(r3), warm2: [r3(Math.max(endOf('L08'), L('L10').t - .3)), r3(L('L10').t + .2)], get frost2() { return [r3(chw('L10', 3) - .05), r3(chw('L10', 5) + .25)]; },
  // câu hỏi kết; chữ móc trở lại; Miss Loupe lại chìa tay hơ; vòng sáng mở về khung đầu
  get recall() { return r3(Math.min(endOf('L09') + .05, DUR - .75)); }, get warm() { return [this.recall, r3(this.recall + .3)]; },
  get loop() { return [r3(Math.max(this.recall + .2, DUR - .55)), DUR]; },
};
export const SECS = [
  { id: 'camp', t0: 0, t1: HIT.zoomIn[0] },                    // "lửa trại Blink": móc → kính lớn → buồng sáng → điệp khúc 1 → nhịp "ồ" (một cảnh liền)
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },         // sổ: sticker, Albie đếm chân, Blink lao vào trang
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                     // lại trại: khen, chối, bùng chói, điệp khúc 2, câu hỏi, vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: 2.9, what: 'Đêm lạnh: Miss Loupe run cầm cập, hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy: "Could you glow without getting hot?" — Blink: "Watch me shine!"' },
  { id: 'setup', t0: 2.9, t1: L('L04').t, what: 'Đuôi Blink bùng sáng rực cả trại, tay Miss Loupe vẫn đóng băng; "Let\'s zoom in!", kính lớn lao vào trong đèn đuôi' },
  { id: 'discovery', t0: L('L04').t, t1: HIT.snap, what: 'Trong buồng sáng: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" · điệp khúc 1 "Mix, pop, glow! Almost no heat!": buồng sáng bừng lên, nhiệt kế chỉ nhích một nấc; Blink nháy mắt' },
  { id: 'surprise', t0: HIT.snap, t1: L('L10').t, what: 'Sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang · gag: "You\'re so bright, Blink!" — Blink ngượng che mặt, chối "I\'m not glowing!" đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt' },
  { id: 'payoff', t0: L('L10').t, t1: L('L09').t, what: 'Điệp khúc 2: Miss Loupe lại hơ tay, đuôi Blink nháy đúng "Mix, pop, glow!", tay vẫn lấp lánh băng ở "almost no heat" (trẻ đọc theo), nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L09').t, t1: DUR, what: '"What would YOU light up?" Miss Loupe quay ra hỏi; chữ móc trở lại; cô lại chìa tay hơ, vòng sáng mở về khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, vòng sỏi lửa trại; máy đặt cao, chữ móc ở giữa phía trên, Miss Loupe hơ tay', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.jolt, kind: 'rung máy, đẩy nhanh: băng mọc, Miss Loupe giật nảy "BRRR!"', why: 'nhân vật phản ứng bằng hành động' },
  { t: HIT.flare[0], kind: 'đuôi Blink bùng sáng rực cả trại, máy đẩy vào', why: '"Watch me shine!": bí ẩn (sáng mà không ấm?)' },
  { t: HIT.zoom[0], kind: 'kính lớn bật về phía máy', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.dive[0], kind: 'trong kính: phóng vào đèn đuôi, xuyên vào buồng sáng', why: 'bí mật ở bên trong đèn đuôi' },
  { t: POPS4[2], kind: 'buồng sáng: các tia "pop!" nhanh dần, chữ POP!', why: 'bí mật 1 xảy ra thành chuyển động' },
  { t: HIT.bloom, kind: 'rung nhẹ: buồng sáng bừng lên ở chữ "glow", chữ GLOW!', why: 'điệp khúc 1: mix → pop → glow' },
  { t: HIT.therm[0], kind: 'lia trong kính sang phải: nhiệt kế trượt vào, run, chỉ nhích một nấc ở "heat"', why: 'bí mật 2: gần như không nóng' },
  { t: HIT.out[0], kind: 'kính lùi ra khỏi đèn đuôi, Blink nháy mắt', why: 'nhịp "ồ"' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[1], kind: 'Blink bay vào, Albie đếm chân bằng trang giấy', why: 'câu cửa miệng có hành động' },
  { t: HIT.dive2[0], kind: 'đẩy nhẹ: Blink lao vào trang đúng "go!", trang gợn sáng', why: '"In you go!"' },
  { t: HIT.flip[0], kind: 'lật trang về trại, máy trôi về phía Blink', why: 'mở gag' },
  { t: HIT.shy[0], kind: 'đẩy vào Blink ngượng che mặt', why: 'gag: Blink bị khen' },
  { t: HIT.blaze[0], kind: 'rung máy, BRIGHT!: đuôi bùng chói cả trại', why: 'bất ngờ: chối "I\'m not glowing!" mà đuôi lại bùng sáng' },
  { t: L('L10').t + .1, kind: 'lùi ra thấy cả hai: Miss Loupe hơ tay, đuôi nháy theo "Mix, pop, glow!"', why: 'điệp khúc 2: trẻ đọc theo, nhạc chơi giai điệu' },
  { t: HIT.frost2[0] + .2, kind: 'đẩy vào đôi tay: lấp lánh băng ở "almost no heat", Miss Loupe bật cười', why: 'nhắc lại bí mật bằng hình (đuôi sáng mà tay vẫn lạnh)' },
  { t: L('L09').t, kind: 'lia trái, đẩy vào Miss Loupe quay ra hỏi', why: 'câu hỏi kết cho trẻ trả lời to' },
  { t: HIT.loop[0], kind: 'chữ móc đã trở lại; vòng sáng nở từ đuôi Blink mở ra khung đầu', why: 'vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.15, shot: '1', frame: 'Medium, campfire ring · loop frame', dur: '1.2 s', line: '♪ Could you glow without getting hot?' },
  { t: 1.6, shot: '2', frame: 'Medium · frozen hands, jolt', dur: '1.9 s', line: '(brrr!)' },
  { t: 3.45, shot: '3', frame: 'Medium · the tail flares', dur: '0.8 s', line: 'Watch me shine!' },
  { t: 7.4, shot: '6', frame: 'Big lens: inside the lamp', dur: '2.3 s', line: '♪ Tiny bits mix together and make light!' },
  { t: 10.0, shot: '7', frame: 'Big lens: GLOW!', dur: '0.9 s', line: '♪ Mix, pop, glow!' },
  { t: 11.2, shot: '8', frame: 'Big lens: the thermometer', dur: '1.0 s', line: '♪ Almost no heat!' },
  { t: 14.4, shot: '11', frame: 'Album', dur: '1.2 s', line: 'Six legs? In you go!' },
  { t: 17.9, shot: '14', frame: 'Medium · Blink is shy', dur: '1.1 s', line: "You're so bright, Blink!" },
  { t: 19.2, shot: '15', frame: 'Medium · BLAZE', dur: '1.1 s', line: "I'm not glowing!" },
  { t: 21.6, shot: '17', frame: 'Medium · chorus 2, cold hands', dur: '1.6 s', line: '♪ Mix, pop, glow! Almost no heat!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng.
// run: chuỗi nhịp có chủ đích (các tia "pop" trong buồng sáng, Albie đếm, đuôi nháy theo điệp khúc 2) — qa_musical.py không tính là lặp máy móc.
export const EV = [
  // móc: chữ bật, răng va lập cập, hơi thở; băng mọc, giật nảy, vẩy tay; Blink khúc khích; bùng sáng
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: 0, type: 'chatter', d: .9, pan: -.3 },
  { t: .05, type: 'glowhum', pan: .3 },
  { t: .45, type: 'breath', pan: -.3 },
  { t: HIT.frost[0], type: 'frost', d: HIT.frost[1] - HIT.frost[0], pan: -.15 },
  { t: HIT.jolt, type: 'startle', pan: -.3 },
  { t: HIT.shake[0], type: 'brrr', d: HIT.shake[1] - HIT.shake[0], pan: -.3 },
  { t: HIT.giggle0, type: 'giggle', pan: .35 },
  { t: HIT.titleOut[0], type: 'shrink' },
  { t: HIT.flare[0], type: 'flare', pan: .3 },
  // kính: giơ lên, bật về phía máy, lao vào trong đèn đuôi
  { t: HIT.raise[0], type: 'swish', d: .4, v: .3, lo: 900, hi: 3800, up: true, pan: -.2 },
  { t: HIT.zoom[0], type: 'zoom' },
  { t: HIT.dive[0], type: 'dive', d: HIT.dive[1] - HIT.dive[0] },
  // buồng sáng: bong bóng xanh lùa vào; mỗi cú pha trộn một tiếng "pop" + ting đi lên (chuỗi); bừng sáng ở "glow"
  { t: r3(HIT.dive[1] - .05), type: 'bubbles', pan: -.5 },
  ...HIT.pops.map((t, i) => ({ t, type: 'mix', n: i, run: 'pops', pan: [-.3, .2, -.1, .3, -.2, .1, 0, .2][i] })),
  { t: r3(endOf('L04') + .03), type: 'bubbles', pan: .4 },        // bong bóng xanh lùa vào lần nữa (đúng lúc tấm phụ đề của câu giải thích rời đi)
  { t: r3(L('L05').t + .1), type: 'chorus', pan: 0 },
  { t: HIT.bloom, type: 'bloom' },
  { t: r3(HIT.bloom + .03), type: 'textpop', m: 91 },
  // nhiệt kế: trượt vào (kính lia), run lập cập, nhích một nấc
  { t: HIT.therm[0], type: 'swipe', d: .4, lo: 1500, hi: 6000, pan: .6 },
  { t: HIT.therm[1], type: 'chatter', d: .5, v: .5, pan: .5 },
  { t: HIT.tick, type: 'tick', pan: .5 },
  // lùi ra, Blink nháy mắt
  { t: HIT.out[0], type: 'swish', d: .5, v: .2, lo: 1500, hi: 4600, up: false, pan: 0 },
  { t: HIT.wink[0], type: 'wink', pan: .2 },
  // chụp → sticker → sổ
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp - .3, type: 'swipe', d: .3, lo: 1800, hi: 8000, pan: .7 },
  { t: HIT.stamp, type: 'stamp' },
  { t: HIT.stamp + .02, type: 'ding', m: 88 },
  // Blink bay vào, Albie đếm chân (chuỗi), lao vào trang đúng "go!"
  { t: HIT.blinkIn[0], type: 'zip', d: .5, pan: .6 },
  ...HIT.counts.map((t, i) => ({ t, type: 'count', n: i, run: 'albiecount' })),
  { t: HIT.dive2[0], type: 'jump', pan: .2 },
  { t: HIT.gulp, type: 'gulp' },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 91, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag: ngượng, bùng chói, nheo mắt, dịu lại
  { t: HIT.shy[0], type: 'blush', pan: .3 },
  { t: HIT.blaze[0], type: 'blaze', d: HIT.blaze[1] - HIT.blaze[0], pan: .2 },
  { t: HIT.squint, type: 'huh', pan: -.3 },
  { t: HIT.blaze[1], type: 'dim', pan: .2 },
  // điệp khúc 2: chìa tay hơ, đuôi nháy ba nhịp (chuỗi), lấp lánh băng
  { t: HIT.warm2[0], type: 'rub', pan: -.3 },
  { t: r3(L('L10').t + .1), type: 'chorus', pan: 0 },
  ...HIT.ch2.map((t, i) => ({ t, type: 'flash', n: i, run: 'flash2', pan: .25 })),
  { t: HIT.frost2[0], type: 'twinkle', pan: -.2 },
  // câu hỏi kết: máy lia trái, đẩy vào Miss Loupe; chữ móc trở lại; lại chìa tay hơ; vòng sáng mở về khung đầu
  { t: r3(L('L09').t - .25), type: 'push', d: .7, pan: -.3 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.loop[0], type: 'glowiris', d: DUR - HIT.loop[0] },   // ánh sáng đuôi nở thành vòng tròn, mở về khung đầu đúng điểm lặp
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
