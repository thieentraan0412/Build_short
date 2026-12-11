// Đạo cụ của SHORT-017 (Kẹo Phẳng: khối phẳng, không gradient). Tuyết, trời, mặt đất, tổ ong gỗ, quả bóng ong nhiệt học kỹ thuật vẽ từ
// films/short-016/props.js (chép về đây, không import chéo); tổ ong trên chân đế, khung sáp cắt ngang trong kính ấm, kính đóng băng, chiếc khăn,
// cuộn khăn đầy ong, ong tí hon bay thành dòng, mạng nhện góc mái là của tập này.
// Toạ độ cảnh: sân khấu vườn tuyết, mặt đất GY = 1400 (khung 1080×1920 ở z = 1). Mọi chuyển động lặp đều tuần hoàn theo DUR (vòng lặp liền).
import { C, circle, ell, capsule, rrect, poly, popText, lerp, clamp, seg, TAU } from '/_shared/kit.js';
import { ss } from '/core/lib.js';

export const W = {
  sky: '#5EC4FF', skyHi: '#9ADCFF', hill: '#BCE6FF', hillD: '#9FD5F7', snow: '#EAF6FF', snowS: '#C6E5FA', snowD: '#A9D6F2',
  trunk: '#6B4A8F', trunkD: '#553A75', wood: '#C9773A', woodD: '#9E5426', woodL: '#E39652', stand: '#8A4E2B', standD: '#6B3A1F',
  coldA: '#2E2482', coldB: '#4B40BE', coldC: '#6C63DA', hot0: '#FF4E2A', hot1: '#FF8A2F', hot2: '#FFC43D', hot3: '#FFF1A6',
  wax: '#5B4FC9', waxD: '#463BAE', frost: '#F4FBFF', frostD: '#CFE9FA', web: 'rgba(255,255,255,.85)',
};
export const GY = 1400;
export const DURP = 25;                                                       // chu kỳ của mọi chuyển động lặp (= DUR của phim)
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const mod = (a, b) => ((a % b) + b) % b;
export const osc = (t, n, ph = 0) => Math.sin(TAU * n * t / DURP + ph);       // dao động tuần hoàn đúng theo vòng lặp

/* ---------- chữ to bật lên (toạ độ khung), dấu hỏi, vòng gợn ---------- */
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
export function ripple(c, x, y, r, p, col = C.mint, n = 3) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < n; i++) {
    const q = p * 1.4 - i * .2; if (q <= 0 || q >= 1) continue;
    c.save(); c.globalAlpha *= 1 - q; c.strokeStyle = col; c.lineWidth = Math.max(2, r * .16 * (1 - q)); c.beginPath(); c.arc(x, y, r * (1 + 1.6 * q), 0, TAU); c.stroke(); c.restore();
  }
}

/* ---------- bông tuyết sáu cánh, tuyết rơi (tuần hoàn theo DURP: khung cuối khớp khung đầu) ---------- */
export function snowflake(c, x, y, r, rot = 0, col = C.white) {
  c.save(); c.translate(x, y); c.rotate(rot);
  const w = r * .14;
  for (let i = 0; i < 6; i++) {
    c.save(); c.rotate(i * TAU / 6);
    capsule(c, 0, 0, 0, -r, w, col);
    for (const [d, l] of [[.42, .32], [.7, .24]]) { capsule(c, 0, -r * d, -r * l, -r * (d + l * .7), w * .8, col); capsule(c, 0, -r * d, r * l, -r * (d + l * .7), w * .8, col); }
    c.restore();
  }
  circle(c, 0, 0, r * .22, col); circle(c, 0, 0, r * .1, W.snowD);
  c.restore();
}
// o.wind 0..1: gió thổi ngang (gag), tuyết nghiêng thành vệt
export function snowfall(c, t, o = {}) {
  const x0 = o.x0 ?? -200, x1 = o.x1 ?? 1300, y0 = o.y0 ?? -100, h = o.h ?? 2100, n = o.n ?? 60, k = o.k ?? 1, col = o.col || 'rgba(255,255,255,.92)', wind = o.wind || 0;
  for (let i = 0; i < n; i++) {
    const layer = i % 3, m = 1 + (layer === 2 ? 1 : 0) + (hash(i + 2) > .7 ? 1 : 0);
    const sway = osc(t, 2 + layer, i) * 26 * k, gx = wind * (180 + 120 * layer) * k;
    const sx = x0 + mod(hash(i) * (x1 - x0) + sway + gx * (.6 + hash(i + 5) * .8), x1 - x0);
    const sy = y0 + mod(hash(i + 9) * h + t / DURP * m * h, h), r = (3 + 3 * layer + hash(i + 4) * 3) * k;
    if (wind > .05) { c.save(); c.globalAlpha *= .9; capsule(c, sx - wind * 26 * k, sy - wind * 4, sx, sy, r * 1.6, col); c.restore(); }
    else circle(c, sx, sy, r, col);
  }
}

