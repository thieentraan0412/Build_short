// Đạo cụ của SHORT-019 (Khối Kẹo Phẳng: khối phẳng, không gradient). Kỹ thuật vẽ tuyết và bọ rùa ngủ học từ films/short-016/props.js
// (snowfall, sleepyLadybug); khúc gỗ đổ, hốc dưới gỗ, đống bọ rùa nhiều hàng, chăn lá, mạng nhện góc hốc, chữ "z" là của tập này.
// Toạ độ cảnh: mặt tuyết GY = 1400 (khung 1080×1920 ở z = 1). Khúc gỗ nằm chéo: đầu trái chạm đất, đầu phải (đầu cắt) gác cao,
// dưới gỗ là một khe hình nêm: đống bọ rùa ngủ kín khe ("under a fallen tree", FACTS.md §0).
import { C, circle, ell, capsule, rrect, poly, popText, lerp, clamp, seg, TAU } from '/_shared/kit.js';
import { ss } from '/core/lib.js';

export const W = {
  sky: '#5EC4FF', skyHi: '#9ADCFF', hill: '#BCE6FF', hillD: '#9FD5F7', snow: '#EAF6FF', snowS: '#C6E5FA', snowD: '#A9D6F2',
  pine: '#2E8F5A', pineD: '#1F6E44', bark: '#8A5A3B', barkD: '#6B4329', barkL: '#A8724B', wood: '#F0C48A', woodD: '#D49A5C', ring: '#B9783F',
  den: '#7A4F36', denD: '#5E3A27', denL: '#8E5E41', leaf: '#E8871E', leafD: '#9E5426', leafL: '#F2A33A',
  bug: ['#FF6A2B', '#F0442E', '#FF8A2F', '#E8562E'], silk: 'rgba(255,255,255,.85)', glow: '#FFE34D',
};
export const GY = 1400;
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };

/* ---------- khúc gỗ: trục từ A (đầu thấp, chạm đất ở bên phải) tới B (đầu cắt, gác cao trên hòn đá ở bên trái), bán kính R ----------
   Dưới gỗ là khe hình nêm: cao nhất ở đầu cắt (cửa khe), hẹp dần sang phải; kính lia sang phải là đi sâu vào khe. */
export const LOG = { A: [2040, 1310], B: [440, 960], R: 141 };
const LD = [LOG.B[0] - LOG.A[0], LOG.B[1] - LOG.A[1]], LL = Math.hypot(...LD), LU = [LD[0] / LL, LD[1] / LL], LN = [LU[1], -LU[0]];   // LN: pháp tuyến hướng xuống
export const LOG_ANG = Math.atan2(-LD[1], -LD[0]);                  // góc của thân gỗ nhìn từ trái sang phải (đi xuống về bên phải)
const axisY = x => LOG.A[1] + (x - LOG.A[0]) * LD[1] / LD[0];
const SEC = LOG.R / Math.abs(LU[0]);
export const logBottom = x => axisY(x) + SEC;                       // mép dưới khúc gỗ tại hoành độ x
export const logTop = x => axisY(x) - SEC;
export const DEN_X1 = (() => { let x = LOG.A[0]; while (logBottom(x) > GY - 6) x -= 4; return x; })();   // chỗ khe dưới gỗ khép lại (bên phải)
export const DEN_X0 = LOG.B[0] - 6;                                 // cửa khe (dưới đầu cắt)
export const inDen = (x, y, r = 0) => x > DEN_X0 - 40 - r && x < DEN_X1 + r && y > logTop(x) - 30 - r;   // vùng khúc gỗ che (trên lưng gỗ trở xuống)

