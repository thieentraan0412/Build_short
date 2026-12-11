// Đạo cụ của SHORT-018 (Khối Kẹo Phẳng: khối phẳng, không gradient). Cách vẽ bông tuyết sáu cánh học từ films/long-001/props.js (snowflake
// có arms); trời, đồi, thông, tuyết rơi học từ films/short-016/props.js. Dàn cảnh của tập này: hàng rào gỗ, cây trơ có mạng nhện phủ sương,
// mây che mặt trời, bông tuyết trên mặt kính (có cánh tan dần), lưới lục giác của băng, giọt nước.
// Toạ độ cảnh: mặt đất GY = 1400 (khung 1080×1920 ở z = 1).
import { C, circle, ell, capsule, rrect, poly, lerp, clamp, seg, TAU } from '/_shared/kit.js';
import { ss } from '/core/lib.js';

export const W = {
  sky: '#5EC4FF', skyHi: '#9ADCFF', hill: '#BCE6FF', hillD: '#9FD5F7', snow: '#EAF6FF', snowS: '#C6E5FA', snowD: '#A9D6F2',
  trunk: '#6B4A8F', trunkD: '#553A75', wood: '#C9773A', woodD: '#9E5426', woodL: '#E39652',
  glass: '#2F5FC4', glassL: '#4A7CDB', ice: '#BFE6FA', iceD: '#7FC3EC', sun: '#FFD84A', sunD: '#FFB21E', cloud: '#F4FAFF', cloudS: '#D9ECFB',
  drop: '#8FDBFF', dropD: '#3FA9E8', web: 'rgba(255,255,255,.85)',
};
export const GY = 1400;
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };

/* ---------- chữ to bật lên (toạ độ khung) ---------- */
import { popText } from '/_shared/kit.js';
export function bigWord(c, s, x, y, px, fill, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const pu = 1 + .14 * Math.sin(Math.PI * seg(t, t0, t0 + .25)), fade = 1 - ss(seg(t, t1 - .2, t1));
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.rotate(o.rot || 0); c.scale(pu, pu); c.translate(-x, -y);
  popText(c, s, x, y, px, fill, o.shadow || C.ink, t, t0, { step: .03, sh: px * .075 }); c.restore();
}
export function ripple(c, x, y, r, p, col = C.white, n = 3) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < n; i++) {
    const q = p * 1.4 - i * .2; if (q <= 0 || q >= 1) continue;
    c.save(); c.globalAlpha *= 1 - q; c.strokeStyle = col; c.lineWidth = Math.max(2, r * .12 * (1 - q)); c.beginPath(); c.arc(x, y, r * (1 + 1.4 * q), 0, TAU); c.stroke(); c.restore();
  }
}
export function sparkles(c, x, y, r, p, n = 6, col = C.lemon) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + .3, d = r * (.6 + .9 * ss(p)), s = r * .16 * Math.sin(Math.PI * p);
    star4(c, x + Math.cos(a) * d, y + Math.sin(a) * d, s, col);
  }
}
export function star4(c, x, y, s, col) {
  if (s <= 0) return;
  c.fillStyle = col; c.beginPath();
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? s * .32 : s; c.lineTo(x + Math.cos(a - Math.PI / 2) * rr, y + Math.sin(a - Math.PI / 2) * rr); }
  c.closePath(); c.fill();
}

/* ---------- bông tuyết sáu cánh ----------
   arms[i] 0..1: độ dài còn lại của cánh i (tan dần); glow[i] 0..1: cánh i sáng vàng (Dot đếm); cánh 0 chỉ lên, đi theo chiều kim đồng hồ.
   rim: viền xanh để bông tuyết trắng nổi trên mặt kính / trời; core 0..1: tâm lục giác (bông tuyết còn băng) */
