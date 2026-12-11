// SHORT-010 · Dragonflies See Behind Their Heads! — timeline (chuẩn 11/2026b, _shared/QUALITY.md §8; dựng lại theo SHORT-016,
// Task.md 23/11/2026 "update từ short 1 đến short 10 theo short 16"). Một nguồn thời gian duy nhất cho hình, phụ đề, giọng nói, nhạc.
// Tập A: lưới phim 4/4 ở 120 BPM, 24 ô nhịp = 48 s (bản 44 s cũ: Miss Loupe đọc .9, không có điệp khúc). Phim phát vòng lặp: cả phim là
// một sân khấu bờ ao, cuối phim Crumb lại rón rén sau lưng Miss Loupe, Zip đậu lại trên vành kính (đúng khung đầu).
// Bài hát của tập "Rewind Pond Hop" (Mi giáng trưởng). Ba bí mật: mắt chiếm gần hết đầu nên nhìn gần trọn một vòng · bay lùi được ·
// mỗi mắt có hàng nghìn mắt tí hon → điệp khúc "Big eyes, tiny eyes, flying backwards!" (lần 1 khi hàng nghìn Crumb tí hon nhảy theo trong
// mắt kép phủ cả khung, lần 2 sau gag "boo!", ngay trước câu hỏi kết).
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
const B108 = 60 / 108, B116 = 60 / 116, B132 = 60 / 132, B124 = 60 / 124;
const P_ZOOM = 4.3, P_RING = 8.3, P_SNEAK = 11.7, P_NOPE = 13.95, P_EYES = 18.8, P_CH1 = 21.815, P_GAG = 29.15, P_CH2 = 40.215;   // P_CH1, P_CH2: một ô nhịp (124 BPM) trước điệp khúc, để cảnh nhạc ngay trước điệp khúc cũng theo bài hát
const hb = (t0, b, k) => +(t0 + k * b).toFixed(4);            // phách thứ k (có thể lẻ .5) của phần bắt đầu ở t0
export const PARTS = { P_ZOOM, P_RING, P_SNEAK, P_NOPE, P_EYES, P_CH1, P_GAG, P_CH2 };