// hốc dưới gỗ (vẽ trước đống bọ rùa): nền nâu ấm, vân gỗ mặt dưới, lá khô
export function den(c, t) {
  const x0 = DEN_X0, x1 = DEN_X1, pts = [];
  for (let x = x0; x <= x1; x += 20) pts.push([x, logBottom(x) - 6]);
  poly(c, [...pts, [x1, GY + 6], [x0, GY + 6]], W.den);
  for (let x = x0 + 40; x < x1 - 20; x += 90) ell(c, x, (logBottom(x) + GY) / 2 + 6, 46, 10, 0, W.denL);
  for (let x = x0 + 20; x < x1; x += 60) capsule(c, x, logBottom(x) - 2, x + 40, logBottom(x + 40) - 2, 5, W.denD);
}
// thân khúc gỗ (vẽ sau đống bọ rùa): vỏ, vân, tuyết phủ trên, đầu cắt có vân tròn; mạng nhện nhỏ ở góc dưới đầu cắt
export function log(c, t, o = {}) {
  const { A, B, R } = LOG, dn = [LN[0] * R, LN[1] * R];
  const a = [A[0] + dn[0], A[1] + dn[1]], b = [B[0] + dn[0], B[1] + dn[1]], d = [B[0] - dn[0], B[1] - dn[1]], e = [A[0] - dn[0], A[1] - dn[1]];
  poly(c, [a, b, d, e], W.bark);
  poly(c, [a, b, [b[0] - LN[0] * 46, b[1] - LN[1] * 46], [a[0] - LN[0] * 46, a[1] - LN[1] * 46]], W.barkD);   // bóng mặt dưới
  for (let k = 0; k < 7; k++) {                                                  // vân vỏ cây dọc thân
    const u = .08 + k * .13, off = (k % 2 ? .35 : -.25) * R, p = [A[0] + LD[0] * u + LN[0] * off, A[1] + LD[1] * u + LN[1] * off];
    capsule(c, p[0], p[1], p[0] + LU[0] * 150, p[1] + LU[1] * 150, 8, W.barkL);
  }
  // tuyết phủ trên lưng khúc gỗ
  const top = []; for (let u = 0; u <= 1.0001; u += .05) { const x = A[0] + LD[0] * u, y = logTop(x); top.push([x, y + 6]); }
  const cap = top.map(([x, y], i) => [x, y - 26 - 10 * Math.sin(i * 1.7)]);
  poly(c, [...top, ...cap.reverse()], W.snow);
  for (const [x, y] of top.filter((_, i) => i % 3 === 1)) ell(c, x, y - 18, 40, 12, LOG_ANG, '#FFFFFF');
  // đầu cắt: hình bầu dục nghiêng, vân tròn
  c.save(); c.translate(B[0], B[1]); c.rotate(LOG_ANG);
  ell(c, 0, 0, 62, R, 0, W.barkD); ell(c, -6, 0, 54, R - 10, 0, W.wood);
  c.strokeStyle = W.ring; c.lineWidth = 5; for (const k of [.72, .48, .24]) { c.beginPath(); c.ellipse(-6, 0, 54 * k, (R - 10) * k, 0, 0, TAU); c.stroke(); }
  ell(c, -2, -R + 10, 46, 18, 0, W.snow);
  c.restore();
  // mạng nhện nhỏ ở góc dưới đầu cắt (trứng phục sinh, gieo trước cho SHORT-020)
  const [wx, wy] = WEB(); web(c, wx, wy, 34, o.webGlint || 0);
}
export const WEB = () => [LOG.B[0] + 40, logBottom(LOG.B[0] + 40) + 2];
export function web(c, x, y, r, glint = 0) {
  c.save(); c.strokeStyle = W.silk; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const a = Math.PI * (.05 + .9 * i / 5); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); }
  for (const k of [.4, .7, 1]) { c.beginPath(); for (let i = 0; i <= 5; i++) { const a = Math.PI * (.05 + .9 * i / 5), p = [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]; i ? c.lineTo(...p) : c.moveTo(...p); } c.stroke(); }
  if (glint > 0) { c.globalAlpha *= glint; circle(c, x + r * .5, y + r * .45, 5, '#FFFFFF'); }
  c.restore();
}

/* ---------- đống bọ rùa: xếp kín khe dưới gỗ theo hàng; mặt đống là một ụ cao nhất gần cửa khe (chỗ Dot ngồi), thấp dần sang phải
   nhưng còn kéo dài sâu vào khe (kính lia mãi vẫn chưa hết: HUNDREDS!) ---------- */
