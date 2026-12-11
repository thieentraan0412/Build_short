// SHORT-018 · Six Arms... Is a Snowflake a Bug? — mọi khung hình là hàm thuần của t. Bản B (MR), phát vòng lặp: cuối phim một bông tuyết mới
// rơi xuống kính của Miss Loupe, đúng khung đầu. Chuẩn 11/2026b (QUALITY.md §8): nhân vật v2, mặt luôn vui; chữ móc hookStack 'mid', mặt
// nhân vật dưới chữ trong 3 s đầu; máy quay qua look(); bông tuyết vẽ trong mặt kính qua loupe(…, { inside, mag, pan }) để qa đo được độ phóng
// và độ lia trong kính; phụ đề có từ nhấn ở SAFE.subY; khi có phụ đề, mặt Miss Loupe đứng trên 1250 px.
// Một sân khấu vườn tuyết (mặt đất GY = 1400): Miss Loupe ở giữa (tâm kính 560, 1127), Albie bên trái (x 200), Dot trên vành kính.
import { LOOK } from '/_shared/characters/look.js';
LOOK.v = 2;            // phong cách nhân vật v2 "Kẹo Phẳng Viền"
LOOK.cheer = true;     // mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)
import { C, circle, popText, clamp, lerp, seg, back, TAU, nope } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { makeTalk, blinkAt, ex, rigPt, look, toScreen, loupe, ARM, shadow, subtitle, LENS_UP, hookTitle, hookStack, SAFE } from '/_shared/episode.js';
import { W, GY, SUN, WEB, bigWord, ripple, sparkles, star4, snowflake, hexLattice, drop, splash, snowfall, winterSky, winterGround } from './props.js';
import { LINES, CARDS, DUR, HIT, COUNT, MELT, CHW, lineOf, spanEnd, wordAt } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const W01 = (t, a, b) => ss(seg(t, a, b));                                          // 0→1 êm trong [a, b]
const BAND = (t, a, b, f = .2) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b - f, b)));   // 0→1→0
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const pulse = (t, a, d = .3) => (t >= a && t < a + d ? Math.sin(Math.PI * (t - a) / d) : 0);
const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * 4 * u * (1 - u)];
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
// màu biểu cảm của Miss Loupe theo tune.mode của câu (không ai hát): điệp khúc → excited · câu hỏi → happy · giải thích → explaining
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : 'explaining'; };
const CH1 = CHW('L05'), CH2 = CHW('L07');

/* ================= bố cục (toạ độ cảnh) ================= */
const LP = { x: 560, r: 100 }, LY = GY - LENS_UP * LP.r;                           // tâm kính (560, 1127)
const AB = { x: 170, k: 112 }, DOTK = 44, FROT = .15, FLAKE_R = .6;
const ALB_TOP = GY - 2.25 * AB.k;

/* ================= máy quay ================= */
const H0 = [560, 1042, 2.0];                                                       // khung đầu: cận kính, mặt Miss Loupe dưới chữ móc
const CAMK = K([
  [-1, H0], [0, H0], [.9, [560, 1042, 2.04]], [1.5, [556, 1036, 1.96]], [2.2, [560, 1040, 2.0]], [2.6, [576, 1050, 2.04]],
  [HIT.push1[0], [576, 1052, 2.06]], [HIT.push1[1], [560, 1177, 2.6]], [4.35, [568, 1170, 2.66]], [HIT.pull1[0], [556, 1178, 2.62]],
  [HIT.pull1[1], [420, 1080, 1.35]], [HIT.xmark, [412, 1084, 1.38]], [7.0, [400, 1094, 1.48]], [HIT.push2[0], [404, 1092, 1.48]],
  [HIT.push2[1], [560, 1194, 3.0]], [HIT.mag[1], [563, 1192, 3.04]], [HIT.pull2[0], [566, 1190, 3.08]],
  [HIT.pull2[1], [580, 1157, 2.0]], [11.6, [584, 1154, 2.02]], [12.2, [585, 1158, 2.3]], [HIT.tiltUp[0], [582, 1160, 2.3]],
  [HIT.tiltUp[1], [700, 340, 1.6]], [HIT.tiltDown[0], [704, 346, 1.6]], [HIT.tiltDown[1], [560, 1177, 2.6]], [HIT.slide[0], [560, 1180, 2.6]],
  [HIT.slide[1], [560, 1240, 2.6]], [lineOf('L06').t - .1, [562, 1238, 2.62]], [lineOf("L06").t + .35, [570, 1214, 2.9]], [HIT.pull3[0], [572, 1212, 2.92]],
  [HIT.pull3[1], [420, 1062, 1.3]], [HIT.push3[0], [412, 1070, 1.33]], [HIT.push3[1], [360, 1180, 1.8]], [HIT.push4[0], [366, 1178, 1.84]],
  [HIT.push4[1], [569, 1218, 2.2]], [HIT.home[0], [566, 1214, 2.22]], [HIT.home[1], H0], [DUR + 1, H0],
]);
function cam(t) {
  const [cx, cy, z] = CAMK(t);
  const sh = decay(t, [HIT.land + .02, HIT.startle[0], HIT.buzz, HIT.plip], 9) + .6 * decay(t, [HIT.sun], 6);
  return { cx: cx + 6 * Math.sin(t * 47) * sh / z, cy: cy + 5 * Math.sin(t * 39) * sh / z, z };
}