export const HIT = {
  words: [0, .12],
  // móc: Crumb rón rén sau lưng Miss Loupe; con ngươi của Zip trượt ra sau vòm mắt; Zip vụt lên; Crumb giật mình ngã ngồi; Miss Loupe quay lại
  tip: [-.4, 0, .4, .8], peek: 1.0, zipUp: [1.38, 1.85], startle: 1.42, sit: 1.72, turn: [1.95, 2.3],
  titleOut: [2.0, 2.3], slots: 2.25, raise: 3.1,
  // logo 0,8 s lồng vào cú lao vào kính (titleSting)
  sting: [3.5, 4.3],
  // bí mật 1: hai vòm mắt chiếm gần hết đầu; vòng nhìn; Crumb đi một vòng, con ngươi theo mãi; chụp → sticker 1
  eyesGlow: [6.0, 7.55], seam: [6.85, 7.45], ring: [8.3, 9.05], walk: [8.55, 10.55], peeks: [9.15, 9.75, 10.35], caught: 10.6,
  snap1: 11.05, fly1: [11.15, 11.65], stamp1: 11.7,
  // bí mật 2: "Can I sneak up on it?" rón rén, khựng, vồ — "Nope!" — Zip bay lùi; bay tới, bay lùi, đứng yên giữa trời; chụp → sticker 2
  sneak: [11.8, 13.2], hush: [13.3, 13.95], pounce: 13.9, back1: [14.0, 14.5], flop: 14.25,
  fwd: [15.15, 15.6], back2: [15.75, 16.2], hover: [16.45, 18.2], reach: 17.3, settle: [18.25, 18.7],
  snap2: 18.05, fly2: [18.15, 18.7], stamp2: 18.8,
  // bí mật 3 và cảnh đặc trưng: kính đẩy vào vòm mắt, phình ra phủ cả khung; tổ ong; Crumb ló vào; hình phản chiếu ở mỗi ô;
  // "Hi there, everybody!" nghìn Crumb vẫy tay; điệp khúc 1: nghìn Crumb nhảy theo ba cụm từ (nhảy · nhón chân · ngả người lùi); lè lưỡi; kính lùi ra
  dive: [18.95, 20.7], grid: [19.6, 20.5], k1000: [20.35, 22.4], crumbUp: [21.6, 22.15], refl: [21.8, 22.8],
  tongue: [26.4, 27.2], out: [26.6, 27.55], laugh: [28.35, 29.05], snap3: 29.15, zoomIn: [29.25, 29.55], zoomOut: [29.55, 29.9], stamp3: 30.05,
  // sổ: ô 1, 2 bay xuống trang; Zip bay lùi vào; Albie đếm chân, há miệng; Zip lao vào trang đúng "go!" (gulp: theo lời thật, bên dưới)
  slotsDown: [29.9, 30.3], zipIn: [30.3, 30.85], counts: [30.85, 31.05, 31.25], flip: [33.2, 33.7],
  // gag: "Can I hold the lens now?" — "Not yet, Crumb!"; rón rén tới cỏ nến; Zip bay lùi ra khung phải; "One, two, three, boo!"; Zip vào lại từ khung trái
  lensUp: [35.6, 35.95], pout: [36.95, 37.65], notice: 37.65, tiptoe: [37.8, 39.1], zipOut: [38.8, 39.3], puzzled: [39.3, 39.8],
  count3: [39.9, 40.25, 40.55], boo: 40.8, zipBack: [40.3, 40.8], tap: 41.02, jump: 41.08, fall: 41.5, giggle: [41.6, 42.1],
  // điệp khúc 2 (mốc theo lời thật, bên dưới); câu hỏi kết: Crumb chạy về sau lưng Miss Loupe; Zip đáp lên vành kính; chữ móc trở lại; vòng lặp
  home: [45.0, 46.65], land: [46.6, 47.45], recall: 46.75, loop: [47.35, at(24)],
  // trứng phục sinh ở gag: Waggle bay ngang trời, Mr. Rollo lăn viên tròn trên bờ ao xa
  waggle: [33.85, 38.25], rollo: [37.25, 40.05],
};
// Cảnh của tập A (qa.py đọc 'title' để nhận ra tập A và 'album' để đo cảnh sổ)
export const SECS = [
  { id: 'hook', t0: 0, t1: HIT.sting[0] },
  { id: 'title', t0: HIT.sting[0], t1: HIT.sting[1] },      // logo 0,8 s lồng vào cú lao vào kính
  { id: 'eyes', t0: HIT.sting[1], t1: HIT.stamp1 },          // bí mật 1
  { id: 'backwards', t0: HIT.stamp1, t1: HIT.stamp2 },       // bí mật 2, có "Nope!"
  { id: 'facets', t0: HIT.stamp2, t1: HIT.zoomIn[0] },       // bí mật 3, cảnh đặc trưng và điệp khúc 1
  { id: 'album', t0: HIT.zoomIn[0], t1: HIT.flip[1] },
  { id: 'gag', t0: HIT.flip[1], t1: DUR },                   // gag, điệp khúc 2, câu hỏi kết, vòng lặp
];

// ---------- bài hát của tập: "Rewind Pond Hop", Mi giáng trưởng; mỗi phần một BPM và một vòng hợp âm ----------
export const SONG = song({
  key: 'Eb', film: BPM,
  motif: "5:.5 1':1 6:.5 5:.5 3:1",                            // câu mở của điệp khúc "BIG EYES, ti-ny EYES": nhảy lên quãng bốn rồi nhún xuống từng bậc
  parts: [
    { t0: 0, bpm: 120, chords: 'Eb Bb' },                      // A · móc: "Could you see behind your head?" — "Hey! How did it see me?" (nhảy chân sáo)
    { t0: P_ZOOM, bpm: 108, chords: 'Eb Cm Ab Bb' },           // B · "Let's zoom in!", mắt chiếm gần hết đầu
    { t0: P_RING, bpm: 116, chords: 'Eb Ab' },                 // C · "So it sees almost all around!" (Crumb đi một vòng)
    { t0: P_SNEAK, bpm: 120, chords: 'Eb Bb' },                // D · "Can I sneak up on it?"
    { t0: P_NOPE, bpm: 132, chords: 'Eb Bb' },                 // E · "Nope!" — "It can even fly backwards!" (samba)
    { t0: P_EYES, bpm: 108, chords: 'Eb Ab Eb Bb' },           // F · kính đẩy vào mắt kép: "Each eye has thousands of tiny eyes!"
    { t0: P_CH1, bpm: 124, chords: 'Bb Eb Ab Bb' },            // G · nghìn Crumb (ô Si giáng), điệp khúc 1 (ô Mi giáng, ô La giáng), "That's a lot of Crumbs!" (ô Si giáng)
    { t0: P_GAG, bpm: 116, chords: 'Eb Bb' },                  // H · sổ và gag (không có câu theo phách)
    { t0: P_CH2, bpm: 124, chords: 'Bb Eb Ab Bb' },            // I · "boo!" (ô Si giáng), điệp khúc 2 (như lần 1: ô Mi giáng, ô La giáng), câu hỏi kết (ô Si giáng)
  ],
});
// "BIG eyes, TI-ny eyes, FLY-ing BACK-wards!": nhảy lên ở "eyes", nhún xuống ở "tiny eyes", đi lùi xuống từng bậc ở "backwards"
const CHORUS = { mode: 'sing', chorus: 'eyes', notes: "5:.5 1':1 6:.5 5:.5 3:1 6:.5 6:.5 4:.5 3:1", lyr: 'Big eyes ti-ny eyes fly-ing back-wards' };

