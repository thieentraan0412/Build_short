// SHORT-004 · Ants Sniff With Their Antennae! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: kính của Miss Loupe ở cảnh kết
// nở ra, bên trong là khung đầu (vụn bánh tự bước đi, ngón tay The Giant ngọ nguậy).
// (23/11/2026, chuẩn 11/2026b theo SHORT-016; Task.md "update từ short 1 đến short 10 theo short 16") Dựng lại bản 52 s:
// - công thức tập A 45 s: logo 0,8 s lồng vào cú lao vào kính (titleSting), ô sticker "1 2 3" (stickerSlots, flyBadge), kính lớn r 300
//   có máy trôi, kính → sổ bằng match cut qua sticker (stickerMatchCut), câu cửa miệng có hành động (albumGulp), phụ đề ở SAFE.subY;
// - chữ móc ở giữa phía trên (hookStack), mặt nhân vật ở dưới chữ; mọi cảnh vẽ qua look() có máy riêng; kính ghi độ phóng / lia
//   (loupe … { mag, pan }); biểu cảm của Miss Loupe theo màu câu (tune.mode); phụ đề từ cardsOf có từ nhấn;
// - điệp khúc 1 khi đàn kiến diễu hành theo phách trên đường mùi, điệp khúc 2 khi đàn kiến diễu hành vào tới vệt kem;
// - mạch mùa "Can I hold the lens?" — "Not yet, Crumb!" chuyển từ trang sổ sang gag: Crumb muốn chứng tỏ mình khoẻ, vác bổng cây kem.
// Phong cách nhân vật v2 "Kẹo Phẳng Viền" (CHARACTER-BIBLE §10), mặt luôn vui (LOOK.cheer).
import { LOOK } from '/_shared/characters/look.js';
import { C, REC, circle, ell, capsule, rrect, ground, rays, popText, nope, subFont, clamp, lerp, seg, back, eo, TAU } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { star } from '/_shared/characters/face.js';
import { makeTalk, blinkAt, ex, rigPt, look, toScreen, loupe, ARM, albieAt, badge, shadow, subtitle, hookTitle, hookStack,
  stickerMatchCut, snapFlash, SAFE, titleSting, stickerSlots, flyBadge, albumGulp } from '/_shared/episode.js';
import { iceCream, workerAnt, antTip, aphid, honeydew, tinyMap, soil, grassTuft, pebble, cloud, cookie, web } from './props.js';
import { LINES, CARDS, DUR, HIT, BEAT, PARTS, wordAt, CH_BEATS } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';
LOOK.v = 2;          // (11/2026) phong cách nhân vật v2
LOOK.cheer = true;   // (11/2026) mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const line = id => LINES.find(l => l.id === id);
const W = (t, a, b) => ss(seg(t, a, b));                                          // 0→1 êm trong [a, b]
const BAND = (t, a, b, f = .2) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b - f, b)));   // 0→1→0
// (19/11/2026) không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.sung || l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };
const CH1B = CH_BEATS('L03', 7), CH2B = CH_BEATS('L18', 7);                     // phách của hai lần điệp khúc
const pulse = (t, list, a = .05, b = .3) => list.reduce((m, h) => Math.max(m, BAND(t, h - a, h + b, .08)), 0);
const TAPS = HIT.taps;                                                            // hai râu chạm đúng hai chữ "Tap" (timeline.js, theo lời thật)
const GULP = HIT.gulp;
// chữ to trên hình (toạ độ khung): nảy lên khi hiện, mờ đi khi hết
function bigWord(c, s, x, y, px, fill, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const pu = 1 + .14 * Math.sin(Math.PI * seg(t, t0, t0 + .25)), fade = 1 - ss(seg(t, t1 - .2, t1));
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.rotate(o.rot || 0); c.scale(pu, pu); c.translate(-x, -y);
  popText(c, s, x, y, px, fill, o.sh || C.ink, t, t0, { step: .03, sh: px * .075, align: o.align || 'center' }); c.restore();
}

/* ================= nhân vật ================= */
// Crumb: kiến con hổ phách, râu dấu hỏi; luôn vác vật to hơn mình
const FEET = [[-.4, 0, .3], [-.48, 0, -.1], [.4, 0, .3], [.48, 0, -.1]];
const UP_ARMS = { armL: [-.32, -2.5, .25], armR: [.32, -2.5, .25] };
function crumbAt(c, x, y, k, o = {}) {
  const w = o.walk || 0, ph = o.ph || 0;
  const feet = FEET.map((f, i) => { const s = Math.sin(ph * TAU + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)); return [f[0], -Math.max(0, s) * .14 * w, f[2] + s * .16 * w]; });
  const pose = { carry: null, q: o.q ?? 0, lift: (o.hop || 0) + Math.abs(Math.sin(ph * TAU)) * .04 * w, bodyLean: o.lean || 0, feet, ...(o.arms || UP_ARMS) };
  return drawChar(c, BY.crumb, { x, y, k, yaw: o.yaw ?? .7, flip: !!o.flip, showFx: false, expr: o.E || ex(BY.crumb, 'happy'), pose });
}
const crumbE = (name, t, o = {}) => ex(BY.crumb, name, { talk: talkAt(t, 'crumb'), blink: talkAt(t, 'crumb') ? 0 : blinkAt(t, .6), ...o });
const crumbTop = (x, y, k, hop = 0) => [x, y - (2.55 + hop) * k];             // đỉnh đầu (đặt vụn bánh vác trên đầu)
const crumbAnt = (x, y, k, o = {}) => rigPt(x, y, k, o.yaw ?? .7, 0, [.22, -2.38 - (o.hop || 0), .34]).map((v, i) => i === 0 && o.flip ? 2 * x - v : v);
// The Giant: một ngón tay khổng lồ thò xuống từ trên (tilt: nghiêng cả cánh tay, ra từ góc trên phải)
function finger(c, x, y, k, t, o = {}) {
  const wig = Math.sin(t * 9) * .12 + (o.dip || 0) * .08;
  c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.translate(-x, -y);
  drawChar(c, BY.giant, { x, y, k, showFx: false, pose: { part: 'hand', gesture: 'point', rot: [Math.PI, 0, wig] } });
  c.restore();
}
function sniffLines(c, x, y, s, p) {                                              // ba vạch "khịt khịt" cong
  if (p <= 0 || p >= 1) return; c.strokeStyle = C.cream; c.lineCap = 'round'; c.lineWidth = s * .12 * (1 - p);
  for (let i = 0; i < 3; i++) { const a = -.9 + i * .5, r = s * (.8 + .5 * p); c.beginPath(); c.arc(x, y, r, a - .25, a + .25); c.stroke(); }
}
function rolloAt(c, x, y, k, dist) {                                              // Mr. Rollo lăn viên tròn (phải → trái)
  const yaw = -1.4, B = rigPt(x, y, k, yaw, 0, [0, -.72, -1.55]), R = .72 * k, spin = dist / R;
  c.save(); c.beginPath(); c.arc(B[0], B[1], R, 0, TAU); c.clip();
  c.fillStyle = '#8E430B'; c.fill(); circle(c, B[0] - R * .14, B[1] - R * .14, R, C.honeyD);
  for (const [a, rr, s] of [[0, .45, .26], [2.1, .5, .2], [4.0, .38, .17], [5.2, .62, .13]]) circle(c, B[0] + Math.cos(a + spin) * R * rr, B[1] + Math.sin(a + spin) * R * rr, R * s, C.honey);
  c.restore();
  drawChar(c, BY.rollo, { x, y, k, yaw, showFx: false, expr: ex(BY.rollo, 'happy', { look: [.3, .1] }), pose: { showBall: false } });
}

