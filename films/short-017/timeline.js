// SHORT-017 · Bees Shiver to Keep Warm! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8). Một nguồn thời gian cho hình, phụ đề, giọng, nhạc.
// Bản B: lưới phim 4/4 ở 120 BPM, 12,5 ô nhịp (mỗi ô 2 s) = 25 s, phát vòng lặp liền mạch: cuối phim cả đàn ong bay từ chiếc khăn về tổ, khăn bay về
// cổ Miss Loupe, máy về đúng khung đầu (tổ ong phủ tuyết, Waggle sắp ló ra).
// Bài hát của tập "Shiver Boogie" (Fa trưởng, boogie-woogie là điệu riêng của tập). Bí mật (FACTS.md): ong túm lại và RUN cơ bay để tạo nhiệt;
// trong lúc run, cánh đứng yên → điệp khúc "Shiver, shiver! Bees make heat!" (lần 1 trong quả bóng ong, lần 2 khi chiếc khăn đầy ong phồng xẹp).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc). Waggle không lời.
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
export const DUR = at(12, 2);                                 // 25 s: điệp khúc 2 vào 6 s cuối, câu hỏi kết trong 4 s cuối (Miss Loupe đọc .765)

// phần của bài hát (mỗi phần một BPM ≥ 108)
const P_ZOOM = 3.25, P_WARM = 4.8, P_CH1 = 8.0, P_CH2 = 19.75, CH2 = 20.0;   // phần F mở sớm một phách bằng nhịp Đô bảy dẫn vào điệp khúc 2
const B126 = 60 / 126, B112 = 60 / 112;
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);

export const HIT = {
  words: [0, .12],
  // móc: Waggle ló ra cửa tổ; bông tuyết đậu lên mũi; rùng mình "brrr"; Miss Loupe giật mình; Waggle chui tọt vào lại; tổ phả hơi ấm; "?"
  waggleOut: [.08, .4], flake: .46, brrr: [.56, 1.3], startle: .62, zipIn: [1.36, 1.62], steam: [1.85, 2.55], puzzle: [2.05, 2.85],
  titleOut: [2.85, 3.2],
  // Miss Loupe nhảy lại gần tổ (khi Waggle chui vào); "Let's zoom in!"; kính lớn bật lên, ĐÓNG BĂNG
  hopTo: [1.5, 1.95], zoom: [4.25, 4.75], frost: 4.78,
  // lau băng (hai đường kít kít) → kính ấm hiện ra; ong túm lại ("huddle"), run một nhịp ("shiver")
  wipe: [4.86, 5.42], squeaks: [4.92, 5.18], warmOn: [5.3, 5.75],
  // lao vào tâm quả bóng; (điệp khúc 1: theo mốc từ); cận cánh Waggle; chữ WINGS STILL!; kính thu về sân khấu
  dive: [7.55, 7.98], wingTilt: [10.12, 10.6], stillText: 10.66, lensBack: [12.35, 12.75],
  // gag: gió tuyết, Miss Loupe rùng mình; Spindle ló ra ở mạng nhện góc mái; tháo khăn, đưa khăn; Waggle ló ra kéo khăn; cả đàn ùa vào khăn
  gust: [12.8, 13.4], brrr2: [12.85, 13.35], spindle: [12.8, 13.9], unwrap: [13.45, 14.05], offer: [14.05, 15.2],
  waggleOut2: [15.25, 15.5], grab: 15.55, pour: [15.7, 16.7], plop: 16.75, laugh: [16.8, 17.5], settle: [18.75, 19.8],
  // CTA: Miss Loupe quay ra người xem; chữ móc trở lại; cả đàn bay về tổ, khăn bay về cổ (khung đầu)
  turn: [22.3, 22.6], recall: 24.3, home: [24.25, 24.9], loop: [24.4, at(12, 2)],
};
export const SECS = [{ id: 'garden', t0: 0, t1: HIT.zoom[0] }, { id: 'lens', t0: HIT.zoom[0], t1: HIT.lensBack[1] }, { id: 'gag', t0: HIT.lensBack[1], t1: DUR }];

