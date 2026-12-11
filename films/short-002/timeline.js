// SHORT-002 · This Butterfly Tastes With Its Feet! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016, Task.md 23/11/2026
// "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc. Bản B: lưới phim 4/4 ở
// 120 BPM, 12,5 ô nhịp (mỗi ô 2 s) = 25 s, phát vòng lặp liền mạch: Flutter bay vụt vào ống kính, đốm mắt trên cánh mở ra đúng khung đầu.
// Bài hát của tập "Calypso Picnic" (Sol trưởng; calypso trống thép là điệu riêng của tập). Bí mật: bướm nếm bằng chân; chân nếm thấy ngọt
// thì cái vòi (ống hút cuộn) duỗi ra → điệp khúc "Sweet on the feet? Out comes the straw!" (lần 1 trong kính lúc tia "ngọt" chạy từ chân
// lên đầu và vòi duỗi ra; lần 2 khi Flutter nếm góc trang của Albie và vòi lại duỗi ra, ngay trước câu hỏi kết).
// KHÔNG AI HÁT (QUALITY.md §8.3): mọi câu là giọng TTS gốc; câu theo phách viết `tune`; giai điệu điệp khúc do nhạc cụ chơi.
// Miss Loupe luôn như SHORT-015 (§9.10: af_heart, lời dẫn .765, câu cửa miệng .9, ngữ điệu TTS gốc).
// (23/11/2026) Hai câu "It's sweet!" và "So out comes its curly straw!" gộp thành điệp khúc; Miss Loupe vào trang sổ để đọc điệp khúc lần 2
// và câu hỏi kết (bản cũ nói câu hỏi khi cô không có trên hình). 22 → 25 s.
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

// phần của bài hát (mỗi phần một BPM ≥ 108): A móc · B "Let's zoom in!" · C soi điểm nếm · D điệp khúc 1 (và các cảnh nói ở giữa) · E điệp khúc 2 + câu hỏi
const P_ZOOM = 2.75, P_SPOTS = 4.3, P_CH1 = 7.1, P_CH2 = 19.6;