/* ---------- vườn ban ngày, sát mặt đất ---------- */
function garden(c, t, o = {}) {
  const y0 = o.y0 ?? 1180, x0 = o.x0 ?? -800, x1 = o.x1 ?? 1900;
  ground(c, C.sky); rays(c, o.sunX ?? 860, o.sunY ?? 260, C.skyL, t * .05, 14, 3400);
  cloud(c, 200 + (o.cloudDx || 0), 330, 130); cloud(c, 900 + (o.cloudDx || 0), 520, 90);
  for (let x = x0, i = 0; x < x1; x += 190, i++) ell(c, x, y0 - 10 + (i % 2) * 14, 150, 110, 0, i % 2 ? C.leaf : C.leafD);
  soil(c, x0, x1, y0, 1400, t);
  for (let x = x0 + 60, i = 0; x < x1; x += 330, i++) grassTuft(c, x + (i % 3) * 40, y0 + 18, 120 + (i % 3) * 50, t, i % 2 ? C.leafD : C.leaf);
  for (let x = x0 + 150, i = 0; x < x1; x += 410, i++) pebble(c, x, y0 + 150 + (i % 3) * 90, 26 + (i % 2) * 14);
}

/* ================= MÓC (0–3,85 s): vụn bánh tự bước đi, ngón tay khổng lồ "ngửi", Crumb bật lên =================
   (11/2026b) chữ móc ở giữa phía trên (tâm y 640); vụn bánh, mặt Crumb (y ≈ 1180) và ngón tay ở dưới chữ. */
const HK = { x: 420, y: 1420, k: 150 }, FING = { x: 700, y: 1185 };
function hookWorld(c, t) {
  garden(c, t, { y0: 1200 });
  const pop = ss(seg(t, HIT.pop, HIT.pop + .2)), walk = 1 - ss(seg(t, .85, 1.0)), x = HK.x + clamp(t, -2, .9) * 60 - 30;
  // ngón tay: ngọ nguậy, cúi xuống "ngửi" hai lần, giật mình rút lên khi Crumb bật dậy
  const dip = HIT.sniff.reduce((a, s) => a + Math.sin(Math.PI * clamp(seg(t, s - .1, s + .2))), 0), recoil = ss(seg(t, HIT.pop, HIT.pop + .35)), gone = ss(seg(t, 2.2, 2.8));
  const fx = FING.x - 70 * dip, fy = FING.y + 50 * dip - 220 * recoil - 1100 * gone;
  shadow(c, x + 10, HK.y + 4, 180, .2);
  const E = pop > 0 ? crumbE(t < 2.0 ? 'surprised' : 'excited', t, { look: [.5, -.3] }) : ex(BY.crumb, 'happy', { look: [.6, .2] });
  if (pop > 0) {                                                                  // Crumb đứng thẳng, nhấc bổng vụn bánh lên quá đầu
    const hop = .25 * Math.sin(Math.PI * seg(t, HIT.pop, HIT.pop + .3));
    crumbAt(c, x, HK.y, HK.k, { hop, E, q: t < 2.4 ? 1 : 0, arms: UP_ARMS });
    const [cx, cy] = crumbTop(x, HK.y, HK.k, hop); cookie(c, cx, cy - lerp(-.9, .35, pop) * HK.k, HK.k * 1.25, -.1);
  } else {                                                                        // vụn bánh tự bước đi: chỉ thấy sáu cái chân bé xíu bên dưới
    crumbAt(c, x, HK.y, HK.k, { walk, ph: t * 2.4, hop: -.35, E, arms: { armL: [-.32, -1.7, .3], armR: [.32, -1.7, .3] } });
    cookie(c, x + 6, HK.y - 1.55 * HK.k + Math.sin(t * 2.4 * TAU) * 4 * walk, HK.k * 1.35, Math.sin(t * 2.4 * TAU) * .03 * walk);
  }
  if (gone < 1) { finger(c, fx, fy, 260, t, { dip, tilt: 1.25 }); HIT.sniff.forEach(s => sniffLines(c, fx - 120, fy + 10, 80, seg(t, s, s + .45))); }
  if (t > HIT.pop && t < HIT.pop + .5) { const b = seg(t, HIT.pop, HIT.pop + .5); for (let i = 0; i < 5; i++) star(c, x - 120 + i * 60, HK.y - 3.6 * HK.k - 40 * eo(b), 14 * (1 - b), C.lemon); }
}
// (11/2026b) máy đặt thấp hơn 150 px (cy 1110): mặt đất, vụn bánh, mặt Crumb lên trên vùng phụ đề, vẫn ở dưới chữ móc
const HOOKCAM = K([[-2, [540, 1110, 1.0]], [0, [540, 1110, 1.0]], [HIT.sniff[0] - .1, [552, 1128, 1.03]], [HIT.sniff[1] + .2, [560, 1140, 1.05]], [HIT.pop + .05, [540, 1115, 1.0]],
  [HIT.lupIn, [548, 1100, .98]], [HIT.raise, [560, 1095, .97]], [HIT.sting[1], [560, 1095, .97]]]);
function hookCam(t) { const [cx, cy, z] = HOOKCAM(t), sh = t > 0 ? decay(t, [HIT.pop], 9) : 0; return { cx: cx + 8 * Math.sin(t * 47) * sh, cy: cy + 7 * Math.sin(t * 39) * sh, z }; }
const HOOKT = hookStack([{ text: 'SMELL WITH', px: 150, fill: C.grape, shadow: C.cream, t0: HIT.words[0] }, { text: 'FINGERS?!', px: 184, fill: C.berry, shadow: C.cream, t0: HIT.words[1] }], 640);
export const TITLE = HOOKT.lines;
const LX = 540, LY = 760, LR = 240;                                              // chỗ kính đứng khi logo lao vào (toạ độ khung)
const LUPHOOK = K([[HIT.lupIn, [1300, 1250, 190]], [HIT.lupIn + .35, [LX + 60, LY + 80, 225]], [HIT.raise, [LX, LY, LR]], [HIT.sting[1], [LX, LY, LR]]]);
function sHook(c, t, o = {}) {
  const cam = hookCam(t);
  look(c, cam, () => hookWorld(c, t));
  if (!o.noTitle && t < HIT.titleOut[1] + .05) {
    const wob = t > HIT.pop ? Math.sin((t - HIT.pop) * 14) * Math.exp(-(t - HIT.pop) * 5) * .05 : 0;
    hookTitle(c, HOOKT.lines, t, { gone: W(t, HIT.titleOut[0], HIT.titleOut[1]), cy: HOOKT.cy, wob });
  }
  if (!o.noLup && t > HIT.lupIn) {                                                // Miss Loupe trồi lên từ góc dưới phải, kính tới giữa khung
    const [x, y, r] = LUPHOOK(t), talk = talkAt(t), f = toScreen(cam, HK.x, HK.y - 330), mag = 1.5;
    loupe(c, x, y, r, { E: ex(BY.loupe, talk ? 'excited' : 'laugh', { talk, look: [-.5, .3], blink: blinkAt(t) }), rot: -.2, pose: ARM.up, mag, pan: +f[0].toFixed(1),
      inside: cc => { cc.translate(x, y); cc.scale(mag, mag); cc.translate(-f[0], -f[1]); look(cc, cam, () => hookWorld(cc, t)); } });
  }
}
const hookLensScreen = () => ({ x: LX, y: LY, r: LR });