// t, dur của câu nói thường: độ dài thật (voice/dur.json). Câu theo phách (tune): t từ bản nhạc, dur từ voice/dur.js.
// em: từ nhấn trên phụ đề; cta: câu kêu gọi cuối (≤ 2 s, cụ thể, Made for Kids). emo: cảm xúc của câu (Lớp Voice; Miss Loupe không uốn).
export const LINES = resolveLines(SONG, VOICES, [
  { id: 'L01', emo: 'curious', who: 'loupe', text: 'Could you see behind your head?', em: ['behind', 'head'],
    tune: { mode: 'half-sing', at: .25, notes: "5:.5 5:.5 6:.5 5:.5 3:.5 5:.5 1':1", lyr: 'Could you see be-hind your head' } },   // câu móc: hỏi về chính trẻ, leo lên ở "head?"
  { id: 'L02', emo: 'surprised', who: 'crumb', text: 'Hey! How did it see me?', em: ['how'],
    tune: { mode: 'half-sing', at: 2.25, pre: .05, notes: "1':.5 6:.5 5:.5 5:.5 6:.5 1':1" } },
  { id: 'L03', emo: 'excited', who: 'loupe', text: "Let's zoom in!", em: ['zoom'], catch: true, tune: { ...CATCH_TUNE.zoom, at: hb(P_ZOOM, B108, .5) } },
  { id: 'L04', emo: 'surprised', who: 'loupe', text: 'Its eyes cover most of its head!', em: ['eyes', 'head'],
    tune: { mode: 'sing-talk', at: hb(P_ZOOM, B108, 3), notes: '5:.5 5:.5 6:.5 5:.5 5:.5 3:.5 3:.5 5:.5', lyr: 'Its eyes cov-er most of its head' } },
  { id: 'L05', emo: 'happy', who: 'loupe', text: 'So it sees almost all around!', em: ['all', 'around'],
    tune: { mode: 'half-sing', at: hb(P_RING, B116, .5), notes: "5:.5 5:.5 6:.5 5:.5 5:.5 3:.5 5:.5 1':1", lyr: 'So it sees al-most all a-round' } },
  { id: 'L06', emo: 'playful', who: 'crumb', text: 'Can I sneak up on it?', em: ['sneak'],
    tune: { mode: 'half-sing', at: 12.0, notes: '5:.5 5:.5 6:.5 5:.5 5:.5 6:1' } },
  { id: 'L07', emo: 'playful', who: 'loupe', text: 'Nope!', catch: true, tune: { ...CATCH_TUNE.nope, at: hb(P_NOPE, B132, .5) } },
  { id: 'L08', emo: 'excited', who: 'loupe', text: 'It can even fly backwards!', em: ['fly', 'backwards'],
    tune: { mode: 'sing-talk', at: hb(P_NOPE, B132, 2.5), notes: "5:.5 5:.5 6:.5 5:.5 6:.5 1':.5 6:.5", lyr: 'It can e-ven fly back-wards' } },
  { id: 'L09', emo: 'surprised', who: 'loupe', text: 'Each eye has thousands of tiny eyes!', em: ['thousands', 'tiny'],
    tune: { mode: 'sing-talk', at: hb(P_EYES, B108, .5), notes: "5:.5 5:.5 6:.5 5:.5 5:.5 3:.5 5:.5 6:.5 5:.5", lyr: 'Each eye has thou-sands of ti-ny eyes' } },
  { id: 'L10', emo: 'excited', who: 'crumb', t: 22.0, dur: 1.25, text: 'Hi there, everybody!', em: ['everybody'],
    was: 'Hi, everybody!', why: 'tấm phụ đề 2 từ là quá ngắn ("everybody" không phải thán từ); "Hi there," vẫn là lời chào vui của Crumb' },
  { id: 'L17', emo: 'happy', who: 'loupe', text: 'Big eyes, tiny eyes, flying backwards!', em: ['big', 'eyes', 'tiny', 'backwards'], tune: { ...CHORUS, at: hb(P_CH1, B124, 4) }, pace: .922,
    was: '(không có)', why: 'điệp khúc mới gom ba bí mật (chuẩn 11/2026b): trẻ đọc theo được, nhạc cụ chơi giai điệu dưới câu; lần 1 khi hàng nghìn Crumb tí hon nhảy theo trong mắt kép. Tốc độ .83: ở .765 câu dài 3,48 s (quá 3,4 s của điệp khúc)',
    off: 'cảnh đặc trưng: kính phình ra phủ cả khung (máy ở trong mắt kép), Miss Loupe đứng ngoài khung; cô trở lại khi kính lùi ra ở "That\'s a lot of Crumbs!"' },
  { id: 'L11', emo: 'playful', who: 'loupe', text: "That's a lot of Crumbs!", em: ['lot', 'crumbs'],
    tune: { mode: 'half-sing', at: hb(P_CH1, B124, 11), notes: "3:.5 5:.5 5:.5 6:.5 1':1", lyr: "That's a lot of Crumbs" } },
  { id: 'L12', emo: 'proud', who: 'albie', t: 30.4, dur: 2.297, text: 'Six legs? In you go!', em: ['legs'], catch: true },
  { id: 'L13', emo: 'curious', who: 'crumb', t: 33.95, dur: 1.478, text: 'Can I hold the lens now?', em: ['hold'] },
  { id: 'L14', emo: 'playful', who: 'loupe', t: 35.65, dur: 1.3, text: 'Not yet, Crumb!', em: ['yet'],
    was: 'Not yet!', why: 'tấm phụ đề 2 từ là quá ngắn; gọi tên Crumb cho rõ ai được trả lời (như SHORT-004)' },
  { id: 'L15', emo: 'playful', emo_k: .6, who: 'crumb', t: 39.85, dur: 1.172, text: 'One, two, three, boo!', em: ['three'] },
  { id: 'L18', emo: 'happy', who: 'loupe', text: 'Big eyes, tiny eyes, flying backwards!', em: ['big', 'eyes', 'tiny', 'backwards'], tune: { ...CHORUS, at: hb(P_CH2, B124, 4) }, pace: .922,
    was: '(không có)', why: 'điệp khúc lần 2 trong 6 s cuối, ngay trước câu hỏi kết (chuẩn 11/2026b): ba sticker bí mật bật lên trên trời theo ba cụm từ' },
  { id: 'L16', emo: 'happy', who: 'loupe', text: "Can YOU see who's behind me?", say: "Can you see who's behind me?", em: ['you', 'behind'], cta: true, pace: .88,
    tune: { mode: 'half-sing', at: hb(P_CH2, B124, 11), notes: "5:.5 6:.5 5:.5 6:.5 5:.5 6:.5 2':1", lyr: "Can YOU see who's be-hind me" },
    was: "Can YOU see who's behind me? (tốc độ .9)", why: 'câu hỏi kết cho trẻ trả lời to ("Crumb!"): tốc độ .792 (ở .765 câu dài 2,12 s, quá 2 s; ở .846 dài 1,64 s nhưng 4,5 âm tiết/s); chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường' },
], { durs: DURS });
export const SECRET = { kw: ['eyes', 'around', 'backwards', 'thousands', 'tiny', 'behind'] };   // từ khoá của bí mật: phụ đề nhấn, CTA nhắc lại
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
// mốc theo lời thật: Albie "đớp" đúng chữ "go!"; ba cụm của điệp khúc (big eyes · tiny eyes · flying backwards)
HIT.gulp = +(wordAt('L12', 4) + .08).toFixed(3); HIT.mini = +(HIT.gulp + .15).toFixed(3); HIT.plunge = [+(HIT.gulp - .45).toFixed(3), HIT.gulp];
export const CH_WORDS = id => [0, 2, 4].map(w => +wordAt(id, w).toFixed(3));    // đầu ba cụm từ (big, tiny, flying)
HIT.ch1 = [L('L17').t, +(L('L17').t + L('L17').dur + .15).toFixed(3)];
HIT.ch2 = [L('L18').t, +(L('L18').t + L('L18').dur + .15).toFixed(3)];
HIT.wave = [L('L10').t, HIT.ch1[0]];                           // nghìn Crumb vẫy tay khi Crumb chào