/* ================= bông tuyết trên mặt kính ================= */
const ARMDIR = (i, rot = 0) => { const a = FROT + rot + i * TAU / 6; return [Math.sin(a), -Math.cos(a)]; };
// Dot đang chỉ cánh nào (−1: không)
const countIdx = t => { let k = -1; COUNT.forEach((c0, i) => { if (t >= c0 - .05 && t < 5.4) k = i; }); return k; };
function flakeState(t, Lr) {
  const on = t < HIT.slide[0] || t >= HIT.fall[1] - .001;
  const arms = [0, 1, 2, 3, 4, 5].map(i => 1 - ss(seg(t, MELT[5 - i], MELT[5 - i] + .2)));
  const core = 1 - ss(seg(t, MELT[5] + .05, HIT.slide[0]));
  const glow = [0, 1, 2, 3, 4, 5].map(i => {
    let g = t >= COUNT[i] - .04 && t < 5.85 ? (1 - W01(t, 5.55, 5.85)) : 0;
    g = Math.max(g, pulse(t, COUNT[5] + .5, .45));                                 // đếm xong: sáu cánh cùng nháy
    for (const ch of [CH1]) g = Math.max(g, pulse(t, ch.arms[0] + i * .12, .42));   // điệp khúc 1: sáu cánh nháy nối nhau
    return g;
  });
  // độ phóng trong kính: đếm 1,12 · băng 1,5 · còn lại 1
  const mag = 1 + .12 * BAND(t, HIT.push1[0], HIT.pull1[1], .4) + .5 * W01(t, HIT.mag[0], HIT.mag[1]) * (1 - W01(t, HIT.pull2[0], HIT.pull2[1]));
  // lia trong kính khi đếm: bông tuyết dời ngược hướng cánh đang đếm (cánh đó vào giữa kính)
  let px = 0, py = 0; const k = countIdx(t);
  if (k >= 0) {
    const u = W01(t, COUNT[k] - .05, COUNT[k] + .2), d0 = k > 0 ? ARMDIR(k - 1) : [0, 0], d1 = ARMDIR(k), fade = 1 - W01(t, 5.45, 5.85);
    px = -.16 * Lr * lerp(d0[0], d1[0], u) * fade; py = -.16 * Lr * lerp(d0[1], d1[1], u) * fade;
  }
  return { on, arms, core, glow, mag, px, py };
}
// mặt kính tối lại khi có bông tuyết trên đó (bông tuyết trắng nổi lên); sáng trở lại khi bông tuyết đã tan; tối lại khi bông tuyết mới sắp chạm
const glassTint = t => Math.max(1 - W01(t, HIT.slide[0], HIT.slide[1] + .1), W01(t, 23.45, 23.95));
function lensInside(t, L) {
  return cc => {
    const tint = glassTint(t), F = flakeState(t, L.r), R = L.r * .86, x = L.x + F.px, y = L.y + F.py;
    if (tint > .01) { cc.save(); cc.globalAlpha *= tint; circle(cc, L.x, L.y, R + 4, W.glass); circle(cc, L.x - R * .18, L.y - R * .2, R * .78, W.glassL); cc.restore(); }
    const warm = BAND(t, HIT.tiltDown[0], HIT.slide[1] + .3, .3);
    if (warm > .01) circle(cc, L.x, L.y, R + 4, `rgba(255,190,70,${.28 * warm})`);
    if (F.on && t < HIT.slide[0]) {
      const fr = FLAKE_R * L.r * F.mag;
      snowflake(cc, x, y, fr, FROT + L.rot, { arms: F.arms, glow: F.glow, core: Math.max(F.core, .001) });
      const hx = BAND(t, HIT.hex[0], HIT.hex[1], .25);
      if (hx > 0) hexLattice(cc, x, y, L.r * .085 * F.mag, ss(seg(t, HIT.hex[0], HIT.hex[0] + 1.0)) * hx, t, FROT + L.rot);
      if (t < .65) ripple(cc, x, y, fr * .5, seg(t, 0, .65), C.white);
      // tan chảy: từ tâm còn lại thành giọt nước
      if (t > MELT[5]) { const g = W01(t, MELT[5], HIT.slide[0]); drop(cc, x, y + 4 * g, L.r * .11 * g, 0); }
    }
    if (t >= HIT.slide[0] && t < HIT.slide[1]) {                                    // giọt nước trượt xuống mặt kính
      const u = ei(seg(t, HIT.slide[0], HIT.slide[1]));
      drop(cc, L.x, L.y + R * 1.05 * u, L.r * .11, .6 * u);
      cc.save(); cc.globalAlpha *= .35 * (1 - u); cc.strokeStyle = W.drop; cc.lineWidth = L.r * .05; cc.beginPath(); cc.moveTo(L.x, L.y); cc.lineTo(L.x, L.y + R * 1.05 * u); cc.stroke(); cc.restore();
    }
    if (t >= HIT.fall[1] - .001 && F.on) snowflake(cc, L.x, L.y, FLAKE_R * L.r, FROT + L.rot, {});
  };
}