/* ================= BÍ MẬT 1 (4,65–14,35 s): Crumb ra mắt, kính lớn vào đầu râu, "Tap, tap, hello!" ================= */
const MC = { x: 300, y: 1460, k: 140 }, A2 = { x: 690, y: 1450, s: 92 }, STAND = { x: 870, y: 860, r: 185 }, BIGL = { x: 650, y: 640, r: 300 };
const CK_GROUND = { x: 560, y: 1440 };                                            // Crumb đặt vụn bánh xuống đất trước khi soi râu
const meetCrumbX = t => lerp(-180, MC.x, ss(seg(t, HIT.walk1[0], HIT.walk1[1])));
const meetLean = t => TAPS.reduce((a, s) => a + .14 * Math.sin(Math.PI * clamp(seg(t, s - .12, s + .1))), 0);
function meetWorld(c, t, detail) {
  garden(c, t, { y0: 1230 });
  const x = meetCrumbX(t), walking = t < HIT.walk1[1], put = ss(seg(t, HIT.put[0], HIT.put[1]));
  if (put >= 1) cookie(c, CK_GROUND.x, CK_GROUND.y - 55, MC.k * .8, .1);         // vụn bánh nằm trên đất
  // kiến thợ thứ hai tới, chạm râu, rồi đi tiếp sang phải
  const ax = K([[HIT.ant2[0], [1300]], [HIT.ant2[1], [A2.x]], [HIT.ant2Out[0], [A2.x]], [HIT.ant2Out[1], [1350]]])(t)[0];
  const back2 = t > HIT.ant2Out[0], tap = TAPS.reduce((a, s) => a + Math.sin(Math.PI * clamp(seg(t, s - .12, s + .1))), 0);
  if (t > HIT.ant2[0]) { shadow(c, ax, A2.y + 4, 80, .16); workerAnt(c, ax, A2.y, A2.s, t * 2.6, { dir: back2 ? 1 : -1, tap: back2 ? 0 : tap }); }
  shadow(c, x + 10, MC.y + 4, 170, .2);
  const E = crumbE(t > TAPS[0] - .2 && t < TAPS[1] + 1 ? 'excited' : walking ? 'happy' : t > HIT.zoom && t < HIT.lensOut ? 'curious' : 'happy', t, { look: t > HIT.ant2[0] ? [.6, .1] : [.4, -.4] });
  crumbAt(c, x, MC.y, MC.k, { walk: walking ? 1 : 0, ph: t * 2.2, lean: meetLean(t), E, q: t > HIT.zoom && t < HIT.lensOut ? 1 : 0, arms: put < 1 ? UP_ARMS : { armL: [-.4, -1.0, .45], armR: [.42, -1.05, .45] } });
  if (put < 1) { const [cx, cy] = crumbTop(x, MC.y, MC.k); cookie(c, lerp(cx - 10, CK_GROUND.x, put), lerp(cy - .2 * MC.k, CK_GROUND.y - 55, put) - 80 * Math.sin(Math.PI * put), MC.k * lerp(1.15, .8, put), .08); }
  // chạm râu: tia sáng ở chỗ hai đầu râu gặp nhau
  TAPS.forEach(s => { const q = seg(t, s, s + .4); if (q <= 0 || q >= 1) return; const p = antTip(ax, A2.y, A2.s, { dir: -1, tap: 1 }); for (let i = 0; i < 5; i++) { const a = i * TAU / 5; star(c, p[0] - 10 + Math.cos(a) * 30 * eo(q), p[1] + Math.sin(a) * 30 * eo(q), 10 * (1 - q), C.lemon); } });
  if (!detail) return;
  // trong kính: hạt mùi (chấm màu) bốc từ vụn bánh bay lên đầu râu, đầu râu lóe sáng (mạnh nhất đúng chữ "antennae")
  const tip = crumbAnt(x, MC.y, MC.k), on = ss(seg(t, HIT.scent - .1, HIT.scent + .3)) * (1 - ss(seg(t, HIT.lensOut - .2, HIT.lensOut + .2)));
  if (on > 0) {
    for (let i = 0; i < 16; i++) {
      const ph = ((t * .55 + i / 16) % 1), sx = lerp(CK_GROUND.x, tip[0], ph) + Math.sin(ph * 7 + i) * 30 * (1 - ph), sy = lerp(CK_GROUND.y - 90, tip[1], ph) + (i % 3 - 1) * 24 * Math.sin(Math.PI * ph);
      circle(c, sx, sy, (5 + (i % 3) * 2) * on * (1 - ph * .5), [C.pink, C.lemon, C.mint][i % 3]);
    }
    const g = .5 + .5 * Math.sin(t * 10) + 1.2 * BAND(t, ANT_W - .05, ANT_W + .7, .15);
    circle(c, tip[0], tip[1], 12 * on * (1 + .3 * g), 'rgba(255,227,77,.55)'); circle(c, tip[0], tip[1], 6 * on, C.lemon);
  }
}
const ANT_W = wordAt('L06', 4);                                                    // chữ "antennae"
const MEETCAM = K([[HIT.sting[0], [460, 1110, 1.0]], [HIT.walk1[1], [540, 1125, 1.0]], [HIT.put[0], [520, 1150, 1.05]], [HIT.put[1] + .3, [510, 1155, 1.06]],
  [HIT.zoom, [540, 1135, 1.0]], [HIT.lensOut, [545, 1130, 1.0]], [HIT.ant2[1], [580, 1165, 1.08]], [HIT.ant2Out[1], [580, 1165, 1.08]]]);
const meetCam = t => { const [cx, cy, z] = MEETCAM(t); return { cx: cx + 6 * Math.sin(t * .5), cy: cy + 5 * Math.sin(t * .7), z }; };
// kính trong cảnh râu (toạ độ khung): đứng cạnh → lớn lên giữa phía trên, soi đầu râu → về chỗ đứng
function meetLens(t) {
  const cm = meetCam(t), tip = crumbAnt(MC.x, MC.y, MC.k);
  const [x, y, r] = K([[HIT.sting[1], [1300, 1100, 160]], [HIT.lupIn2[1], [STAND.x, STAND.y, STAND.r]], [HIT.zoom - .15, [STAND.x, STAND.y, STAND.r]], [HIT.zoom + .35, [BIGL.x, BIGL.y, BIGL.r]],
    [HIT.lensOut, [BIGL.x + 8, BIGL.y + 6, BIGL.r]], [HIT.lensOut + .5, [STAND.x, STAND.y, STAND.r]]])(t);
  const m = ss(seg(t, HIT.zoom - .1, HIT.zoom + .35)) * (1 - ss(seg(t, HIT.lensOut, HIT.lensOut + .35)));
  // tâm soi (toạ độ cảnh): từ vụn bánh trượt theo hạt mùi lên đầu râu
  const u = ss(seg(t, HIT.zoom + .3, ANT_W - .1)), fx = lerp(CK_GROUND.x - 20, tip[0], u), fy = lerp(CK_GROUND.y - 130, tip[1] + 10, u);
  const S = lerp(1.3, lerp(2.4, 3.2, u), m);
  return { x, y, r, m, S, fx, fy, cm };
}
function sMeet(c, t, o = {}) {
  const cm = meetCam(t);
  look(c, cm, () => meetWorld(c, t, 0));
  if (t > TAPS[0] - .05) { popText(c, 'TAP,', 110, 800, 120, C.lemon, C.grape, t, TAPS[0], { align: 'left', step: .03 }); popText(c, 'TAP!', 400, 800, 120, C.lemon, C.grape, t, TAPS[1], { align: 'left', step: .03 }); }
  if (o.noLup) return;
  const L = meetLens(t), talk = talkAt(t);
  const name = t > HIT.zoom && t < HIT.zoom + .4 ? 'surprised' : talk ? (singExpr(t) || 'explaining') : t > TAPS[0] ? 'laugh' : 'happy';
  loupe(c, L.x, L.y, L.r, {
    E: ex(BY.loupe, name, { talk, look: L.m > .3 ? [-.3, .5] : [-.7, .2], blink: talk ? 0 : blinkAt(t) }), rot: L.m > .3 ? -.1 : -.08, pose: L.m > .3 ? ARM.peer : talk ? ARM.wave : {},
    mag: +(L.m > .01 ? L.S : 1).toFixed(3), pan: +L.fx.toFixed(1),
    inside: L.m > .01 ? cc => { cc.translate(L.x, L.y); cc.scale(L.S, L.S); cc.translate(-L.fx, -L.fy); meetWorld(cc, t, L.m > .3 ? 1 : 0); } : null,
  });
}
const meetLensScreen = t => { const L = meetLens(t); return { x: L.x, y: L.y, r: L.r }; };

