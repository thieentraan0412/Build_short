// SHORT-002 · This Butterfly Tastes With Its Feet! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: khung cuối = khung đầu.
// (23/11/2026, chuẩn 11/2026b theo SHORT-016, QUALITY.md §8) nhân vật v2 + mặt luôn vui; chữ móc ở giữa phía trên (hookStack), máy đặt cao
// trong 3 s đầu để mặt Flutter đứng dưới chữ; kính lớn (r ≥ 300 px trên khung) lia qua ba bàn chân khi điểm nếm sáng lần lượt, ghi độ phóng /
// lia trong kính (loupe … { mag, pan }); điệp khúc 1 trong kính (tia "ngọt" chạy lên, vòi duỗi ra); trang sổ có máy riêng: Albie đếm chân,
// Flutter đậu lên trang giấy, Miss Loupe trượt vào soi kính vào chân Flutter (điệp khúc 2, vòi lại duỗi ra) và hỏi câu kết.
import { LOOK } from '/_shared/characters/look.js';
import { C, REC, circle, ell, rrect, poly, ground, popText, subFont, clamp, lerp, seg, back, eo, TAU } from '/_shared/kit.js';
import { BY } from '/_shared/characters/cast/index.js';
import { star } from '/_shared/characters/face.js';
import { makeTalk, blinkAt, flutterWave, ex, rigPt, look, toScreen, loupe, zoomIn, ARM, flutterAt, albieAt, albiePageTip, badge, shadow, subtitle,
  hookTitle, hookStack, stickerMatchCut, snapFlash, SAFE, BF_FEET } from '/_shared/episode.js';
import { cloud, sun, flower, gingham, watermelon, drop } from './props.js';
import { LINES, CARDS, DUR, HIT } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';
LOOK.v = 2;
LOOK.cheer = true;   // (11/2026) mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const line = id => LINES.find(l => l.id === id);
// (19/11/2026) không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };

/* ================= PICNIC: miếng dưa hấu trên khăn ca-rô (một cảnh liền, máy quay theo keyframe) ================= */
const MEL = { x: 520, y: 960, R: 380 };                          // tâm mặt cắt miếng dưa
const BFX = 500, BFY = MEL.y, BFK = 175, BFYAW = 1.25;           // Flutter đứng trên mặt cắt
const bp = p => rigPt(BFX, BFY, BFK, BFYAW, 0, p);
const FOOT0 = bp([-.3, 0, .44]), HEADP = bp([0, -.6, .7]);
const FEET3 = [BF_FEET[0], BF_FEET[1], BF_FEET[2]].map(bp);     // ba bàn chân phía gần: điểm nếm sáng lần lượt (kính lia theo)
// đường đi của "tia ngọt": bàn chân → gối → hông → ngực → đầu (toạ độ rig của Flutter)
const SIG = [[-.3, 0, .44], [-.27, -.5, .34], [-.08, -.56, .24], [0, -.66, .14], [0, -.72, .5], [0, -.6, .7]].map(bp);
function sigPos(s) {
  const L = []; let tot = 0; for (let i = 1; i < SIG.length; i++) { const d = Math.hypot(SIG[i][0] - SIG[i - 1][0], SIG[i][1] - SIG[i - 1][1]); L.push(d); tot += d; }
  let d = clamp(s) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = clamp(d / L[i]); return [lerp(SIG[i][0], SIG[i + 1][0], k), lerp(SIG[i][1], SIG[i + 1][1], k)]; } d -= L[i]; }
}
const STAND = { x: 846, y: 880, r: 200 };                         // chỗ Miss Loupe đứng ở nhịp "ồ"
// nhịp móc 0–3 s (HOOK.md): peek = cúi nhìn cái vòi, huhEnd = hết cái nhìn "hả?" ra người xem, twinkle = đốm sáng gợi ý ở bàn chân
const HOOK = { peek: 1.45, huhEnd: 2.95, twinkle: 2.3, tip: [0, -.25, .95], camLook: [-.12, .02] };
const LR = 275;                                                   // (11/2026b) kính lớn: r 275 cảnh × máy 1,1 ≈ 300 px trên khung (QUALITY.md §5)
// (11/2026b) máy quay: 3 s đầu đặt cao (cy 680) để mặt Flutter ở dưới chữ móc; cảnh kính đặt thấp (cy ≈ 1240) để kính lớn ở nửa trên,
// mặt Miss Loupe (dưới kính) đứng trên 1250 px, không bị phụ đề che; máy trôi chậm suốt cảnh kính
const LCAM = [[3.25, [548, 1190, 1.04]], [HIT.zoom + .5, [560, 1238, 1.1]], [HIT.sweet, [520, 1226, 1.13]], [HIT.sigA + .2, [536, 1236, 1.1]], [HIT.lensOut, [586, 1196, 1.08]]];
const CAMK = K([[-1, [575, 680, 1.9]], [HIT.sproing - .12, [575, 680, 1.9]], [HIT.sproing + .2, [630, 700, 2.3]], [HIT.pull, [636, 694, 2.35]], ...LCAM,
  [HIT.wow, [STAND.x - 20, 1150, 1.3]], [HIT.aim[0], [STAND.x - 20, 1150, 1.3]], [HIT.aim[1], [640, 1000, 1.25]], [15, [640, 1000, 1.25]]]);