/* ================= Miss Loupe ================= */
const HUG = { handL: [.28, -1.18, .78], handR: [-.28, -1.12, .78], elbowL: [-.78, -1.0, .55], elbowR: [.78, -1.0, .55] };
const withScarf = p => ({ ...(p || {}), scarf: true });
function loupeState(t) {
  const talk = talkAt(t), sx = singExpr(t);
  let x = LP.x, y = LY, rot = -.04 + .025 * Math.sin(t * 1.7), pose = ARM.peer, name = 'happy', lookD = [0, -.85], blinkO = null;
  // móc (và cuối phim): mắt đảo lên bông tuyết; giật mình nảy lùi
  const st = pulse(t, HIT.startle[0], .5);
  if (t < HIT.push1[0]) {
    name = t < .45 ? 'surprised' : st > .2 ? 'surprised' : talk ? 'happy' : 'curious'; pose = st > .2 ? ARM.up : t > 1.6 ? ARM.peer : ARM.shrug;
    y -= 26 * st; x -= 12 * st; rot += -.16 * st + .05 * Math.sin((t - HIT.startle[0]) * 18) * decay(t, [HIT.startle[0]], 4);
    lookD = t > HIT.dotPop[0] ? [.6, -.7] : [0, -.9];
  } else if (t < HIT.pull1[0]) {                                                   // Dot đếm: Miss Loupe nhìn lên theo
    name = 'happy'; pose = ARM.peer; lookD = [.2, -.9];
  } else if (t < HIT.push2[0]) {                                                   // BZZT: giật mình rồi cười, nhìn Albie
    const b = pulse(t, HIT.buzz, .35); name = t > HIT.buzz && t < HIT.buzz + .4 ? 'surprised' : 'laugh'; pose = b > .3 ? ARM.up : ARM.shrug; lookD = [-.9, .1];
    y -= 14 * b; rot += .1 * b;
  } else if (t < HIT.pull2[0]) {                                                   // "It's a tiny ice crystal!"
    name = sx || 'curious'; pose = talk ? ARM.point : ARM.peer; lookD = [.1, -.85];
  } else if (t < HIT.tiltUp[0]) {                                                  // điệp khúc 1: nhún theo phách
    const ch = t >= lineOf('L05').t && t < spanEnd('L05'), ph = (t - 10.0) * 2;
    if (ch) { y -= 8 * Math.abs(Math.sin(ph * Math.PI)); rot += .05 * Math.sin(ph * Math.PI); pose = Math.floor(ph) % 2 ? ARM.wave : ARM.up; }
    name = sx || 'laugh'; lookD = t > CH1.legs[0] ? [.5, -.8] : [0, -.8];
  } else if (t < P_CH2_) {                                                         // gag: nhìn nắng, cánh co lại, giọt nước rơi lên má
    const pl = pulse(t, HIT.plip, .5);
    name = t < HIT.tiltDown[0] ? 'happy' : t < HIT.plip ? 'surprised' : 'laugh'; pose = t < HIT.plip ? ARM.peer : t < 16.6 ? ARM.shrug : ARM.peer;
    lookD = t < HIT.tiltDown[0] ? [.7, -.8] : t < HIT.slide[0] ? [0, -.9] : t < HIT.plip ? [0, .4] : [.5, -.6];
    rot += .06 * Math.sin((t - HIT.plip) * 20) * decay(t, [HIT.plip], 3); y -= 10 * pl;
    if (t > HIT.plip && t < HIT.plip + .45) blinkO = 1;
  } else if (t < lineOf('L08').t - .1) {                                           // điệp khúc 2: nhún, nhìn bìa Albie
    const ch = t >= lineOf('L07').t && t < spanEnd('L07'), ph = (t - 18.0) * 2;
    if (ch) { y -= 8 * Math.abs(Math.sin(ph * Math.PI)); rot += .05 * Math.sin(ph * Math.PI); pose = Math.floor(ph) % 2 ? ARM.wave : ARM.up; }
    name = sx || 'laugh'; lookD = [-.8, -.2];
  } else {                                                                         // CTA: chỉ ra người xem; rồi ngước lên bông tuyết mới
    const up = W01(t, HIT.home[0], HIT.home[1]);
    name = talk ? (sx || 'happy') : up > .3 ? 'curious' : 'happy'; pose = talk ? ARM.point : ARM.peer; lookD = up > .3 ? [0, -.9] : [0, .05];
  }
  // khung cuối khớp khung đầu: về dáng của móc
  const k = W01(t, HIT.home[1] - .5, HIT.home[1] + .02);
  if (k > 0) { const h = loupeState0(); x = lerp(x, h.x, k); y = lerp(y, h.y, k); rot = lerp(rot, h.rot, k); if (k > .5) { name = 'surprised'; pose = ARM.shrug; lookD = [0, -.9]; } }
  return { x, y, r: LP.r, rot, pose: withScarf(pose), E: ex(BY.loupe, name, { talk, look: lookD, blink: blinkO ?? (talk ? 0 : blinkAt(t)) }) };
}
const loupeState0 = () => ({ x: LP.x, y: LY, rot: -.04 });
const P_CH2_ = 18.0;

