// SHORT-001 · Bugs Hide Secret Senses in Their Legs! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: móc và gag là cùng một
// sân khấu cây kem; cuối phim bàn chân The Giant lại lơ lửng trên cây kem mới, Flutter lại lơ lửng bên trái (khung đầu).
// (23/11/2026, chuẩn 11/2026b theo SHORT-016; Task.md "update từ short 1 đến short 10 theo short 16") Dựng lại bản pilot 52 s:
// - công thức tập A 45 s: logo 0,8 s lồng vào cú lao vào kính (titleSting), ô sticker "1 2 3" (stickerSlots), kính lớn có máy trôi, kính → sổ
//   bằng match cut qua sticker (stickerMatchCut), câu cửa miệng có hành động (albumGulp), phụ đề ở vùng an toàn (SAFE.subY);
// - chữ móc ở giữa phía trên (hookStack), máy đặt cao trong 3 s đầu để mặt Flutter và Miss Loupe đứng dưới chữ; máy qua look(), kính ghi
//   độ phóng / lia trong kính (loupe … { mag, pan }); biểu cảm của Miss Loupe theo màu câu (tune.mode); phụ đề từ cardsOf có từ nhấn;
// - bí mật 1 diễn ra ngay trên chỗ kem bẹp của móc (bỏ cảnh "A butterfly lands on a flower." lặp lại điều móc vừa cho thấy); điệp khúc 1
//   khi Chirp nhấc chân "nghe" theo phách, điệp khúc 2 khi Flutter nhảy trên mặt kính của Miss Loupe.
// Phong cách nhân vật v2 "Kẹo Phẳng Viền" (CHARACTER-BIBLE §10), mặt luôn vui (LOOK.cheer).
import { LOOK } from '/_shared/characters/look.js';
import { C, REC, circle, ell, capsule, path, rrect, poly, ground, rays, hexes, popText, nope, rings, subFont, clamp, lerp, seg, back, eo, TAU } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { star } from '/_shared/characters/face.js';
import { BY } from '/_shared/characters/cast/index.js';
import { makeTalk, blinkAt, ex, rigPt, look, toScreen, loupe, ARM, flutterAt, BF_FEET, tasteGlow, albieAt, badge, shadow, subtitle, hookTitle, hookStack,
  stickerMatchCut, snapFlash, SAFE, titleSting, stickerSlots, flyBadge, albumGulp } from '/_shared/episode.js';
import { flower, cloud, sun, iceCream } from './props.js';
import { LINES, CARDS, DUR, HIT, WAGGLE_DEG, BEAT, PARTS, wordAt, CH_BEATS } from './timeline.js';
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
const flap = t => Math.abs(Math.sin(t * TAU * 3.2));
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const MID = HIT.flip[1];                                                          // từ đây là gag trên sân khấu cây kem (nối về khung đầu)
const TT = t => (t >= MID ? t - DUR : t);                                         // giờ của móc, kéo dài về trước điểm lặp (t âm = cuối phim)
// (19/11/2026) không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.sung || l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };
const loupeTalkE = (t, rest, o = {}) => { const talk = talkAt(t); return ex(BY.loupe, talk ? (singExpr(t) || rest) : rest, { talk, blink: talk ? 0 : blinkAt(t), ...o }); };
const CH1B = CH_BEATS('L08', 6), CH2B = CH_BEATS('L19', 6);                     // phách của hai lần điệp khúc
const pulse = (t, list, a = .05, b = .3) => list.reduce((m, h) => Math.max(m, BAND(t, h - a, h + b, .08)), 0);
// chữ to trên hình (toạ độ khung): nảy lên khi hiện, mờ đi khi hết
function bigWord(c, s, x, y, px, fill, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const pu = 1 + .14 * Math.sin(Math.PI * seg(t, t0, t0 + .25)), fade = 1 - ss(seg(t, t1 - .2, t1));
  c.save(); c.globalAlpha *= fade; c.translate(x, y); c.rotate(o.rot || 0); c.scale(pu, pu); c.translate(-x, -y);
  popText(c, s, x, y, px, fill, o.sh || C.ink, t, t0, { step: .03, sh: px * .075, align: o.align || 'center' }); c.restore();
}

/* ================= nhân vật ================= */
function chirpAt(c, x, y, k, o = {}) {
  return drawChar(c, BY.chirp, { x, y, k, yaw: o.yaw ?? 1.15, detail: o.detail || 0, showFx: false, expr: o.E || ex(BY.chirp, o.expr || 'happy', { look: o.look || [.4, 0] }),
    pose: { chirp: o.chirp || 0, frontL: o.frontL || null, earGlow: o.earGlow || 0, ant: o.ant || 0 } });
}
// Waggle. center: (x, y) là tâm thân (để xoay quanh thân khi nhảy trên tầng tổ). heading: hướng bò (radian, 0 = sang phải)
function waggleAt(c, x, y, k, o = {}) {
  const lift = o.lift ?? .42, yc = (1.05 + lift) * k;
  let lean = o.rot || 0, flip = !!o.flip;
  if (o.heading !== undefined) { const h = o.heading; if (Math.cos(h) < 0) { flip = true; lean = Math.PI - h; } else { flip = false; lean = h; } }
  if (o.center) { x -= (flip ? -1 : 1) * yc * Math.sin(lean); y += yc * Math.cos(lean); }
  return drawChar(c, BY.waggle, { x, y, k, yaw: o.yaw ?? Math.PI / 2, lean, flip, showFx: false,
    expr: o.E || ex(BY.waggle, o.expr || 'happy', { look: o.look || [.4, 0], mouth: o.mouth }), pose: { lift, wing: o.wing || 0, wag: o.wag || 0 } });
}
// Mr. Rollo: lăn viên tròn theo đường thẳng. Viên tròn vẽ phẳng ở đây để nó quay đúng quãng đường ÷ bán kính.
function rolloAt(c, x, y, k, dist) {
  const yaw = 1.4, B = rigPt(x, y, k, yaw, 0, [0, -.72, -1.55]), R = .72 * k, spin = -dist / R;
  c.save(); c.beginPath(); c.arc(B[0], B[1], R, 0, TAU); c.clip();
  c.fillStyle = '#8E430B'; c.fill(); circle(c, B[0] - R * .14, B[1] - R * .14, R, C.honeyD);
  for (const [a, rr, s] of [[0, .45, .26], [2.1, .5, .2], [4.0, .38, .17], [5.2, .62, .13]]) circle(c, B[0] + Math.cos(a + spin) * R * rr, B[1] + Math.sin(a + spin) * R * rr, R * s, C.honey);
  c.restore();
  drawChar(c, BY.rollo, { x, y, k, yaw, showFx: false, expr: ex(BY.rollo, 'happy', { look: [.3, .1] }), pose: { showBall: false } });
}

/* ================= SÂN KHẤU CÂY KEM: móc (0–3,95 s), bí mật 1 trong kính, gag (37,1–46 s) =================
   Toạ độ cảnh của bản pilot (cây kem ở 540, 960). (11/2026b) Máy đặt cao trong 3 s đầu (cy 780, z .96): chữ móc ở trời (tâm y 640),
   kính và mặt Flutter, Miss Loupe ở dưới chữ. */