function cam(t) { const [cx, cy, z] = CAMK(t); return { cx, cy, z }; }
// vòi bật ra như lò xo: duỗi hẳn, rồi nảy co–duỗi nhỏ dần (0..1, 1 = duỗi thẳng)
function sproingTongue(t) {
  const u = t - (HIT.sproing - .07);
  if (u <= 0) return 0;
  const s = u < .12 ? eo(u / .12) : 1 - .3 * Math.abs(Math.sin((u - .12) * 15)) * Math.exp(-(u - .12) * 3.2);
  return s * (1 - ss(seg(t, HIT.curl, HIT.curl + .5)));
}
// (11/2026b) điểm nếm sáng theo từng bàn chân (lv: 6 mức 0..1, thứ tự BF_FEET): ba chân phía gần sáng lần lượt theo lời
const glowFeet = lv => r => {
  BF_FEET.forEach((f, i) => {
    const g = lv[i]; if (g <= .02) return;
    const sd = i < 3 ? -1 : 1;
    for (let k = 0; k < 3; k++) {
      const q = r.P([f[0] + sd * .02, -.015, f[2] + .03 + k * .045]);
      r.flat(q[2] + .003, cc => { cc.fillStyle = 'rgba(183,240,74,.42)'; cc.beginPath(); cc.arc(q[0], q[1], .026 + .02 * g, 0, TAU); cc.fill(); cc.fillStyle = C.lemon; cc.beginPath(); cc.arc(q[0], q[1], .016 * g, 0, TAU); cc.fill(); });
    }
  });
};
function spotGlow(t) {
  const off = 1 - seg(t, HIT.lensOut - .5, HIT.lensOut);
  const near = HIT.spots.map(s => ss(seg(t, s - .08, s + .22)) * off);
  const far = ss(seg(t, HIT.sweet, HIT.sweet + .4)) * off;
  const tapG = ss(seg(t, HIT.tap, HIT.tap + .3)) * .5 * (1 - seg(t, HIT.spots[0], HIT.spots[0] + .2));
  return [Math.max(near[0], tapG, far), Math.max(near[1], far), Math.max(near[2], far), far, far, far];
}