// 6 nhịp kể chuyện (Task.md mục C): hook ≤ 3 s
export const BEATS = [
  { id: 'hook', t0: 0, t1: HIT.titleOut[0], what: 'Crumb rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?"' },
  { id: 'setup', t0: HIT.titleOut[0], t1: L('L04').t, what: 'Ba ô sticker trống; Miss Loupe giơ kính, logo lao vào kính; "Let\'s zoom in!": kính lớn soi đầu Zip' },
  { id: 'discovery', t0: L('L04').t, t1: HIT.flip[1], what: 'Hai vòm mắt chiếm gần hết đầu, Crumb đi một vòng mà con ngươi theo mãi · "Can I sneak up on it?" "Nope!": Zip bay lùi, đứng yên giữa trời · kính đẩy vào mắt kép phủ cả khung: hàng nghìn ô, mỗi ô một Crumb tí hon, điệp khúc 1 · sổ: "Six legs? In you go!"' },
  { id: 'surprise', t0: HIT.flip[1], t1: L('L18').t, what: 'Gag: "Can I hold the lens now?" "Not yet, Crumb!"; Crumb rón rén tới cỏ nến, Zip bay lùi ra khung phải; "One, two, three, boo!" vào chỗ trống, Zip vào lại từ khung trái, đuôi chạm Crumb: giật bắn' },
  { id: 'payoff', t0: L('L18').t, t1: L('L16').t, what: 'Điệp khúc lần 2: ba sticker bí mật bật lên trên trời theo ba cụm từ, Crumb nhảy theo, Zip bay lùi một vòng ở "flying backwards" (nhạc cụ chơi giai điệu)' },
  { id: 'cta', t0: L('L16').t, t1: DUR, what: '"Can YOU see who\'s behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại; vòng lặp' },
];
// cú máy / thay đổi hình có mục đích, mỗi 2–4 s (Task.md mục B); qa_musical.py so với thay đổi đo được
export const SHOTS = [
  { t: 0, kind: 'trung, bờ ao; máy đặt cao, chữ móc ở trời; Crumb rón rén sau lưng Miss Loupe, Zip đậu trên vành kính', why: 'hành động ở khung 0' },
  { t: HIT.zipUp[0], kind: 'rung máy: Zip vụt lên, Crumb giật mình ngã ngồi', why: 'phản ứng bằng hành động' },
  { t: HIT.titleOut[0], kind: 'máy hạ về bố cục thường, Miss Loupe quay lại; ba ô sticker trống', why: 'bí ẩn chưa giải: sao Zip thấy?' },
  { t: HIT.sting[0], kind: 'máy lao vào mặt kính, logo', why: 'nhận diện kênh ≤ 0,8 s' },
  { t: HIT.sting[1], kind: 'kính lớn r 310, phóng vào đầu Zip trên hòn đá', why: '"Let\'s zoom in!"' },
  { t: HIT.eyesGlow[0], kind: 'phóng sát: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu', why: 'bí mật 1 thấy được' },
  { t: HIT.ring[0], kind: 'kính lùi xa: vòng nhìn loang quanh Zip', why: '"So it sees almost all around!"' },
  { t: HIT.walk[0] + 1.0, kind: 'lia trong kính theo Crumb đi ra sau lưng Zip, con ngươi theo', why: 'bí mật xảy ra thành chuyển động' },
  { t: HIT.snap1, kind: 'chụp, sticker 1 bay lên ô', why: 'lấp ô 1' },
  { t: HIT.sneak[0] + .3, kind: 'lia trong kính theo Crumb rón rén', why: '"Can I sneak up on it?"' },
  { t: HIT.back1[0], kind: 'rung: Crumb vồ, Zip bay lùi vụt đi, chữ NOPE!', why: 'đáp án bật ra sau khoảng lặng' },
  { t: HIT.back2[0], kind: 'kính lùi theo Zip bay tới, bay lùi', why: '"It can even fly backwards!"' },
  { t: HIT.hover[0] + .3, kind: 'Zip đứng yên giữa trời, Crumb nhảy với', why: 'bay lùi và đứng yên' },
  { t: HIT.snap2, kind: 'chụp, sticker 2 bay lên ô', why: 'lấp ô 2' },
  { t: HIT.dive[0] + .2, kind: 'kính đẩy vào vòm mắt, phình ra phủ cả khung: tổ ong', why: 'bí mật 3, cảnh đặc trưng' },
  { t: HIT.crumbUp[0], kind: 'Crumb ló vào từ mép dưới, mỗi ô hiện một Crumb tí hon', why: 'khoảnh khắc wow' },
  { t: HIT.ch1[0] + .3, kind: 'điệp khúc 1: nghìn Crumb nhảy theo ba cụm từ, ô sticker sáng theo; máy nhích vào mỗi cụm', why: 'trẻ đọc theo' },
  { t: HIT.out[0], kind: 'kính lùi ra về hòn đá, Miss Loupe cười', why: '"That\'s a lot of Crumbs!"' },
  { t: HIT.zoomIn[0], kind: 'chụp → match cut qua sticker → trang sổ', why: 'chuyển cảnh kính → sổ có chuyển động nối' },
  { t: HIT.plunge[0], kind: 'Albie đếm chân Zip bay quanh; đẩy nhẹ: Zip lao vào trang đúng "go!"', why: 'câu cửa miệng có hành động' },
  { t: HIT.flip[0], kind: 'lật trang về bờ ao', why: 'mở gag' },
  { t: HIT.lensUp[0], kind: 'Miss Loupe giơ kính lên cao, Crumb với', why: '"Can I hold the lens now?" "Not yet, Crumb!"' },
  { t: HIT.tiptoe[0], kind: 'máy lia theo Crumb rón rén tới cỏ nến', why: 'gag lặp lại móc' },
  { t: HIT.zipOut[0] + .2, kind: 'Zip bay lùi vụt ra khung phải', why: 'gài cho "boo!"' },
  { t: HIT.boo, kind: 'rung: "boo!" vào chỗ trống, Zip vào lại từ khung trái, chữ BOO!', why: 'bất ngờ' },
  { t: HIT.ch2[0] + .2, kind: 'lùi ra, ngẩng lên: ba sticker bật lên trên trời theo từng cụm, Zip bay lùi một vòng', why: 'điệp khúc lần 2' },
  { t: L('L16').t + .1, kind: 'máy lia theo Crumb chạy về sau lưng Miss Loupe; chữ móc trở lại', why: 'CTA và vòng lặp liền' },
];