const BF = { x: 590, y: 948, k: 118 }, HOVER = { x: 185, y: 1150, k: 125 };
const FT = K([[0, [440]], [.45, [610]], [HIT.boop, [712]], [HIT.boop + .12, [700]], [.9, [560]], [1.3, [120]], [HIT.stomp, [952]], [HIT.footOut, [952]], [HIT.footOut + .1, [900]], [HIT.footOut + .45, [-420]], [9, [-420]]]);
// gót bàn chân theo giờ của móc tt; tt < 0 (cuối phim): bàn chân hạ xuống từ trên, lơ lửng đúng chỗ của khung đầu
const footY = tt => tt < 0 ? lerp(-420, 440, ss(seg(tt, -1.6, -.4))) : FT(tt)[0];   // khung 0: gót ở y 440 (dưới khối chữ móc, không bị chữ che)
const squash = tt => tt < 0 ? 0 : ss(seg(tt, HIT.stomp, HIT.stomp + .1));
function hookWorld(c, tt, o = {}) {
  ground(c, C.mango); rays(c, 540, 1040, C.mangoL, tt * .1);
  rrect(c, -900, 1330, 2880, 1600, 0, C.tang);
  const sq = squash(tt), sh = tt > HIT.stomp && tt < HIT.stomp + .3 ? Math.sin((tt - HIT.stomp) * 60) * 10 * (1 - (tt - HIT.stomp) / .3) : 0;
  c.save(); c.translate(0, sh);
  shadow(c, 540, 1342, 230 * (.6 + .4 * sq), .14);
  const jig = tt > HIT.boop && tt < HIT.boop + .6 ? Math.sin((tt - HIT.boop) * 34) * Math.exp(-(tt - HIT.boop) * 7) * .06 : 0;   // kem rung khi bị chạm thử
  c.save(); c.translate(540, 1306); c.scale(1 + jig, 1 - jig); c.translate(-540, -1306); iceCream(c, 540, 960 + sq * 92, 1.65, sq); c.restore();
  if (tt >= HIT.stomp) for (let i = 0; i < 9; i++) { const a = -2.9 + i * .34, p = seg(tt, HIT.stomp, HIT.stomp + .5); if (p < 1) circle(c, 540 + Math.cos(a) * (150 + 300 * eo(p)), 900 + Math.sin(a) * (120 + 280 * eo(p)) + 300 * p * p, 26 * (1 - p), C.pink); }
  if (o.flutter) o.flutter(c);
  if (!o.noFoot) {
    const fy = footY(tt) + Math.sin(tt * 11) * 10 * (tt >= 0 ? 1 - seg(tt, .3, .45) : 1);                          // lơ lửng nhấp nhô trước khi chạm thử
    const wig = tt < .95 ? Math.max(0, 1 + tt * 1.6) : tt > HIT.stomp && tt < HIT.footOut + .1 ? 1 + (tt - HIT.stomp) * 2 : 0;   // ngón chân ngọ nguậy "đánh hơi"
    if (fy > -400) { drawChar(c, BY.giant, { x: 468, y: fy, k: 108, yaw: Math.PI / 2, pose: { part: 'foot', toeWiggle: wig }, showFx: false }); rrect(c, 468 - 108 * .88, fy - 2400, 108 * 1.6, 1500, 0, C.skin); }
  }
  c.restore();
}
// Flutter ở móc: lơ lửng bên trái từ khung đầu, giật nảy khi chân giẫm, rồi sà xuống đúng chỗ kem bẹp, dậm hai cái (trong kính: bàn chân lóe sáng)
function flutterHook(c, tt, detail) {
  const p = tt < 0 ? 0 : ss(seg(tt, HIT.bfIn, HIT.bfLand)), landed = tt >= HIT.bfLand, B = BF, H = HOVER;
  const flinch = tt > HIT.stomp ? Math.sin(Math.PI * seg(tt, HIT.stomp, HIT.stomp + .35)) : 0;
  const hx = H.x + Math.sin(tt * 2.4) * 10, hy = H.y + Math.sin(tt * 4.2) * 14 - 60 * flinch;
  const x = lerp(hx, B.x, p), y = lerp(hy, B.y, p) - (landed ? 0 : Math.sin(p * Math.PI) * 60), k = lerp(H.k, B.k, p);
  const tap = HIT.taps.reduce((a, s) => Math.max(a, Math.sin(Math.PI * seg(tt, s - .14, s))), 0);
  const glow = detail ? ss(seg(tt, HIT.taps[0], HIT.taps[0] + .25)) : 0;
  if (glow > 0) for (const f of BF_FEET) { const P = rigPt(x, y, k, 1.25, 0, f); ell(c, P[0], P[1] + 3, k * .13 * glow, k * .045 * glow, 0, C.lemon); ell(c, P[0], P[1] + 3, k * .06 * glow, k * .02 * glow, 0, C.cream); }
  let E = ex(BY.flutter, 'happy', { look: landed ? [.45, .85] : [.3, .1] });
  if (tt < HIT.bfIn) {                                                             // mắt tròn xoe, phồng to khi chân giẫm
    E = ex(BY.flutter, 'surprised', { look: tt < HIT.stomp ? [.55, -.45] : [.6, .25] });
    E.eye = { ...E.eye, scale: lerp(1.2, 1.45, back(seg(tt, 0, .25), 2.5)) + .15 * flinch, pupil: .3 };
  }
  drawChar(c, BY.flutter, { x, y, k, yaw: 1.25, lean: landed ? 0 : -.12, detail: detail ? 1 : 0, showFx: false, extra: glow > 0 ? tasteGlow(glow) : null, expr: E,
    pose: { beta: landed ? .22 + .5 * Math.exp(-(tt - HIT.bfLand) * 6) : .25 + flap(tt), lift: landed ? 0 : .3 * (1 - p), legsUp: [[-.3, -.32 * tap, .44 + .1 * tap], 0, 0, 0, 0, 0] } });
  if (detail) HIT.taps.forEach(s => {
    const q = seg(tt, s, s + .45); if (q <= 0 || q >= 1) return;
    [BF_FEET[0], BF_FEET[3]].forEach((f, i) => { const P = rigPt(x, y, k, 1.25, 0, f); star(c, P[0] + (i ? 30 : -30), P[1] + 10 - 22 * eo(q), 20 * Math.sin(Math.PI * q), C.lemon); });
  });
}
const HOOKCAM = K([[-1.5, [540, 780, .96]], [0, [540, 780, .96]], [HIT.lupIn, [545, 782, .97]], [2.4, [552, 786, .99]], [HIT.raise, [565, 792, 1.0]], [HIT.sting[0], [585, 800, 1.04]]]);
function hookCam(tt) { const [cx, cy, z] = HOOKCAM(tt), sh = tt > 0 ? decay(tt, [HIT.stomp], 9) : 0; return { cx: cx + 7 * Math.sin(tt * 47) * sh, cy: cy + 6 * Math.sin(tt * 39) * sh, z }; }
// Miss Loupe ở móc: bật lên từ góc dưới phải (vọt quá rồi nảy lại), sững sờ; "Butterflies can!" thì cười, kính giơ lên giữa khung
const LUPHOOK = K([[HIT.lupIn, [1250, 1500, 160]], [HIT.lupIn + .22, [826, 878, 186]], [HIT.lupIn + .36, [848, 902, 180]], [2.4, [846, 898, 182]], [2.95, [770, 866, 188]],
  [3.5, [655, 822, 198]], [HIT.sting[0], [630, 808, 205]]]);