export const SEAT = [560, 1236];                                      // chỗ Dot ngồi trên đỉnh ụ đống (điểm chân)
export const pileTop = x => Math.min(GY - 26, Math.max(logBottom(x) + 22, x > SEAT[0] ? 1250 + 90 * ((x - SEAT[0]) / 760) ** 2 : 1250 + 110 * ((x - SEAT[0]) / 140) ** 2));
// mỗi con: [x, y, cỡ, góc, màu, pha thở]
export const PILE = (() => {
  const out = [], r = 21;
  for (let row = 0; row < 9; row++) {
    const y = GY - 16 - row * 27;
    for (let x = DEN_X0 - 10 + (row % 2) * 22; x < DEN_X1 - 20; x += 44) {
      const i = out.length + row * 101, jx = (hash(i * 3.1) - .5) * 8, jy = (hash(i * 5.7) - .5) * 6;
      if (y + jy < pileTop(x + jx) + 4) continue;
      out.push([x + jx, y + jy, r * (.88 + .22 * hash(i * 1.9)), (hash(i * 7.3) - .5) * .9, W.bug[Math.floor(hash(i * 2.2) * 4)], hash(i * 9.1) * TAU]);
    }
  }
  return out.sort((p, q) => p[1] - q[1]);
})();
// hòn đá phủ tuyết đỡ đầu khúc gỗ (vẽ trước đống bọ rùa)
export function rock(c) {
  const x = LOG.B[0] - 70, y = GY + 6;
  ell(c, x, y - 150, 120, 165, 0, '#8E86A8'); ell(c, x + 30, y - 190, 70, 110, 0, '#A79FC0');
  ell(c, x - 10, y - 300, 90, 24, 0, W.snow); ell(c, x - 40, y - 12, 130, 26, 0, W.snow);
}
// bọ rùa ngủ (không phải Dot: không khăn, nhỏ, mắt nhắm cười); awake 0..1: mắt mở tròn (hai bạn mới lăn tới)
export function sleepyBug(c, x, y, s, rot = 0, col = W.bug[0], o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  ell(c, 0, .1, 1.04, .82, 0, C.ink);                                // viền mực
  ell(c, 0, 0, 1, .78, 0, col); ell(c, -.28, -.3, .36, .2, -.4, 'rgba(255,255,255,.35)');
  capsule(c, 0, -.74, 0, .74, .06, C.ink);
  for (const [dx, dy, r] of [[-.48, -.15, .17], [.48, -.15, .17], [-.42, .36, .14], [.42, .36, .14]]) circle(c, dx, dy, r, C.ink);
  ell(c, 0, -.84, .46, .3, 0, C.ink);                                // đầu
  c.strokeStyle = C.cream; c.lineWidth = .08; c.lineCap = 'round';
  if (o.awake > .5) { for (const dx of [-.17, .17]) { circle(c, dx, -.88, .1, C.cream); circle(c, dx + .02, -.88, .05, C.ink); } }
  else for (const dx of [-.17, .17]) { c.beginPath(); c.arc(dx, -.92, .09, .2, Math.PI - .2); c.stroke(); }   // mắt nhắm cười
  if (o.glow > 0) { c.save(); c.globalAlpha *= o.glow; c.lineWidth = .3; c.strokeStyle = C.ink; c.beginPath(); c.ellipse(0, -.05, 1.45, 1.2, 0, 0, TAU); c.stroke();
    c.strokeStyle = W.glow; c.lineWidth = .2; c.stroke(); c.restore(); }                // vòng sáng mời đếm (viền mực để nổi trên đống)
  c.restore();
}
// cả đống: thở (phập phồng lệch pha), nảy (bounce 0..1 lan từ chỗ Dot ngả xuống), thở theo nhịp (beat 0..1, cả đống cùng lúc);
// glow: { chỉ số: 0..1 } vòng sáng mời đếm; skip: các con không vẽ
export function pile(c, t, o = {}) {
  const b = o.bounce || 0, sync = o.beat || 0, glow = o.glow || {}, k = o.k ?? 1;
  PILE.forEach(([x, y, s, rot, col, ph], i) => {
    if (o.skip && o.skip.has(i)) return;
    const dist = Math.hypot(x - SEAT[0], y - SEAT[1]), wave = b * Math.max(0, 1 - dist / 420) * Math.sin(Math.max(0, (o.bt || 0) * 18 - dist / 40));
    const br = 1 + .035 * Math.sin(t * 2.1 + ph) * (1 - sync) + .06 * sync;
    sleepyBug(c, x, y - 10 * wave, s * br * k, rot + .25 * wave, col, { glow: glow[i] || 0 });
  });
}
export const bugAt = i => [PILE[i][0], PILE[i][1]];
// con gần điểm (x, y) nhất (để đặt số đếm, vòng sáng)
export const nearest = (x, y, not = []) => PILE.reduce((best, p, i) => (not.includes(i) ? best : best < 0 || Math.hypot(p[0] - x, p[1] - y) < Math.hypot(PILE[best][0] - x, PILE[best][1] - y) ? i : best), -1);