/* ================= BÍ MẬT 2 (14,35–24,2 s): "So, they follow a map?" — "Nope!" — đường mùi (cảnh đặc trưng), Rollo lăn cắt ngang ================= */
const TR = { y: 1320 };                                                           // đường của đàn kiến (toạ độ cảnh); cảnh rộng hơn khung: x từ -500 tới 3200
const trailY = x => TR.y - 6 + Math.sin(x * .011) * 26 + Math.sin(x * .027 + 1) * 10;   // đường mùi uốn lượn trên mặt đất
const TRAILCAM = K([[HIT.iris1[0], [540, 1080, 1.0]], [HIT.map + .3, [470, 1130, 1.07]], [HIT.xmark - .1, [465, 1132, 1.08]], [HIT.rest[0], [540, 1085, 1.0]],
  [HIT.slide[0], [560, 1080, 1.0]], [HIT.slide[1], [1900, 1080, 1.0]], [HIT.iris2[1], [1930, 1080, 1.0]]]);
function trailCam(t) { const [cx, cy, z] = TRAILCAM(t), sh = decay(t, [HIT.xmark], 9); return { cx: cx + 7 * Math.sin(t * 47) * sh, cy: cy + 5 * Math.sin(t * 41) * sh, z }; }
const ANTS = [0, 1, 2, 3, 4, 5, 6, 7];
const frozenAt = t => t > HIT.freeze[0] && t < HIT.freeze[1];
const antX = (i, t) => -300 + i * 250 + (Math.min(t, HIT.freeze[0]) - 14.0) * 120 + Math.max(0, t - HIT.freeze[1]) * 120;
const marchBob = (t, list) => pulse(t, list, .04, .22);                           // đàn kiến nhún đúng phách khi điệp khúc
function trailWorld(c, t, detail) {
  garden(c, t, { y0: 1160, x0: -800, x1: 3400, sunX: 860 });
  ell(c, -40, 1300, 120, 40, 0, '#B9712F'); ell(c, -40, 1298, 70, 22, 0, '#5A2A0C');   // lỗ tổ kiến bên trái
  // đường mùi: chỉ hiện trong kính (con người không thấy mùi); nhịp sáng theo phách của điệp khúc
  if (detail) {
    const on = ss(seg(t, HIT.trail - .05, HIT.trail + .35)), beat = .35 * marchBob(t, CH1B);
    c.save(); c.strokeStyle = C.mint; c.lineCap = 'round'; c.lineWidth = (26 + 10 * beat) * on;
    c.beginPath(); for (let x = -200; x <= 3200; x += 20) { const y = trailY(x) + 10; x === -200 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.strokeStyle = C.mintL; c.lineWidth = 9 * on; c.setLineDash([24, 30]); c.lineDashOffset = -t * 120;
    c.beginPath(); for (let x = -200; x <= 3200; x += 20) { const y = trailY(x) + 10; x === -200 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.setLineDash([]);
    for (let i = 0; i < 12; i++) { const ph = ((t * .5 + i / 12) % 1), x = -200 + ((i * 337 + t * 60) % 3300); circle(c, x, trailY(x) - 20 - ph * 60, 5 * (1 - ph) * on, C.mint); }   // mùi bốc lên khe khẽ
    c.restore();
  }
  // đàn kiến bước đúng trên đường mùi; khựng lại khi Rollo lăn ngang qua; nhún theo phách khi điệp khúc
  const frozen = frozenAt(t), bob = marchBob(t, CH1B);
  for (const i of ANTS) {
    const x = antX(i, t); if (x < -300 || x > 3300) continue;
    workerAnt(c, x, trailY(x) + 8 - 12 * bob, 62, frozen ? 0 : t * 2 + i * .3, { dir: 1, tap: frozen ? .6 : .25 * bob });
    if (frozen) { c.font = subFont(40); c.fillStyle = C.berry; c.textAlign = 'center'; c.fillText('!', x + 30, trailY(x) - 70); }
  }
  // Rollo lăn cắt ngang (trứng phục sinh): đi thẳng tắp, viên tròn quay đúng quãng đường
  const tr = seg(t, HIT.rollo[0], HIT.rollo[1]), rx0 = 1650;
  if (t > HIT.rollo[0] && t < HIT.rollo[1]) { const x = lerp(rx0 + 800, rx0 - 600, tr), y = TR.y + 120; shadow(c, x - 30, y + 4, 90, .18); rolloAt(c, x, y, 62, 1400 * tr); }
  rrect(c, 2480, 300, 60, 900, 30, C.leafD); ell(c, 2570, 520, 170, 70, -.35, C.leaf);   // thân cây ở cuối đường (lối lên trại rệp)
}
const MAP_ARMS = { armL: [-.3, -1.35, .7], armR: [.34, -1.4, .72] };
const CRX = 230, CRY = 1330, CRK = 118;                                           // Crumb ở tiền cảnh trái (toạ độ khung, không trôi theo máy)
function trailCrumb(c, t) {
  const mapOn = ss(seg(t, HIT.map, HIT.map + .25)) * (1 - ss(seg(t, HIT.trail, HIT.trail + .3)));
  const talk = talkAt(t, 'crumb'), walking = t > HIT.slide[0] && t < HIT.slide[1] && !frozenAt(t), bob = marchBob(t, CH1B);
  shadow(c, CRX + 10, CRY + 4, 170, .2);
  const E = t < HIT.xmark ? crumbE('curious', t, { look: [.4, -.2] }) : t < HIT.trail ? crumbE('surprised', t, { look: [.6, -.3] }) : crumbE('excited', t, { look: [.6, .4] });
  crumbAt(c, CRX, CRY, CRK, { E, q: t < HIT.xmark ? 1 : 0, arms: mapOn > .3 ? MAP_ARMS : UP_ARMS, walk: walking ? 1 : 0, ph: t * 2, hop: .06 * bob });
  if (mapOn > .3) { const p = rigPt(CRX, CRY, CRK, .7, 0, [.05, -1.42, .95]); tinyMap(c, p[0], p[1], 170 * mapOn, 120 * mapOn, -.08); if (t > HIT.xmark) nope(c, p[0] + 60, p[1] - 30, 46, seg(t, HIT.xmark, HIT.xmark + .2)); }
  else { const [cx, cy] = crumbTop(CRX, CRY, CRK, .06 * bob); cookie(c, cx - 10, cy - .2 * CRK, CRK * 1.1, .08); }
}
// kính trong cảnh đường mùi (toạ độ khung): đứng cạnh → lớn lên ở giữa phía trên, soi mặt đất (tâm soi bám theo con kiến đầu đàn)
const TL = { x: 600, y: 730, r: 300 };
function trailLens(t) {
  const cm = trailCam(t);
  const [x, y, r] = K([[HIT.iris1[1], [STAND.x, STAND.y, STAND.r]], [HIT.rest[0], [STAND.x, STAND.y, STAND.r]], [HIT.trail, [TL.x, TL.y, TL.r]], [HIT.iris2[1], [TL.x, TL.y, TL.r]]])(t);
  const m = ss(seg(t, HIT.rest[0], HIT.trail));
  const lead = antX(4, t), fx = clamp(lead, cm.cx - 260, cm.cx + 260), fy = trailY(fx) - 30;
  const S = lerp(1.2, 1.9 + .15 * Math.sin(t * .8), m);
  return { x, y, r, m, S, fx, fy, cm };
}
function sTrail(c, t, o = {}) {
  const cm = trailCam(t);
  look(c, cm, () => trailWorld(c, t, 0));
  trailCrumb(c, t);
  if (o.noLup) return;
  const L = trailLens(t), talk = talkAt(t), bob = 8 * marchBob(t, CH1B);
  const name = t > HIT.xmark - .05 && t < HIT.xmark + .5 ? 'surprised' : talk ? (singExpr(t) || 'explaining') : t < HIT.xmark ? 'curious' : t < HIT.trail ? 'thinking' : t > HIT.rollo[0] + .5 ? 'laugh' : 'happy';
  loupe(c, L.x, L.y - bob, L.r, {
    E: ex(BY.loupe, name, { talk, look: L.m > .3 ? [-.2, .6] : [-.7, .3], blink: talk ? 0 : blinkAt(t) }), rot: L.m > .3 ? -.06 : -.08,
    pose: L.m > .3 ? ARM.peer : t > HIT.xmark && t < HIT.trail ? ARM.shrug : {}, mag: +L.S.toFixed(3), pan: +L.fx.toFixed(1),
    inside: L.m > .01 ? cc => { cc.translate(L.x, L.y - bob); cc.scale(L.S, L.S); cc.translate(-L.fx, -L.fy); trailWorld(cc, t, L.m > .3 ? 1 : 0); } : null,
  });
  bigWord(c, 'SMELL TRAIL!', 540, 400, 92, C.mint, t, HIT.trail + .45, HIT.trail + 2.75, { sh: C.leafD });
}
const trailLensScreen = t => { const L = trailLens(t); return { x: L.x, y: L.y, r: L.r }; };

/* ================= BÍ MẬT 3 (24,2–30,4 s): kiến "chăn" rệp lấy giọt ngọt; Spindle ló ra ở góc ================= */
const LEAF = { x: 380, y: 1110 }, APH = [[280, 1042, 92, 1], [460, 1026, 80, -1], [590, 1060, 70, -1]], FA = { x: 110, y: 1062, s: 86 };
const FARM_L = { x: 770, y: 600, r: 300 }, FC = { x: 330, y: 1480, k: 110 };
function farmWorld(c, t, detail) {
  ground(c, C.sky); rays(c, 900, 200, C.skyL, t * .05, 14, 3400);
  cloud(c, 230, 300, 120);
  for (let x = -200, i = 0; x < 1300; x += 190, i++) ell(c, x, 1490 + (i % 2) * 14, 150, 110, 0, i % 2 ? C.leaf : C.leafD);
  soil(c, -200, 1300, 1500, 600, t);                                              // mặt đất: Crumb đứng dưới, ngước nhìn lên lá
  rrect(c, 680, 1080, 64, 440, 32, C.leafD);                                      // thân cây
  c.fillStyle = C.leaf; c.beginPath(); c.moveTo(0, LEAF.y + 20); c.quadraticCurveTo(LEAF.x, LEAF.y - 150, 740, LEAF.y + 10); c.quadraticCurveTo(LEAF.x, LEAF.y + 190, 0, LEAF.y + 20); c.fill();   // chiếc lá lớn
  c.strokeStyle = C.leafD; c.lineWidth = 10; c.beginPath(); c.moveTo(40, LEAF.y + 20); c.quadraticCurveTo(LEAF.x, LEAF.y - 30, 720, LEAF.y + 10); c.stroke();
  // ba chú rệp; chú đầu tiên được kiến chạm râu → nhả một giọt ngọt ở phía sau
  APH.forEach(([x, y, s, dir], i) => { const sq = i === 0 ? HIT.aphidTap.reduce((a, h) => a + Math.sin(Math.PI * clamp(seg(t, h - .05, h + .12))), 0) : 0; aphid(c, x, y + Math.sin(t * 2 + i) * 3, s, { dir, sq }); });
  const dropR = 13 * ss(seg(t, HIT.drop, HIT.drop + .25)) * (1 - ss(seg(t, HIT.sip, HIT.sip + .4)));
  if (dropR > .5) { honeydew(c, APH[0][0] - 64, APH[0][1] - 26, dropR); if (t < HIT.drop + .5) for (let i = 0; i < 4; i++) { const a = i * TAU / 4, q = seg(t, HIT.drop, HIT.drop + .5); star(c, APH[0][0] - 64 + Math.cos(a) * 30 * eo(q), APH[0][1] - 30 + Math.sin(a) * 30 * eo(q), 8 * (1 - q), C.lemon); } }
  const tap = HIT.aphidTap.reduce((a, h) => a + Math.sin(Math.PI * clamp(seg(t, h - .12, h + .08))), 0), sip = ss(seg(t, HIT.sip - .1, HIT.sip + .2)) * (1 - ss(seg(t, HIT.sip + .7, HIT.sip + 1)));
  workerAnt(c, FA.x + 40 * sip, FA.y, FA.s, 0, { dir: 1, tap: Math.max(tap, sip * .8), sip });
  workerAnt(c, 640, LEAF.y - 40, 64, t * 1.2, { dir: -1 });
  // giọt ngọt thứ hai: lăn khỏi lá, rơi trúng vụn bánh của Crumb
  if (t > HIT.drop2[0] - .4 && t < HIT.drop2[0]) honeydew(c, APH[0][0] - 64, APH[0][1] - 26, 12 * ss(seg(t, HIT.drop2[0] - .4, HIT.drop2[0] - .2)));
  // Spindle ló ra từ mạng nhện ở góc trên phải (đúng một nhịp)
  web(c, 1080, 160, 300, Math.PI / 2);
  const sp = Math.sin(Math.PI * clamp(seg(t, HIT.spindle[0], HIT.spindle[1])));
  if (sp > .01) drawChar(c, BY.spindle, { x: 960, y: 340 + 90 * sp, k: 70, yaw: -.3, showFx: false, expr: ex(BY.spindle, 'happy', { look: [-.6, .4] }), pose: { thread: true } });
}
function farmCrumb(c, t) {                                                         // Crumb đứng dưới lá, vác vụn bánh; giọt ngọt rơi trúng → nhảy cẫng
  const d2 = seg(t, HIT.drop2[0], HIT.drop2[1]), yay = Math.sin(Math.PI * seg(t, HIT.drop2[1], HIT.drop2[1] + .45));
  const talk = talkAt(t, 'crumb');
  crumbAt(c, FC.x, FC.y, FC.k, { E: crumbE(t < HIT.drop ? 'curious' : talk ? 'excited' : t > HIT.drop2[1] ? 'laugh' : 'happy', t, { look: t > HIT.drop2[0] && t < HIT.drop2[1] ? [-.3, -.9] : [-.5, -.6] }),
    q: t < HIT.drop ? 1 : 0, flip: true, arms: UP_ARMS, hop: .3 * yay });
  const [kx, ky] = crumbTop(FC.x, FC.y, FC.k, .3 * yay); cookie(c, kx + 8, ky - .2 * FC.k, FC.k * 1.05, -.08);
  if (d2 > 0 && d2 < 1) honeydew(c, lerp(APH[0][0] - 64, kx + 8, d2), lerp(APH[0][1] - 26, ky - .2 * FC.k - 40, d2 * d2), 12);
  if (t > HIT.drop2[1]) { circle(c, kx - 10, ky - .2 * FC.k - 30, 10, C.honeyL); if (t < HIT.drop2[1] + .5) { const b = seg(t, HIT.drop2[1], HIT.drop2[1] + .5); for (let i = 0; i < 4; i++) { const a = i * TAU / 4; star(c, kx + 8 + Math.cos(a) * 60 * eo(b), ky - 60 + Math.sin(a) * 40 * eo(b), 10 * (1 - b), C.lemon); } } }
}
const COWS_T = wordAt('L11', 4), MILK_T = wordAt('L17', 0);
const FARMCAM = K([[HIT.iris2[0], [540, 1060, 1.0]], [HIT.drop - .2, [520, 1075, 1.04]], [COWS_T - .2, [530, 1085, 1.04]], [COWS_T + .25, [500, 1100, 1.09]],
  [MILK_T + .1, [470, 1130, 1.08]], [HIT.drop2[1] + .3, [470, 1135, 1.09]], [HIT.zoomIn[0], [500, 1110, 1.05]]]);
const farmCam = t => { const [cx, cy, z] = FARMCAM(t); return { cx: cx + 6 * Math.sin(t * .6), cy: cy + 4 * Math.sin(t * .8), z }; };
function farmLens(t) {
  const m = Math.max(ss(seg(t, HIT.iris2[1] - .1, HIT.aphidTap[0] - .1)) * (1 - ss(seg(t, MILK_T, MILK_T + .4))), ss(seg(t, HIT.aim[0], HIT.aim[1])));
  const fx = lerp(APH[0][0] - 20, APH[0][0] - 70, ss(seg(t, HIT.aphidTap[0], HIT.drop + .2))), fy = APH[0][1] - 40;
  return { ...FARM_L, m, S: lerp(1.3, 2.3, m), fx, fy };
}
function sFarm(c, t, o = {}) {
  const cm = farmCam(t);
  look(c, cm, () => { farmWorld(c, t, 0); farmCrumb(c, t); });
  bigWord(c, 'TINY', 55, 470, 110, C.lemon, t, COWS_T, COWS_T + 2.3, { align: 'left', sh: C.leafD });
  bigWord(c, 'COWS!', 55, 600, 115, C.cream, t, COWS_T + .15, COWS_T + 2.3, { align: 'left', sh: C.berry });
  if (o.noLup) return;
  const L = farmLens(t), talk = talkAt(t);
  loupe(c, L.x, L.y, L.r, { E: ex(BY.loupe, talk ? (singExpr(t) || 'explaining') : t < HIT.drop ? 'curious' : t > HIT.drop2[1] ? 'laugh' : 'happy', { talk, look: [-.4, .5], blink: talk ? 0 : blinkAt(t) }), rot: -.1, pose: ARM.peer,
    mag: +L.S.toFixed(3), pan: +L.fx.toFixed(1),
    inside: L.m > .01 ? cc => { cc.translate(L.x, L.y); cc.scale(L.S, L.S); cc.translate(-L.fx, -L.fy); farmWorld(cc, t, 1); } : null });   // chỗ râu kiến chạm vào rệp và giọt ngọt hiện ra
}

/* ================= sticker ================= */
function art1(cc) { crumbAt(cc, -6, 88, 40, { E: ex(BY.crumb, 'happy'), q: 1, arms: { armL: [-.4, -1.0, .4], armR: [.4, -1.0, .4] } }); const tip = crumbAnt(-6, 88, 40); circle(cc, tip[0], tip[1], 9, C.lemon); for (let i = 0; i < 4; i++) circle(cc, 40 - i * 12, 40 - i * 18, 5, [C.pink, C.lemon, C.mint, C.pink][i]); }   // "Sniff with antennae"
function art2(cc) { cc.strokeStyle = C.cream; cc.lineWidth = 14; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(-70, 40); cc.quadraticCurveTo(0, -10, 70, 26); cc.stroke(); workerAnt(cc, -16, 28, 38, .2); workerAnt(cc, 40, 32, 32, .6); }   // "Follow smell trails"
function art3(cc) { aphid(cc, 6, 50, 56); honeydew(cc, -46, 22, 11); }                                                                                       // "Keep tiny cows"
const FILLS = [{ t: HIT.stamp1, fill: C.honeyL, draw: art1, r0: 100 }, { t: HIT.stamp2, fill: C.mint, draw: art2, r0: 100 }, { t: HIT.stamp3, fill: C.lime, draw: art3, r0: 100 }];
const SLOTS = [{ x: 380, y: 232, r: 52 }, { x: 540, y: 232, r: 52 }, { x: 700, y: 232, r: 52 }];

/* ================= SỔ (30,4–34,6 s) ================= */
const PAGE = { x: 56, y: 190, w: 968, h: 760 }, P = [{ x: 228, y: 430, r: 118 }, { x: 540, y: 430, r: 118 }, { x: 852, y: 430, r: 118 }];
const LABELS = [['Sniff with', 'antennae'], ['Follow', 'smell trails'], ['Keep', 'tiny cows']], MINI = { x: 540, y: 800, r: 78 }, AL = { x: 250, y: 1450, k: 240 };
function miniArt(cc) { aphid(cc, 4, 34, 46); }
function sAlbum(c, t) {
  const push = 1 + .05 * Math.sin(Math.PI * seg(t, GULP - .05, GULP + .6)) + .03 * ss(seg(t, HIT.counts[0] - .3, HIT.counts[2]));
  c.save(); c.translate(540, 700); c.scale(push, push); c.translate(-540, -700);
  ground(c, C.sky); ell(c, 200, 1760, 900, 420, 0, C.skyL); ell(c, 540, 1720, 980, 330, 0, C.leaf); ell(c, 540, 1760, 900, 280, 0, C.leafD);
  rrect(c, PAGE.x + 12, PAGE.y + 18, PAGE.w, PAGE.h, 54, C.grape); rrect(c, PAGE.x, PAGE.y, PAGE.w, PAGE.h, 54, C.cream);
  P.forEach((S, i) => {
    circle(c, S.x, S.y, S.r + 4, '#EBDDBC');
    const shown = i === 2 ? t >= HIT.zoomOut[0] : t >= HIT.slotsDown[1];
    if (!shown) return;
    const st = i === 2 ? HIT.stamp3 : HIT.slotsDown[1], p = t >= st ? back(seg(t, st, st + .22), 2.6) : 1;
    const tap = i === 2 ? HIT.counts.reduce((m, h) => Math.max(m, Math.sin(Math.PI * seg(t, h, h + .2))), 0) : 0;   // Albie chạm đếm chân con rệp
    badge(c, S.x, S.y, S.r, FILLS[i].fill, cc => { const k = S.r / 100; cc.scale(k, k); FILLS[i].draw(cc); }, [-.05, .04, -.03][i], (t >= st ? lerp(1.18, 1, p) : 1) * (1 + .06 * tap));
    LABELS[i].forEach((s_, k) => popText(c, s_, S.x, S.y + S.r + 62 + 52 * k, 44, k ? C.berry : C.ink, null, t, st + .05 + .1 * k, { step: .015, font: subFont }));
  });
  if (t >= HIT.mini) badge(c, MINI.x, MINI.y, MINI.r, C.lime, miniArt, .06, back(seg(t, HIT.mini, HIT.mini + .3), 2.6));
  const talk = talkAt(t, 'albie');
  shadow(c, AL.x + 18, AL.y + 4, 220, .18);
  albumGulp(c, t, { x: AL.x, y: AL.y, k: AL.k, talk, line: line('L12'), counts: HIT.counts, tg: GULP, look: t < HIT.counts[2] + .3 ? [.75, -.75] : [.55, -.4], blink: talk ? 0 : blinkAt(t, .4),
    item: (cc, u) => { const x = lerp(P[2].x - 40, AL.x + 70, ss(u)), y = lerp(P[2].y + 120, AL.y - 330, ss(u)) - 120 * Math.sin(Math.PI * u); aphid(cc, x, y, 40, { dir: -1 }); } });
  c.restore();
}

/* ================= GAG (34,6–48 s): "Can I hold the lens?" — "Not yet, Crumb!" — cây kem đổ ụp lên kính — ngón tay "ngửi" — điệp khúc 2 — câu hỏi kết ================= */
const IC = { x: 520, y: 1100, s: .95 }, GL = { x: 800, y: 720, r: 220 }, GC = { x: 200, y: 1440, k: 120 };
const PUDDLE = { x: 790, y: 1300 };                                               // kem nhỏ giọt xuống đất dưới kính (đích của đàn kiến)
function gagCrumbX(t) { return lerp(GC.x, IC.x - 140, ss(seg(t, HIT.gagWalk[0], HIT.gagWalk[1]))); }
const MARCH = [0, 1, 2, 3, 4];
const marchX = (i, t) => lerp(-160 - i * 150, PUDDLE.x - 330 - i * 120, ss(seg(t, HIT.march2[0] + i * .12, HIT.march2[1] - .4)));
function gagWorld(c, t) {
  garden(c, t, { y0: 1180 });
  const lift = ss(seg(t, HIT.lift[0], HIT.lift[1])), tip = ss(seg(t, HIT.topple, HIT.splat)), gone = t > HIT.splat;
  const wob = t > HIT.lift[1] - .2 && t < HIT.topple ? Math.sin(t * 40) * .06 : 0;
  // vệt kem nhỏ xuống đất sau khi đổ (đàn kiến diễu hành tới đây ở điệp khúc 2)
  const pd = ss(seg(t, HIT.splat + .3, HIT.splat + 1.2));
  if (pd > 0) { ell(c, PUDDLE.x, PUDDLE.y, 120 * pd, 34 * pd, 0, C.pink); circle(c, PUDDLE.x - 40, PUDDLE.y - 12, 16 * pd, C.pink); circle(c, PUDDLE.x + 50, PUDDLE.y - 8, 12 * pd, C.berry); }
  // Crumb: hỏi xin kính (nhảy, giơ tay), đánh hơi, đi tới cây kem, vác bổng lên…
  const x = gagCrumbX(t), ask = line('L13'), walking = t > HIT.gagWalk[0] && t < HIT.gagWalk[1];
  const hopAsk = t > ask.t && t < ask.t + .45 ? .2 * Math.sin(Math.PI * seg(t, ask.t, ask.t + .45)) : 0, bob = .08 * pulse(t, CH2B, .04, .22);
  shadow(c, x + 10, GC.y + 4, 160, .2);
  const name = t < ask.t + ask.dur ? 'excited' : t < HIT.gagSniff ? 'confident' : t < HIT.lift[0] ? 'curious' : t < HIT.splat ? 'excited' : t < HIT.march2[0] ? 'laugh' : 'excited';
  const E = crumbE(name, t, { look: t < HIT.gagSniff ? [.7, -.6] : t < HIT.lift[0] ? [.6, -.3] : t < HIT.splat ? [.3, -.9] : [.6, -.2] });
  const askArms = t > ask.t && t < line('L14').t + .3 ? { armL: [-.5, -2.4, .4], armR: [.6, -2.6, .5] } : UP_ARMS;
  crumbAt(c, x, GC.y, GC.k, { walk: walking ? 1 : 0, ph: t * 2.2, E, q: t > HIT.gagSniff - .1 && t < HIT.gagWalk[1] ? 1 : 0, arms: askArms, hop: hopAsk + bob - .05 * lift });
  if (t > HIT.gagSniff && t < HIT.gagSniff + .45) { const a = crumbAnt(x, GC.y, GC.k); sniffLines(c, a[0] + 30, a[1] - 10, 40, seg(t, HIT.gagSniff, HIT.gagSniff + .45)); }
  if (!gone) iceCream(c, lerp(IC.x, x + 40, lift), lerp(IC.y, GC.y - 2.55 * GC.k - 210 * IC.s, lift) - 30 * tip, IC.s, 0, lerp(0, .2, lift) + wob + tip * 1.3);
  if (t < HIT.lift[0]) { const [kx, ky] = crumbTop(x, GC.y, GC.k, hopAsk); cookie(c, kx - 6, ky - .2 * GC.k, GC.k * 1.0, .08); }
  else if (t > HIT.splat) cookie(c, x - 120, GC.y - 40, GC.k * .8, .1);           // vụn bánh nằm lại trên đất
  // điệp khúc 2: đàn kiến diễu hành vào theo phách tới vệt kem
  if (t > HIT.march2[0]) for (const i of MARCH) { const mx = marchX(i, t); workerAnt(c, mx, 1352 - 14 * pulse(t, CH2B, .04, .22) * ((i % 2) ? 1 : .6), 58, t * 2 + i * .25, { dir: 1, tap: .3 * pulse(t, CH2B, .04, .22) }); }
}
function splatOnGlass(c, x, y, r, p) {                                            // kem dính bẹp trên mặt kính
  if (p <= 0) return; const s = back(Math.min(1, p * 1.4), 2);
  c.save(); c.beginPath(); c.arc(x, y, r * .92, 0, TAU); c.clip();
  circle(c, x + r * .05, y - r * .1, r * .55 * s, C.pink); for (const [dx, dy, rr] of [[-.45, .1, .24], [.42, .18, .22], [.05, .45, .2], [-.2, -.5, .18], [.38, -.4, .16]]) circle(c, x + dx * r * s, y + dy * r * s, rr * r * s, C.pink);
  for (const [dx, h] of [[-.3, .5], [.12, .62], [.4, .4]]) capsule(c, x + dx * r * s, y + .2 * r, x + dx * r * s, y + (.2 + h * Math.min(1, p)) * r, r * .12, C.pink);
  circle(c, x - .02 * r, y - .62 * r * s, r * .07, C.berry); ell(c, x + .25 * r, y - .45 * r * s, r * .05, r * .08, .4, C.mint);
  c.restore();
}
const GAGCAM = K([[HIT.flip[0], [540, 1110, 1.0]], [line('L13').t + .1, [440, 1160, 1.07]], [line('L14').t - .2, [470, 1150, 1.05]], [line('L14').t + .3, [600, 1080, 1.07]],
  [HIT.gagWalk[0], [560, 1110, 1.0]], [HIT.lift[0] + .3, [540, 1055, .98]], [HIT.splat + .3, [610, 1010, 1.02]], [HIT.finger[0] + .3, [730, 970, 1.12]], [HIT.fingerOut[0], [720, 980, 1.1]],
  [line('L18').t + .5, [540, 1110, 1.0]], [line('L16').t, [560, 1100, 1.0]], [line('L16').t + .6, [660, 1050, 1.07]], [HIT.loopIris[0] - .1, [600, 1080, 1.03]], [HIT.loopIris[0] + .4, [540, 1110, 1.0]]]);
function gagCam(t) { const [cx, cy, z] = GAGCAM(t), sh = decay(t, [HIT.splat], 8); return { cx: cx + 7 * Math.sin(t * 47) * sh, cy: cy + 6 * Math.sin(t * 41) * sh, z }; }
function loupeGag(t) {
  const talk = talkAt(t), chb = pulse(t, CH2B, .05, .25), no = line('L14');
  const hop = t > HIT.laugh ? Math.abs(Math.sin((t - HIT.laugh) * 8)) * 18 * (1 - seg(t, HIT.laugh, HIT.laugh + .6)) : 0;
  let name = 'happy', look_ = [-.4, .6], pose = ARM.peer, rot = -.06 + .03 * Math.sin(t * 1.7), wig = 0;
  if (t < no.t) { name = 'happy'; look_ = [-.6, .4]; }
  else if (t < no.t + no.dur + .1) { name = talk ? 'explaining' : 'happy'; pose = ARM.wave; wig = .12 * Math.sin((t - no.t) * 14) * (1 - seg(t, no.t, no.t + no.dur)); }   // lắc kính "chưa được"
  else if (t < HIT.topple) { name = 'curious'; look_ = [-.5, .7]; }
  else if (t < HIT.splat) { name = 'surprised'; look_ = [-.3, .5]; }
  else if (t < HIT.laugh) { name = 'crosseyed'; pose = ARM.shrug; }
  else if (t < line('L18').t - .1) { name = 'laugh'; pose = ARM.up; }
  else if (t < line('L16').t - .05) { name = talk ? (singExpr(t) || 'excited') : 'excited'; look_ = [-.4, .3]; pose = Math.floor((t - line('L18').t) / BEAT) % 2 ? ARM.wave : ARM.up; }
  else { name = talk ? (singExpr(t) || 'happy') : 'happy'; look_ = [-.1, .1]; pose = talk ? ARM.point : ARM.peer; }
  return { x: GL.x, y: GL.y - hop - 10 * chb, r: GL.r, rot: rot + wig, pose, E: ex(BY.loupe, name, { talk, look: look_, blink: talk || name === 'crosseyed' ? 0 : blinkAt(t) }) };
}
function sGag(c, t, o = {}) {
  const cam = gagCam(t), Lg = loupeGag(t);
  look(c, cam, () => {
    gagWorld(c, t);
    if (!o.noLup) loupe(c, Lg.x, Lg.y, Lg.r, { E: Lg.E, rot: Lg.rot, pose: Lg.pose });
    const splat = seg(t, HIT.splat, HIT.splat + .3) * (1 - ss(seg(t, HIT.fingerOut[0], HIT.fingerOut[1])));
    splatOnGlass(c, Lg.x, Lg.y, Lg.r, splat);
    // ngón tay khổng lồ thò xuống, gỡ kem và "ngửi" hai lần, rồi rút đi (nối câu móc "smell with your fingers?")
    const fp = ss(seg(t, HIT.finger[0], HIT.finger[1])) * (1 - ss(seg(t, HIT.fingerOut[0], HIT.fingerOut[1])));
    if (fp > 0) {
      // điểm neo của bàn tay cách đầu ngón tay ≈ (142, 226) ở góc nghiêng 1,0: đầu ngón tay chạm đúng vệt kem trên mặt kính
      const dip = HIT.fsniff.reduce((a, s) => a + Math.sin(Math.PI * clamp(seg(t, s - .1, s + .2))), 0), fx = Lg.x + 140 - 30 * dip, fy = lerp(-300, Lg.y + 200, fp) + 30 * dip;
      finger(c, fx, fy, 240, t, { dip, tilt: 1.0 });
      if (t > HIT.fingerOut[0] - .3) circle(c, fx - 142, fy - 226, 30 * (1 - seg(t, HIT.fingerOut[0], HIT.fingerOut[1])), C.pink);   // kem dính trên đầu ngón tay
      HIT.fsniff.forEach(s => sniffLines(c, fx - 260, fy - 200, 70, seg(t, s, s + .45)));
    }
  });
  // điệp khúc 2: sticker "râu" và "đường mùi" bật lên đúng chữ "antennae", "trail"
  const b1 = wordAt('L18', 2), b2 = wordAt('L18', 5), gone = W(t, line('L16').t + .3, line('L16').t + .6);
  if (t > b1 - .02 && gone < 1) badge(c, 220, 560, 104, C.honeyL, cc => { cc.scale(1.04, 1.04); art1(cc); }, -.08, back(seg(t, b1, b1 + .3), 2.6) * (1 - gone));
  if (t > b2 - .02 && gone < 1) badge(c, 460, 430, 96, C.mint, cc => { cc.scale(.96, .96); art2(cc); }, .07, back(seg(t, b2, b2 + .3), 2.6) * (1 - gone));
}

/* ================= chuyển cảnh ================= */
// qua kính: vành kính lớn dần lấp khung, cảnh sau đã nằm sẵn trong kính
function iris(c, t, [a, b], L0, from, to, t1) {
  const u = ei(seg(t, a, b)), R = lerp(L0.r, 1250, u), x = lerp(L0.x, 540, u), y = lerp(L0.y, 960, u);
  from(c, t);
  circle(c, x, y, R + 22 * (1 - u) + 6, C.berry);
  c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); REC.mute++; to(c, Math.max(t, t1), { noLup: true }); REC.mute--; c.restore();
  const g = 1 - seg(t, a, a + .25); if (g > 0) circle(c, x, y, R, `rgba(255,255,255,${.5 * g})`);
}
function matchCut(c, t) {
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: FARM_L, from: cc => sFarm(cc, HIT.zoomIn[0]), to: (cc, tt) => sAlbum(cc, tt),
    slot: P[2], fill: C.lime, draw: cc => { cc.scale(P[2].r / 100, P[2].r / 100); art3(cc); }, rim: C.berry });
}
function pageFlip(c, t) {
  const u = ss(seg(t, HIT.flip[0], HIT.flip[1])), w = 1080 * (1 - u);
  sGag(c, Math.max(t, HIT.flip[1]));
  c.save(); c.beginPath(); c.rect(0, 0, w, 1920); c.clip(); sAlbum(c, t); c.restore();
  c.fillStyle = 'rgba(30,27,58,.22)'; c.fillRect(w, 0, 34 * (1 - u), 1920);
  rrect(c, w - 60 * Math.sin(Math.PI * u), 0, 60 * Math.sin(Math.PI * u) + 2, 1920, 0, C.cream);
}
// vòng lặp: kính của Miss Loupe nở ra, bên trong là khung đầu (vụn bánh tự bước đi, ngón tay ngọ nguậy)
function loopOut(c, t) {
  const u = ei(seg(t, HIT.loopIris[0], DUR - .04)), Lg = loupeGag(t), cam = gagCam(t), p = toScreen(cam, Lg.x, Lg.y), R = lerp(Lg.r * cam.z, 2300, u);
  sGag(c, t, { noLup: true });
  loupe(c, p[0], p[1], R, { E: ex(BY.loupe, 'laugh'), rot: -.06, pose: ARM.up, inside: cc => { REC.mute++; sHook(cc, t - DUR, { noLup: true, noTitle: true }); REC.mute--; } });
}
function flyToSlot(c, t) {
  const u1 = seg(t, HIT.fly1[0], HIT.fly1[1]); if (u1 > 0 && u1 < 1) { const L = meetLensScreen(HIT.fly1[0]); flyBadge(c, u1, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[0], FILLS[0].fill, FILLS[0].draw, 100); }
  const u2 = seg(t, HIT.fly2[0], HIT.fly2[1]); if (u2 > 0 && u2 < 1) { const L = trailLensScreen(HIT.fly2[0]); flyBadge(c, u2, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[1], FILLS[1].fill, FILLS[1].draw, 100); }
}
function lensSnaps(c, t) {
  if (t >= HIT.snap1 && t < HIT.snap1 + .35) snapFlash(c, t, HIT.snap1, meetLensScreen(t));
  if (t >= HIT.snap2 && t < HIT.snap2 + .35) snapFlash(c, t, HIT.snap2, trailLensScreen(t));
  if (t >= HIT.snap3 && t < HIT.snap3 + .35) snapFlash(c, t, HIT.snap3, FARM_L);
}
function recallTitle(c, t) { hookTitle(c, HOOKT.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOKT.cy }); }