function loupeHook(tt) {
  if (tt < HIT.lupIn) return null;
  const [x, y, r] = LUPHOOK(tt), L02 = line('L02'), talk = talkAt(tt);
  let E;
  if (tt < L02.t) { E = ex(BY.loupe, 'surprised', { look: [-.65, -.35] }); E.eye = { ...E.eye, scale: 1.3, pupil: .26, glint: 2 }; }
  else E = ex(BY.loupe, talk ? 'excited' : 'laugh', { talk, look: [-.15, -.9] });
  const u = W(tt, HIT.lupIn + .3, 2.5), fx = lerp(x, BF.x + 6, u), fy = lerp(y, BF.y - 8, u);   // kính "nhìn" bàn chân Flutter
  return { x, y, r, E, rot: -.2, pose: ARM.up, mag: 1.8, fx, fy };
}
const HOOKT = hookStack([{ text: 'TASTE WITH', px: 140, fill: C.grape, shadow: C.cream, t0: HIT.words[0] }, { text: 'FEET?!', px: 220, fill: C.berry, shadow: C.cream, t0: HIT.words[1] }], 640);
export const TITLE = HOOKT.lines;
function sHook(c, t, o = {}) {
  const tt = TT(t), cam = hookCam(tt), L = loupeHook(tt);
  look(c, cam, () => {
    hookWorld(c, tt, { flutter: cc => flutterHook(cc, tt, false) });
    if (L) loupe(c, L.x, L.y, L.r, { E: L.E, rot: L.rot, pose: L.pose, mag: L.mag, pan: +L.fx.toFixed(1),
      inside: cc => { cc.translate(L.x, L.y); cc.scale(L.mag, L.mag); cc.translate(-L.fx, -L.fy); hookWorld(cc, tt, { flutter: c2 => flutterHook(c2, tt, true) }); } });
  });
  if (!o.noTitle && t < HIT.titleOut[1] + .05) {
    const wob = tt > HIT.stomp ? Math.sin((tt - HIT.stomp) * 14) * Math.exp(-(tt - HIT.stomp) * 5) * .05 : 0;
    hookTitle(c, HOOKT.lines, t, { gone: W(t, HIT.titleOut[0], HIT.titleOut[1]), cy: HOOKT.cy, wob });
  }
}
const hookLensScreen = () => { const tt = HIT.sting[0], cam = hookCam(tt), L = loupeHook(tt), p = toScreen(cam, L.x, L.y); return { x: p[0], y: p[1], r: L.r * cam.z }; };

/* ================= BÍ MẬT 1 (4,75–12,1 s): kính lớn trên chỗ kem bẹp ================= */
const lensBig = t => ({ x: 540 + 12 * Math.sin(t * 1.3), y: 690 + 10 * Math.sin(t * 1.7), r: 312 + 5 * Math.sin(t * 2.1) });
const FOCUS1 = K([[HIT.sting[0], [590, 905, 1.7]], [HIT.zoom[0], [592, 905, 1.75]], [HIT.zoom[1], [590, 942, 3.3]], [HIT.glow, [578, 944, 3.45]], [HIT.steps[3] + .2, [622, 944, 3.5]],
  [HIT.tongue[0], [636, 924, 2.85]], [HIT.tongue[1], [650, 902, 2.6]], [HIT.lick[1], [642, 906, 2.5]], [HIT.snap1, [600, 905, 2.05]], [HIT.iris1[1], [600, 905, 2.05]]]);
function flutterS1(c, t) {
  const B = BF, legs = [0, 0, 0, 0, 0, 0];
  HIT.steps.forEach((s, i) => { const u = Math.sin(Math.PI * seg(t, s - .2, s)); const li = [0, 3, 1, 4][i]; if (u > 0) { const f = BF_FEET[li]; legs[li] = [f[0], -.3 * u, f[2] + .06 * u]; } });
  const glow = W(t, HIT.glow - .1, HIT.glow + .3), tongue = W(t, HIT.tongue[0], HIT.tongue[1]), lick = Math.sin(Math.PI * seg(t, HIT.lick[0], HIT.lick[1]));
  if (glow > 0) {
    for (const f of BF_FEET) { const P = rigPt(B.x, B.y, B.k, 1.25, 0, f); ell(c, P[0], P[1] + 3, B.k * .13 * glow, B.k * .045 * glow, 0, C.lemon); ell(c, P[0], P[1] + 3, B.k * .06 * glow, B.k * .02 * glow, 0, C.cream); }
    for (let i = 0; i < 10; i++) { const ph = ((t * .8 + i * .1) % 1), P = rigPt(B.x, B.y, B.k, 1.25, 0, BF_FEET[i % 6]); circle(c, P[0] - 8 + (i * 7) % 16, P[1] - 4 - ph * 30, 3.2 * (1 - ph * .5) * glow, C.tang); }   // giọt ngọt dâng lên chân
  }
  const name = t > HIT.sweet - .05 ? (t > HIT.lick[1] - .1 ? 'laugh' : 'excited') : glow > .5 ? 'happy' : 'curious';
  drawChar(c, BY.flutter, { x: B.x, y: B.y, k: B.k, yaw: 1.25, lean: .1 * lick, detail: 1, showFx: false, extra: glow > 0 ? tasteGlow(glow) : null,
    expr: ex(BY.flutter, name, { look: t > HIT.tongue[0] ? [.6, .7] : [.45, .85] }), pose: { beta: .22 + .14 * Math.sin(t * 2.4) + .25 * BAND(t, HIT.sweet, HIT.sweet + .6, .15), tongue, lift: 0, legsUp: legs } });
  HIT.steps.forEach((s, i) => { const q = seg(t, s, s + .45); if (q <= 0 || q >= 1) return; const P = rigPt(B.x, B.y, B.k, 1.25, 0, BF_FEET[[0, 3, 1, 4][i]]); star(c, P[0] + 14, P[1] - 4 - 18 * eo(q), 11 * Math.sin(Math.PI * q), C.lemon); });
}
function sButterfly(c, t) {
  const cam = { cx: 560 + 8 * Math.sin(t * .4), cy: 1010 + 6 * Math.sin(t * .5), z: 1.25 };
  look(c, cam, () => hookWorld(c, t, { noFoot: true }));                       // ngoài kính lớn: chỉ có chỗ kem bẹp (Flutter ở trong kính)
  const L = lensBig(t), [fx, fy, S] = FOCUS1(t), talk = talkAt(t);
  const name = t > HIT.glow && t < HIT.glow + .5 || t > HIT.sweet - .05 && t < HIT.sweet + .5 ? 'surprised' : talk ? (singExpr(t) || 'explaining') : t > HIT.lick[0] ? 'laugh' : 'happy';
  loupe(c, L.x, L.y, L.r, { E: ex(BY.loupe, name, { talk, look: [.15, .35], blink: talk ? 0 : blinkAt(t) }), rot: -.05, pose: ARM.peer, mag: +S.toFixed(3), pan: +fx.toFixed(1),
    inside: cc => { cc.translate(L.x, L.y); cc.scale(S, S); cc.translate(-fx, -fy); hookWorld(cc, t, { noFoot: true, flutter: c2 => flutterS1(c2, t) }); } });
  bigWord(c, 'SWEET!', 700, 470, 150, C.berry, t, HIT.sweet, HIT.sweet + 2.1, { rot: -.06 });
}