/* ---------- nền: trời mùa đông, đồi xa, hàng thông, mặt tuyết ---------- */
export function winterBack(c, t) {
  c.fillStyle = W.sky; c.fillRect(-3000, -2000, 9000, 6000);
  ell(c, 160, 420, 300, 70, 0, W.skyHi); ell(c, 980, 560, 340, 80, 0, W.skyHi); circle(c, 900, 330, 66, '#FFF6C9');
  ell(c, 80, GY - 150, 720, 230, 0, W.hillD); ell(c, 1000, GY - 190, 780, 270, 0, W.hill); ell(c, -800, GY - 120, 700, 210, 0, W.hill);
  for (const [px, h, s] of [[-420, 460, 1], [-170, 380, .85], [1180, 480, 1.05], [1420, 380, .9], [980, 320, .75]]) pine(c, px, GY - 70, h, s);
}
function pine(c, x, y, h, s) {
  capsule(c, x, y, x, y - h * .25, 26 * s, W.barkD);
  for (let k = 0; k < 3; k++) { const w = (200 - k * 50) * s, y0 = y - h * (.18 + k * .26); poly(c, [[x - w / 2, y0], [x + w / 2, y0], [x, y0 - h * .38]], k % 2 ? W.pine : W.pineD); ell(c, x, y0 - h * .1, w * .28, 12 * s, 0, W.snow); }
}
export function snowGround(c, t) {
  c.fillStyle = W.snow; c.fillRect(-3000, GY - 14, 9000, 3000);
  for (let i = -16; i < 30; i++) ell(c, i * 150, GY - 10 + (i % 3) * 6, 120, 30, 0, W.snow);
  for (let i = -8; i < 16; i++) ell(c, i * 210 + 40, GY + 130 + (i % 2) * 60, 90, 18, 0, W.snowS);
}
// tuyết rơi: ba lớp, lớp gần to và nhanh; wind: gió thổi ngang (px/s, âm = sang trái)
export function snowfall(c, t, o = {}) {
  const x0 = o.x0 ?? -300, x1 = o.x1 ?? 1400, y0 = o.y0 ?? -100, h = o.h ?? 2100, n = o.n ?? 60, k = o.k ?? 1, wind = o.wind || 0;
  for (let i = 0; i < n; i++) {
    const layer = i % 3, sp = (40 + 30 * layer + hash(i + 2) * 30) * k, wx = (x1 - x0);
    const sx = x0 + (((hash(i) * wx + wind * t * (.6 + .4 * layer) + Math.sin(t * (.6 + .3 * layer) + i) * 26 * k) % wx) + wx) % wx;
    const sy = y0 + ((hash(i + 9) * h + t * sp) % h), r = (3 + 3 * layer + hash(i + 4) * 3) * k;
    if (o.shelter !== false && inDen(sx, sy, r)) continue;            // dưới khúc gỗ tuyết không lọt vào: đống bọ rùa khô ráo (FACTS.md §3)
    circle(c, sx, sy, r, o.col || 'rgba(255,255,255,.92)');
  }
}
// cơn gió tuyết thổi ngang ngoài cửa hốc (p 0..1): vệt gió và bông tuyết bay nhanh, cuộn lên khi chạm đầu khúc gỗ
export function gust(c, x, y, w, p, dir = -1) {
  if (p <= 0 || p >= 1) return;
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const q = clamp(p * 1.5 - i * .08), xs = x - dir * w * .5 + dir * w * q, ys = y - 60 + i * 26 + 10 * Math.sin(i * 2 + p * 8), len = 90 + 40 * hash(i);
    if (q <= 0 || q >= 1) continue;
    c.globalAlpha = Math.sin(Math.PI * q) * .95;
    c.beginPath(); c.moveTo(xs, ys); c.quadraticCurveTo(xs - dir * len * .5, ys - 12, xs - dir * len, ys + 4);
    c.strokeStyle = '#7FB8DE'; c.lineWidth = 11 - i * .8; c.stroke(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 6 - i * .5; c.stroke();   // vệt gió xanh nhạt viền trắng: nổi trên tuyết và đá
    circle(c, xs + dir * 14, ys - 6, 5, '#FFFFFF');
  }
  c.restore();
}