/* ================= Dot ================= */
const dotDraw = (c, x, y, k, o = {}) => drawChar(c, BY.dot, { x, y, k, yaw: o.yaw ?? .2, lean: o.lean || 0, showFx: false, expr: o.E || ex(BY.dot, 'happy'),
  pose: { lift: o.lift || 0, scarf: true, legsUp: o.legsUp || null } });
const LEGS6 = [[-.62, -.55, .55], [-.8, -.5, 0], [-.62, -.55, -.55], [.62, -.55, .55], [.8, -.5, 0], [.62, -.55, -.55]];
function dotState(t, L) {
  if (t < HIT.dotPop[0]) return null;
  const top = [L.x + Math.sin(L.rot) * L.r * .97, L.y - Math.cos(L.rot) * L.r * .97];
  const talk = talkAt(t, 'dot');
  let x = top[0], y = top[1], lean = L.rot, lift = 0, legsUp = null, name = 'happy', lookD = [0, .6], behind = true, yaw = .2;
  if (t < HIT.dotPop[1] + .05) { const u = back(seg(t, HIT.dotPop[0], HIT.dotPop[1]), 2.2); y += 60 * (1 - u); name = 'surprised'; lookD = [-.3, .7]; }
  else if (t < HIT.pull1[0]) {                                                      // đếm: chỉ chân về cánh đang đếm, nhún mỗi số
    const k = countIdx(t);
    if (k >= 0) {
      const d = ARMDIR(k), hop = pulse(t, COUNT[k] - .02, .22);
      y -= 10 * hop; lookD = [clamp(d[0] * 1.1, -1, 1), clamp(.55 + d[1] * .45, -.2, 1)];
      legsUp = d[0] >= 0 ? [0, 0, 0, [.5, -.75, .85], 0, 0] : [[-.5, -.75, .85], 0, 0, 0, 0, 0];
      name = talk ? 'excited' : 'happy';
    } else { name = 'curious'; lookD = [0, .7]; }
  } else if (t < HIT.push2[0]) { name = t < HIT.buzz + .35 && t > HIT.buzz ? 'surprised' : 'laugh'; lookD = [-.9, .2]; y -= 8 * pulse(t, HIT.buzz, .3); }
  else if (t < HIT.pull2[0]) { name = 'curious'; lookD = [0, .9]; }
  else if (t < HIT.tiltUp[0]) {                                                    // điệp khúc 1: "not six legs" → nhảy lên, giơ sáu chân
    const g = BAND(t, CH1.legs[0] - .1, CH1.legs[1] + .2, .15);
    lift = .9 * g + .12 * g * Math.abs(Math.sin((t - CH1.legs[0]) * 2 * Math.PI)); legsUp = g > .3 ? LEGS6 : null; name = g > .3 ? 'excited' : 'happy'; lookD = g > .3 ? [0, 0] : [0, .7];
  } else if (t < P_CH2_) {
    name = t < HIT.tiltDown[1] ? 'happy' : t < HIT.plip ? 'surprised' : talk ? 'happy' : 'laugh';
    lookD = t < HIT.tiltDown[1] ? [.6, -.6] : t < HIT.slide[1] ? [0, .95] : t < HIT.plip + .1 ? [-.1, 1] : talk ? [.1, .5] : [.2, .1];
    if (talk) legsUp = [[-.55, -.8, .6], 0, 0, [.55, -.8, .6], 0, 0];               // "Now... zero arms!": nhún vai bằng hai chân
    lift = .06 * Math.abs(Math.sin((t - 17.83) * 9)) * W01(t, 17.83, 17.9);
  } else {                                                                          // điệp khúc 2: nhảy sang đầu Albie, giơ sáu chân
    const albTop = [AB.x + 6, ALB_TOP + 4];
    if (t < HIT.dotJump[0]) { name = 'laugh'; lookD = [-.8, .2]; }
    else if (t < HIT.dotJump[1]) { const u = seg(t, HIT.dotJump[0], HIT.dotJump[1]); [x, y] = arcP(top, albTop, ss(u), 160); lean = lerp(L.rot, 0, u); behind = false; name = 'excited'; lookD = [-.6, .2]; legsUp = LEGS6; }
    else {
      [x, y] = albTop; lean = 0; behind = false; yaw = .35;
      const g = BAND(t, CH2.legs[0] - .1, CH2.legs[1] + .2, .15);
      lift = .9 * g + .12 * g * Math.abs(Math.sin((t - CH2.legs[0]) * 2 * Math.PI)); legsUp = g > .3 ? LEGS6 : null; name = g > .3 ? 'excited' : 'happy'; lookD = g > .3 ? [0, 0] : [.5, .2];
    }
  }
  return { x, y, lean, lift, legsUp, behind, yaw, E: ex(BY.dot, name, { talk, look: lookD, blink: talk ? 0 : blinkAt(t, .2) }) };
}
// chân Dot sáng lên khi giơ sáu chân (điệp khúc): sáu chấm chanh ở sáu bàn chân
function legGlow(c, d, t) {
  if (!d.legsUp || d.legsUp !== LEGS6) return;
  const a = .6 + .4 * Math.sin(t * 14);
  LEGS6.forEach((p, i) => { const q = rigPt(d.x, d.y, DOTK, d.yaw, d.lean, [p[0], p[1] - d.lift, p[2]]); circle(c, q[0], q[1], DOTK * .13, `rgba(255,227,77,${.45 * a})`); circle(c, q[0], q[1], DOTK * .07, C.lemon); });
}