/* ================= BÍ MẬT 2 (12,1–24 s): đêm, kính lớn trên Chirp ================= */
const CKX = 470, CKY = 925, CKK = 205, CKYAW = 1.15;
const CK_HIP = [-.24, -.7, .74], CK_FOOT0 = [-.4, 0, 1.18], CK_FOOT1 = [-.5, -1.3, 1.4];   // chân trước gần người xem (bên trái của dế)
const ckFront = lift => L3(CK_FOOT0, CK_FOOT1, lift);
function ckEarRig(lift) { const f = ckFront(lift), knee = L3(CK_HIP, f, .45); knee[1] += .12; return L3(knee, f, .32); }
const earW = lift => rigPt(CKX, CKY, CKK, CKYAW, 0, ckEarRig(lift));
const HEAD = rigPt(CKX, CKY, CKK, CKYAW, 0, [0, -1.12, 1.0]), WING = rigPt(CKX, CKY, CKK, CKYAW, 0, [-.17, -1.3, -.2]);
function ckLift(t) { const base = W(t, HIT.lift[0], HIT.lift[1]) * (1 - W(t, PARTS.P_CH1 - .25, PARTS.P_CH1)); const ch = t > PARTS.P_CH1 - .3 && t < HIT.iris2[1] ? .25 + .75 * pulse(t, CH1B, .06, .32) : 0; return Math.max(base, ch); }
function ckWorld(c, t, detail) {
  const silent = t > HIT.think[0] - .4 && t < HIT.ear, glow = W(t, HIT.ear - .05, HIT.ear + .25), lift = ckLift(t);
  ground(c, C.night);
  for (let i = 0; i < 22; i++) { const x = (i * 197 + 80) % 1080, y = 90 + (i * 311) % 560; circle(c, x, y, 5 + (i % 3) * 2, C.grape); }
  circle(c, 930, 610, 78, C.cream); circle(c, 960, 590, 64, C.night);
  ell(c, 240, 1420, 800, 400, 0, C.nightL); ell(c, 980, 1520, 640, 420, 0, C.grape);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 128; capsule(c, x, 1060, x + Math.sin(t + i) * 10 + 20, 850 - (i % 3) * 46, 22, C.leafD); }
  ell(c, 520, 1060, 720, 150, -.02, C.leaf); ell(c, 500, 1090, 620, 80, -.02, C.leafD);
  const beat = (t / BEAT) % 1, chirp = silent ? 0 : (beat < .5 ? Math.abs(Math.sin(beat * TAU * 3)) : 0);
  if (!silent && t < HIT.think[0]) rings(c, WING[0] - 20, WING[1] - 40, 60, 360, 3, t * .9, C.lime, 12, -2.4, -.8);
  shadow(c, CKX + 40, CKY + 6, 300, .22);
  const name = t > HIT.ear + .2 && t < PARTS.P_CH1 ? 'confident' : t > PARTS.P_CH1 ? 'laugh' : 'happy', lk = t > HIT.ear ? [.1, .15] : [.5, -.1];
  chirpAt(c, CKX, CKY, CKK, { chirp, detail, earGlow: detail && glow > .02 ? 1 : 0, frontL: ckFront(lift), ant: t * 2.2, E: ex(BY.chirp, name, { look: lk, blink: blinkAt(t, .3) }) });
  if (detail && glow > 0) { const [ex_, ey] = earW(lift); rings(c, ex_, ey, 12, 90, 3, 1 - ((t * .9) % 1), C.mint, 5); if (t < HIT.ear + .6) star(c, ex_ + 18, ey - 16, 16 * Math.sin(Math.PI * seg(t, HIT.ear, HIT.ear + .6)), C.white); }
}
function nightCam(t) {
  const sh = decay(t, [HIT.xmark], 9), punch = .03 * decay(t, [HIT.ear], 8);
  return { cx: 560 + 10 * Math.sin(t * .35) + 6 * Math.sin(t * 47) * sh, cy: 1090 + 8 * Math.sin(t * .45) + 5 * Math.sin(t * 41) * sh, z: 1 + punch };
}
// kính trong đêm (toạ độ cảnh): tâm kính đặt đúng trên chỗ đang soi (kính lúp thật), r, độ phóng
const LENS2 = K([[HIT.lupIn2[0], [1350, 790, 300, 1.6]], [HIT.lupIn2[1], [600, 792, 305, 1.7]], [HIT.toHead[0], [604, 788, 305, 1.75]], [HIT.toHead[1], [655, 704, 300, 2.3]],
  [HIT.toLeg[0], [652, 708, 300, 2.3]], [HIT.toLeg[1], [632, 885, 320, 2.4]], [HIT.ear + .2, [632, 885, 322, 4.0]], [HIT.lift[0], [632, 885, 322, 3.8]], [HIT.lift[1], [632, 885, 322, 3.2]]]);
function lens2(t) {
  let [x, y, r, m] = LENS2(t);
  if (t > HIT.lift[0]) { const e = earW(ckLift(t)), k = W(t, HIT.lift[0], HIT.lift[1]); x = lerp(x, e[0], k); y = lerp(y, e[1], k); }   // kính bám theo tai khi Chirp nhấc chân
  const ch = W(t, PARTS.P_CH1 - .3, PARTS.P_CH1 + .4);                                                                  // điệp khúc 1: lùi trong kính, thấy cả chân nhấc lên hạ xuống
  if (ch > 0) { x = lerp(x, 590, ch); y = lerp(y, 840, ch); m = lerp(m, 2.2, ch); }
  return { x, y, r, m };
}
const lens2Screen = t => { const L = lens2(t), cam = nightCam(t), p = toScreen(cam, L.x, L.y); return { x: p[0], y: p[1], r: L.r * cam.z }; };
function sNight(c, t, o = {}) {
  const cam = nightCam(t);
  look(c, cam, () => {
    ckWorld(c, t, 0);
    if (o.noLup || t < HIT.lupIn2[0]) return;
    const L = lens2(t), talk = talkAt(t), nopeT = t > HIT.xmark - .05 && t < HIT.xmark + .55;
    const name = nopeT || (t > HIT.ear && t < HIT.ear + .45) ? 'surprised' : talk ? (singExpr(t) || 'explaining') : t > HIT.think[0] && t < HIT.ear ? 'curious' : t > HIT.ear ? 'laugh' : 'happy';
    const bob = t > PARTS.P_CH1 && t < HIT.snap2 ? 8 * pulse(t, CH1B, .05, .25) : 0;
    loupe(c, L.x, L.y - bob, L.r, { E: ex(BY.loupe, name, { talk, look: t > HIT.toLeg[0] && t < HIT.ear ? [-.3, .6] : [-.2, -.5], blink: talk ? 0 : blinkAt(t) }), rot: -.12,
      pose: nopeT ? ARM.shrug : ARM.peer, mag: +L.m.toFixed(3), pan: +L.x.toFixed(1),
      inside: cc => { cc.translate(L.x, L.y - bob); cc.scale(L.m, L.m); cc.translate(-L.x, -L.y); ckWorld(cc, t, t > HIT.toLeg[0] ? 1 : 0); } });
    if (t > HIT.xmark && t < HIT.toLeg[0] + .2) nope(c, HEAD[0] + 250, HEAD[1] - 140, 74, seg(t, HIT.xmark, HIT.xmark + .2) * (1 - seg(t, HIT.toLeg[0], HIT.toLeg[0] + .2)));
  });
  if (o.noLup) return;
  bigWord(c, 'NOPE!', 260, 420, 130, C.berry, t, HIT.xmark, HIT.xmark + 2.2, { rot: -.08 });
  bigWord(c, 'EARS ON', 760, 400, 96, C.lemon, t, HIT.ear, HIT.ear + 2.3, { rot: .04 });
  bigWord(c, 'ITS LEGS!', 760, 505, 96, C.mint, t, HIT.ear + .12, HIT.ear + 2.3, { rot: .04 });
}