// ---------- bài hát của tập: "Calypso Picnic", Sol trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'G', film: BPM,
  motif: '5:.5 5:.5 6:.5 5:1',                                // câu mở của điệp khúc "SWEET on the FEET?": nhạc chơi lại ở hai lần điệp khúc
  parts: [
    { t0: 0, bpm: 120, chords: 'G D' },                       // A · móc: "What if your socks could taste your snack?" (calypso)
    { t0: P_ZOOM, bpm: 128, chords: 'C D' },                  // B · "Let's zoom in!" (pop nảy)
    { t0: P_SPOTS, bpm: 108, chords: 'G Em C D' },            // C · trong kính: điểm nếm ở bàn chân sáng lên
    { t0: P_CH1, bpm: 120, chords: 'D G Em C' },              // D · điệp khúc 1 ở ô 4 (G) và ô 5 (Em); các cảnh nói sau đó không theo bài
    { t0: P_CH2, bpm: 120, chords: 'D G Em D' },              // E · điệp khúc 2 ở ô 10 (G), ô 11 (Em); câu hỏi kết trên Rê → vòng lặp về Sol
  ],
});
// "SWEET on the FEET? … OUT comes the STRAW!": đi quanh Rê (bậc 5), rồi rải xuống Mi–Rê–Si–Sol như cái vòi duỗi xuống miếng dưa
const CHORUS = { mode: 'sing', chorus: 'sweet', notes: '5:.5 5:.5 6:.5 5:1 r:.5 6:.5 5:.5 3:.5 1:1' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
const WOW = 11.75, LAND = 17.45;
// điệp khúc lần 2 vào ở nhịp lấy đà trước ô 10 (như lần 1 trước ô 4); "Mmm!" của Flutter ngay sau điệp khúc; câu hỏi kết ngay sau "Mmm!" (0,6 s)
const CH2_AT = 19.75, MMM = +(CH2_AT - .12 + (DURS.L10 ?? 3.08) + .05).toFixed(3), CTA_AT = Math.ceil((MMM + .6 + .14) / .25 - .01) * .25;
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'What if your socks could taste your snack?', em: ['socks', 'taste'],
    tune: { mode: 'half-sing', at: .25, notes: '5:.5 5:.5 6:.5 5:.5 3:.5 5:.5 6:.5 7:1.5' } },          // câu móc: hỏi, leo lên bậc 7 (chưa giải)
  { id: 'L02', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: 3.0 } },
  { id: 'L03', emo: 'curious', who: 'loupe', text: 'Its feet have tiny taste spots.', em: ['feet', 'taste'],
    tune: { mode: 'sing-talk', at: 4.5, notes: '5:.5 5:.5 3:.5 5:.5 6:.5 5:.5 3:1.5' } },               // khám phá: rõ từ, theo nhịp điểm sáng
  { id: 'L05', emo: 'excited', who: 'loupe', text: 'Sweet on the feet? Out comes the straw!', em: ['sweet', 'feet', 'straw'], say: 'Sweet, on the feet? Out comes the straw!', tune: { ...CHORUS, at: 7.75 },
    was: '"It\'s sweet!" · "So out comes its curly straw!"', why: 'gộp hai câu thành điệp khúc 8 từ (nguyên nhân → kết quả như thí nghiệm của Minnich), nhắc lại ở cuối phim để trẻ đọc theo; TTS đọc "Sweet," (có phẩy) vì không phẩy thì base.en nghe "It’s sweet on the feet"' },
  { id: 'L06', emo: 'surprised', who: 'loupe', t: WOW, dur: .574, text: 'Wow!', pace: 1 },
  { id: 'L07', emo: 'proud', who: 'albie', t: 14.6, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L08', emo: 'startled', emo_k: .9, who: 'albie', t: 17.62, dur: 1.718, text: 'Not my pages!', say: 'NOT my pages!', pace: 1, em: ['pages'] },   // emo_k .9: "pages" nổi hơn (Albie mặc định .5)
  { id: 'L10', emo: 'happy', who: 'loupe', text: 'Sweet on the feet? Out comes the straw!', em: ['sweet', 'feet', 'straw'], say: 'Sweet, on the feet? Out comes the straw!', tune: { ...CHORUS, at: CH2_AT } },
  { id: 'L09', emo: 'happy', who: 'loupe', text: 'What would YOUR feet taste?', em: ['your', 'feet', 'taste'], cta: true,
    was: 'What would YOUR feet taste? (tốc độ .9)', why: 'đọc ở tốc độ lời dẫn .765 thay .9: ở .9 là 4,2 âm tiết/s, nhanh với trẻ 4–8 tuổi; vẫn ≤ 2 s',
    tune: { mode: 'half-sing', at: CTA_AT, notes: '3:.5 5:.5 5:.5 6:.5 7:1' } },                          // câu hỏi kết: đi lên tới bậc 7 (chưa giải), vòng lặp về Sol
], { durs: DURS });
export const SECRET = { kw: ['feet', 'taste', 'sweet', 'straw'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
const L = id => LINES.find(l => l.id === id);
// lúc từ thứ w của câu id vang (giây, tuyệt đối): mốc từ thật của bản nói (voice/words.js); chưa có thì theo nốt của tune, rồi chia đều
export const wordAt = (id, w) => {
  const l = L(id), r = WORDT[id]; if (r && r[w]) return +(l.t + r[w][0]).toFixed(3);
  const n = ((l.tune || {}).notes || []).find(n => n.w === w); if (n) return +(l.t + n.t).toFixed(3);
  return +(l.t + l.dur * w / l.text.split(/\s+/).length).toFixed(3);
};
const endOf = id => +(L(id).t + L(id).dur).toFixed(3);

// Mốc hành động dùng chung cho hình và tiếng (giây tuyệt đối)
const OUT1 = wordAt('L05', 4), OUT2 = wordAt('L10', 4);      // "Out comes the straw!": vòi duỗi ra
export const HIT = {
  // móc (giữ như bản 22 s): chữ móc nảy; Flutter hạ xuống, dậm chân (phách 2), vòi tự bung như lò xo; cúi nhìn; vòi cuộn; "hả?"; kéo xa
  words: [0, .12], stomp: at(0, 1), sproing: at(0, 1.75), curl: 1.9, pull: 2.45, lensIn: 2.6, titleOut: [2.55, 2.9],
  zoom: 3.6,
  // trong kính: dậm chân, điểm nếm sáng lần lượt trên ba bàn chân (kính lia theo), nước dưa "SWEET!"
  tap: at(2, 1), spots: [wordAt('L03', 3), wordAt('L03', 4), wordAt('L03', 5)], sweet: at(3, 2),
  // điệp khúc 1: tia "ngọt" chạy từ chân lên đầu đúng "Sweet on the feet?", vòi duỗi ra đúng "Out comes the straw!", hút
  sigA: L('L05').t + .1, sigB: OUT1 - .1, straw: OUT1, sip: +(OUT1 + .9).toFixed(3), lensOut: +(Math.max(endOf('L05'), OUT1 + .95) + .05).toFixed(3),
  // nhịp "ồ": Miss Loupe nhìn xuống giày, gõ hai cái (chẳng nếm được gì), nhún vai, quay kính "chụp" Flutter
  wow: WOW, shoe: [at(6, 1), at(6, 1.5)], shrug: 13.0,
  aim: [13.0, 13.35], snap: 13.4, zoomIn: [13.5, 13.8], zoomOut: [13.8, 14.15], stamp: 14.3,
  // sổ: Albie đếm chân trên sticker bằng đầu trang ("Six legs?"), nảy lên đúng "go!"
  counts: [wordAt('L07', 0), wordAt('L07', 1)], go: wordAt('L07', 4),
  // gag: Flutter bay vào, đậu lên trang giấy-tay của Albie; Albie hoảng (vui) "Not my pages!"
  fly: 16.75, land: LAND,
  // điệp khúc 2: Miss Loupe trượt vào từ phải, soi kính vào chân Flutter trên trang: điểm nếm sáng, vòi duỗi ra đúng "Out comes the straw!", hút
  peek: [18.9, 19.6], glow2: L('L10').t + .15, straw2: OUT2, sipPage: +(OUT2 + .7).toFixed(3), mmm: MMM,
  // câu hỏi kết; chữ móc trở lại (trang sổ trượt lên); Flutter bay vụt vào ống kính, đốm mắt mở ra đúng khung đầu
  recall: 24.0, takeoff: 24.25, spot: 24.55, loop: DUR,
};
export const SECS = [
  { id: 'picnic', t0: 0, t1: HIT.pull },                       // móc: cận Flutter
  { id: 'lens', t0: HIT.pull, t1: HIT.lensOut },               // kéo xa, kính lớn soi chân (điệp khúc 1)
  { id: 'wow', t0: HIT.lensOut, t1: HIT.zoomIn[0] },           // nhịp "ồ": giày
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.fly },             // sổ: sticker, Albie đếm chân
  { id: 'gag', t0: HIT.fly, t1: DUR },                         // Flutter nếm trang, điệp khúc 2, câu hỏi, vòng lặp
];

// Tấm phụ đề ≤ 7 từ, mỗi tấm một câu, chữ hiện từng từ theo lúc nói; không có phụ đề khi chữ móc đang trên hình.
export const CARDS = cardsOf(LINES, DUR, { max: 7, hide: [0, HIT.titleOut[1]], times: WORDT });
export const CARD_CLASHES = cardClashes(CARDS);
// hết đoạn nhạc của câu id (nốt cuối của tune)
export const spanEnd = id => { const l = L(id), ns = (l.tune || {}).notes; return ns && ns.length ? l.t + Math.max(...ns.map(n => n.t + n.d)) + .1 : l.t + l.dur; };

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: 2.85, what: 'Flutter dậm chân lên miếng dưa, cái vòi tự bung ra như lò xo; "What if your socks could taste your snack?"; đốm sáng nháy ở bàn chân' },
  { id: 'setup', t0: 2.85, t1: L('L03').t, what: 'Máy kéo xa, Miss Loupe trượt vào: "Let\'s zoom in!", kính phóng vào bàn chân' },
  { id: 'discovery', t0: L('L03').t, t1: HIT.lensOut, what: 'Điểm nếm sáng lần lượt trên ba bàn chân · nước dưa: SWEET! · điệp khúc 1: tia "ngọt" chạy từ chân lên đầu, vòi duỗi ra hút' },
  { id: 'surprise', t0: HIT.lensOut, t1: P_CH2, what: '"Wow!" Miss Loupe gõ giày… chẳng nếm được gì; chụp sticker; Albie "Six legs? In you go!"; Flutter đậu lên trang giấy của Albie: "Not my pages!"' },
  { id: 'payoff', t0: P_CH2, t1: L('L09').t, what: 'Miss Loupe soi kính vào chân Flutter trên trang: điểm nếm sáng, vòi duỗi ra; điệp khúc lần 2 (trẻ đọc theo); "Mmm!"' },
  { id: 'cta', t0: L('L09').t, t1: DUR, what: '"What would YOUR feet taste?"; chữ móc trở lại; Flutter bay vụt vào ống kính, đốm mắt mở ra khung đầu' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, góc thấp: Flutter hạ xuống miếng dưa, chữ móc ở giữa phía trên', why: 'hành động ở khung 0, chữ móc nảy' },
  { t: .76, kind: 'đẩy nhanh vào đầu Flutter khi vòi bung; Flutter cúi nhìn cái vòi rồi quay ra "hả?"', why: 'bí ẩn đọc bằng mắt, nhân vật phản ứng' },
  { t: HIT.pull, kind: 'kéo xa, Miss Loupe trượt vào', why: 'lộ cả miếng dưa, khăn picnic' },
  { t: HIT.zoom, kind: 'kính phóng ×3 vào bàn chân', why: '"Let\'s zoom in!": vào bí mật' },
  { t: HIT.spots[0], kind: 'lia trong kính qua ba bàn chân, điểm nếm sáng lần lượt', why: 'bí mật 1: chân có điểm nếm' },
  { t: HIT.sweet, kind: 'nước dưa dâng lên chân, chữ SWEET!, kính phóng thêm', why: 'chân nếm thấy ngọt' },
  { t: HIT.sigA + .3, kind: 'kính trượt theo tia "ngọt" từ chân lên đầu', why: 'điệp khúc 1: nguyên nhân → kết quả' },
  { t: HIT.straw, kind: 'kính ở đầu: vòi duỗi ra, hút', why: '"Out comes the straw!"' },
  { t: HIT.lensOut + .3, kind: 'kính rời đi, máy đẩy vào Miss Loupe', why: 'nhịp "ồ"' },
  { t: 12.05, kind: 'Miss Loupe nhìn xuống giày, gõ hai cái, nhún vai', why: 'gag: người không nếm bằng chân' },
  { t: HIT.aim[0], kind: 'lia về Flutter, kính "chụp" → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.counts[0], kind: 'đẩy nhẹ vào Albie, đầu trang đếm chân trên sticker; nảy lên đúng "go!", sticker lắc', why: 'câu cửa miệng có hành động' },
  { t: HIT.fly, kind: 'Flutter bay vào, đậu lên trang giấy-tay của Albie', why: 'mở gag (đạo cụ: cái vòi đã thấy ở móc)' },
  { t: L('L08').t, kind: 'Albie giật mình vui, các tab dựng lên: "Not my pages!"', why: 'bất ngờ, đúng tật của Albie' },
  { t: HIT.peek[0], kind: 'lùi máy sang phải: Miss Loupe trượt vào với kính', why: 'người nói của điệp khúc 2 có trên hình' },
  { t: HIT.glow2 + .2, kind: 'kính soi chân Flutter trên trang: điểm nếm sáng', why: 'điệp khúc 2: "Sweet on the feet?"' },
  { t: HIT.straw2, kind: 'vòi duỗi ra hút góc trang', why: '"Out comes the straw!" lần 2, trẻ đọc theo' },
  { t: L('L09').t + .1, kind: 'bóng thoại "Mmm!"; đẩy vào Miss Loupe, cô quay ra hỏi; trang sổ trượt lên, chữ móc trở lại; Flutter bay vụt vào ống kính', why: 'câu hỏi kết cho trẻ trả lời to, vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.0, shot: '1', frame: 'Medium, low angle · loop frame', dur: '0.8 s', line: '♪ What if your socks could taste your snack?' },
  { t: 1.2, shot: '2', frame: 'Close-up · the straw pops out', dur: '1.3 s', line: '(sproing!)' },
  { t: 3.3, shot: '3', frame: 'Wide, pull back', dur: '1.1 s', line: "♪ Let's zoom in!" },
  { t: 5.6, shot: '5', frame: 'Lens pans the taste spots', dur: '2.4 s', line: '♪ Its feet have tiny taste spots.' },
  { t: 8.6, shot: '7', frame: 'Lens follows the sweet signal', dur: '1.3 s', line: '♪ Sweet on the feet? Out comes the straw!' },
  { t: 12.6, shot: '10', frame: 'Medium · shoe test', dur: '1.4 s', line: 'Wow! (tap, tap… nothing)' },
  { t: 15.3, shot: '12', frame: 'Album · counting legs', dur: '1.9 s', line: 'Six legs? In you go!' },
  { t: 18.6, shot: '14', frame: 'Album · Flutter on the page', dur: '1.4 s', line: 'Not my pages!' },
  { t: 21.6, shot: '17', frame: 'Album · the lens: straw out', dur: '1.0 s', line: '♪ Sweet on the feet? Out comes the straw!' },
  { t: 23.6, shot: '18', frame: 'Album · question', dur: '1.4 s', line: '♪ What would YOUR feet taste?' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// run: chuỗi nhịp có chủ đích (điểm nếm sáng lần lượt, Albie đếm) — qa_musical.py không tính là lặp máy móc.
export const EV = [
  // móc: chữ móc bật; Flutter hạ xuống (cánh vỗ), dậm chân, nước dưa bắn; máy đẩy cận, vòi bung; vòi cuộn; đốm sáng; kéo xa; chữ thu lại; Miss Loupe trượt vào
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, k) => ({ t, type: 'wordpop', n: k })),
  { t: 0, type: 'flutter', d: .5 },
  { t: HIT.stomp, type: 'squish' },
  { t: HIT.stomp + .05, type: 'splash' },
  { t: HIT.sproing - .2, type: 'punch' },
  { t: HIT.sproing, type: 'sproing' },
  { t: HIT.curl + .38, type: 'curl', d: .4 },
  { t: 2.36, type: 'tink', pan: -.1 },
  { t: HIT.pull, type: 'pullback' },
  { t: HIT.titleOut[0], type: 'shrink' },
  { t: HIT.lensIn, type: 'swipe', d: .45, pan: .6 },
  // soi: kính phóng; dậm chân; điểm nếm sáng lần lượt (chuỗi); nước dưa dâng; SWEET!; tia ngọt; vòi duỗi; hút
  { t: HIT.zoom, type: 'zoom' },
  { t: HIT.tap, type: 'tap' },
  ...HIT.spots.map((t, i) => ({ t, type: 'tastespot', n: i, run: 'spots', pan: -.2 + .2 * i })),
  { t: HIT.sweet - .45, type: 'bubbles', d: 1.0 },
  { t: HIT.sweet, type: 'chime' },
  { t: HIT.sweet + .02, type: 'textpop', m: 86 },
  { t: L('L05').t + .1, type: 'chorus', pan: 0 },
  { t: HIT.sigA, type: 'signal', d: HIT.sigB - HIT.sigA },
  { t: HIT.straw, type: 'slide', d: .8 },
  { t: HIT.sip, type: 'slurp' },
  { t: HIT.lensOut, type: 'swishout', pan: .4 },
  { t: HIT.lensOut + .25, type: 'push', d: .75 },              // máy đẩy vào Miss Loupe (tiếng kéo dài theo cả cú đẩy, av_sync)
  // nhịp "ồ": lấp lánh sau "Wow!", gõ giày, nhún vai; kính quay về Flutter, "chụp", match cut
  { t: HIT.wow + .45, type: 'wonder' },
  ...HIT.shoe.map((t, i) => ({ t, type: 'squeak', v: i ? .45 : .55 })),
  { t: HIT.shrug, type: 'shrugboing' },
  { t: HIT.aim[0], type: 'swish', d: .35, v: .22, lo: 1400, hi: 4500, up: true, pan: -.3 },
  { t: HIT.snap, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  // sổ: sticker dán; Albie đếm chân (chuỗi), nảy lên ở "go!"
  { t: HIT.zoomOut[1] + .05, type: 'page' },
  { t: HIT.stamp, type: 'stamp' },
  { t: HIT.stamp + .02, type: 'ding', m: 91 },
  ...HIT.counts.map((t, i) => ({ t, type: 'countA', n: i, run: 'albiecount' })),
  { t: HIT.go, type: 'gohop', pan: -.3 },
  // gag: Flutter bay vào, đậu lên trang giấy; Albie giật mình vui, các tab dựng lên
  { t: HIT.fly, type: 'flutter', d: .9, pan: .6 },
  { t: HIT.land, type: 'land' },
  { t: HIT.land, type: 'paper', pan: -.2 },
  { t: HIT.land + .1, type: 'boing', v: .5 },
  // điệp khúc 2: Miss Loupe trượt vào; kính soi chân; điểm nếm sáng trên trang; vòi duỗi; hút góc trang; "Mmm!"
  { t: HIT.peek[0], type: 'swipe', d: .55, pan: .7 },
  { t: HIT.peek[1] - .05, type: 'tink', pan: .4 },
  { t: L('L10').t + .1, type: 'chorus', pan: 0 },
  { t: HIT.glow2, type: 'pageglow', pan: .1 },
  { t: HIT.straw2, type: 'slide', d: .6, pan: .1 },
  { t: HIT.sipPage, type: 'slurp' },
  { t: HIT.mmm, type: 'mmm' },
  // câu hỏi kết; chữ móc trở lại; Flutter bay vụt vào ống kính; vòng đốm mắt; còi rơi qua điểm lặp (Flutter hạ xuống miếng dưa của khung đầu)
  { t: HIT.recall - .2, type: 'pageup', d: .3 },
  { t: HIT.recall, type: 'recall' },
  { t: HIT.takeoff, type: 'flutter', d: .7, pan: 0 },
  { t: HIT.takeoff + .02, type: 'flyby' },
  { t: HIT.spot, type: 'eyeiris' },
  { t: DUR - .35, type: 'descend', d: .45 },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