/* ================= Albie ================= */
function albieState(t) {
  const talk = talkAt(t, 'albie');
  let x = AB.x, hop = 0, tilt = 0, tabs = 0, page = null, name = 'happy', lookD = [.7, -.3], yaw = .32;
  if (t < HIT.albieHops[0] - .23) x = -400;
  else if (t < HIT.albieHops[1]) {                                                   // hai bước nhảy vào từ trái
    const h1 = seg(t, HIT.albieHops[0] - .23, HIT.albieHops[0]), h2 = seg(t, HIT.albieHops[1] - .23, HIT.albieHops[1]);
    x = t < HIT.albieHops[0] ? lerp(-400, 40, ss(h1)) : t < HIT.albieHops[1] - .23 ? 40 : lerp(40, AB.x, ss(h2));
    hop = .45 * Math.sin(Math.PI * (t < HIT.albieHops[0] ? h1 : h2)); name = 'excited'; lookD = [.9, -.2];
  } else if (t < HIT.push2[1]) {                                                    // chuông BZZT, "Not a bug!"
    const b = pulse(t, HIT.buzz - .05, .3);
    page = [.95, -1.45 + .35 * b, -.35]; tabs = .6 + .4 * b; tilt = -.06 * b + (talk ? .03 * Math.sin(t * 8) : 0); hop = .12 * b;
    name = talk ? 'excited' : 'laugh'; lookD = [.9, -.35];
  } else if (t < P_CH2_) {
    const g = BAND(t, 17.85, 18.6, .12);
    hop = .06 * g * Math.abs(Math.sin(t * 16)); tabs = .3 * g; name = g > .3 ? 'laugh' : 'happy'; lookD = [.8, -.35];
  } else {                                                                          // điệp khúc 2: quay bìa ra cho tuyết đậu, nhún theo phách
    const ch = t >= lineOf('L07').t && t < spanEnd('L07'), ph = (t - 18.0) * 2;
    yaw = lerp(.32, .1, W01(t, 18.1, 18.5)); hop = ch ? .1 * Math.abs(Math.sin(ph * Math.PI + .5)) : 0; tilt = ch ? .06 * Math.sin(ph * Math.PI) : 0;
    hop += .3 * Math.sin(Math.PI * seg(t, HIT.dotJump[1] - .02, HIT.dotJump[1] + .25));   // Dot đáp xuống: Albie nảy
    name = ch ? 'excited' : 'happy'; lookD = t < HIT.dotJump[1] ? [.6, -.6] : [0, -.9]; tabs = ch ? .4 : 0;
  }
  return { x, hop, tilt, tabs, page, yaw, E: ex(BY.albie, name, { talk, look: lookD, blink: talk ? 0 : blinkAt(t, .4) }) };
}
const albieDraw = (c, A) => drawChar(c, BY.albie, { x: A.x, y: GY, k: AB.k, yaw: A.yaw, showFx: false, expr: A.E,
  pose: { hop: A.hop, tilt: A.tilt, tabsUp: A.tabs, page: A.page, pageCurl: .3, scarf: true } });