/* ================= BÍ MẬT 3 (24–28,4 s): tổ ong ================= */
const DC = { x: 540, y: 880 }, A = WAGGLE_DEG * Math.PI / 180, DIR = [Math.sin(A), -Math.cos(A)], RUN = 200, NOR = [-DIR[1], DIR[0]];
function wagglePos(ph) {                                                          // một vòng: chạy, vòng phải, chạy, vòng trái
  ph = ((ph % 1) + 1) % 1; const a = [DC.x - DIR[0] * RUN, DC.y - DIR[1] * RUN], b = [DC.x + DIR[0] * RUN, DC.y + DIR[1] * RUN];
  const heading = Math.atan2(DIR[1], DIR[0]);
  if (ph < .25 || (ph >= .5 && ph < .75)) { const q = (ph % .5) / .25, s = Math.sin(q * TAU * 7) * 24; return { p: [lerp(a[0], b[0], q) + NOR[0] * s, lerp(a[1], b[1], q) + NOR[1] * s], rot: heading + Math.sin(q * TAU * 7) * .3, wag: Math.sin(q * TAU * 7) * .5, run: 1 }; }
  const side = ph < .5 ? 1 : -1, q = (ph % .5 - .25) / .25, ang = q * Math.PI;
  const x = DC.x + DIR[0] * RUN * Math.cos(ang) + NOR[0] * side * RUN * 1.05 * Math.sin(ang), y = DC.y + DIR[1] * RUN * Math.cos(ang) + NOR[1] * side * RUN * 1.05 * Math.sin(ang);
  return { p: [x, y], rot: heading + Math.PI + side * (Math.PI / 2 - ang), wag: 0, run: 0 };
}
const DPH = t => (t - HIT.dance) / 3 + .25;                                       // pha điệu nhảy (một vòng 3 s)
const waggleIdle = t => { const u = t - PARTS.P_HIVE; return [540 + Math.sin(u * 3) * 40, 1000 + Math.sin(u * 4.3) * 24]; };
function hiveWorld(c, t, o = {}) {
  const dancing = t >= HIT.dance || o.still;
  ground(c, C.honeyD); hexes(c, 92, C.honey, -300, -300, 1400, 2200); hexes(c, 92, C.honeyL, -300, 1180, 1400, 2200, .62);
  sun(c, DC.x, 330, 46, t * .3);                                                  // "lên trên" trong tổ = hướng mặt trời ngoài vườn
  c.setLineDash([4, 30]); path(c, [[DC.x, 420], [DC.x, DC.y]], 10, C.lemon); c.setLineDash([]);
  const show = W(t, HIT.dance - .1, HIT.dance + .4);
  if (dancing && show > 0) {
    c.save(); c.globalAlpha *= show;
    c.fillStyle = 'rgba(255,248,231,.35)'; c.beginPath(); c.moveTo(DC.x, DC.y); c.arc(DC.x, DC.y, 230, -Math.PI / 2, -Math.PI / 2 + A); c.closePath(); c.fill();
    const pts = []; for (let i = 0; i <= 120; i++) pts.push(wagglePos(i / 120 + .25).p);
    c.setLineDash([2, 34]); path(c, pts, 16, C.cream); c.setLineDash([]);
    capsule(c, DC.x - DIR[0] * RUN, DC.y - DIR[1] * RUN, DC.x + DIR[0] * RUN, DC.y + DIR[1] * RUN, 18, C.lemon);
    c.restore();
  }
  const ph = o.still ? .1 : DPH(t), cheer = t > HIT.dance ? 1 : 0;
  [[930, 1090], [150, 560], [930, 590]].forEach((b, i) => waggleAt(c, b[0], b[1] + 60 + Math.sin(t * 6 + i) * 8 - Math.abs(Math.sin((t + i * .25) * Math.PI / BEAT / 2)) * 26 * (.4 + .6 * cheer), 50,
    { yaw: b[0] < 540 ? .9 : -.9, lift: .3, wing: Math.sin(t * 60 + i), look: [b[0] < 540 ? .6 : -.6, b[1] > 880 ? -.5 : .5], expr: cheer ? 'excited' : 'happy' }));
  if (dancing && !o.still) for (let i = 2; i >= 1; i--) { const w = wagglePos(ph - i * .2); waggleAt(c, w.p[0], w.p[1], 46, { center: true, heading: w.rot, lift: 0, wing: Math.sin(t * 70 + i) * .5, look: [.5, 0] }); }
  if (dancing) { const w = wagglePos(ph); waggleAt(c, w.p[0], w.p[1], 82, { center: true, heading: w.rot, lift: 0, wag: w.wag, wing: w.run ? Math.sin(t * 90) * .6 : Math.sin(t * 50) * .2, look: [.5, .1], expr: 'excited' }); }
  else {
    const [x, y] = waggleIdle(t), open = Math.abs(Math.sin((t - PARTS.P_HIVE) * 5));
    waggleAt(c, x, y, 118, { yaw: .75, lift: .42, wing: Math.sin(t * 80), look: [.4, -.1], E: ex(BY.waggle, 'curious', { look: [.4, -.1], mouth: open > .5 ? 'o' : 'smile' }) });
  }
}
const HIVECAM = K([[PARTS.P_HIVE, [540, 960, 1.0]], [HIT.bubble[0] + .4, [585, 985, 1.08]], [HIT.dance - .2, [600, 990, 1.12]], [HIT.dance + .5, [545, 958, 1.0]], [PARTS.P_MAP, [540, 960, 1.0]]]);
const hiveCam = t => { const [cx, cy, z] = HIVECAM(t), e = W(t, PARTS.P_MAP - .6, PARTS.P_MAP); return { cx: cx + 6 * Math.sin(t * .7) * (1 - e), cy: cy + 5 * Math.sin(t * .9) * (1 - e), z }; };
const LUP3 = K([[PARTS.P_HIVE, [200, 990, 150]], [HIT.dance + .9, [205, 988, 150]], [PARTS.P_MAP - .45, [205, 988, 150]], [PARTS.P_MAP - .05, [-260, 1060, 150]]]);   // Miss Loupe đứng bên trái, rời đi trước khi kéo xa
function sHive(c, t, o = {}) {
  const cam = hiveCam(t);
  look(c, cam, () => hiveWorld(c, t));
  const u = t - PARTS.P_HIVE;
  if (t > HIT.bubble[0] && t < HIT.bubble[1]) {                                    // bóng thoại rỗng: ong không nói được (toạ độ khung)
    const p = back(seg(t, HIT.bubble[0], HIT.bubble[0] + .3), 2) * (1 - W(t, HIT.bubble[1] - .2, HIT.bubble[1]));
    c.save(); c.translate(780, 600); c.scale(p, p); circle(c, 0, 0, 130, C.cream); poly(c, [[-90, 76], [-164, 170], [-20, 120]], C.cream);
    for (let i = 0; i < 3; i++) circle(c, -60 + i * 60, -4 - Math.abs(Math.sin(u * 5 + i)) * 18, 18, C.ink); c.restore();
  }
  if (o.noLup || t > PARTS.P_MAP - .05) return;
  const [x, y, r] = LUP3(t), talk = talkAt(t);
  const w = t >= HIT.dance ? wagglePos(DPH(t)).p : waggleIdle(t), f = toScreen(cam, w[0], w[1] - (t >= HIT.dance ? 40 : 100)), mag = t >= HIT.dance ? 1.9 : 1.6;
  const name = t > HIT.dance && t < HIT.dance + .5 ? 'surprised' : talk ? (singExpr(t) || 'explaining') : t > HIT.dance ? 'laugh' : 'happy';
  loupe(c, x, y, r, { E: ex(BY.loupe, name, { talk, look: [.7, -.2], blink: talk ? 0 : blinkAt(t) }), rot: .06, pose: ARM.peer, mag, pan: +f[0].toFixed(1),
    inside: cc => { cc.translate(x, y); cc.scale(mag, mag); cc.translate(-f[0], -f[1]); look(cc, cam, () => hiveWorld(cc, t)); } });
}