// 10 khung cho storyboard
export const BOARD = [
  { t: 0.3, shot: '1', frame: 'Medium · loop frame', dur: '1.1 s', line: '♪ Could you see behind your head?' },
  { t: 2.4, shot: '3', frame: 'Medium · Zip saw Crumb', dur: '1.1 s', line: '♪ Hey! How did it see me?' },
  { t: 3.9, shot: '4', frame: 'Logo in the lens', dur: '0.8 s', line: '(BIG SECRETS of tiny bugs)' },
  { t: 9.9, shot: '8', frame: 'Big lens · eyes all around', dur: '1.3 s', line: '♪ So it sees almost all around!' },
  { t: 14.3, shot: '11', frame: 'Big lens · Nope! backwards', dur: '1.4 s', line: '♪ Can I sneak up on it? Nope!' },
  { t: 17.0, shot: '13', frame: 'Big lens · hovering', dur: '1.6 s', line: '♪ It can even fly backwards!' },
  { t: 22.4, shot: '16', frame: 'Full frame · 1000s of eyes', dur: '2.0 s', line: 'Hi there, everybody!' },
  { t: 25.2, shot: '17', frame: 'Full frame · the 1000 Crumbs dance (chorus 1)', dur: '2.6 s', line: '♪ Big eyes, tiny eyes, flying backwards!' },
  { t: 32.2, shot: '20', frame: 'Album', dur: '1.2 s', line: 'Six legs? In you go!' },
  { t: 44.3, shot: '26', frame: 'Medium · badges pop (chorus 2)', dur: '2.8 s', line: '♪ Big eyes, tiny eyes, flying backwards!' },
];