function flutterPicnic(c, t, detail) {
  const p = ss(seg(t, -.75, HIT.stomp)), landed = t >= HIT.stomp;
  const x = BFX + (landed ? 0 : Math.sin(t * 5) * 30 * (1 - p)), y = BFY - 260 * (1 - p) + (landed ? 0 : Math.sin(t * 7) * 18 * (1 - p));
  const beta = landed ? .2 + .14 * Math.sin(t * 2.4) + .5 * Math.exp(-(t - HIT.stomp) * 6) : .25 + flutterWave(t + .078) * 1.05;
  const tongue = Math.max(t > HIT.sproing - .1 && t < HIT.curl + .6 ? sproingTongue(t) : 0, ss(seg(t, HIT.straw, HIT.straw + .8)));
  const lift = ss(seg(t, 3.7, 4.3)) * (1 - ss(seg(t, HIT.tap - .14, HIT.tap)));      // chân trước nhấc lên rồi dậm xuống (trong kính)
  // móc: giật mình tròn mắt khi vòi bung → cúi nhìn cái vòi của mình → vòi cuộn lại, quay ra nhìn người xem "hả?"
  let name = t > HIT.sip ? 'laugh' : t > HIT.sweet && t < HIT.sigA ? 'excited' : t > HIT.sigA && t < HIT.straw ? 'surprised' : 'happy', lk = t > 8.5 ? [.55, .5] : [.3, .1];
  if (t > HIT.spots[0] - .2 && t < HIT.sweet) { name = 'curious'; lk = [.45, .95]; }   // nhìn xuống chân mình đang sáng
  if (t > HIT.sproing - .05 && t < HOOK.peek) name = 'surprised';
  else if (t >= HOOK.peek && t < HIT.curl) { name = 'curious'; lk = [.6, .9]; }
  else if (t >= HIT.curl && t < HOOK.huhEnd) { name = 'confused'; lk = HOOK.camLook; }
  if (t < HIT.stomp + .15) { name = 'excited'; lk = [.35, .8]; }   // khung đầu (và trong đốm mắt cuối phim): phấn khích, nhìn xuống miếng dưa sắp dậm
  const E = ex(BY.flutter, name, { look: lk });
  if (name === 'excited') E.eye = { ...E.eye, scale: 1.3 };
  if (name === 'surprised') E.eye = { ...E.eye, scale: lerp(1, 1.45, back(seg(t, HIT.sproing - .05, HIT.sproing + .2), 3)), pupil: .3 };
  if (t > HIT.sproing - .05 && t < HIT.sproing + .4) {           // vệt "bung" phẳng sau đầu vòi
    const q = seg(t, HIT.sproing - .05, HIT.sproing + .4), tip = bp(HOOK.tip), R = BFK * .36 * eo(Math.min(1, q * 2.4)) * (1 - q * q);
    const pts = []; for (let i = 0; i < 16; i++) { const a = .2 + i * Math.PI / 8, rr = i % 2 ? R * .5 : R; pts.push([tip[0] + Math.cos(a) * rr, tip[1] + Math.sin(a) * rr]); }
    poly(c, pts, C.lemon);
  }
  flutterAt(c, x, y, BFK, {
    beta, lift: landed ? 0 : .3 * (1 - p), tongue, detail, rot: landed ? 0 : -.1,
    legsUp: [[-.3, -.34 * lift, .44 + .12 * lift], 0, 0, 0, 0, 0],
    E, extra: detail ? glowFeet(spotGlow(t)) : null,
  });
  if (t > HOOK.twinkle && t < HOOK.twinkle + .5) {               // gợi ý: hai đốm sao nháy ở bàn chân (chưa giải thích, kính sẽ soi vào đây)
    const q = seg(t, HOOK.twinkle, HOOK.twinkle + .5);
    [[FOOT0, -30], [bp([.3, 0, .44]), 34]].forEach(([f, dx], i) => star(c, f[0] + dx, f[1] - 24 - 34 * eo(q), 19 * Math.sin(Math.PI * clamp(q * 1.1 - i * .1)), C.lemon));
  }
  if (t >= HIT.stomp && t < HIT.stomp + .6) {                    // nước dưa bắn khi dậm chân
    const q = seg(t, HIT.stomp, HIT.stomp + .6);
    for (let i = 0; i < 7; i++) { const a = -Math.PI + .3 + i * .42, d = 40 + 120 * eo(q); circle(c, FOOT0[0] - 40 + Math.cos(a) * d, BFY - 6 + Math.sin(a) * d * .7 + 160 * q * q, 9 * (1 - q), C.berry); }
  }
  if (t > HIT.sproing - .05 && t < HIT.sproing + .45) {           // nét hành động khi vòi tự bung ra
    const q = seg(t, HIT.sproing - .05, HIT.sproing + .45), tip = bp(HOOK.tip);
    c.strokeStyle = C.ink; c.lineCap = 'round'; c.lineWidth = 7 * (1 - q);
    for (const a of [-.9, -.35, .2, .75, 1.3]) { c.beginPath(); c.moveTo(tip[0] + Math.cos(a) * (40 + 30 * q), tip[1] + Math.sin(a) * (40 + 30 * q)); c.lineTo(tip[0] + Math.cos(a) * (62 + 36 * q), tip[1] + Math.sin(a) * (62 + 36 * q)); c.stroke(); }
  }
  const juice = ss(seg(t, HIT.sweet - .5, HIT.sweet)) * (1 - seg(t, HIT.lensOut - .6, HIT.lensOut));
  if (detail && juice > 0) for (let i = 0; i < 10; i++) {          // giọt nước dưa dâng lên chân (chỉ trong kính)
    const ph = ((t * .8 + i * .1) % 1), fx = FOOT0[0] - 40 + (i * 29) % 86, fy = FOOT0[1] + 24 - ph * 26;
    drop(c, fx, fy, 4.6 * (1 - ph * .5) * juice, C.berry);
  }
  if (detail && t > HIT.sigA - .05 && t < HIT.sigB + .3) {         // tia "ngọt!" chạy từ chân lên miệng (chỉ trong kính)
    const s = ss(seg(t, HIT.sigA, HIT.sigB));
    for (let k = 5; k >= 0; k--) { const q = sigPos(s - k * .045); if (s - k * .045 < 0) continue; circle(c, q[0], q[1], (7 - k) * .9 + 2, k ? 'rgba(183,240,74,.55)' : C.lemon); }
    if (t > HIT.sigB) { const b = seg(t, HIT.sigB, HIT.sigB + .3); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; star(c, HEADP[0] + Math.cos(a) * 26 * eo(b), HEADP[1] + Math.sin(a) * 26 * eo(b), 7 * (1 - b), C.lemon); } }
  }
}
function picnicWorld(c, t, detail) {
  ground(c, C.sky);
  sun(c, 905, 225, 62, t * .3); cloud(c, 150 + 6 * Math.sin(t * .4), 610, 110); cloud(c, 1000 - 5 * Math.sin(t * .35), 660, 80);
  for (let i = 0; i < 9; i++) ell(c, -60 + i * 160, 950 + (i % 2) * 18, 120, 90, 0, i % 2 ? C.leaf : C.leafD);   // hàng cây bụi phía sau
  gingham(c, -600, 1000, 1700, 2600, 96);
  flower(c, 990, 1080 + 4 * Math.sin(t * 2), 34, C.berry, C.cream); flower(c, 90, 1120, 28, C.grape, C.lemon);
  shadow(c, MEL.x, MEL.y + MEL.R * .98, MEL.R * .92, .2);
  watermelon(c, MEL.x, MEL.y, MEL.R);
  flutterPicnic(c, t, detail);
}
// Miss Loupe trong cảnh picnic (toạ độ cảnh); trả về tâm / bán kính kính, độ phóng và điểm của cảnh nằm giữa kính
function lensState(t) {
  const enter = K([[HIT.lensIn, [1300, 1250, 200]], [3.4, [FOOT0[0] + 10, FOOT0[1] + 40, LR]]])(t);
  let x = enter[0], y = enter[1], r = enter[2];
  // (11/2026b) lia qua ba bàn chân theo điểm nếm sáng, rồi về bàn chân trước khi nước dưa "SWEET!"
  const sp0 = HIT.spots, fpos = K([[sp0[0] - .35, FEET3[0]], [sp0[1], FEET3[1]], [sp0[2] + .1, FEET3[2]], [HIT.sweet - .45, FEET3[2]], [HIT.sweet, FEET3[0]]])(t);
  const sp = sigPos(ss(seg(t, HIT.sigA, HIT.sigB)));
  const follow = ss(seg(t, HIT.sigA - .1, HIT.sigA + .3)), head = ss(seg(t, HIT.sigB - .2, HIT.sigB + .2)), out = ss(seg(t, HIT.lensOut, HIT.lensOut + .6));
  x += fpos[0] - FEET3[0][0];
  x = lerp(x, sp[0] + 10, follow); y = lerp(y, sp[1] + 34, follow);
  x = lerp(x, HEADP[0] + 30, head); y = lerp(y, HEADP[1] + 60, head);
  x = lerp(x, STAND.x, out); y = lerp(y, STAND.y, out); r = lerp(r, STAND.r, out);
  const aim = ss(seg(t, HIT.aim[0], HIT.aim[1])); x = lerp(x, AIM.x, aim); y = lerp(y, AIM.y, aim); r = lerp(r, AIM.r, aim);   // giơ kính về phía Flutter để "chụp"
  let fx = fpos[0] + 6, fy = fpos[1] - 6;
  fx = lerp(fx, sp[0], follow); fy = lerp(fy, sp[1], follow); fx = lerp(fx, HEADP[0] + 26, head); fy = lerp(fy, HEADP[1] + 40, head);
  const m = ss(seg(t, HIT.zoom, HIT.zoom + .5)) * (1 - out);
  const magIn = K([[HIT.zoom + .5, [3.2]], [HIT.sweet - .1, [3.2]], [HIT.sweet + .3, [3.9]], [HIT.sigA, [3.9]], [HIT.sigA + .4, [3.1]]])(t)[0];
  const mag = lerp(1.4, magIn, m);
  return { x, y, r, m, mag, fx, fy, out };
}
const AIM = { x: 610, y: 820, r: 190 };                          // chỗ kính lúc "chụp" Flutter (toạ độ cảnh)
const SHOE = K([[12.2, [0]], [12.4, [1]], [HIT.shoe[0], [0]], [HIT.shoe[0] + .12, [.8]], [HIT.shoe[1], [0]], [14, [0]]]);
function loupePicnic(c, t) {
  if (t < HIT.lensIn) return;
  const L = lensState(t), wow = t >= HIT.wow - .1, talk = talkAt(t);
  let name = t < HIT.zoom ? 'happy' : t < HIT.lensOut ? (talk ? singExpr(t) || 'explaining' : t > HIT.sweet - .1 && t < HIT.sweet + .5 ? 'surprised' : 'happy') : 'happy', look = [-.3, -.5], pose = L.out < .5 ? ARM.peer : {};
  if (wow) {
    const down = t > 12.05 && t < HIT.shrug;
    name = t < 12.05 ? 'surprised' : down ? 'curious' : t < 13.3 ? 'confused' : 'laugh';
    look = down ? [.05, .95] : [0, -.1];
    const lift = SHOE(t)[0];
    pose = { ...(t >= HIT.shrug ? ARM.shrug : {}), footR: [.2, -.17 - .46 * lift, .16 * lift] };
  }
  shadow(c, L.x, STAND.y + 548, 150 * (L.out), .14 * L.out);
  loupe(c, L.x, L.y, L.r, {
    E: ex(BY.loupe, name, { talk, look, blink: name === 'happy' ? blinkAt(t) : 0 }), rot: lerp(-.3, -.04, L.out), pose,
    ...(L.m > .01 && { mag: +L.mag.toFixed(3), pan: +L.fx.toFixed(1) }),                 // (11/2026b) độ phóng và lia trong kính, cho qa_musical.py
    inside: L.m > .01 ? zoomIn(L.x, L.y, L.mag, lerp(L.x, L.fx, L.m), lerp(L.y, L.fy, L.m), () => picnicWorld(c, t, L.m > .3 ? 1 : 0)) : null,
  });
}
function sPicnic(c, t, o = {}) {
  const cm = cam(t);
  look(c, cm, () => { picnicWorld(c, t, 0); if (!o.noLup) loupePicnic(c, t); });
  // chữ móc: hiện đủ ở khung 0, từng dòng nảy có tiếng, ở giữa phía trên (hookStack); thu nhỏ biến mất khi máy kéo xa
  if (!o.noTitle && t < HIT.titleOut[1] + .05) hookTitle(c, TITLE.lines, t, { gone: ss(seg(t, HIT.titleOut[0], HIT.titleOut[1])), cy: TITLE.cy, rot: -.04,
    wob: t > HIT.stomp ? Math.sin((t - HIT.stomp) * 14) * Math.exp(-(t - HIT.stomp) * 5) * .05 : 0 });
  // SWEET! giữ ≥ 2 s (readcheck), ở trên kính
  if (t > HIT.sweet - .05 && t < HIT.sigA + 1.3) popText(c, 'SWEET!', 540, 330, 170, C.berry, C.cream, t, HIT.sweet, { step: .05, sh: 10 });
}