/* ================= CẢNH ĐẶC TRƯNG (28,4–32,65 s): điệu nhảy là đường đi thật · Rollo lăn ngang bãi cỏ ================= */
const HIVE = { x: 232, y: 2640, s: 150 }, SUN = { x: 232, y: 230 };
const FLOWER = { x: HIVE.x + Math.tan(A) * 2330, y: 2640 - 2330 };
const ROLLO = { y: 1765, x0: 1330, x1: 600, k: 58 };
const HIVE_K = HIVE.s / 960 * 1.1, HIVE_Z0 = 1 / HIVE_K;                         // ở u = 0 tổ ong hiện đúng tỉ lệ 1:1 như cảnh trước, cắt không giật
function mapCam(u) {
  const p = ss(seg(u, 0, 1)), tilt = ss(seg(u, 1, 2.2)), wide = ss(seg(u, 2.2, 2.9));
  let cx = lerp(HIVE.x, HIVE.x + 180, p), cy = lerp(HIVE.y, HIVE.y - 660, p);
  cx = lerp(cx, FLOWER.x, tilt); cy = lerp(cy, FLOWER.y + 300, tilt);
  cx = lerp(cx, (HIVE.x + FLOWER.x) / 2, wide); cy = lerp(cy, 1400, wide);
  return { cx, cy, z: Math.exp(lerp(Math.log(HIVE_Z0), 0, p)) * lerp(1, .52, wide) * (1 + .04 * ss(seg(u, 2.9, 4.3))) };
}
const mapScreen = (m, x, y) => [540 + (x - m.cx) * m.z, 980 + (y - m.cy) * m.z];
function mapWorld(c, t, u) {
  c.fillStyle = C.leaf; c.fillRect(-1600, -900, 4200, 5200);
  for (let i = 0; i < 26; i++) { const x = (i * 263 + 40) % 1120, y = 120 + (i * 491) % 2500; ell(c, x, y, 120 + (i % 3) * 30, 62, .1 * (i % 4), C.leafD); }
  for (const [x, y, r, p] of [[880, 2260, 70, C.mango], [110, 1900, 60, C.pink], [960, 1560, 76, C.tang], [150, 1160, 66, C.grape], [960, 880, 60, C.mint]]) flower(c, x, y, r, { petal: p, heart: C.cream });
  ell(c, 760, 1990, 200, 110, .1, C.sky); ell(c, 730, 1970, 120, 60, .1, C.skyL);
  sun(c, SUN.x, SUN.y, 104, t * .3);
  c.setLineDash([8, 44]); path(c, [[HIVE.x, HIVE.y - 150], [SUN.x, SUN.y + 170]], 18, C.lemon); c.setLineDash([]);
  c.fillStyle = 'rgba(255,248,231,.4)'; c.beginPath(); c.moveTo(HIVE.x, HIVE.y - 40); c.arc(HIVE.x, HIVE.y - 40, 380, -Math.PI / 2, -Math.PI / 2 + A); c.closePath(); c.fill();
  const Lp = ss(seg(t, HIT.path[0], HIT.path[1]));
  capsule(c, HIVE.x, HIVE.y - 40, lerp(HIVE.x, FLOWER.x, Lp), lerp(HIVE.y - 40, FLOWER.y, Lp), 26, C.cream);
  flower(c, FLOWER.x, FLOWER.y, 190, { petal: C.berry, heart: C.lemon, n: 7, open: Math.max(.4, back(seg(t, HIT.bloom[0], HIT.bloom[1]), 2)) });
  const tr = seg(t, HIT.rollo[0], HIT.rollo[1]);                                 // Find Rollo! Đi thẳng tắp; viên tròn quay đúng quãng đường ÷ bán kính
  if (t >= HIT.rollo[0]) { const x = lerp(ROLLO.x0, ROLLO.x1, tr); shadow(c, x - 30, ROLLO.y + 4, 90, .18); rolloAt(c, x, ROLLO.y, ROLLO.k, ROLLO.x0 - x); }
}
function mapHive(c, t) {                                                          // tổ ong: bên trong là chính cảnh nhảy, thu nhỏ
  const s = HIVE.s;
  c.save(); c.beginPath(); c.roundRect(HIVE.x - s, HIVE.y - s * 1.3, s * 2, s * 2.6, s * .36); c.clip();
  c.translate(HIVE.x, HIVE.y); c.scale(HIVE_K, HIVE_K); c.translate(-540, -980); hiveWorld(c, t); c.restore();
}
function mapScene(c, t) {
  const u = t - PARTS.P_MAP, m = mapCam(u);
  look(c, { cx: m.cx, cy: m.cy - 20 / m.z, z: m.z }, () => {                       // look() đặt (cx, cy) ở y 960; cảnh này giữ tâm ở y 980 như bản cũ
    mapWorld(c, t, u); mapHive(c, t);
    const ang = Math.atan2(FLOWER.y - (HIVE.y - 40), FLOWER.x - HIVE.x);
    for (let i = 0; i < 7; i++) { const s = ss(seg(t, HIT.path[0] + i * .1, HIT.path[1] + .1 + i * .06)); if (s > .01 && s < .999) waggleAt(c, lerp(HIVE.x, FLOWER.x - 10, s) + Math.sin(t * 7 + i) * 14, lerp(HIVE.y - 40, FLOWER.y + 70, s), 34, { center: true, heading: ang, lift: .42, wing: Math.sin(t * 70 + i), expr: 'excited' }); }
  });
  return m;
}
const FL_END = () => { const m = mapCam(HIT.lensIn[1] - PARTS.P_MAP); return mapScreen(m, FLOWER.x, FLOWER.y); };
const LUPMAP = t => { const f = FL_END(), u = ei(seg(t, HIT.lensIn[0], HIT.lensIn[1])), v = 1 - Math.pow(1 - seg(t, HIT.lensIn[0], HIT.lensIn[1]), 3);
  return { x: lerp(1250, f[0] + 10, v), y: lerp(1700, f[1] + 20, v) - 40 * Math.sin(Math.PI * u), r: lerp(140, 190, v) }; };
function sMap(c, t) {
  const m = mapScene(c, t);
  if (t >= HIT.lensIn[0]) {                                                       // kính của Miss Loupe vào khung, soi bông hoa đích rồi chụp
    const L = LUPMAP(t), talk = talkAt(t);
    loupe(c, L.x, L.y, L.r, { E: ex(BY.loupe, t > HIT.lensIn[1] ? 'excited' : 'happy', { talk, look: [-.2, -.6], blink: blinkAt(t) }), rot: -.08, pose: ARM.peer, mag: 1.9, pan: +L.x.toFixed(1),
      inside: cc => { cc.translate(L.x, L.y); cc.scale(1.9, 1.9); cc.translate(-L.x, -L.y); mapScene(cc, t); } });
  }
  popText(c, 'THE DANCE', 70, 760, 72, C.cream, C.leafD, t, HIT.bloom[0] - .25, { step: .03, align: 'left' });
  popText(c, 'SHOWS THE WAY!', 70, 850, 72, C.lemon, C.leafD, t, HIT.bloom[0] - .15, { step: .03, align: 'left' });
  return m;
}
const mapLensScreen = t => LUPMAP(t);

/* ================= sticker ================= */
function art1(cc) { flutterAt(cc, -8, 66, 56, { beta: .3, detail: 1, extra: tasteGlow(1), E: ex(BY.flutter, 'happy', { look: [.45, .85] }) }); }                   // "Taste with feet"
function art2(cc) { chirpAt(cc, -24, 50, 56, { detail: 1, earGlow: 1, yaw: 1.2, frontL: ckFront(.6), E: ex(BY.chirp, 'confident', { look: [.1, .15] }) }); }    // "Hear with legs"
function art3(cc) { waggleAt(cc, 2, 70, 52, { yaw: .8, lift: .2, E: ex(BY.waggle, 'excited') }); }                                                           // "Talk by dancing"
const FILLS = [{ t: HIT.stamp1, fill: C.mint, draw: art1, r0: 100 }, { t: HIT.stamp2, fill: C.nightL, draw: art2, r0: 100 }, { t: HIT.stamp3, fill: C.honeyL, draw: art3, r0: 100 }];
const SLOTS = [{ x: 380, y: 232, r: 52 }, { x: 540, y: 232, r: 52 }, { x: 700, y: 232, r: 52 }];