/* ---------- vườn tuyết: trời, đồi xa, hàng thông, mặt tuyết ---------- */
export function winterSky(c, t, o = {}) {
  c.fillStyle = o.heat ? W.coldA : W.sky; c.fillRect(-3000, -2000, 9000, 6000);
  if (!o.heat) { ell(c, 200, 330, 260, 70, 0, W.skyHi); ell(c, 900, 470, 320, 80, 0, W.skyHi); circle(c, 880, 300, 70, '#FFF6C9'); }
}
export function winterGround(c, t, o = {}) {
  const heat = o.heat || 0, hill = heat ? W.coldB : W.hill, hillD = heat ? W.coldB : W.hillD, snow = heat ? W.coldC : W.snow, snowS = heat ? W.coldB : W.snowS;
  ell(c, 120, GY - 150, 700, 240, 0, hillD); ell(c, 1000, GY - 170, 760, 260, 0, hill); ell(c, 1720, GY - 120, 700, 200, 0, hillD);
  for (const [fx, h, s] of [[-140, 440, 1], [40, 360, .85], [1240, 470, 1.05], [1470, 380, .9]]) pine(c, fx, GY - 80, h, s, heat);
  c.fillStyle = snow; c.fillRect(-3000, GY - 20, 9000, 3000);
  for (let i = -16; i < 30; i++) ell(c, i * 150, GY - 16 + (i % 3) * 7, 120, 34, 0, snow);
  for (let i = -8; i < 16; i++) ell(c, i * 210 + 40, GY + 120 + (i % 2) * 60, 90, 18, 0, snowS);
}
function pine(c, x, y, h, s, heat) {
  const tr = heat ? W.coldB : W.trunk, sn = heat ? W.coldC : W.snow;
  rrect(c, x - 14 * s, y - h, 28 * s, h + 30, 14 * s, tr);
  for (const [dy, dx, sd] of [[.62, 92, 1], [.44, 80, -1], [.8, 70, -1]]) {
    capsule(c, x, y - h * dy, x + sd * dx * s, y - h * dy - 40 * s, 13 * s, tr);
    ell(c, x + sd * dx * s * .85, y - h * dy - 46 * s, 40 * s, 12 * s, -sd * .35, sn);
  }
  ell(c, x, y - h - 6, 26 * s, 12 * s, 0, sn);
}