// ba bông tuyết đậu lên bìa tím của Albie (điệp khúc 2)
const COVER = [[-.5, -.5, .32], [.42, -.72, .32], [-.34, -1.88, .32]];
function coverFlakes(c, A, t) {
  HIT.covers.forEach((tc, i) => {
    if (t < tc - .5) return;
    const p = rigPt(A.x, GY - A.hop * AB.k, AB.k, A.yaw, A.tilt, COVER[i]);
    if (t < tc) { const u = seg(t, tc - .5, tc); snowflake(c, p[0] + 40 * (1 - u) * Math.sin(u * 6), p[1] - 160 * (1 - u), 15, t * 2, {}); return; }
    snowflake(c, p[0], p[1], 15, .3 + i, {});
    sparkles(c, p[0], p[1], 22, seg(t, tc, tc + .5), 5, C.lemon);
  });
}

/* ================= Spindle ló xuống ở mạng nhện (trứng phục sinh, gieo cho SHORT-020) ================= */
function spindlePeek(c, t) {
  const [a, b] = HIT.spindle; if (t < a || t > b) return;
  const dn = ss(seg(t, a, a + .3)) * (1 - ei(seg(t, b - .22, b)));
  drawChar(c, BY.spindle, { x: WEB.x + 24, y: 330 + 92 * dn, k: 34, yaw: .25, showFx: false, expr: ex(BY.spindle, 'happy', { look: [.8, .3] }), pose: { thread: true } });
}