/* ---------- chiếc lá khô to (chăn của Dot): (x, y) là tâm lá, rot, s ---------- */
export function bigLeaf(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const shape = dy => { c.beginPath(); c.moveTo(-120, dy); c.quadraticCurveTo(-10, -84 + dy, 120, dy); c.quadraticCurveTo(-10, 70 + dy, -120, dy); c.fill(); };
  c.fillStyle = W.leafD; shape(5); c.fillStyle = W.leaf; shape(0);
  capsule(c, -112, 0, 106, 0, 7, W.leafD); for (const k of [-70, -20, 30, 78]) { capsule(c, k, 0, k + 28, -32, 5, W.leafD); capsule(c, k, 0, k + 28, 30, 5, W.leafD); }
  capsule(c, 108, 0, 140, -6, 8, W.leafD);
  c.restore();
}

/* ---------- chữ: số đếm, chữ "z", chữ to bật lên, dấu hỏi ---------- */
export function countNum(c, s, x, y, t, t0, o = {}) {
  if (t < t0) return; const life = o.life ?? 1.3, a = 1 - ss(seg(t, t0 + life - .3, t0 + life)); if (a <= 0) return;
  c.save(); c.globalAlpha *= a; const rise = 26 * ss(seg(t, t0, t0 + .4));
  popText(c, s, x, y - rise, o.px || 64, C.lemon, C.ink, t, t0, { sh: 5, step: .03, read: o.read ?? false }); c.restore();
}
export function zee(c, x, y, t, t0, px = 44, life = 1.6) {
  const u = seg(t, t0, t0 + life); if (u <= 0 || u >= 1) return;
  c.save(); c.globalAlpha *= Math.sin(Math.PI * u); c.translate(x + 26 * Math.sin(u * 5), y - 120 * u); c.rotate(-.2 + .3 * u);
  popText(c, 'z', 0, 0, px * (.7 + .5 * u), C.cream, W.denD, -1, -1, { sh: 3, read: false }); c.restore();
}
export function bigWord(c, s, x, y, px, fill, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const pu = 1 + .14 * Math.sin(Math.PI * seg(t, t0, t0 + .25)), fade = 1 - ss(seg(t, t1 - .2, t1));
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.rotate(o.rot || 0); c.scale(pu, pu); c.translate(-x, -y);
  popText(c, s, x, y, px, fill, C.ink, t, t0, { step: .03, sh: px * .075 }); c.restore();
}
export function qmark(c, x, y, s, a) {
  if (a <= 0) return;
  c.save(); c.globalAlpha *= a; popText(c, '?', x, y, 70 * s, C.cream, C.ink, -1, -1, { read: false, sh: 5 }); c.restore();
}
// "phụp" tuyết khi Dot ngả xuống
export function poof(c, x, y, r, p) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (i / 8), q = ss(p); c.save(); c.globalAlpha *= 1 - p; circle(c, x + Math.cos(a) * r * (.4 + 1.4 * q), y + Math.sin(a) * r * (.3 + .9 * q), r * (.32 - .18 * p), W.snow); c.restore(); }
}