export function snowflake(c, x, y, r, rot = 0, o = {}) {
  const arms = o.arms || [1, 1, 1, 1, 1, 1], glow = o.glow || [], col = o.col || C.white, rim = o.rim === undefined ? W.iceD : o.rim, w = r * (o.w || .13);
  c.save(); c.translate(x, y); c.rotate(rot);
  for (const pass of rim ? [0, 1] : [1]) {
    for (let i = 0; i < 6; i++) {
      const L = clamp(arms[i] ?? 1); if (L <= .01) continue;
      c.save(); c.rotate(i * TAU / 6);
      const g = glow[i] || 0, f = pass === 0 ? rim : g > .05 ? C.lemon : col, ww = pass === 0 ? w + r * .07 : w;
      capsule(c, 0, -r * .12, 0, -r * L, ww, f);
      for (const [d, l] of [[.42, .32], [.7, .24]]) {
        if (L < d + .04) continue;
        const k = clamp((L - d) / .25);
        capsule(c, 0, -r * d, -r * l * k, -r * (d + l * .7 * k), ww * .8, f); capsule(c, 0, -r * d, r * l * k, -r * (d + l * .7 * k), ww * .8, f);
      }
      if (pass === 1 && g > .05) circle(c, 0, -r * L, w * (1 + .9 * g), C.cream);
      c.restore();
    }
  }
  const core = o.core ?? 1;
  if (core > .01) {
    const hr = r * .22 * core;
    hexagon(c, 0, 0, hr + (rim ? r * .05 : 0), rim || col); hexagon(c, 0, 0, hr, col); hexagon(c, 0, 0, hr * .5, W.ice);
  }
  c.restore();
}
export function hexagon(c, x, y, r, f, rot = 0) {
  c.fillStyle = f; c.beginPath();
  for (let k = 0; k < 6; k++) { const a = rot + k * TAU / 6 - Math.PI / 2; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  c.closePath(); c.fill();
}
export function hexRing(c, x, y, r, w, col, rot = 0) {
  c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath();
  for (let k = 0; k <= 6; k++) { const a = rot + k * TAU / 6 - Math.PI / 2; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  c.stroke();
}
// lưới các vòng lục giác của băng ([UB] "a lattice of hexagonal rings"), sáng dần từ tâm ra: p 0..1
export function hexLattice(c, x, y, s, p, t, rot = 0) {
  if (p <= 0) return;
  const cells = [[0, 0]];
  for (let k = 0; k < 6; k++) { const a = rot + k * TAU / 6; cells.push([Math.cos(a) * s * 1.73, Math.sin(a) * s * 1.73]); }
  for (let k = 0; k < 6; k++) { const a = rot + k * TAU / 6 + TAU / 12; cells.push([Math.cos(a) * s * 3, Math.sin(a) * s * 3]); }
  cells.forEach(([dx, dy], i) => {
    const q = ss(seg(p, i * .045, i * .045 + .3)); if (q <= 0) return;
    const tw = .75 + .25 * Math.sin(t * 7 + i * 1.7);
    c.save(); c.globalAlpha *= q * tw;
    hexRing(c, x + dx, y + dy, s * .92 * q, s * .2, C.cream, rot + TAU / 12);
    circle(c, x + dx, y + dy, s * .16, C.lemon);
    c.restore();
  });
}
// giọt nước (toạ độ cảnh): tâm phần tròn ở (x, y), bán kính r; stretch > 0: kéo dài lên trên khi trượt / rơi
export function drop(c, x, y, r, stretch = 0) {
  c.save(); c.translate(x, y);
  c.fillStyle = W.dropD; c.beginPath(); c.arc(0, 0, r * 1.08, 0, Math.PI); c.lineTo(0, -r * (1.6 + stretch) * 1.04); c.closePath(); c.fill();
  c.fillStyle = W.drop; c.beginPath(); c.arc(0, 0, r, 0, Math.PI); c.lineTo(0, -r * (1.6 + stretch)); c.closePath(); c.fill();
  circle(c, 0, 0, r, W.drop); circle(c, -r * .35, -r * .25, r * .28, C.white);
  c.restore();
}
export function splash(c, x, y, r, p) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI * (.12 + .76 * i / 5), d = r * (.4 + 1.6 * ss(p));
    c.save(); c.globalAlpha *= 1 - p; circle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .8 + r * 2 * p * p, r * .28 * (1 - .5 * p), W.drop); c.restore();
  }
}