/* ================= cảnh ================= */
const sunOut = t => W01(t, HIT.cloud[0], HIT.cloud[1]) * (1 - W01(t, HIT.pull3[0] - .1, HIT.pull3[1] + .2));
const snowA = t => 1 - W01(t, HIT.tiltUp[0], HIT.tiltUp[1]) + W01(t, HIT.pull3[0] - .3, HIT.pull3[1]);
// tuyết nối vòng: 0,6 s cuối hoà sang tuyết của khung đầu
function snowLoop(c, t, o) {
  const k = W01(t, DUR - .6, DUR);
  if (k < 1) snowfall(c, t, { ...o, a: (o.a ?? 1) * (1 - k) });
  if (k > 0) snowfall(c, t - DUR, { ...o, a: (o.a ?? 1) * k });
}
function world(c, t, cm) {
  const L = loupeState(t), A = albieState(t), D = dotState(t, L);
  winterSky(c, t, { sunOut: sunOut(t), burst: BAND(t, HIT.sun, HIT.sun + .8, .15) });
  winterGround(c, t);
  spindlePeek(c, t);
  shadow(c, A.x + 14, GY + 4, 100, .16); albieDraw(c, A);
  if (t >= HIT.covers[0] - .5) coverFlakes(c, A, t);
  if (D && D.behind) dotDraw(c, D.x, D.y, DOTK, { E: D.E, lean: D.lean, lift: D.lift, legsUp: D.legsUp, yaw: D.yaw });
  shadow(c, L.x + 8, GY + 4, 86, .16);
  loupe(c, L.x, L.y, L.r, { E: L.E, rot: L.rot, pose: L.pose, inside: lensInside(t, L), mag: +flakeState(t, L.r).mag.toFixed(3), pan: +((flakeState(t, L.r).px) * cm.z).toFixed(1) });
  if (D && D.behind) legGlow(c, D, t);
  if (D && !D.behind) { dotDraw(c, D.x, D.y, DOTK, { E: D.E, lean: D.lean, lift: D.lift, legsUp: D.legsUp, yaw: D.yaw }); legGlow(c, D, t); }
  // số đếm quanh vành kính (đồ hoạ, không tính đọc)
  if (t > COUNT[0] - .05 && t < 5.9) {
    const fade = 1 - W01(t, 5.5, 5.85);
    COUNT.forEach((c0, i) => {
      if (t < c0 - .04) return;
      const d = ARMDIR(i, L.rot), rr = L.r * (i === 0 || i === 3 ? 1.12 : 1.3), x = L.x + d[0] * rr + (i === 0 ? 52 : i === 3 ? -62 : 0), y = L.y + d[1] * rr + 10;   // số 1 (cạnh Dot) và số 4 (trên mặt Miss Loupe) dời sang bên
      c.save(); c.globalAlpha *= fade; popText(c, String(i + 1), x, y, 30, C.lemon, C.ink, t, c0 - .04, { read: false, sh: 2.4 }); c.restore();
    });
  }
  // "Not a bug!": dấu X cạnh kính
  if (t > HIT.xmark && t < HIT.xmark + 1.1) nope(c, L.x + L.r * 1.15, L.y - L.r * .55, 30, seg(t, HIT.xmark, HIT.xmark + .3) * (1 - seg(t, HIT.xmark + .8, HIT.xmark + 1.1)));
  // giọt nước rơi khỏi vành kính xuống má Miss Loupe
  if (t >= HIT.slide[1] && t < HIT.plip) { const u = ei(seg(t, HIT.slide[1], HIT.plip)), y0 = L.y + L.r * 1.02, y1 = GY - 1.25 * L.r; drop(c, L.x + 4, lerp(y0, y1, u), L.r * .11, .5); }
  if (t >= HIT.plip && t < HIT.plip + .6) splash(c, L.x + 4, GY - 1.25 * L.r, L.r * .12, seg(t, HIT.plip, HIT.plip + .6));
  // bông tuyết mới rơi xuống kính (nối khung đầu)
  if (t >= HIT.fall[0] && t < HIT.fall[1] - .001) {
    const u = seg(t, HIT.fall[0], HIT.fall[1]), e = ss(u), x = L.x + 70 * Math.sin(u * 5.5) * (1 - e), y = lerp(L.y - 640, L.y, e);
    snowflake(c, x, y, FLAKE_R * L.r * lerp(.55, 1, e), lerp(-2.2, FROT + L.rot, e), {});
  }
  snowLoop(c, t, { x0: cm.cx - 800, x1: cm.cx + 800, y0: cm.cy - 1100, h: 2300, n: 40, k: 1, a: snowA(t) });
  return { L, A, D };
}
// tia nắng chiếu xiên qua khung (toạ độ khung) khi nắng ló ra ở cảnh cận
function sunBeams(c, t) {
  const a = BAND(t, HIT.tiltDown[0] + .1, HIT.slide[1] + .4, .3); if (a <= .01) return;
  c.save(); c.globalAlpha *= a;
  for (let k = 0; k < 3; k++) {
    const w = 90 + 40 * k, o = k * 210 + 30 * Math.sin(t * 1.3 + k);
    c.fillStyle = 'rgba(255,226,120,.16)'; c.beginPath(); c.moveTo(1180 - o, -100); c.lineTo(1180 - o + w, -100); c.lineTo(420 - o + w, 1400); c.lineTo(420 - o, 1400); c.closePath(); c.fill();
  }
  c.restore();
}
const HOOK = hookStack([{ text: 'SIX ARMS?', px: 160, fill: C.lemon, shadow: C.ink, t0: HIT.words[0] }, { text: 'A BUG?!', px: 220, fill: C.cream, shadow: C.berryD, t0: HIT.words[1] }], 'mid');
export const HOOK_LINES = HOOK;