/* ---------- tổ ong gỗ trên chân đế, có bậc (hiên) bên phải để cuộn khăn nằm; mạng nhện ở góc dưới mái bên trái ---------- */
export const HIVE = { x: 360, s: .62, top: GY - 140 };                        // top: mặt chân đế (đáy tổ)
export const doorPt = () => [HIVE.x, HIVE.top - 28 * HIVE.s];                 // cửa tổ (khe ngang ở đáy)
export const porchPt = () => [HIVE.x + 140, HIVE.top];                        // hiên bên phải cửa tổ
export const webPt = () => [HIVE.x + 150 * HIVE.s, HIVE.top - 480 * HIVE.s];  // góc dưới mái bên phải
export function hiveStand(c, heat = 0) {
  const x = HIVE.x, y = HIVE.top, s1 = heat ? W.coldB : W.stand, s2 = heat ? W.coldA : W.standD, sn = heat ? W.coldC : W.snow;
  for (const dx of [-95, 70, 215]) rrect(c, x + dx, y + 4, 26, GY - y + 6, 10, s2);
  rrect(c, x - 130, y - 4, 380, 30, 12, s1); ell(c, x + 60, y - 6, 196, 12, 0, sn);
  ell(c, x + 205, y - 10, 46, 12, 0, sn);
}
export function hiveBox(c, x, y, s, heat = 0, t = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const hum = o.hum || 0; if (hum > 0) { const k = 1 + .012 * hum * Math.sin(t * 60); c.scale(k, 1 / k); }
  const wd = heat ? W.coldB : W.woodD, w1 = heat ? W.coldB : W.wood, w2 = heat ? W.coldC : W.woodL, sn = heat ? W.coldC : W.snow;
  rrect(c, -160, -20, 320, 40, 8, wd);
  for (let i = 0; i < 3; i++) rrect(c, -140, -150 - i * 130, 280, 128, 8, i % 2 ? w1 : w2);
  rrect(c, -170, -540, 340, 60, 10, wd); ell(c, 0, -548, 180, 40, 0, sn); ell(c, -90, -560, 70, 22, 0, sn); ell(c, 100, -556, 54, 16, 0, sn);
  for (let i = 0; i < 3; i++) ell(c, 0, -150 - i * 130 + 4, 120, 7, 0, sn);                  // tuyết đọng trên gờ mỗi tầng
  rrect(c, -50, -36, 100, 16, 8, heat ? W.coldA : '#3A1E0A');                                 // khe cửa tổ
  if (o.glow > 0) { c.save(); c.globalAlpha *= o.glow; rrect(c, -46, -34, 92, 12, 6, W.hot1); c.restore(); }   // hơi ấm hắt ra khe cửa
  c.restore();
}
// mạng nhện nhỏ ở góc dưới mái bên phải (toạ độ cảnh), r: cỡ; nan toả xuống và sang trái
export function cobweb(c, x, y, r, a = 1) {
  c.save(); c.globalAlpha *= a; c.strokeStyle = W.web; c.lineWidth = Math.max(1.2, r * .035); c.lineCap = 'round';
  const A = [0, .45, .9, 1.35].map(k => Math.PI - k - .05);
  for (const a0 of A) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); c.stroke(); }
  for (const q of [.35, .65, .95]) { c.beginPath(); A.forEach((a0, i) => { const px = x + Math.cos(a0) * r * q, py = y + Math.sin(a0) * r * q; i ? c.quadraticCurveTo(x + Math.cos(a0 - .22) * r * q * .9, y + Math.sin(a0 - .22) * r * q * .9, px, py) : c.moveTo(px, py); }); c.stroke(); }
  c.restore();
}