// Sự kiện âm thanh, khớp với chuyển động trong film.js (core/render/events.mjs → events.json → mix.py). Bảng cue đầy đủ ở SOUND.md.
// Tiếng nằm dưới lời thì ở dải cao và nhỏ (hoặc dải trầm); mỗi chuyển cảnh một tiếng riêng. run: chuỗi nhịp có chủ đích.
const TIPS = (t0, t1, step) => { const o = []; for (let t = t0; t < t1 - .01; t += step) o.push(+t.toFixed(3)); return o; };
export const STEPS = {
  hook: [0, .4, .8, 1.2],
  walk: TIPS(HIT.walk[0], HIT.walk[1], .4), sneak: TIPS(HIT.sneak[0] + .1, HIT.sneak[1], .45),
  tiptoe: TIPS(HIT.tiptoe[0], HIT.tiptoe[1], .375), home: TIPS(HIT.home[1] + .1, DUR, .4),
};
const CH1W = CH_WORDS('L17'), CH2W = CH_WORDS('L18');
export const EV = [
  // móc
  { t: 0, type: 'titlepop' },
  ...HIT.words.map((t, i) => ({ t, type: 'wordpop', n: i })),
  ...STEPS.hook.map((t, i) => ({ t, type: 'tiptoe', n: i, pan: -.3, run: 'tiphook' })),
  { t: HIT.peek, type: 'peek', pan: .1 },
  { t: HIT.zipUp[0], type: 'zip', d: .5, up: 1, pan: .1 },
  { t: HIT.startle, type: 'startle', pan: -.3 },
  { t: HIT.sit, type: 'bump', pan: -.3 },
  { t: HIT.turn[0], type: 'turn', pan: .1 },
  { t: HIT.titleOut[0], type: 'swish', d: .35, v: .14, lo: 1400, hi: 4800, up: false, pan: 0 },   // máy hạ về bố cục thường
  { t: HIT.slots, type: 'slots' },
  // logo
  { t: HIT.sting[0], type: 'zoom' },
  { t: HIT.sting[0] + .25, type: 'logo' },
  { t: HIT.sting[1] - .12, type: 'stingout' },                // máy xuyên qua mặt kính thành kính lớn
  // bí mật 1
  { t: HIT.eyesGlow[0] + .3, type: 'shine', pan: .2 },
  { t: HIT.seam[0], type: 'sparkle', pan: .2 },
  { t: HIT.ring[0], type: 'ring', d: HIT.ring[1] - HIT.ring[0] },
  ...STEPS.walk.map((t, i) => ({ t, type: 'tiptoe', n: i, pan: Math.sin(i * .9) * .5, v: .7, run: 'tipwalk' })),
  ...HIT.peeks.map((t, i) => ({ t, type: 'peek', n: i, pan: .2, run: 'peeks' })),
  { t: HIT.caught, type: 'giggle', pan: .1 },
  { t: HIT.snap1, type: 'snap' },
  { t: HIT.fly1[0], type: 'swipe', d: HIT.fly1[1] - HIT.fly1[0], lo: 1800, hi: 7000, pan: -.4 },
  { t: HIT.stamp1, type: 'slotstamp', n: 0, pan: -.3 },
  // bí mật 2
  ...STEPS.sneak.map((t, i) => ({ t, type: 'tiptoe', n: i, pan: -.3, v: .55, run: 'tipsneak' })),
  { t: HIT.hush[0], type: 'hush', d: HIT.hush[1] - HIT.hush[0] },
  { t: HIT.pounce, type: 'jump', pan: -.2 },
  { t: HIT.back1[0] + .02, type: 'rewind', d: .45, v: .5, pan: .4 },                     // dưới "Nope!": nhỏ
  { t: HIT.flop, type: 'flop', v: .6, pan: -.1 },
  { t: HIT.fwd[0], type: 'zip', d: .4, up: 1, pan: -.2 },
  { t: HIT.back2[0], type: 'rewind', d: .4, v: .8, pan: .3 },
  { t: HIT.hover[0], type: 'hover', d: HIT.hover[1] - HIT.hover[0], pan: .1 },
  { t: HIT.reach, type: 'hop', pan: 0 },
  { t: HIT.snap2, type: 'snap' },
  { t: HIT.fly2[0], type: 'swipe', d: HIT.fly2[1] - HIT.fly2[0], lo: 1800, hi: 7000, pan: 0 },
  { t: HIT.stamp2, type: 'slotstamp', n: 1, pan: 0 },
  // bí mật 3: vào mắt kép; "1000s!"; Crumb ló vào; hình phản chiếu; vẫy tay; điệp khúc 1 (nghìn Crumb nhảy theo cụm từ); lè lưỡi; kính lùi ra
  { t: HIT.dive[0], type: 'dive', d: HIT.dive[1] - HIT.dive[0] },
  { t: HIT.grid[0], type: 'facets', d: HIT.grid[1] - HIT.grid[0] },
  { t: HIT.k1000[0], type: 'pop', pan: .3 },
  { t: HIT.crumbUp[0], type: 'popup', pan: -.4 },
  { t: HIT.refl[0], type: 'reflect', d: HIT.refl[1] - HIT.refl[0] },
  { t: HIT.wave[0] + .55, type: 'wave', d: 1.0 },
  { t: L('L17').t + .05, type: 'chorus', pan: 0 },
  ...CH1W.map((t, i) => ({ t, type: 'dance', n: i, run: 'dance1', pan: [-.3, .3, 0][i] })),
  { t: HIT.tongue[0], type: 'raspberry', pan: -.2 },
  { t: HIT.out[0], type: 'zoomback', d: HIT.out[1] - HIT.out[0] },
  { t: HIT.laugh[0], type: 'giggle', pan: .1 },
  { t: HIT.snap3, type: 'snap' },
  { t: HIT.zoomIn[0], type: 'zoomin', d: HIT.zoomIn[1] - HIT.zoomIn[0] },
  { t: HIT.zoomOut[0], type: 'zoomout', d: HIT.zoomOut[1] - HIT.zoomOut[0] },
  { t: HIT.zoomOut[1], type: 'page' },
  { t: HIT.stamp3, type: 'stamp' }, { t: HIT.stamp3 + .02, type: 'ding', m: 87 },
  // sổ
  { t: HIT.slotsDown[0], type: 'swipe', d: .4, lo: 1500, hi: 6000, pan: 0 },
  { t: HIT.slotsDown[1], type: 'slotstamp', n: 2, pan: -.2 },
  { t: HIT.zipIn[0], type: 'rewind', d: .5, v: .7, pan: .6 },
  ...HIT.counts.map((t, i) => ({ t, type: 'count', n: i, run: 'albiecount', pan: .1 })),
  { t: HIT.plunge[0], type: 'jump', pan: .2 },
  { t: HIT.gulp, type: 'gulp', pan: -.2 },
  { t: HIT.mini, type: 'pops', n: 3, step: .06, m: 91, v: .35 },
  { t: HIT.flip[0], type: 'flip', d: HIT.flip[1] - HIT.flip[0] },
  // gag
  { t: HIT.lensUp[0], type: 'swish', d: .35, v: .25, lo: 900, hi: 4000, up: true },
  { t: HIT.rollo[0], type: 'roll', d: HIT.rollo[1] - HIT.rollo[0], pan: .4 },   // trứng phục sinh: Rollo lăn trên bờ xa
  { t: HIT.pout[0], type: 'deflate', pan: -.2 },
  { t: HIT.notice, type: 'ding', m: 96, v: .3, pan: -.1 },
  ...STEPS.tiptoe.map((t, i) => ({ t, type: 'tiptoe', n: i, pan: -.1 + i * .08, v: .8, run: 'tipgag' })),
  { t: HIT.zipOut[0], type: 'rewind', d: .5, pan: .8 },
  { t: HIT.puzzled[0], type: 'huh', pan: .2 },
  { t: HIT.zipBack[0], type: 'rewind', d: .45, v: .8, pan: -.8 },
  { t: HIT.tap, type: 'tap', pan: .1 },
  { t: HIT.jump, type: 'boing', pan: .2 },
  { t: HIT.fall, type: 'bump', pan: .2 },
  { t: HIT.giggle[0], type: 'giggle', pan: .1 },
  // điệp khúc 2: một sticker bật lên ở đầu mỗi cụm từ; Zip bay lùi một vòng ở "flying backwards"
  { t: L('L18').t + .27, type: 'chorus', pan: 0 },
  ...CH2W.map((t, i) => ({ t, type: 'badgepop', n: i, pan: [-.4, .4, 0][i] })),
  // câu hỏi kết; Crumb chạy về sau lưng Miss Loupe; Zip đáp lên vành kính; chữ móc trở lại; Crumb lại rón rén
  { t: HIT.home[0], type: 'scurry', d: 1.6, pan: -.3 },
  ...STEPS.home.map((t, i) => ({ t, type: 'tiptoe', n: i, pan: -.3, v: .7, run: 'tiphome' })),
  { t: HIT.land[0], type: 'zip', d: .45, up: 1, pan: .1 },
  { t: HIT.land[1], type: 'land', pan: .1 },
  { t: HIT.recall, type: 'recall' },
];
export const SONG_JSON = resolveSong(SONG, DUR);              // tools/lines.mjs ghi vào timeline.json (groove.py song mode, qa)