/* ================= SỔ (32,65–37,1 s) ================= */
const PAGE = { x: 56, y: 190, w: 968, h: 760 }, P = [{ x: 228, y: 430, r: 118 }, { x: 540, y: 430, r: 118 }, { x: 852, y: 430, r: 118 }];
const LABELS = ['Taste with feet', 'Hear with legs', 'Talk by dancing'], MINI = { x: 540, y: 800, r: 78 }, AL = { x: 250, y: 1450, k: 240 };
function miniArt(cc) { waggleAt(cc, 0, 36, 40, { yaw: .8, lift: .3, E: ex(BY.waggle, 'laugh') }); }
function sAlbum(c, t) {
  const push = 1 + .05 * Math.sin(Math.PI * seg(t, HIT.gulp - .05, HIT.gulp + .6));
  c.save(); c.translate(540, 700); c.scale(push, push); c.translate(-540, -700);
  ground(c, C.sky); ell(c, 200, 1760, 900, 420, 0, C.skyL); ell(c, 540, 1720, 980, 330, 0, C.leaf); ell(c, 540, 1760, 900, 280, 0, C.leafD);
  rrect(c, PAGE.x + 12, PAGE.y + 18, PAGE.w, PAGE.h, 54, C.grape); rrect(c, PAGE.x, PAGE.y, PAGE.w, PAGE.h, 54, C.cream);
  P.forEach((S, i) => {
    circle(c, S.x, S.y, S.r + 4, '#EBDDBC');
    const shown = i === 2 ? t >= HIT.zoomOut[0] : t >= HIT.slotsDown[1];
    if (!shown) return;
    const st = i === 2 ? HIT.stamp3 : HIT.slotsDown[1], p = t >= st ? back(seg(t, st, st + .22), 2.6) : 1;
    const tap = i === 2 ? HIT.counts.reduce((m, h) => Math.max(m, Math.sin(Math.PI * seg(t, h, h + .2))), 0) : 0;   // Albie chạm đếm chân con ong
    badge(c, S.x, S.y, S.r, FILLS[i].fill, cc => { const k = S.r / 100; cc.scale(k, k); FILLS[i].draw(cc); }, [-.05, .04, -.03][i], (t >= st ? lerp(1.18, 1, p) : 1) * (1 + .06 * tap));
    popText(c, LABELS[i], S.x, S.y + S.r + 70, 44, C.ink, null, t, st + .05, { step: .015, font: subFont });
  });
  if (t >= HIT.mini) badge(c, MINI.x, MINI.y, MINI.r, C.lemon, miniArt, .06, back(seg(t, HIT.mini, HIT.mini + .3), 2.6));
  const talk = talkAt(t, 'albie');
  shadow(c, AL.x + 18, AL.y + 4, 220, .18);
  albumGulp(c, t, { x: AL.x, y: AL.y, k: AL.k, talk, line: line('L16'), counts: HIT.counts, tg: HIT.gulp, look: t < HIT.counts[2] + .3 ? [.75, -.75] : [.55, -.4], blink: talk ? 0 : blinkAt(t, .4),
    item: (cc, u) => { const x = lerp(P[2].x - 40, AL.x + 70, ss(u)), y = lerp(P[2].y + 120, AL.y - 330, ss(u)) - 120 * Math.sin(Math.PI * u); waggleAt(cc, x, y, 34, { yaw: -.9, lift: .3, wing: Math.sin(t * 70), expr: 'excited' }); } });
  c.restore();
}

/* ================= GAG (37,1–46 s): Flutter nếm... Miss Loupe; điệp khúc 2; câu hỏi kết; về khung đầu ================= */
const LG = { x: 830, y: 690, r: 215 };                                            // kính của Miss Loupe trên sân khấu cây kem (toạ độ cảnh)
const ONLENS = { x: LG.x + 8, y: LG.y + 40, k: 92 };                             // Flutter đậu trên mặt kính
const GAGCAM = K([[MID, [570, 800, 1.0]], [HIT.land2 - .3, [600, 800, 1.0]], [HIT.land2 + .45, [772, 845, 1.22]], [HIT.slurp, [776, 848, 1.25]], [HIT.ch2[0] - .1, [772, 846, 1.24]],
  [HIT.ch2[0] + .6, [600, 795, 1.0]], [line('L20').t - .1, [610, 798, 1.0]], [line('L20').t + .6, [660, 790, 1.08]], [HIT.home[0] + .9, [620, 790, 1.04]], [HIT.home[1], HOOKCAM(-.1)]]);