export function drawFilm(c, t) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.loopIris[0]) loopOut(c, t);
  else if (t >= HIT.flip[1]) sGag(c, t);
  else if (t >= HIT.flip[0]) pageFlip(c, t);
  else if (t >= HIT.zoomOut[1]) sAlbum(c, t);
  else if (t >= HIT.zoomIn[0]) matchCut(c, t);
  else if (t >= HIT.iris2[1]) sFarm(c, t);
  else if (t >= HIT.iris2[0]) iris(c, t, HIT.iris2, trailLensScreen(HIT.iris2[0]), sTrail, sFarm, HIT.iris2[1]);
  else if (t >= HIT.iris1[1]) sTrail(c, t);
  else if (t >= HIT.iris1[0]) iris(c, t, HIT.iris1, meetLensScreen(HIT.iris1[0]), sMeet, sTrail, HIT.iris1[1]);
  else if (t >= HIT.sting[0]) { sMeet(c, t); titleSting(c, t, { t0: HIT.sting[0], t1: HIT.sting[1], from: hookLensScreen() }); }
  else sHook(c, t);
  lensSnaps(c, t); flyToSlot(c, t);
  stickerSlots(c, t, { t0: HIT.slots, slots: SLOTS, fills: FILLS, to: { t0: HIT.slotsDown[0], t1: HIT.slotsDown[1], slots: P } });
  if (t >= HIT.recall) recallTitle(c, t);
  const l = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (l) subtitle(c, l, t, 510, SAFE.subY);
  c.restore();
}
// cho poster.js và sheets.js
export { hookWorld, hookCam, meetWorld, trailWorld, farmWorld, crumbAt };
