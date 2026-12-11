// Đạo cụ của SHORT-020 (Kẹo Phẳng Viền: khối phẳng, viền mực, không gradient). Bàn của Albie trong căn phòng mùa đông (cửa sổ có tuyết),
// hũ bút (Rollo nấp sau), sợi tơ, sticker dệt bằng tơ (kỹ thuật vẽ học từ films/long-002/props.js silkSticker), cận mặt Spindle tám mắt.
// Toạ độ cảnh: mặt bàn GY = 1400 (khung 1080×1920 ở z = 1).
import { C, circle, ell, capsule, rrect, popText, subFont, lerp, clamp, seg, TAU, back } from '/_shared/kit.js';
import { star } from '/_shared/characters/face.js';
import { ss } from '/core/lib.js';

export const W = {
  wall: '#7FCBFF', wallS: '#6DBDF4', wallD: '#4FA6E6', frame: '#FFF8E7', frameD: '#E6D6B8', sky: '#C9E8FF', skyD: '#A8D8FA', snow: '#FFFFFF',
  hill: '#E9F6FF', hillD: '#CFE9FB', wood: '#E39652', woodL: '#F2B070', woodD: '#C9773A', wood2: '#D48444',
  cup: '#5A33D6', cupL: '#7A5BE6', silk: '#F4F1FF', silkD: '#C9C2EA', lav: '#9A86E6', paper: '#FFF4DA', paperD: '#EBDDBC',
  web: 'rgba(255,255,255,.85)', glow: '#FFE34D',
};
export const GY = 1400;
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
// hình có viền mực (Kẹo Phẳng Viền)
export function inked(c, pathFn, fill, lw = 6, ink = C.ink) {
  c.beginPath(); pathFn(c); c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = ink; c.lineJoin = 'round'; c.stroke();
}