/* ---------- tuyết rơi (toạ độ khung hoặc cảnh): ba lớp, lớp gần to và nhanh ---------- */
export function snowfall(c, t, o = {}) {
  const x0 = o.x0 ?? -200, x1 = o.x1 ?? 1300, y0 = o.y0 ?? -100, h = o.h ?? 2100, n = o.n ?? 60, k = o.k ?? 1, col = o.col || 'rgba(255,255,255,.92)', a = o.a ?? 1;
  if (a <= .01) return;
  c.save(); c.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const layer = i % 3, sp = (40 + 30 * layer + hash(i + 2) * 30) * k, sx = x0 + hash(i) * (x1 - x0) + Math.sin(t * (.6 + .3 * layer) + i) * 26 * k;
    const sy = y0 + ((hash(i + 9) * h + t * sp) % h), r = (3 + 3 * layer + hash(i + 4) * 3) * k;
    circle(c, sx, sy, r, col);
  }
  c.restore();
}

/* ---------- trời, mặt trời, mây ---------- */
export const SUN = { x: 845, y: 470, r: 70 };
// sunOut 0..1: mây trôi khỏi mặt trời; burst 0..1: tia nắng bừng ra
export function winterSky(c, t, o = {}) {
  c.fillStyle = W.sky; c.fillRect(-3000, -2000, 9000, 6000);
  ell(c, 200, 330, 260, 70, 0, W.skyHi); ell(c, 1000, 560, 260, 60, 0, W.skyHi);
  const out = o.sunOut || 0, burst = o.burst || 0;
  if (out > .02) {
    c.save(); c.translate(SUN.x, SUN.y); c.rotate(t * .25);
    c.fillStyle = `rgba(255,216,74,${.35 * out})`;
    for (let k = 0; k < 12; k++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(-SUN.r * .22, -SUN.r * 1.1); c.lineTo(0, -SUN.r * (1.7 + .5 * burst)); c.lineTo(SUN.r * .22, -SUN.r * 1.1); c.fill(); }
    c.restore();
  }
  circle(c, SUN.x, SUN.y, SUN.r * (1.25 + .25 * burst), `rgba(255,236,150,${.4 + .3 * out})`);
  circle(c, SUN.x, SUN.y, SUN.r, W.sun); circle(c, SUN.x - 16, SUN.y - 14, SUN.r * .55, '#FFE885');
  cloud(c, SUN.x - 10 + 330 * ss(out), SUN.y + 18, 1.0);
  cloud(c, 260 + 20 * Math.sin(t * .2), 420, .7);
}
export function cloud(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 40, 170, 40, 0, W.cloudS);
  for (const [dx, dy, r] of [[-110, 10, 62], [-40, -30, 82], [50, -16, 72], [120, 14, 56]]) circle(c, dx, dy, r, W.cloud);
  rrect(c, -165, 6, 330, 58, 29, W.cloud);
  c.restore();
}