// ---------- bài hát của tập: "Shiver Boogie", Fa trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'F', film: BPM,
  motif: "5:.5 3:.5 5:.5 3:.5 r:.5 1':.5 6:.5 5:1.5",           // câu điệp khúc: "SHI-ver, SHI-ver! · BEES make HEAT!"
  parts: [
    { t0: 0, bpm: 120, chords: 'F Bb' },                         // A · móc: "How do bees stay warm in winter?" (boogie-woogie)
    { t0: P_ZOOM, bpm: 126, chords: 'Bb C' },                    // B · "Let's zoom in!"
    { t0: P_WARM, bpm: 112, chords: 'F Dm Bb C' },               // C · kính ấm: "Bees huddle up and shiver!"
    { t0: P_CH1, bpm: 120, chords: 'F Bb C7 F' },                // D · điệp khúc 1, cánh đứng yên (gag không có câu theo phách)
    { t0: P_CH2, bpm: 120, chords: 'C7 F Bb C7' },               // F · (nhịp mồi Đô bảy) điệp khúc 2 và câu hỏi kết (C7 ở nửa ô cuối dẫn về Fa của khung đầu)
  ],
});
// "SHI-ver, SHI-ver! · BEES make HEAT!": Đô–La–Đô–La (run run), nghỉ nửa phách, Fa cao, Rê, về Đô ngân dài
const CHORUS = { mode: 'sing', chorus: 'shiver', notes: "5:.5 3:.5 5:.5 3:.5 r:.5 1':.5 6:.5 5:1.5" };

// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'How do bees stay warm in winter?', em: ['warm', 'winter'],
    tune: { mode: 'half-sing', at: .5, notes: "5:.5 5:.5 3:.5 5:.5 6:.5 5:.5 6:.5 1':1.5" } },              // câu móc: hỏi, leo lên Fa cao
  { id: 'L02', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P_ZOOM, B126, .5) } },
  { id: 'L03', emo: 'happy', who: 'loupe', text: 'Bees huddle up and shiver!', em: ['huddle', 'shiver'],
    tune: { mode: 'half-sing', at: hb(P_WARM, B112, 1.5), notes: '3:.5 5:.5 5:.5 3:.5 5:.5 6:.5 5:1' } },    // khám phá
  { id: 'L04', emo: 'excited', who: 'loupe', text: 'Shiver, shiver! Bees make heat!', em: ['shiver', 'heat'],
    say: 'Shiver! Shiver! Bees make heat!', why: 'TTS đọc "Shiver, shiver!" có tiếng thở đầu câu, base.en nghe thành "a shiver…"; hai dấu chấm than thì cả hai Whisper đúng', tune: { ...CHORUS, at: P_CH1 } },
  { id: 'L05', emo: 'surprised', who: 'loupe', text: 'Their wings stay still!', em: ['wings', 'still'],
    tune: { mode: 'sing-talk', at: 10.75, notes: '5:.5 4:.5 2:.5 1:1' } },                                   // bí mật 2: rõ từng chữ, đi xuống "đứng yên"
  { id: 'L06', emo: 'playful', who: 'loupe', t: 13.45, dur: 1.815, text: 'Want my scarf, Waggle?', em: ['scarf'] },   // gag: nói
  { id: 'L07', emo: 'happy', who: 'loupe', t: 17.2, dur: 1.501, text: 'Room for everyone!', em: ['everyone'] },
  { id: 'L08', emo: 'excited', who: 'loupe', text: 'Shiver, shiver! Bees make heat!', em: ['shiver', 'heat'],
    say: 'Shiver! Shiver! Bees make heat!', why: 'TTS đọc "Shiver, shiver!" có tiếng thở đầu câu, base.en nghe thành "a shiver…"; hai dấu chấm than thì cả hai Whisper đúng', tune: { ...CHORUS, at: CH2 } },
  { id: 'L09', emo: 'happy', who: 'loupe', text: 'Can YOU shiver like a bee?', em: ['you', 'shiver'], cta: true, pace: .78,
    was: 'Can YOU shiver like a bee? (tốc độ .765)', why: 'ở .765 câu hỏi kết nói 4,2 âm tiết/s (> 4,0, Vocal QC): pace .78 (tốc độ .702), vẫn ≤ 2 s',
    tune: { mode: 'half-sing', at: 22.75, notes: '5:.5 6:.5 5:.5 3:.5 5:.5 5:.5 5:.5' } },                    // câu hỏi kết: dừng ở bậc 5 (hợp âm C7)
], { durs: DURS });
export const SECRET = { kw: ['shiver', 'heat', 'wings', 'still'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
const L = id => LINES.find(l => l.id === id);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.sung || l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return l.t + r[w][0];
  const n = ((l.sung || l.tune || {}).notes || []).find(n => n.w === w); return n ? l.t + n.t : l.t + l.dur * w / 6;
};
// nhịp run theo lời: hai chữ "shiver" và "heat" của điệp khúc, "huddle" / "shiver" của L03 (hình và tiếng cùng đọc)
export const PULSE1 = [wordAt('L04', 0), wordAt('L04', 1)], HEAT1 = wordAt('L04', 4);
export const PULSE2 = [wordAt('L08', 0), wordAt('L08', 1)], HEAT2 = wordAt('L08', 4);
export const HUDDLE = wordAt('L03', 1), SHIV3 = wordAt('L03', 4);

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Waggle ló ra cửa tổ phủ tuyết, bông tuyết đậu mũi, rùng mình, chui tọt vào; "How do bees stay warm in winter?"' },
  { id: 'setup', t0: HIT.titleOut[0], t1: HIT.wipe[0], what: 'Miss Loupe nhảy lại gần tổ: "Let\'s zoom in!"; kính lớn bật lên nhưng đóng băng' },
  { id: 'discovery', t0: HIT.wipe[0], t1: HIT.lensBack[1], what: 'Lau băng → kính ấm: quả bóng ong cam; ong túm lại và run; điệp khúc 1 trong tâm quả bóng; cận cánh: cánh đứng yên' },
  { id: 'surprise', t0: HIT.lensBack[1], t1: L('L08').t, what: 'Gió tuyết, Miss Loupe rùng mình, đưa khăn cho Waggle; cả quả bóng ong ùa vào khăn: "Room for everyone!"' },
  { id: 'payoff', t0: L('L08').t, t1: L('L09').t, what: 'Điệp khúc 2: cuộn khăn đầy ong phồng xẹp theo "shiver", toả hơi ấm; nhạc chơi giai điệu' },
  { id: 'cta', t0: L('L09').t, t1: DUR, what: '"Can YOU shiver like a bee?" Miss Loupe run làm mẫu; chữ móc trở lại; ong bay về tổ, khăn về cổ (khung đầu)' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung: tổ ong phủ tuyết + Miss Loupe; Waggle ló ra', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: HIT.zipIn[0], kind: 'đẩy về cửa tổ; Waggle chui tọt vào, Miss Loupe nhảy lại gần', why: 'bí ẩn: trong tổ có gì ấm?' },
  { t: HIT.titleOut[0] + .1, kind: 'lia sang Miss Loupe giơ kính', why: 'chữ móc rời đi, vào việc' },
  { t: HIT.zoom[0], kind: 'kính lớn bật lên, đóng băng', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.wipe[0] + .2, kind: 'lau băng: kính ấm hiện ra', why: 'cách mở kính ấm mới' },
  { t: HUDDLE, kind: 'phóng trong kính: quả bóng co lại', why: 'bí mật 1: ong túm lại' },
  { t: HIT.dive[0], kind: 'lao vào tâm quả bóng (phóng ×5,5)', why: 'Waggle ở giữa các bạn, chuẩn bị điệp khúc' },
  { t: PULSE1[1] + .3, kind: 'lia nhẹ trong kính, vòng hơi ấm', why: 'điệp khúc 1: run tạo nhiệt' },
  { t: HIT.wingTilt[0], kind: 'cận cánh Waggle (phóng ×8), khung chấm', why: 'bí mật 2: cánh đứng yên' },
  { t: HIT.lensBack[0] + .15, kind: 'kính thu về, sân khấu; gió tuyết', why: 'mở gag; trứng phục sinh Spindle' },
  { t: HIT.waggleOut2[0], kind: 'đẩy nhẹ, rung: Waggle kéo khăn, cả đàn ùa vào', why: 'bất ngờ: khăn gài từ khung 0' },
  { t: L('L07').t - .1, kind: 'đẩy vào hai bạn, cuộn khăn trên bậc tổ', why: '"Room for everyone!"' },
  { t: L('L08').t, kind: 'máy nhún theo phách, khăn phồng xẹp', why: 'điệp khúc 2: trẻ đọc theo' },
  { t: HIT.turn[0], kind: 'đẩy vào Miss Loupe, cô quay ra người xem', why: 'CTA: run như ong' },
  { t: HIT.recall, kind: 'lùi về khung đầu; ong bay về tổ', why: 'chữ móc trở lại, vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.0, shot: '1', frame: 'Medium · the snowy hive · loop frame', dur: '1.4 s', line: '♪ How do bees stay warm in winter?' },
  { t: 0.9, shot: '1', frame: 'Medium · Waggle shivers', dur: '0.7 s', line: '(brrr!)' },
  { t: 4.6, shot: '4', frame: 'Big lens, frosted', dur: '0.6 s', line: "♪ Let's zoom in!" },
  { t: 6.4, shot: '6', frame: 'Warm view: the bee ball', dur: '1.6 s', line: '♪ Bees huddle up and shiver!' },
  { t: 8.6, shot: '8', frame: 'Inside the ball: Waggle shivers', dur: '2.1 s', line: '♪ Shiver, shiver! Bees make heat!' },
  { t: 11.1, shot: '9', frame: 'Close-up: wings still', dur: '1.7 s', line: '♪ Their wings stay still!' },
  { t: 14.8, shot: '10', frame: 'Medium · the scarf', dur: '1.4 s', line: 'Want my scarf, Waggle?' },
  { t: 16.1, shot: '11', frame: 'Medium · bees pour in', dur: '1.6 s', line: '(bzzz! pop pop pop)' },
  { t: 21.0, shot: '13', frame: 'Medium · the scarf shivers (chorus 2)', dur: '2.5 s', line: '♪ Shiver, shiver! Bees make heat!' },
  { t: 23.3, shot: '14', frame: 'Close · Miss Loupe shivers', dur: '1.8 s', line: '♪ Can YOU shiver like a bee?' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (lau băng, nhịp run, từng con ong vào khăn, khăn phồng) — qa_musical.py không tính là lặp máy móc.
const POUR_POPS = [0, 1, 2, 3, 4, 5].map(i => +(HIT.pour[0] + .12 + i * .14).toFixed(3));
export const EV = [
  // móc
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  { t: HIT.waggleOut[0] + .02, type: 'peek', pan: -.4 },
  { t: HIT.flake, type: 'flake', pan: -.35 },
  { t: HIT.brrr[0], type: 'brrr', d: HIT.brrr[1] - HIT.brrr[0], pan: -.4 },
  { t: HIT.startle, type: 'startle', pan: .35 },
  { t: HIT.zipIn[0], type: 'zipin', d: HIT.zipIn[1] - HIT.zipIn[0], pan: -.4 },
  { t: HIT.zipIn[1], type: 'snowpuff', pan: -.4 },
  { t: HIT.steam[0], type: 'hum', d: 1.0, pan: -.35 },
  { t: HIT.puzzle[0] + .05, type: 'huh', pan: .3 },
  // Miss Loupe nhảy lại gần; kính lớn bật lên, đóng băng; lau băng; kính ấm
  { t: HIT.hopTo[0], type: 'hop', pan: .2 },
  { t: HIT.zoom[0], type: 'zoom', d: HIT.zoom[1] - HIT.zoom[0] },
  { t: HIT.frost, type: 'frost' },
  ...HIT.squeaks.map((t, i) => ({ t, type: 'wipe', n: i, run: 'wipe' })),
  { t: HIT.warmOn[0], type: 'warmup', d: HIT.warmOn[1] - HIT.warmOn[0] },
  { t: HUDDLE, type: 'huddle', d: .45 },
  { t: SHIV3, type: 'pulse', n: 0, run: 'pulse' },
  { t: HIT.dive[0], type: 'dive', d: HIT.dive[1] - HIT.dive[0] },
  // điệp khúc 1: nhịp run ở hai chữ "shiver", bừng sáng ở "heat"
  { t: L('L04').t + .05, type: 'chorus' },
  ...PULSE1.map((t, i) => ({ t, type: 'pulse', n: i + 1, run: 'pulse' })),
  { t: HEAT1, type: 'heat' },
  // cận cánh; chữ WINGS STILL!; kính thu về
  { t: HIT.wingTilt[0], type: 'tilt', d: HIT.wingTilt[1] - HIT.wingTilt[0] },
  { t: HIT.stillText - .03, type: 'still' },
  { t: HIT.stillText, type: 'textpop', m: 86 },
  { t: HIT.lensBack[0], type: 'lensback', d: HIT.lensBack[1] - HIT.lensBack[0] },
  // gag: gió tuyết, rùng mình; Spindle thả tơ; tháo khăn; Waggle ló ra kéo khăn; cả đàn ùa vào khăn; cuộn khăn "phịch"; cười
  { t: HIT.gust[0], type: 'gust', d: HIT.gust[1] - HIT.gust[0] },
  { t: HIT.brrr2[0], type: 'brrrL', d: HIT.brrr2[1] - HIT.brrr2[0], pan: .3 },
  { t: HIT.spindle[0] + .1, type: 'thread', pan: -.55 },
  { t: HIT.unwrap[0], type: 'unwrap', d: HIT.unwrap[1] - HIT.unwrap[0], pan: .25 },
  { t: HIT.waggleOut2[0], type: 'peek', pan: -.3 },
  { t: HIT.grab, type: 'grab', pan: -.15 },
  { t: HIT.pour[0], type: 'swarm', d: HIT.pour[1] - HIT.pour[0], pan: -.1 },
  ...POUR_POPS.map((t, i) => ({ t, type: 'beepop', n: i, run: 'pour', pan: -.3 + .1 * i })),
  { t: HIT.plop, type: 'plop', pan: -.2 },
  { t: HIT.laugh[0] + .05, type: 'giggle', pan: .3 },
  // điệp khúc 2: khăn phồng ở hai chữ "shiver", bừng ấm ở "heat"
  { t: L('L08').t + .05, type: 'chorus' },
  ...PULSE2.map((t, i) => ({ t, type: 'puff', n: i, run: 'puff', pan: -.2 })),
  { t: HEAT2, type: 'heat' },
  // CTA: quay ra người xem; chữ móc trở lại; cả đàn bay về tổ, khăn bay về cổ
  { t: HIT.turn[0], type: 'turn', pan: .3 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.home[0], type: 'home', d: HIT.home[1] - HIT.home[0], pan: -.2 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