export function drawFilm(c, t, o = {}) {                                           // o.noSub: ảnh bìa không có phụ đề
  t = clamp(t, 0, DUR - .001);
  c.save();
  const cm = cam(t);
  look(c, cm, () => world(c, t, cm));
  sunBeams(c, t);
  snowLoop(c, t * 1.3 + 3, { n: 12, k: 1.9, col: 'rgba(255,255,255,.75)', a: snowA(t) });     // lớp tuyết gần máy (toạ độ khung)
  if (!o.noTitle && t < HIT.titleOut[1] + .05) hookTitle(c, HOOK.lines, t, { gone: W01(t, HIT.titleOut[0], HIT.titleOut[1]), cy: HOOK.cy, wob: decay(t, [HIT.startle[0]], 5) * .05 * Math.sin(t * 16) });
  bigWord(c, 'BZZT!', 300, 520, 150, C.lemon, t, HIT.buzz, 7.65, { rot: -.06, shadow: C.berryD });
  bigWord(c, 'ICE!', 275, 470, 160, C.cream, t, HIT.ice, 10.4, { rot: -.08, shadow: W.glass });
  if (t >= HIT.recall) hookTitle(c, HOOK.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOK.cy });
  const card = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (card && !o.noSub) subtitle(c, card, t, 510, SAFE.subY);
  c.restore();
}
export { cam, world, loupeState };