/* ---------- chữ to bật lên (toạ độ khung), dấu hỏi, vòng gợn ---------- */
export function bigWord(c, s, x, y, px, fill, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const pu = 1 + .14 * Math.sin(Math.PI * seg(t, t0, t0 + .25)), fade = 1 - ss(seg(t, t1 - .2, t1));
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.rotate(o.rot || 0); c.scale(pu, pu); c.translate(-x, -y);
  popText(c, s, x, y, px, fill, C.ink, t, t0, { step: .03, sh: px * .075, read: o.read ?? true }); c.restore();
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
export function labelTag(c, s, x, y, px, ink, bg) {
  c.save(); c.font = subFont(px); const w = c.measureText(s).width + px * .9, h = px * 1.35;
  rrect(c, x - w / 2 + 6, y - h / 2 + 8, w, h, h / 2, 'rgba(30,27,58,.25)'); rrect(c, x - w / 2, y - h / 2, w, h, h / 2, bg); c.restore();
  popText(c, s, x, y + px * .36, px, ink, null, -1, -1, { font: subFont });
}
// số đếm tròn bật lên (toạ độ đang vẽ): vòng màu, viền mực, số trắng
export function countPop(c, n, x, y, t, t0, o = {}) {
  if (t < t0) return;
  const r = o.r || 34, p = back(seg(t, t0, t0 + .28), 2.6), fade = o.t1 ? 1 - ss(seg(t, o.t1 - .25, o.t1)) : 1;
  if (fade <= 0) return;
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.scale(p, p);
  circle(c, 3, 5, r, 'rgba(30,27,58,.3)'); circle(c, 0, 0, r + 4, C.ink); circle(c, 0, 0, r, o.fill || C.berry);
  popText(c, String(n), 0, r * .42, r * 1.25, C.cream, null, -1, -1, { read: o.read ?? false, sh: 0 });   // số đếm đi cùng lời đếm: biểu tượng, không phải chữ để đọc
  c.restore();
}

/* ---------- tuyết ngoài cửa sổ ---------- */
export function snowfall(c, t, o = {}) {
  const x0 = o.x0 ?? -200, x1 = o.x1 ?? 1300, y0 = o.y0 ?? -100, h = o.h ?? 2100, n = o.n ?? 60, k = o.k ?? 1, col = o.col || 'rgba(255,255,255,.92)';
  for (let i = 0; i < n; i++) {
    const layer = i % 3, sp = (40 + 30 * layer + hash(i + 2) * 30) * k, sx = x0 + hash(i) * (x1 - x0) + Math.sin(t * (.6 + .3 * layer) + i) * 26 * k;
    const sy = y0 + ((hash(i + 9) * h + t * sp) % h), r = (3 + 3 * layer + hash(i + 4) * 3) * k;
    circle(c, sx, sy, r, col);
  }
}

/* ---------- căn phòng: tường xanh có chấm, cửa sổ tuyết (trái), mạng nhện nhỏ góc cửa sổ, kệ, mặt bàn gỗ ---------- */
export const WIN = { x: 70, y: 470, w: 440, h: 470 };
export function room(c, t, o = {}) {
  c.fillStyle = W.wall; c.fillRect(-900, -1200, 3000, GY + 1200);
  for (let y = -1150; y < GY; y += 110) for (let x = -880 + ((y / 110) & 1) * 55; x < 2100; x += 110) circle(c, x, y, 9, W.wallS);   // giấy dán tường chấm
  // cửa sổ: bầu trời tuyết, đồi tuyết, tuyết rơi
  const w = WIN;
  rrect(c, w.x - 30, w.y - 30, w.w + 60, w.h + 60, 34, C.ink); rrect(c, w.x - 24, w.y - 24, w.w + 48, w.h + 48, 30, W.frame);
  rrect(c, w.x, w.y, w.w, w.h, 14, W.sky);
  c.save(); c.beginPath(); c.roundRect(w.x, w.y, w.w, w.h, 14); c.clip();
  ell(c, w.x + 90, w.y + w.h + 40, 260, 150, 0, W.hill); ell(c, w.x + 360, w.y + w.h + 70, 280, 170, 0, W.hillD);
  snowfall(c, t, { x0: w.x - 40, x1: w.x + w.w + 40, y0: w.y - 40, h: w.h + 80, n: 26, k: .8 });
  c.restore();
  rrect(c, w.x + w.w / 2 - 10, w.y, 20, w.h, 6, W.frame); rrect(c, w.x, w.y + w.h / 2 - 10, w.w, 20, 6, W.frame);
  rrect(c, w.x - 50, w.y + w.h + 22, w.w + 100, 30, 12, W.frameD);
  // mạng nhện nhỏ ở góc trên phải của khung cửa sổ: nhà của Spindle
  cobweb(c, w.x + w.w + 18, w.y - 18, 120, t, o.web ?? 1);
  // kệ trên tường bên phải: hai cuốn sách, một chậu cây nhỏ
  rrect(c, 640, 560, 420, 26, 10, W.woodD);
  inked(c, cc => cc.roundRect(680, 430, 58, 132, 8), C.berry, 5); inked(c, cc => cc.roundRect(745, 452, 50, 110, 8), C.mango, 5);
  inked(c, cc => { cc.moveTo(930, 562); cc.lineTo(910, 498); cc.lineTo(1010, 498); cc.lineTo(990, 562); cc.closePath(); }, C.tang, 5);
  for (const [dx, a] of [[-24, -.5], [0, 0], [24, .5]]) { c.save(); c.translate(960 + dx, 500); c.rotate(a); inked(c, cc => cc.ellipse(0, -38, 16, 40, 0, 0, TAU), C.leaf, 4); c.restore(); }
  // mặt bàn gỗ
  rrect(c, -900, GY - 26, 3000, 1400, 0, W.wood);
  rrect(c, -900, GY - 30, 3000, 14, 0, W.woodL);
  for (let i = 0; i < 7; i++) capsule(c, -900, GY + 46 + i * 64, 2100, GY + 52 + i * 64, 4, 'rgba(158,84,38,.3)');
}
// mạng nhện góc (toạ độ góc trên phải x, y; R bán kính): tia và vòng, rung nhẹ
export function cobweb(c, x, y, R, t, a = 1) {
  if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.strokeStyle = W.web; c.lineWidth = 3; c.lineCap = 'round';
  const A0 = Math.PI * .5, A1 = Math.PI;
  for (let i = 0; i <= 5; i++) { const g = lerp(A0, A1, i / 5); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(g) * R, y + Math.sin(g) * R); c.stroke(); }
  for (let k = 1; k <= 4; k++) {
    const rr = R * k / 4.4 + 2 * Math.sin(t * 2 + k); c.beginPath();
    for (let i = 0; i <= 5; i++) { const g = lerp(A0, A1, i / 5), px = x + Math.cos(g) * rr, py = y + Math.sin(g) * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.stroke();
  }
  c.restore();
}
// hũ bút trên bàn (Rollo nấp phía sau)
export const CUP = { x: 915, w: 150, h: 200 };
export function pencilCup(c, t) {
  const x = CUP.x, y = GY;
  [[-38, C.lemon, -.14], [6, C.mint, .03], [40, C.pink, .16]].forEach(([dx, col, a]) => {
    c.save(); c.translate(x + dx, y - CUP.h + 30); c.rotate(a);
    inked(c, cc => cc.roundRect(-14, -150, 28, 180, 7), col, 5);
    inked(c, cc => { cc.moveTo(-14, -150); cc.lineTo(0, -190); cc.lineTo(14, -150); cc.closePath(); }, W.woodL, 5); circle(c, 0, -184, 5, C.ink); c.restore();
  });
  inked(c, cc => { cc.moveTo(x - CUP.w / 2, y - CUP.h); cc.lineTo(x + CUP.w / 2, y - CUP.h); cc.lineTo(x + CUP.w / 2 - 10, y); cc.lineTo(x - CUP.w / 2 + 10, y); cc.closePath(); }, W.cup, 6);
  rrect(c, x - CUP.w / 2 + 14, y - CUP.h + 36, CUP.w - 28, 18, 9, W.cupL);
  for (let i = 0; i < 3; i++) star(c, x - 36 + i * 36, y - 80 + (i % 2) * 22, 11, C.lemon);
}

// cục tẩy trên bàn: Dot đứng lên đó (mặt cô cao hơn tấm phụ đề)
export function eraser(c, x, y) {
  inked(c, cc => cc.roundRect(x - 62, y - 38, 124, 40, 10), '#FFFFFF', 5);
  inked(c, cc => cc.roundRect(x - 62, y - 38, 46, 40, [10, 0, 0, 10]), C.sky, 5);
}

/* ---------- sợi tơ ---------- */
// sợi tơ thẳng từ (x, y0) xuống (x, y1), có viền mờ và một điểm lấp lánh chạy dọc
export function silkThread(c, x0, y0, x1, y1, t, o = {}) {
  c.lineCap = 'round';
  for (const [w, col] of [[o.w ? o.w + 4 : 8, 'rgba(30,27,58,.28)'], [o.w || 4, W.silk]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  if (o.glint !== false) { const u = (t * .6) % 1; star(c, lerp(x0, x1, u), lerp(y0, y1, u), 8 + 4 * Math.sin(t * 9), W.silk); }
}

/* ---------- sticker dệt bằng tơ (chân dung Spindle bằng sợi bạc trên nền tím oải hương) ----------
   Kỹ thuật học từ films/long-002/props.js silkSticker. weave 0..1: các sợi tơ đang dệt (tia, vòng, chân, thân hiện dần) */
const SILK_LEGS = [[[.30, -.46], [.50, -.74]], [[.48, -.30], [.84, -.30]], [[.48, -.02], [.84, .16]], [[.34, .24], [.56, .66]]];
export function silkSticker(c, x, y, r, t, o = {}) {
  const wv = o.weave ?? 1; if (wv <= 0) return;
  c.save(); c.translate(x, y); c.rotate((o.rot ?? .08) + (o.wiggle || 0) * .06 * Math.sin(t * 14)); c.scale(o.s || 1, o.s || 1);
  if (o.glow) circle(c, 0, 0, r * (1.25 + .08 * Math.sin(t * 6)), `rgba(244,241,255,${.35 * o.glow})`);
  const bg = clamp(wv * 3 - 2);                                    // nền tím hiện ra ở phần ba cuối
  if (bg > 0) { c.save(); c.globalAlpha *= bg; circle(c, 7, 9, r, 'rgba(30,27,58,.2)'); circle(c, 0, 0, r, W.lav); c.restore(); }
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip();
  c.strokeStyle = 'rgba(214,206,250,.75)'; c.lineWidth = 2.5;      // mạng tơ nền
  const sp = clamp(wv * 2);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2 + (1 - sp) * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * sp, Math.sin(a) * r * sp); c.stroke(); }
  for (let k = 2; k < 5; k++) { if (sp < k / 5) continue; c.beginPath(); for (let i = 0; i <= 8; i++) { const a = i * TAU / 8 + .2, rr = r * k / 5; i ? c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.stroke(); }
  const body = clamp(wv * 2 - .8), wig = o.wiggle || 0;
  if (body > 0) {
    c.globalAlpha *= body; c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [w, col] of [[r * .11, C.grape], [r * .06, '#FFFFFF']]) {
      c.strokeStyle = col; c.lineWidth = w;
      for (const sd of [-1, 1]) SILK_LEGS.forEach(([kn, ft], j) => { const ww = Math.sin(t * 12 + j * 1.3 + sd) * .06 * wig;
        c.beginPath(); c.moveTo(sd * r * .1, -r * .1); c.lineTo(sd * r * kn[0], r * (kn[1] - ww)); c.lineTo(sd * r * ft[0], r * (ft[1] + ww)); c.stroke(); });
    }
    c.fillStyle = '#FFFFFF'; c.strokeStyle = C.grape; c.lineWidth = r * .04;
    c.beginPath(); c.ellipse(0, r * .26, r * .25, r * .27, 0, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0, -r * .12, r * .2, r * .17, 0, 0, TAU); c.fill(); c.stroke();
    for (const [ex_, ey, er] of [[-.06, -.13, .05], [.06, -.13, .05], [-.15, -.1, .028], [.15, -.1, .028], [-.04, -.24, .024], [.04, -.24, .024], [-.11, -.21, .02], [.11, -.21, .02]]) circle(c, ex_ * r, ey * r, er * r, C.grape);
    c.strokeStyle = C.grape; c.lineWidth = r * .028; c.beginPath(); c.arc(0, -r * .06, r * .05, .3, Math.PI - .3); c.stroke();
    for (const [dx, dy] of [[-.12, .2], [.1, .32], [0, .12]]) circle(c, dx * r, dy * r, r * .04, '#C9BDF5');
  }
  c.restore();
  if (bg > 0) { c.save(); c.globalAlpha *= bg; c.lineWidth = 6; c.strokeStyle = C.ink; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(0, 0, r - 8, -2.6, -1.6); c.stroke(); c.restore(); }
  c.restore();
  if (o.glow) for (let i = 0; i < 4; i++) { const a = t * 1.6 + i * TAU / 4; star(c, x + Math.cos(a) * r * 1.18, y + Math.sin(a) * r * 1.18, 10 + 6 * Math.sin(t * 5 + i), W.silk); }
}

/* ---------- cận mặt Spindle (cảnh đặc trưng): đầu-ngực hồng, tám mắt tròn hai hàng (hai mắt giữa to), má, miệng cười ----------
   Toạ độ: tâm đầu (x, y), bán kính R. Mỗi mắt: tròng đen bóng, hai điểm sáng; refl(c, ex, ey, er, i) vẽ hình phản chiếu trong mắt i.
   blink[i] 0..1: mí hồng khép xuống. Thứ tự 8 mắt (EYES8): hàng dưới trái → phải (bên, giữa, giữa, bên), rồi hàng trên trái → phải. */
export const EYES8 = [[-.62, .02, .17], [-.25, -.02, .27], [.25, -.02, .27], [.62, .02, .17], [-.5, -.42, .13], [-.17, -.52, .13], [.17, -.52, .13], [.5, -.42, .13]];
export function spiderFace(c, x, y, R, t, o = {}) {
  const pink = C.pink, pinkD = '#E97BA6', ink = C.ink;
  c.save(); c.translate(x, y);
  // bụng tròn phía sau (hai phần thân vẫn đọc được: bụng lớn sau đầu-ngực)
  inked(c, cc => cc.ellipse(R * .05, -R * .95, R * 1.15, R * .85, 0, 0, TAU), pink, R * .035);
  for (const [dx, dy, s] of [[-.55, -1.25, .14], [.4, -1.4, .12], [.85, -.95, .1], [-.95, -.8, .1], [.05, -1.55, .1]]) circle(c, dx * R, dy * R, s * R, C.grape);
  // chân trước (bốn chân gần nhất ló hai bên đầu)
  c.lineCap = 'round';
  for (const sd of [-1, 1]) for (const [a, l] of [[.35, 1.05], [.75, 1.0]]) {
    const hx = sd * R * .7, hy = R * .1, kx = sd * R * (1.25 + .2 * a), ky = -R * (.4 + .5 * a) + R * .05 * Math.sin(t * 3 + a * 5 + sd), fx = sd * R * (1.55 + .1 * a), fy = R * (.75 - .3 * a);
    c.strokeStyle = ink; c.lineWidth = R * .2; c.beginPath(); c.moveTo(hx, hy); c.lineTo(kx, ky); c.lineTo(fx, fy); c.stroke();
    c.strokeStyle = C.grape; c.lineWidth = R * .13; c.stroke();
  }
  // đầu-ngực
  inked(c, cc => cc.ellipse(0, 0, R, R * .86, 0, 0, TAU), pink, R * .04);
  c.save(); c.beginPath(); c.ellipse(0, 0, R, R * .86, 0, 0, TAU); c.clip(); ell(c, R * .25, R * .45, R * .95, R * .5, 0, pinkD); c.restore();
  c.lineWidth = R * .04; c.strokeStyle = ink; c.beginPath(); c.ellipse(0, 0, R, R * .86, 0, 0, TAU); c.stroke();
  // má, miệng cười
  for (const sd of [-1, 1]) ell(c, sd * R * .62, R * .38, R * .16, R * .1, 0, 'rgba(232,51,109,.45)');
  c.lineWidth = R * .05; c.strokeStyle = ink; c.beginPath(); c.arc(0, R * .36, R * .2, .25, Math.PI - .25); c.stroke();
  if (o.talk > .06) { c.fillStyle = C.berryD; c.beginPath(); c.ellipse(0, R * .46, R * .12, R * .08 * (.5 + o.talk), 0, 0, TAU); c.fill(); }
  // tám mắt
  EYES8.forEach(([ex, ey, er], i) => {
    const X = ex * R, Y = ey * R, r = er * R, bl = (o.blink && o.blink[i]) || 0;
    circle(c, X, Y, r + R * .035, ink); circle(c, X, Y, r, '#2B2550');
    if (o.refl) { c.save(); c.beginPath(); c.arc(X, Y, r * .92, 0, TAU); c.clip(); o.refl(c, X, Y, r, i); c.restore(); }
    circle(c, X - r * .35, Y - r * .38, r * .24, 'rgba(255,255,255,.92)'); circle(c, X + r * .32, Y + r * .3, r * .1, 'rgba(255,255,255,.8)');
    if (bl > 0) { c.save(); c.beginPath(); c.arc(X, Y, r + R * .03, 0, TAU); c.clip(); c.fillStyle = pink; c.fillRect(X - r * 1.2, Y - r * 1.2, r * 2.4, r * 2.4 * bl); c.lineWidth = R * .03; c.strokeStyle = ink;
      c.beginPath(); c.moveTo(X - r, Y - r * 1.2 + r * 2.4 * bl); c.lineTo(X + r, Y - r * 1.2 + r * 2.4 * bl); c.stroke(); c.restore(); }
  });
  c.restore();
}
// hai Miss Loupe tí hon dùng cho hình phản chiếu: vẽ bằng hàm do film.js truyền vào (rig thật), ở đây chỉ có ánh sáng phủ
export function reflSheen(c, x, y, r) { c.save(); c.globalAlpha *= .25; circle(c, x - r * .2, y - r * .25, r * .7, '#FFFFFF'); c.restore(); }