function gagCam(t) { const [cx, cy, z] = t >= HIT.home[1] ? HOOKCAM(TT(t)) : GAGCAM(t), sh = decay(t, [HIT.slurp], 8); return { cx: cx + 5 * Math.sin(t * 43) * sh, cy: cy + 4 * Math.sin(t * 37) * sh, z }; }
function flutterGag(c, t) {
  const tt = TT(t);
  if (t >= HIT.home[1]) return flutterHook(c, tt, false);
  const chb = t > HIT.ch2[0] - .1 && t < HIT.ch2[1] ? pulse(t, CH2B, .04, .24) : 0;
  let x, y, k = ONLENS.k, lean = 0, beta = .2 + .14 * Math.sin(t * 2.4), lift = 0, tongue = 0, name = 'happy', look_ = [.4, .5], flying = false;
  if (t < HIT.land2) {                                                            // bay vào từ trên phải, đậu lên mặt kính
    const p = ss(seg(t, HIT.bfIn2[0], HIT.land2)); x = lerp(1300, ONLENS.x, p); y = lerp(120, ONLENS.y, p) + Math.sin(t * 8) * 40 * (1 - p); flying = true; lean = -.14; lift = .25;
  } else if (t < HIT.home[0]) {
    x = ONLENS.x; y = ONLENS.y - 30 * chb; lift = .2 * chb;
    tongue = W(t, HIT.slurp - .25, HIT.slurp + .1) * (1 - W(t, HIT.slurp + .6, HIT.slurp + 1.0));
    name = t > HIT.slurp - .1 ? 'laugh' : 'excited'; look_ = [.2, .9];
  } else {                                                                        // bay về chỗ lơ lửng của khung đầu
    const p = ss(seg(t, HIT.home[0], HIT.home[1])), h = [HOVER.x + Math.sin(tt * 2.4) * 10, HOVER.y + Math.sin(tt * 4.2) * 14];
    x = lerp(ONLENS.x, h[0], p); y = lerp(ONLENS.y, h[1], p) - Math.sin(Math.PI * p) * 120; k = lerp(ONLENS.k, HOVER.k, p); flying = true; lean = -.12; lift = .3;
    name = p > .8 ? 'surprised' : 'happy'; look_ = [.3, .1];
  }
  const legs = [0, 0, 0, 0, 0, 0];
  if (!flying) HIT.tastes.forEach((s, i) => { const u = Math.sin(Math.PI * seg(t, s - .16, s)); const li = [0, 3, 1, 4][i]; if (u > 0) { const f = BF_FEET[li]; legs[li] = [f[0], -.3 * u, f[2] + .06 * u]; } });
  const glow = !flying && t > HIT.tastes[0] ? 1 : 0;
  drawChar(c, BY.flutter, { x, y, k, yaw: 1.25, lean, detail: 0, showFx: false, extra: glow ? tasteGlow(.8) : null, expr: ex(BY.flutter, name, { look: look_ }),
    pose: { beta: flying ? .25 + flap(t) : beta + .3 * chb, tongue, lift, legsUp: legs } });
  if (!flying) HIT.tastes.forEach((s, i) => { const q = seg(t, s, s + .45); if (q <= 0 || q >= 1) return; const Pp = rigPt(x, y, k, 1.25, 0, BF_FEET[[0, 3, 1, 4][i]]); star(c, Pp[0] + 12, Pp[1] - 18 * eo(q), 10 * Math.sin(Math.PI * q), C.white); });
}
function loupeGag(t) {
  const talk = talkAt(t), chb = t > HIT.ch2[0] - .1 && t < HIT.ch2[1] ? pulse(t, CH2B, .05, .25) : 0;
  let x = LG.x, y = LG.y - 14 * chb, r = LG.r, name = 'happy', look_ = [-.4, -.4], pose = ARM.shrug, rot = -.06 + .03 * Math.sin(t * 1.7);
  if (t < HIT.land2) { name = 'curious'; look_ = [.8, -.9]; pose = ARM.peer; }
  else if (t < HIT.slurp - .1) { name = talk ? 'silly' : 'crosseyed'; look_ = [0, -.6]; pose = ARM.up; }
  else if (t < HIT.ch2[0] - .1) { name = 'laugh'; pose = ARM.up; rot += .05 * Math.sin((t - HIT.slurp) * 9); }
  else if (t < HIT.ch2[1]) { name = talk ? (singExpr(t) || 'excited') : 'excited'; look_ = [-.3, -.6]; pose = Math.floor((t - HIT.ch2[0]) / (60 / 126)) % 2 ? ARM.wave : ARM.up; }
  else { name = talk ? (singExpr(t) || 'happy') : 'happy'; look_ = [-.2, .1]; pose = talk ? ARM.point : ARM.shrug; }
  const out = W(t, HIT.lupOut[0], HIT.lupOut[1]);                                // nhảy ra góc dưới phải (ngược với lúc bật lên ở móc): khung cuối không có cô
  x = lerp(x, 1250, out); y = lerp(y, 1500, out) - 60 * Math.sin(Math.PI * out); r = lerp(r, 160, out);
  return { x, y, r, rot, pose, E: ex(BY.loupe, name, { talk, look: look_, blink: talk || name === 'crosseyed' ? 0 : blinkAt(t) }) };
}
function sGag(c, t) {
  const tt = TT(t), cam = gagCam(t), Lg = loupeGag(t);
  look(c, cam, () => {
    hookWorld(c, tt, { noFoot: t < HIT.home[0] });
    if (Lg.x < 1240) loupe(c, Lg.x, Lg.y, Lg.r, { E: Lg.E, rot: Lg.rot, pose: Lg.pose });
    flutterGag(c, t);
  });
  // điệp khúc 2: sticker "bàn chân nếm" và "tai ở chân" bật lên đúng từ "feet", "legs"
  const b1 = wordAt('L19', 1), b2 = wordAt('L19', 4), gone = W(t, HIT.home[0] + .3, HIT.home[0] + .6);
  if (t > b1 - .02 && gone < 1) badge(c, 230, 600, 104, C.mint, cc => { cc.scale(1.04, 1.04); art1(cc); }, -.08, back(seg(t, b1, b1 + .3), 2.6) * (1 - gone));
  if (t > b2 - .02 && gone < 1) badge(c, 470, 470, 96, C.nightL, cc => { cc.scale(.96, .96); art2(cc); }, .07, back(seg(t, b2, b2 + .3), 2.6) * (1 - gone));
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
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: mapLensScreen(HIT.zoomIn[0]), from: cc => sMap(cc, HIT.zoomIn[0]), to: (cc, tt) => sAlbum(cc, tt),
    slot: P[2], fill: C.honeyL, draw: cc => { cc.scale(P[2].r / 100, P[2].r / 100); art3(cc); }, rim: C.berry });
}
function pageFlip(c, t) {
  const u = ss(seg(t, HIT.flip[0], HIT.flip[1])), w = 1080 * (1 - u);
  sGag(c, Math.max(t, HIT.flip[1]));
  c.save(); c.beginPath(); c.rect(0, 0, w, 1920); c.clip(); sAlbum(c, t); c.restore();
  c.fillStyle = 'rgba(30,27,58,.22)'; c.fillRect(w, 0, 34 * (1 - u), 1920);
  rrect(c, w - 60 * Math.sin(Math.PI * u), 0, 60 * Math.sin(Math.PI * u) + 2, 1920, 0, C.cream);
}
function flyToSlot(c, t) {
  const u1 = seg(t, HIT.fly1[0], HIT.fly1[1]); if (u1 > 0 && u1 < 1) { const L = lensBig(HIT.fly1[0]); flyBadge(c, u1, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[0], FILLS[0].fill, FILLS[0].draw, 100); }
  const u2 = seg(t, HIT.fly2[0], HIT.fly2[1]); if (u2 > 0 && u2 < 1) { const L = lens2Screen(HIT.fly2[0]); flyBadge(c, u2, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[1], FILLS[1].fill, FILLS[1].draw, 100); }
}
function lensSnaps(c, t) {
  if (t >= HIT.snap1 && t < HIT.snap1 + .35) snapFlash(c, t, HIT.snap1, lensBig(t));
  if (t >= HIT.snap2 && t < HIT.snap2 + .35) snapFlash(c, t, HIT.snap2, lens2Screen(t));
  if (t >= HIT.snap3 && t < HIT.snap3 + .35) snapFlash(c, t, HIT.snap3, mapLensScreen(t));
}
function recallTitle(c, t) { hookTitle(c, HOOKT.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOKT.cy }); }
const DANCE_T = wordAt('L14', 2);                                                 // chữ DANCE! hiện đúng lúc nói "dance"

export function drawFilm(c, t) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.flip[1]) sGag(c, t);
  else if (t >= HIT.flip[0]) pageFlip(c, t);
  else if (t >= HIT.zoomOut[1]) sAlbum(c, t);
  else if (t >= HIT.zoomIn[0]) matchCut(c, t);
  else if (t >= PARTS.P_MAP) sMap(c, t);
  else if (t >= HIT.iris2[1]) sHive(c, t);
  else if (t >= HIT.iris2[0]) iris(c, t, HIT.iris2, lens2Screen(HIT.iris2[0]), sNight, sHive, HIT.iris2[1]);
  else if (t >= HIT.iris1[1]) sNight(c, t);
  else if (t >= HIT.iris1[0]) iris(c, t, HIT.iris1, lensBig(HIT.iris1[0]), sButterfly, sNight, HIT.iris1[1]);
  else if (t >= HIT.sting[0]) { sButterfly(c, t); titleSting(c, t, { t0: HIT.sting[0], t1: HIT.sting[1], from: hookLensScreen() }); }
  else sHook(c, t);
  lensSnaps(c, t); flyToSlot(c, t);
  if (t > DANCE_T - .02 && t < PARTS.P_MAP + .9) bigWord(c, 'DANCE!', 540, 470, 170, C.lemon, t, DANCE_T, PARTS.P_MAP + .9, { rot: -.05 });
  stickerSlots(c, t, { t0: HIT.slots, slots: SLOTS, fills: FILLS, to: { t0: HIT.slotsDown[0], t1: HIT.slotsDown[1], slots: P } });
  if (t >= HIT.recall) recallTitle(c, t);
  const l = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (l) subtitle(c, l, t, 510, SAFE.subY);
  c.restore();
}
// cho poster.js và sheets.js
export { hookWorld, flutterHook, ckWorld, hiveWorld, hookCam };