/* ================= SỔ: sticker, Albie đếm chân, Flutter nếm góc trang, Miss Loupe soi kính (điệp khúc 2) ================= */
const AL = { x: 262, y: 1440, k: 240 }, PAGE0 = [.82, -1.35, -.15], PAGE_UP = [.9, -1.75, -.5], BFK2 = 118;
// chữ móc ở giữa phía trên, nhích lên một chút (tâm 640) để không đè mặt Flutter dưới chữ ở khung đầu
const TITLE = hookStack([{ text: 'TASTY', px: 186, fill: C.lemon, shadow: C.night, t0: HIT.words[0] }, { text: 'SOCKS?!', px: 190, fill: C.berry, shadow: C.cream, t0: HIT.words[1] }], 640);
const SLOT = { x: 280, y: 480, r: 140 }, stickerArt = cc => flutterAt(cc, -12, 92, 78, { beta: .3 });
// trang giấy-tay của Albie: chìa ra (PAGE0), đếm chân, giơ cao lên khi Flutter đậu (PAGE_UP)
function albPage(t) {
  const cnt = HIT.counts.reduce((s, h) => s + Math.sin(Math.PI * seg(t, h - .03, h + .2)), 0);
  const up = ss(seg(t, line('L08').t + .1, line('L08').t + .7));
  const p = [lerp(PAGE0[0], PAGE_UP[0], up), lerp(PAGE0[1], PAGE_UP[1], up), lerp(PAGE0[2], PAGE_UP[2], up)];
  return { page: [p[0] + .12 * cnt, p[1] - .35 * cnt, p[2] - .2 * cnt], cnt };
}
function albieHop(t) {
  return .1 * Math.sin(Math.PI * seg(t, HIT.stamp, HIT.stamp + .22)) + .3 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .38)) + .14 * Math.sin(Math.PI * seg(t, HIT.land + .05, HIT.land + .3))
    + .06 * Math.sin(Math.PI * seg(t, line('L08').t + .1, line('L08').t + .5)) + (t > line('L07').t && t < HIT.go ? .05 * Math.abs(Math.sin((t - line('L07').t) * Math.PI * 2)) : 0)
    + .07 * Math.sin(Math.PI * seg(t, HIT.mmm + .05, HIT.mmm + .4));
}
// chỗ Flutter đứng trên đầu trang (toạ độ cảnh của trang sổ)
function pageSpot(t) { const q = rigPt(AL.x, AL.y, AL.k, .32, 0, albiePageTip(albPage(t).page, .74)); return [q[0], q[1] - albieHop(t) * AL.k]; }
// Miss Loupe trong trang sổ: trượt vào từ phải, kính đặt lên chân Flutter (điệp khúc 2), rồi quay ra hỏi câu kết
const LPR = 150;
function lensAlb(t) {
  const s = pageSpot(Math.max(t, line('L08').t + .8)), u = ei(seg(t, HIT.peek[0], HIT.peek[1]));
  const home = [s[0] + 14, s[1] - 30];
  const x = lerp(1300, home[0], u), y = lerp(980, home[1], u) - 14 * Math.sin(Math.PI * u);
  const mag = lerp(1.6, 2.7, ss(seg(t, HIT.glow2 - .2, HIT.glow2 + .3))) + .25 * ss(seg(t, HIT.straw2 - .1, HIT.straw2 + .4));
  const fy = lerp(s[1] - 12, s[1] - 40, ss(seg(t, HIT.straw2 - .2, HIT.straw2 + .3)));   // theo cái vòi duỗi xuống trang
  return { x, y, r: LPR, mag, fx: s[0] + 4, fy, on: t >= HIT.peek[0] };
}
function albCamK(t) {
  const L7 = line('L07'), L8 = line('L08'), L9 = line('L09');
  return K([[HIT.stamp + .2, [540, 960, 1]], [L7.t, [540, 960, 1]], [HIT.go, [480, 1030, 1.1]], [HIT.fly, [500, 1020, 1.08]], [HIT.land + .2, [556, 1000, 1.12]],
    [L8.t + .9, [560, 990, 1.14]], [HIT.peek[0], [560, 990, 1.1]], [HIT.peek[1], [606, 980, 1.02]], [HIT.straw2, [600, 1000, 1.08]], [L9.t, [606, 996, 1.06]],
    [L9.t + .5, [630, 990, 1.12]], [HIT.recall - .25, [630, 990, 1.12]], [HIT.recall + .2, [540, 960, 1]]])(t);
}
function albCam(t) { if (t < HIT.stamp + .2) return { cx: 540, cy: 960, z: 1 }; const [cx, cy, z] = albCamK(t); return { cx, cy, z }; }
function flutterAlb(c, t, detail) {
  if (t < HIT.fly || t >= HIT.takeoff) return;
  const landed = t >= HIT.land, p = ss(seg(t, HIT.fly, HIT.land)), spot = pageSpot(t);
  const x = lerp(1250, spot[0], p) + (landed ? 0 : Math.sin(t * 6) * 40 * (1 - p)), y = lerp(640, spot[1], p) + (landed ? 0 : Math.sin(t * 8) * 30 * (1 - p));
  const glow = ss(seg(t, HIT.glow2, HIT.glow2 + .4));
  const tongue = ss(seg(t, HIT.straw2, HIT.straw2 + .6)) * .78 * (1 - .25 * ss(seg(t, HIT.mmm + .2, HIT.mmm + .6)));
  const name = t > HIT.sipPage + .2 ? 'laugh' : t > HIT.straw2 - .1 ? 'excited' : t > HIT.glow2 - .1 ? 'curious' : 'happy';
  flutterAt(c, x, y, BFK2, { beta: landed ? .2 + .12 * Math.sin(t * 2.6) : .25 + flutterWave(t), lift: landed ? 0 : .3, rot: landed ? 0 : -.12, tongue, detail,
    extra: detail ? glowFeet([glow, glow, glow, glow, glow, glow]) : null, E: ex(BY.flutter, name, { look: name === 'curious' ? [.4, .95] : [.4, .5] }) });
  if (landed && t < HIT.land + .5) { const b = seg(t, HIT.land, HIT.land + .5); for (let i = 0; i < 4; i++) star(c, spot[0] - 30 + i * 22, spot[1] - 4 - 26 * eo(b), 9 * (1 - b), C.lemon); }
}
function albumWorld(c, t, detail) {
  ground(c, C.sky); ell(c, 200, 1760, 900, 420, 0, C.skyL);
  ell(c, 540, 1720, 980, 330, 0, C.leaf); ell(c, 540, 1760, 900, 280, 0, C.leafD);
  const pageOff = ss(seg(t, HIT.recall - .2, HIT.recall + .1));   // trang sổ trượt lên khỏi khung để chữ móc trở lại trên nền trời
  c.save(); c.translate(0, -980 * pageOff);
  rrect(c, 96, 218, 890, 560, 54, C.grape); rrect(c, 84, 200, 890, 560, 54, C.cream);
  const t0 = HIT.stamp;
  circle(c, 280, 480, 142, '#EBDDBC');
  if (t >= HIT.zoomOut[0]) {                                     // sticker nằm sẵn ở chỗ (máy lùi ra từ chính nó), nảy lên ở cú dán, lắc ở "go!"
    const p = t >= t0 ? back(seg(t, t0, t0 + .22), 2.6) : 1, wig = .12 * Math.sin((t - HIT.go) * 26) * Math.exp(-Math.max(0, t - HIT.go) * 5) * (t > HIT.go ? 1 : 0);
    badge(c, SLOT.x, SLOT.y, SLOT.r, C.mint, stickerArt, -.05 + wig, t >= t0 ? lerp(1.2, 1, p) * (1 + .08 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .3))) : 1);
    popText(c, 'Taste', 470, 468, 122, C.berry, null, t, t0 + .1, { align: 'left', step: .02 });
    popText(c, 'with feet', 470, 560, 76, C.ink, null, t, t0 + .2, { align: 'left', step: .012, font: subFont });
    if (t > HIT.go && t < HIT.go + .6) { const b = seg(t, HIT.go, HIT.go + .6); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; star(c, SLOT.x + Math.cos(a) * (150 + 50 * eo(b)), SLOT.y + Math.sin(a) * (150 + 50 * eo(b)), 14 * (1 - b), C.lemon); } }
  }
  c.restore();
  // Albie: đếm chân bằng đầu trang, nảy lên ở "go!"; giật mình vui khi Flutter đậu; giơ trang lên "Not my pages!"
  const talk = talkAt(t, 'albie'), { page } = albPage(t), hop = albieHop(t), landed = t >= HIT.land, L8 = line('L08');
  let E;
  if (!landed) E = ex(BY.albie, t > HIT.go - .05 && t < HIT.go + .5 ? 'laugh' : talk ? 'happy' : 'happy', { talk, look: t < HIT.go ? [.45, -.65] : [.6, -.2], blink: talk ? 0 : blinkAt(t, .4) });
  else if (t < L8.t) E = ex(BY.albie, 'surprised', { look: [.75, .35] });
  else if (talk > 0) E = ex(BY.albie, 'shout', { talk, look: [.75, -.1] });
  else if (t < HIT.mmm) E = ex(BY.albie, 'curious', { look: [.8, -.2], blink: blinkAt(t, .4) });
  else E = ex(BY.albie, 'laugh', { look: [.4, -.1] });
  shadow(c, AL.x + 18, AL.y + 4, 220, .18);
  albieAt(c, AL.x, AL.y, AL.k, { E, hop, tabsUp: landed ? Math.max(1 - seg(t, HIT.land, HIT.land + 1.5), ss(seg(t, L8.t, L8.t + .2)) * (1 - ss(seg(t, L8.t + L8.dur, L8.t + L8.dur + .6)))) : Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .5)),
    page: t > HIT.stamp + .3 ? page : null, curl: -.2 });
  flutterAlb(c, t, detail);
}
function loupeAlb(c, t) {
  const L = lensAlb(t); if (!L.on) return;
  const talk = talkAt(t), L9 = line('L09');
  const cta = t >= L9.t - .1;
  const name = talk ? (cta ? 'happy' : singExpr(t) || 'excited') : t < HIT.peek[1] ? 'curious' : t > HIT.mmm && !cta ? 'laugh' : 'happy';
  const lk = cta ? [-.1, .05] : [-.35, -.55];
  loupe(c, L.x, L.y, L.r, {
    E: ex(BY.loupe, name, { talk, look: lk, blink: talk ? 0 : blinkAt(t, .2) }), rot: lerp(-.25, -.08, ss(seg(t, HIT.peek[0], HIT.peek[1]))), pose: cta ? ARM.point : ARM.peer,
    mag: +L.mag.toFixed(3), pan: +L.fx.toFixed(1),
    inside: zoomIn(L.x, L.y, L.mag, L.fx, L.fy, () => albumWorld(c, t, 1)),
  });
}
function sAlbum(c, t) {
  look(c, albCam(t), () => { albumWorld(c, t, 0); loupeAlb(c, t); });
  // bóng thoại "Mmm!" của Flutter (Flutter không lời: đây là tiếng ngân), cạnh Flutter phía trên Albie; giữ ≥ 1,8 s (readcheck)
  if (t >= HIT.mmm) {
    const cm = albCam(t), [bx, by] = toScreen(cm, 300, 905), p = back(seg(t, HIT.mmm, HIT.mmm + .25), 2.2);
    c.save(); c.translate(bx, by); c.scale(p, p); c.rotate(-.04);
    circle(c, 8, 10, 104, 'rgba(30,27,58,.18)'); ell(c, 0, 0, 150, 92, 0, C.cream); poly(c, [[76, 56], [160, 118], [34, 82]], C.cream);
    c.restore();
    if (p > .98) popText(c, 'Mmm!', bx, by + 24, 72, C.berry, null, t, HIT.mmm + .1, { step: .04 });
  }
}