/* ---------- vườn tuyết: đồi xa, thông, cây trơ có mạng nhện, hàng rào gỗ, mặt tuyết ---------- */
export const TREE = { x: 330 };
export const WEB = { x: 470, y: 372 };                        // tâm mạng nhện dưới cành (toạ độ cảnh)
export function winterGround(c, t, o = {}) {
  ell(c, 120, GY - 140, 700, 230, 0, W.hillD); ell(c, 980, GY - 170, 760, 260, 0, W.hill); ell(c, 1700, GY - 120, 700, 200, 0, W.hillD);
  for (const [fx, h, s] of [[-140, 430, 1], [1180, 470, 1.05], [1420, 380, .9]]) pine(c, fx, GY - 80, h, s);
  bareTree(c, TREE.x, GY - 60, t);
  fence(c, -500, 1500, GY - 10);
  c.fillStyle = W.snow; c.fillRect(-3000, GY - 20, 9000, 3000);
  for (let i = -16; i < 30; i++) ell(c, i * 150, GY - 16 + (i % 3) * 7, 120, 34, 0, W.snow);
  for (let i = -8; i < 16; i++) ell(c, i * 210 + 40, GY + 120 + (i % 2) * 60, 90, 18, 0, W.snowS);
}
function pine(c, x, y, h, s) {
  rrect(c, x - 14 * s, y - h, 28 * s, h + 30, 14 * s, W.trunk);
  for (const [dy, dx, sd] of [[.62, 92, 1], [.44, 80, -1], [.8, 70, -1]]) {
    capsule(c, x, y - h * dy, x + sd * dx * s, y - h * dy - 40 * s, 13 * s, W.trunk);
    ell(c, x + sd * dx * s * .85, y - h * dy - 46 * s, 40 * s, 12 * s, -sd * .35, W.snow);
  }
  ell(c, x, y - h - 6, 26 * s, 12 * s, 0, W.snow);
}
// cây trơ lá bên trái: một cành vươn sang phải, mạng nhện phủ sương treo dưới cành (trứng phục sinh: Spindle)
function bareTree(c, x, y, t) {
  rrect(c, x - 26, 300, 52, y - 300 + 30, 26, W.woodD);
  capsule(c, x, 360, WEB.x + 90, 322, 18, W.woodD); capsule(c, x + 40, 352, x + 70, 300, 12, W.woodD);
  capsule(c, x, 520, x - 150, 440, 16, W.woodD); capsule(c, x - 80, 486, x - 110, 430, 10, W.woodD);
  ell(c, WEB.x + 20, 316, 90, 12, -.05, W.snow); ell(c, x - 100, 448, 60, 10, .5, W.snow); ell(c, x, 296, 34, 12, 0, W.snow);
  web(c, WEB.x, WEB.y, 52, t);
}
export function web(c, x, y, r, t) {
  c.save(); c.strokeStyle = W.web; c.lineWidth = 2.4; c.lineCap = 'round';
  const top = y - r * .9;
  for (let k = 0; k < 7; k++) { const a = Math.PI * (.08 + .84 * k / 6); c.beginPath(); c.moveTo(x, top); c.lineTo(x + Math.cos(a) * r * 1.1, top + Math.sin(a) * r * 1.7); c.stroke(); }
  for (let ring = 1; ring <= 4; ring++) {
    const rr = r * ring / 4; c.beginPath();
    for (let k = 0; k <= 6; k++) { const a = Math.PI * (.08 + .84 * k / 6); const px = x + Math.cos(a) * rr * 1.1, py = top + Math.sin(a) * rr * 1.7; k ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.stroke();
  }
  for (let k = 0; k < 5; k++) circle(c, x - r * .6 + k * r * .3, top + r * (.6 + .3 * (k % 2)), 2.6, C.white);   // hạt sương
  c.restore();
}
// hàng rào gỗ phủ tuyết (sau lưng nhân vật)
function fence(c, x0, x1, y) {
  const top = y - 175;
  rrect(c, x0, top + 40, x1 - x0, 22, 8, W.woodD); rrect(c, x0, top + 112, x1 - x0, 22, 8, W.woodD);
  for (let x = x0; x < x1; x += 84) {
    rrect(c, x, top, 52, 175, 10, W.wood); rrect(c, x + 34, top + 8, 10, 160, 5, W.woodL);
    poly(c, [[x, top + 6], [x + 26, top - 20], [x + 52, top + 6]], W.wood);
    ell(c, x + 26, top - 10, 30, 12, 0, W.snow);
  }
}