/* ---------- trong tổ, kính ấm: vách tím lạnh, khung sáp cắt ngang, ô mật phía trên, quả bóng ong (toạ độ trong tổ: tâm quả bóng 0, 0) ---------- */
export function combWorld(c, t, o = {}) {
  c.fillStyle = W.coldA; c.fillRect(-900, -900, 1800, 1800);
  for (const fx of [-170, -100, -30, 40, 110, 180]) {                                         // khung sáp: thanh dọc
    rrect(c, fx - 22, -260, 44, 520, 14, W.wax);
    for (let j = 0; j < 9; j++) { const hy = -230 + j * 54; c.fillStyle = W.waxD; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + Math.PI / 6, px = fx + Math.cos(a) * 12, py = hy + Math.sin(a) * 12; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fill(); }
  }
  rrect(c, -230, -300, 460, 30, 10, W.coldB);                                                 // thanh ngang trên cùng
  for (let j = 0; j < 7; j++) circle(c, -150 + j * 50, -215, 9, W.coldC);                    // ô mật (nguội: tím nhạt trong kính ấm)
}
// quả bóng ong: các vòng nhiệt phẳng sáng dần vào tâm; ong nhỏ xếp xoắn ốc. o.huddle 0..1: co lại; o.shiver 0..1: nhịp run (ong giật nhẹ, tâm sáng
// thêm); o.heat 0..1: hiện dần; o.glow: thêm độ rực; o.hole: chừa tâm cho Waggle; o.detail 0..1: cánh và đầu ong
export function beeBall(c, cx, cy, R, t, o = {}) {
  const heat = o.heat ?? 1; if (heat <= 0) return;
  const hud = o.huddle ?? 1, sh = o.shiver || 0, glow = o.glow || 0, detail = o.detail || 0;
  const RR = R * (1.18 - .18 * hud), pulse = 1 + .03 * osc(t, 40) + .06 * sh;
  c.save(); c.globalAlpha *= heat;
  circle(c, cx, cy, RR * 1.3 * pulse, `rgba(255,78,42,${.3 + .2 * glow})`);
  circle(c, cx, cy, RR * pulse, W.hot0); circle(c, cx, cy, RR * .74 * pulse, W.hot1); circle(c, cx, cy, RR * (.48 + .06 * glow) * pulse, W.hot2);
  circle(c, cx, cy, RR * (.24 + .1 * glow + .08 * sh) * pulse, W.hot3);
  const n = o.n ?? 52;
  for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, rr0 = .18 + .8 * Math.sqrt(1 - u), rr = RR * rr0;
    if (o.hole && rr < o.hole) continue;
    const core = rr0 < .55, jit = sh * (core ? 1 : .45) * R * .04;
    const a = i * 2.39996 + .06 * osc(t, 30, i), x = cx + Math.cos(a) * rr + jit * Math.sin(t * 95 + i), y = cy + Math.sin(a) * rr * .92 + jit * Math.cos(t * 83 + i * 2);
    const bw = R * .085, rot = a + Math.PI / 2;
    c.save(); c.translate(x, y); c.rotate(rot);
    ell(c, 0, 0, bw, bw * .66, 0, rr0 > .7 ? '#FFB13A' : C.lemon);
    c.fillStyle = 'rgba(30,27,58,.55)'; c.fillRect(-bw * .2, -bw * .62, bw * .16, bw * 1.24); c.fillRect(bw * .25, -bw * .55, bw * .14, bw * 1.1);
    if (detail > 0) { c.globalAlpha *= detail; circle(c, -bw * .95, 0, bw * .42, C.ink); ell(c, 0, -bw * .7, bw * .55, bw * .3, -.3, 'rgba(239,255,250,.8)'); }
    if (sh > .25 && core) { c.strokeStyle = 'rgba(255,241,166,.9)'; c.lineWidth = bw * .18; c.lineCap = 'round'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(0, 0, bw * 1.35, sd > 0 ? -.6 : Math.PI - .6, sd > 0 ? .6 : Math.PI + .6); c.stroke(); } }
    c.restore();
  }
  c.restore();
}
// vòng hơi ấm toả ra từ tâm (p 0..1)
export function heatWave(c, x, y, r, p, col = W.hot3) {
  if (p <= 0 || p >= 1) return;
  c.save(); c.globalAlpha *= (1 - p) * .9; c.strokeStyle = col; c.lineWidth = Math.max(3, r * .12 * (1 - p)); c.beginPath(); c.arc(x, y, r * (1 + 2.2 * p), 0, TAU); c.stroke(); c.restore();
}
// làn hơi ấm bay lên (toạ độ cảnh), p 0..1
export function steamPuff(c, x, y, s, p) {
  if (p <= 0 || p >= 1) return;
  c.save(); c.globalAlpha *= Math.sin(Math.PI * p) * .85;
  const yy = y - 70 * s * p, k = s * (.6 + .7 * p);
  for (const [dx, dy, r] of [[0, 0, 18], [16, -10, 13], [-14, -8, 12]]) circle(c, x + dx * k, yy + dy * k, r * k, '#FFE9C9');
  c.restore();
}

/* ---------- băng trên mặt kính: phủ trắng có tinh thể; lau sạch theo một quạt quét (toạ độ khung, tâm kính x, y, bán kính r) ---------- */
export function frostLens(c, x, y, r, amt, wipe = 0, t = 0) {
  if (amt <= 0 || wipe >= 1) return;
  c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  if (wipe > 0) {                                                                             // phần đã lau: quạt quét theo chiều kim đồng hồ từ trên
    const a0 = -Math.PI / 2, a1 = a0 + TAU * ss(wipe);
    c.beginPath(); c.rect(x - r - 2, y - r - 2, 2 * r + 4, 2 * r + 4); c.moveTo(x, y); c.arc(x, y, r + 4, a1, a0, true); c.closePath(); c.clip('evenodd');
  }
  c.globalAlpha *= amt;
  c.fillStyle = 'rgba(244,251,255,.93)'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.strokeStyle = W.frostD; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) {                                                               // tinh thể băng mọc từ mép vào
    const a = i * TAU / 9 + .3, px = x + Math.cos(a) * r * .92, py = y + Math.sin(a) * r * .92;
    c.lineWidth = r * .025; c.beginPath(); c.moveTo(px, py); c.lineTo(px - Math.cos(a) * r * .36, py - Math.sin(a) * r * .36); c.stroke();
    for (const q of [.12, .22]) { const bx = px - Math.cos(a) * r * q, by = py - Math.sin(a) * r * q; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.cos(a + sd * 2.4) * r * .08, by + Math.sin(a + sd * 2.4) * r * .08); c.stroke(); } }
  }
  snowflake(c, x + r * .1, y - r * .05, r * .18, .2, W.frostD);
  c.restore();
}