/* ---------- vòng lặp: Flutter bay vụt vào ống kính, đốm mắt trên cánh mở ra đúng khung đầu ---------- */
function loopOut(c, t) {
  if (t < HIT.takeoff) return;
  const u = ss(seg(t, HIT.takeoff, HIT.spot + .1)), from = toScreen(albCam(HIT.takeoff), ...pageSpot(HIT.takeoff));
  const x = lerp(from[0], 540, u), y = lerp(from[1], 1180, u), k = lerp(BFK2 * albCam(HIT.takeoff).z, 1100, ei(u));
  flutterAt(c, x, y, k, { beta: .25 + flutterWave(t) * 1.1, lift: .3, yaw: lerp(1.25, .25, u), E: ex(BY.flutter, 'laugh') });
  if (t < HIT.spot) return;
  const H = lerp(0, 1300, ss(seg(t, HIT.spot, DUR - .06)));
  circle(c, 540, 960, H * 1.9 + 70, C.night); circle(c, 540, 960, H * 1.45 + 40, C.mango); circle(c, 540, 960, H * 1.16 + 16, C.cream);
  c.save(); c.beginPath(); c.arc(540, 960, H, 0, TAU); c.clip(); REC.mute++; sPicnic(c, t - DUR); REC.mute--; c.restore();
}

/* ---------- kính "chụp" Flutter → máy lao xuyên qua mặt kính → hình hoá thành sticker → lùi ra lộ trang sổ ---------- */
function matchCut(c, t) {
  const cm = cam(HIT.zoomIn[0]), L = lensState(HIT.zoomIn[0]), [sx, sy] = toScreen(cm, L.x, L.y);
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: { x: sx, y: sy, r: L.r * cm.z }, from: cc => sPicnic(cc, HIT.zoomIn[0]), to: (cc, tt) => sAlbum(cc, tt), slot: SLOT, fill: C.mint, draw: stickerArt });
}
function lensScreen(t) { const cm = cam(t), L = lensState(t), [x, y] = toScreen(cm, L.x, L.y); return { x, y, r: L.r * cm.z }; }
function recallTitle(c, t) { hookTitle(c, TITLE.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: TITLE.cy, rot: -.04 }); }   // chữ móc trở lại đúng chỗ, đúng cỡ của khung đầu

export function drawFilm(c, t) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.zoomIn[0] && t < HIT.zoomOut[1]) matchCut(c, t);
  else if (t < HIT.zoomIn[0]) { sPicnic(c, t); snapFlash(c, t, HIT.snap, lensScreen(t)); }
  else { sAlbum(c, t); loopOut(c, t); }
  if (t >= HIT.recall) recallTitle(c, t);
  const l = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (l) subtitle(c, l, t, 510, SAFE.subY);                       // (11/2026b) tấm ≤ 7 từ, từ nhấn (subtitleEm), ở vùng an toàn của Shorts
  c.restore();
}
// cho poster.js và sheets.js
export { TITLE };