/* ---------- ong tí hon (không phải Waggle): thân chanh sọc mực, cánh trong, mắt chấm ---------- */
export function miniBee(c, x, y, s, rot = 0, flap = 0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const wk = .55 + .45 * Math.abs(Math.cos(flap));
  if (!o.noWings) { c.save(); c.globalAlpha *= .85; ell(c, -2, -9, 7, 9 * wk, -.35, 'rgba(239,255,250,.95)'); ell(c, 4, -9, 6, 8 * wk, .35, 'rgba(239,255,250,.85)'); c.restore(); }
  ell(c, 0, 0, 12, 8, 0, C.lemon);
  c.fillStyle = C.ink; c.fillRect(-4, -7.5, 3, 15); c.fillRect(3, -7, 3, 14);
  circle(c, 11, -1, 6, C.lemon); circle(c, 13, -2, 1.8, C.ink);
  c.restore();
}

/* ---------- chiếc khăn của Miss Loupe (màu của rig: trời / trời nhạt): dải mềm theo một đường gấp khúc ---------- */
export function scarfBand(c, pts, w) {
  if (pts.length < 2) return;
  c.save(); c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = C.sky; c.lineWidth = w; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  c.strokeStyle = C.skyL; c.lineWidth = w * .3; c.setLineDash([w * .5, w * .9]); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  c.setLineDash([]);
  const e = pts[pts.length - 1], d = pts[pts.length - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]);   // tua khăn ở đầu cuối
  for (const k of [-1, 0, 1]) capsule(c, e[0], e[1], e[0] + Math.cos(a + k * .35) * w * .9, e[1] + Math.sin(a + k * .35) * w * .9, w * .18, C.skyL);
  c.restore();
}
// cuộn khăn đầy ong (toạ độ cảnh, tâm x, đáy y): puff 0..1 phồng lên; warm 0..1 sọc ấm; heads: các đầu ong ló ra; t cho chớp mắt
export function scarfRoll(c, x, y, s, puff = 0, warm = 0, t = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * (1 + .05 * puff), s * (1 + .16 * puff));
  if (warm > 0) { c.save(); c.globalAlpha *= .45 * warm; ell(c, 0, -46, 150, 76, 0, W.hot2); c.restore(); }
  ell(c, 0, -2, 118, 12, 0, 'rgba(30,27,58,.16)');
  rrect(c, -112, -88, 224, 88, 44, C.sky);
  c.fillStyle = C.skyL; for (const dx of [-70, -26, 18, 62]) { c.beginPath(); c.roundRect(dx, -86, 18, 84, 9); c.fill(); }
  if (warm > 0) { c.save(); c.globalAlpha *= .55 * warm; for (const dx of [-48, -4, 40]) rrect(c, dx, -84, 12, 80, 6, W.hot2); c.restore(); }
  for (const k of [-1, 0, 1]) capsule(c, 112, -40 + k * 14, 140, -30 + k * 20, 9, C.skyL);     // tua khăn
  const heads = o.heads ?? [[-112, -48, 1], [-60, -88, .9], [8, -90, 1], [74, -86, .9]];
  heads.forEach(([hx, hy, k], i) => {                                                         // đầu ong ló ra ở đầu cuộn và mép trên
    const bob = 3 * Math.sin(t * 9 + i * 1.7);
    circle(c, hx, hy + bob, 15 * k, C.lemon); circle(c, hx - 5 * k, hy - 2 + bob, 3 * k, C.ink); circle(c, hx + 5 * k, hy - 2 + bob, 3 * k, C.ink);
    c.strokeStyle = C.ink; c.lineWidth = 2.4 * k; c.lineCap = 'round';
    c.beginPath(); c.arc(hx, hy + 3 + bob, 5 * k, .2, Math.PI - .2); c.stroke();
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(hx + sd * 4 * k, hy - 12 * k + bob); c.lineTo(hx + sd * 9 * k, hy - 22 * k + bob); c.stroke(); circle(c, hx + sd * 9 * k, hy - 22 * k + bob, 2.6 * k, C.ink); }
  });
  c.restore();
}
