// SHORT-017 · Bees Shiver to Keep Warm! — mọi khung hình là hàm thuần của t (chuẩn 11/2026b, _shared/QUALITY.md §8).
// Bản B 25 s, phát vòng lặp: móc và kết là cùng một khung (tổ ong phủ tuyết trên chân đế, Miss Loupe quàng khăn); cuối phim cả đàn ong bay từ chiếc
// khăn về tổ, khăn bay về cổ Miss Loupe, máy về đúng khung đầu. Kính lớn đóng băng, lau ra kính ấm (cách mở mới, khác SHORT-016), lao vào quả bóng ong,
// cận cánh Waggle đứng yên; gag chiếc khăn. Nhân vật v2, mặt luôn vui; chữ móc giữa phía trên; phụ đề có từ nhấn ở vùng an toàn (SAFE.subY).
import { LOOK } from '/_shared/characters/look.js';
LOOK.v = 2;            // phong cách nhân vật v2
LOOK.cheer = true;     // mặt nhân vật luôn vui tươi (QUALITY.md §5)
import { C, circle, ell, rrect, popText, clamp, lerp, seg, back, TAU, ground } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { makeTalk, blinkAt, ex, look, toScreen, loupe, ARM, shadow, subtitle, LENS_UP, hookTitle, hookStack, SAFE, rigPt } from '/_shared/episode.js';
import { W, GY, osc, bigWord, qmark, ripple, snowflake, snowfall, winterSky, winterGround, HIVE, doorPt, porchPt, webPt, hiveStand, hiveBox, cobweb,
  combWorld, beeBall, heatWave, steamPuff, frostLens, miniBee, scarfBand, scarfRoll } from './props.js';
import { LINES, CARDS, DUR, HIT, PULSE1, HEAT1, PULSE2, HEAT2, HUDDLE, SHIV3, wordAt } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const line = id => LINES.find(l => l.id === id);
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur);
const W01 = (t, a, b) => ss(seg(t, a, b));                                        // 0→1 êm trong [a, b]
const BAND = (t, a, b, f = .2) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b - f, b)));   // 0→1→0
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
// biểu cảm theo màu của câu (QUALITY.md §8.3): điệp khúc → excited · câu hỏi / khám phá → happy · giải thích / nói → explaining
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : 'explaining'; };

/* ================= bố cục sân khấu (toạ độ cảnh) ================= */
const LR = 95, LX0 = 760, LX1 = 650, WK = 48;                                   // kính Miss Loupe, chỗ đứng đầu / sau khi nhảy lại gần, cỡ Waggle
const lensY = r => GY - LENS_UP * r;
const [DX, DY] = doorPt(), [PX, PY] = porchPt(), [WBX, WBY] = webPt();
const HOOKCAM = [570, 1140, 1.6];
const STAGECAM = K([
  [0, HOOKCAM], [1.0, [562, 1142, 1.62]], [1.5, [548, 1148, 1.66]], [2.1, [470, 1172, 1.86]], [2.85, [495, 1162, 1.78]], [3.45, [578, 1150, 1.72]], [4.3, [588, 1148, 1.74]],
  [12.3, [545, 1158, 1.85]], [12.75, [530, 1160, 1.9]], [14.9, [520, 1165, 1.95]], [15.3, [500, 1172, 2.06]], [16.7, [505, 1170, 2.02]], [17.15, [535, 1166, 2.0]],
  [19.8, [535, 1166, 1.96]], [22.3, [535, 1166, 1.96]], [22.65, [650, 1186, 2.3]], [24.2, [650, 1186, 2.32]], [24.9, HOOKCAM], [DUR, HOOKCAM],
]);
function stageCam(t) {
  const [cx, cy, z] = STAGECAM(t);
  const sh = decay(t, [HIT.startle, HIT.plop], 9) + .5 * BAND(t, HIT.pour[0], HIT.pour[1], .2);
  const bob = t > line('L08').t && t < HIT.turn[0] ? 6 * Math.abs(Math.sin((t - line('L08').t) * Math.PI * 2)) : 0;   // điệp khúc 2: máy nhún theo phách
  return { cx: cx + 6 * Math.sin(t * 47) * sh, cy: cy + 5 * Math.sin(t * 39) * sh - bob, z };
}
const loupeX = t => t < HIT.home[0] ? lerp(LX0, LX1, W01(t, HIT.hopTo[0], HIT.hopTo[1])) : lerp(LX1, LX0, W01(t, HIT.home[0] + .05, HIT.home[1] - .1));
const scarfOn = t => t < HIT.unwrap[0] + .25 || t >= HIT.home[1] - .25;          // khăn trên cổ (pose của rig)
const SHIVER_ARM = { handL: [.28, -1.18, .78], handR: [-.28, -1.12, .78], elbowL: [-.78, -1.0, .55], elbowR: [.78, -1.0, .55] };   // tự ôm mình vì lạnh
const OFFER = { handL: [-1.18, -1.5, .3], elbowL: [-.72, -1.24, .2] };
const HOLD = { handL: [-.95, -1.35, .3], elbowL: [-.66, -1.15, .2] };

// Miss Loupe trên sân khấu: vị trí, kính, biểu cảm, tay
function loupeStage(t) {
  const talk = talkAt(t), sx = singExpr(t), x = loupeX(t);
  let rot = -.08 + .025 * osc(t, 7), pose = {}, name = 'happy', lookD = [-.4, .15], hop = 0, yaw = 0;
  const st = BAND(t, HIT.startle - .02, HIT.startle + .5, .08), puz = BAND(t, HIT.puzzle[0], HIT.puzzle[1] + .2, .15);
  hop += .35 * Math.sin(Math.PI * seg(t, HIT.startle, HIT.startle + .4)) + .45 * Math.sin(Math.PI * seg(t, HIT.hopTo[0], HIT.hopTo[1])) + .4 * Math.sin(Math.PI * seg(t, HIT.home[0] + .05, HIT.home[1] - .1));
  if (t < HIT.zoom[0]) {                                                         // móc: giật mình → nghiêng kính "?" → nhảy lại gần, giơ kính
    rot += .14 * puz + -.1 * st;
    pose = st > .3 ? ARM.up : puz > .3 ? ARM.shrug : t > HIT.titleOut[0] ? ARM.point : ARM.peer;
    name = st > .3 ? 'surprised' : puz > .3 ? 'curious' : 'happy'; lookD = st > .3 ? [-.7, -.1] : [-.75, .2];
  } else if (t < HIT.home[0]) {                                                  // gag → điệp khúc 2 → CTA
    const br = BAND(t, HIT.brrr2[0], HIT.brrr2[1], .08), lg = BAND(t, HIT.laugh[0], HIT.laugh[1], .15);
    rot += .06 * Math.sin(t * 70) * br;
    const ch2 = t >= line('L08').t && t < HIT.turn[0], ph = (t - line('L08').t) * 2;
    const pz = decay(t, PULSE2, 7) + .6 * decay(t, [HEAT2], 6);
    if (ch2) { hop += .12 * Math.abs(Math.sin(ph * Math.PI)); rot += .05 * Math.sin(t * 52) * Math.min(1, pz) + .06 * Math.sin(ph * Math.PI); }
    const cta = W01(t, HIT.turn[0], HIT.turn[1]), shake = t > HIT.turn[1] && t < 24.25 ? BAND(t, HIT.turn[1], 24.25, .15) : 0;
    rot += .06 * Math.sin(t * 44) * shake;
    pose = br > .3 ? SHIVER_ARM : t >= HIT.unwrap[0] && t < HIT.offer[0] ? HOLD : t >= HIT.offer[0] && t < HIT.pour[1] - .1 ? OFFER
      : lg > .3 ? ARM.up : ch2 ? (Math.floor(ph) % 2 ? ARM.wave : ARM.up) : shake > .3 ? SHIVER_ARM : t > HIT.settle[0] && t < line('L08').t ? SHIVER_ARM : ARM.peer;
    name = sx || (lg > .3 ? 'laugh' : br > .3 ? 'surprised' : t > HIT.plop - .1 && t < HIT.plop + .5 ? 'surprised' : 'happy');
    lookD = cta > .5 ? [0, 0] : t > HIT.spindle[0] && t < HIT.spindle[1] ? [-.85, -.4] : [-.6, .15];
    yaw = 0;
  } else {                                                                       // vòng lặp: nhảy về chỗ cũ
    pose = ARM.peer; name = 'happy'; lookD = [-.6, .1];
  }
  const ly = lensY(LR) - hop * LR;
  return { x, y: ly, r: LR, rot, yaw, pose: { ...pose, scarf: scarfOn(t) }, E: ex(BY.loupe, name, { talk, look: lookD, blink: talk ? 0 : blinkAt(t) }) };
}
// điểm trên rig của Miss Loupe (toạ độ cảnh), cùng phép biến đổi với loupe()
function loupePt(L, p) {
  const th = L.rot + (L.E.tilt || 0), fx = L.x - Math.sin(th) * LENS_UP * L.r, fy = L.y + Math.cos(th) * LENS_UP * L.r;
  return rigPt(fx, fy, L.r, L.yaw || 0, th, p);
}
// Waggle ở cửa tổ: ló ra (móc, gag), rùng mình, chui vào; k: cỡ (0 = trong tổ)
function waggleDoor(t) {
  let k = 0, jit = 0, x = DX + 22, lift = .1, legs = null, name = 'happy', look2 = [.6, -.1];
  if (t < HIT.zipIn[1] + .05) {
    k = WK * back(seg(t, HIT.waggleOut[0], HIT.waggleOut[1]), 2.2) * (1 - ei(seg(t, HIT.zipIn[0], HIT.zipIn[1])));
    const br = BAND(t, HIT.brrr[0], HIT.brrr[1], .08); jit = 3.2 * Math.sin(t * 88) * br; name = br > .3 ? 'surprised' : 'happy';
    look2 = t < HIT.flake + .1 ? [.1, -.9] : [.7, -.2];
    x = lerp(DX + 22, DX, seg(t, HIT.zipIn[0], HIT.zipIn[1]));
  } else if (t > HIT.waggleOut2[0] - .02 && t < HIT.pour[0] + .2) {               // gag: ló ra, giơ chân kéo đầu khăn, rồi chui vào khăn trước
    k = WK * back(seg(t, HIT.waggleOut2[0], HIT.waggleOut2[1]), 2.2) * (1 - ei(seg(t, HIT.pour[0] - .05, HIT.pour[0] + .2)));
    legs = t > HIT.grab - .1 ? [0, 0, 0, [.5, -1.45, 1.1], 0, 0] : null; name = 'excited'; look2 = [.8, -.3];
    x = DX + 22 + 40 * seg(t, HIT.grab, HIT.pour[0] + .2);
  }
  return { k, x: x + jit, lift, legs, E: ex(BY.waggle, name, { look: look2, blink: blinkAt(t, .3) }) };
}
function waggleAt(c, x, y, k, o = {}) {
  return drawChar(c, BY.waggle, { x, y, k, yaw: o.yaw ?? .35, showFx: false, expr: o.E || ex(BY.waggle, 'happy'), pose: { lift: o.lift ?? .1, wing: o.wing || 0, wag: o.wag || 0, legsUp: o.legs || null } });
}
// cuộn khăn đầy ong trên hiên tổ: hiện từ cú "phịch", phồng theo điệp khúc 2, thu về cuối phim
function rollState(t) {
  const on = t >= HIT.plop - .05 && t < HIT.home[0] + .4;
  const s = on ? back(seg(t, HIT.plop - .05, HIT.plop + .25), 2.4) * (1 - ei(seg(t, HIT.home[0], HIT.home[0] + .4))) : 0;
  const puff = Math.min(1, decay(t, PULSE2, 5.5) + .7 * decay(t, [HEAT2], 4) + .25 * BAND(t, HIT.settle[0], HIT.settle[1], .3) * Math.abs(Math.sin(t * 6)));
  const warm = Math.min(1, .3 + decay(t, PULSE2, 3) + decay(t, [HEAT2], 2));
  return { s, puff, warm };
}
// chiếc khăn rời cổ: trong tay Miss Loupe (tháo, đưa), căng từ tay tới cửa tổ (Waggle kéo, cả đàn ùa vào), cuối phim bay từ hiên về cổ
function drawScarf(c, t, L, Wg) {
  const hand = loupePt(L, [-1.18, -1.5, .3]), neck = loupePt(L, [.2, -1.5, .3]);
  if (t >= HIT.unwrap[0] + .25 && t < HIT.offer[0]) {                            // tháo khăn: dải từ cổ sang tay
    const u = seg(t, HIT.unwrap[0] + .25, HIT.offer[0]), hh = loupePt(L, [-.95, -1.35, .3]);
    scarfBand(c, [neck, [lerp(neck[0], hh[0], .5), lerp(neck[1], hh[1], .5) + 30 * (1 - u)], hh, [hh[0] - 20, hh[1] + 70]], 22);
  } else if (t >= HIT.offer[0] && t < HIT.plop) {                                 // đưa khăn: dải buông từ tay; Waggle nắm đầu khăn kéo về cửa; ong ùa vào, dải phồng
    const g = W01(t, HIT.grab - .05, HIT.grab + .25), p = W01(t, HIT.pour[0], HIT.pour[1]);
    const grip = Wg && Wg.k > 5 ? [Wg.x + .55 * WK, HIVE.top - 1.4 * WK] : [DX + 50, DY - 20];   // chân trước của Waggle nắm đầu khăn
    const end = [lerp(hand[0] - 40, grip[0], g), lerp(hand[1] + 120, grip[1], g)];
    const mid = [lerp(hand[0], end[0], .5), lerp(hand[1], end[1], .5) + lerp(50, 22, g) + 8 * Math.sin(t * 7)];
    const fall = seg(t, HIT.pour[1] - .05, HIT.plop);                             // buông tay: dải rơi xuống hiên
    const pts = [hand, mid, end].map(q => [lerp(q[0], PX, ei(fall) * .7), lerp(q[1], PY - 30, ei(fall))]);
    scarfBand(c, pts, 22 + 34 * p);
    if (p > .1) { c.save(); c.globalAlpha *= Math.min(1, p * 2); for (const q of [.3, .55, .8]) { const bx = lerp(pts[2][0], pts[0][0], q), by = lerp(pts[2][1], pts[0][1], q) + 14 * (1 - Math.abs(q - .5) * 2); circle(c, bx, by - 22 - 6 * p, 9, C.lemon); circle(c, bx - 3, by - 24 - 6 * p, 2, C.ink); circle(c, bx + 3, by - 24 - 6 * p, 2, C.ink); } c.restore(); }
  } else if (t >= HIT.home[0] && t < HIT.home[1] - .25) {                         // cuối phim: khăn bay từ hiên về cổ
    const u = ss(seg(t, HIT.home[0] + .15, HIT.home[1] - .25)), a = [lerp(PX - 60, neck[0] - 40, u), lerp(PY - 40, neck[1], u) - 90 * Math.sin(Math.PI * u)];
    scarfBand(c, [a, [a[0] + 50, a[1] + 10 - 20 * Math.sin(t * 20)], [lerp(PX + 60, neck[0] + 30, u), lerp(PY - 40, neck[1] + 10, u) - 70 * Math.sin(Math.PI * u)]], 22);
  }
}
// dòng ong: từ cửa tổ vào chiếc khăn (gag), từ cuộn khăn về cửa tổ (cuối phim)
function beeStream(c, t, L) {
  const N = 16;
  if (t > HIT.pour[0] && t < HIT.pour[1] + .1) {
    const hand = loupePt(L, [-1.18, -1.5, .3]);
    for (let i = 0; i < N; i++) {
      const u = seg(t, HIT.pour[0] + i * .045, HIT.pour[0] + i * .045 + .4); if (u <= 0 || u >= 1) continue;
      const tx = lerp(DX + 60, hand[0], .25 + .5 * (i % 5) / 4), ty = lerp(DY, hand[1] + 70, .45);
      const x = lerp(DX, tx, u), y = lerp(DY - 6, ty, u) - 60 * Math.sin(Math.PI * u) - (i % 3) * 8;
      miniBee(c, x, y, 1.15, -.4 + .3 * Math.sin(i), t * 40 + i);
    }
  }
  if (t > HIT.home[0] && t < HIT.home[1]) {
    for (let i = 0; i < N; i++) {
      const u = seg(t, HIT.home[0] + i * .025, HIT.home[0] + i * .025 + .32); if (u <= 0 || u >= 1) continue;
      const x = lerp(PX - 40 + (i % 4) * 25, DX, u), y = lerp(PY - 50, DY - 4, u) - 70 * Math.sin(Math.PI * u) - (i % 3) * 10;
      miniBee(c, x, y, 1.15, Math.PI + .4, t * 40 + i);
    }
  }
}
const HOOK = hookStack([{ text: 'BRRR!', px: 196, fill: C.lemon, shadow: C.ink, t0: HIT.words[0] }, { text: 'BEES?!', px: 232, fill: C.cream, shadow: C.berryD, t0: HIT.words[1] }], 'mid');
function stageWorld(c, t, o = {}) {
  winterSky(c, t); winterGround(c, t);
  hiveStand(c);
  const glow = .7 * BAND(t, HIT.steam[0] - .2, HIT.steam[1] + .2, .25) + .4 * Math.min(1, decay(t, PULSE2, 2) + decay(t, [HEAT2], 1.5)) * (t > HIT.plop ? 1 : 0);
  hiveBox(c, HIVE.x, HIVE.top, HIVE.s, 0, t, { hum: BAND(t, HIT.steam[0], HIT.steam[1] + .3, .2), glow });
  cobweb(c, WBX, WBY, 46);
}
function sStage(c, t, o = {}) {
  const cam = stageCam(t), L = loupeStage(t), Wg = waggleDoor(t), R = rollState(t);
  look(c, cam, () => {
    stageWorld(c, t);
    // trứng phục sinh: Spindle thả mình từ mạng nhện góc mái, lộn ngược, ngó một chút rồi kéo tơ lên
    const sp = BAND(t, HIT.spindle[0], HIT.spindle[1], .35);
    if (sp > .01) {
      const dy = 70 * sp; c.strokeStyle = W.web; c.lineWidth = 1.6; c.beginPath(); c.moveTo(WBX - 18, WBY + 4); c.lineTo(WBX - 18, WBY + dy - 6); c.stroke();
      drawChar(c, BY.spindle, { x: WBX - 18, y: WBY + dy - 26, k: 20, yaw: -.2, lean: Math.PI, showFx: false, expr: ex(BY.spindle, 'happy', { look: [-.6, .3] }) });
    }
    // hơi ấm phả ra cửa tổ (móc)
    for (const [k, h] of [[0, HIT.steam[0]], [1, HIT.steam[0] + .35]]) steamPuff(c, DX + 10 * k, DY - 10, 1.1, seg(t, h, h + .8));
    // Waggle ở cửa tổ
    if (Wg.k > .5) waggleAt(c, Wg.x, HIVE.top, Wg.k, { E: Wg.E, lift: Wg.lift, legs: Wg.legs });
    if (t > HIT.brrr[0] - .05 && t < HIT.brrr[1] && Wg.k > 5) {                  // vạch rung "brrr" quanh Waggle
      c.save(); c.strokeStyle = C.ink; c.lineWidth = 3; c.lineCap = 'round'; c.globalAlpha *= BAND(t, HIT.brrr[0], HIT.brrr[1], .1);
      for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const bx = Wg.x + sd * (34 + 9 * i), by = HIVE.top - 52; c.beginPath(); c.moveTo(bx, by - 14); c.lineTo(bx + sd * 5, by - 5); c.lineTo(bx, by + 4); c.lineTo(bx + sd * 5, by + 13); c.stroke(); }
      c.restore();
    }
    // bông tuyết rơi trúng mũi Waggle
    if (t < HIT.brrr[1]) {
      const nose = [Wg.x + 12, HIVE.top - (1.25 + Wg.lift) * WK], u = seg(t, .05, HIT.flake);
      if (u < 1) snowflake(c, lerp(nose[0] + 40, nose[0], ss(u)) + 14 * Math.sin(u * 7) * (1 - u), lerp(nose[1] - 240, nose[1], u), 11, t * 2);
      else if (Wg.k > 5) { c.save(); c.globalAlpha *= 1 - seg(t, HIT.brrr[1] - .3, HIT.brrr[1]); snowflake(c, nose[0], nose[1] + 6 * Math.sin(t * 88) * BAND(t, HIT.brrr[0], HIT.brrr[1], .08), 11, 0); c.restore(); }
    }
    // cuộn khăn trên hiên
    if (R.s > .02) scarfRoll(c, PX, PY, .78 * R.s, R.puff, R.warm, t);
    if (R.s > .2) for (const h of [...PULSE2, HEAT2]) heatWave(c, PX, PY - 36, 46, seg(t, h, h + .9));
    // Miss Loupe
    shadow(c, L.x + 8, GY + 4, 80, .16);
    if (!o.noLoupe) loupe(c, L.x, L.y, L.r, { E: L.E, rot: L.rot, yaw: L.yaw, pose: L.pose });
    drawScarf(c, t, L, Wg);
    beeStream(c, t, L);
    // móc: dấu hỏi trên Miss Loupe
    const qa = t < 4 ? BAND(t, HIT.puzzle[0], HIT.puzzle[1] + .1, .15) : 0;
    if (qa > 0) qmark(c, L.x + 10, L.y - 150 - 6 * Math.sin(t * 9), .9, qa);
    // gag: vạch rung quanh Miss Loupe khi cô rùng mình (gió, CTA)
    const brL = Math.max(BAND(t, HIT.brrr2[0], HIT.brrr2[1], .08), t > HIT.turn[1] && t < 24.25 ? BAND(t, HIT.turn[1], 24.25, .15) : 0);
    if (brL > .05) { c.save(); c.globalAlpha *= brL; c.strokeStyle = C.ink; c.lineWidth = 4; c.lineCap = 'round'; for (const sd of [-1, 1]) { const bx = L.x + sd * 128, by = L.y + 40; c.beginPath(); c.moveTo(bx, by - 22); c.lineTo(bx + sd * 8, by - 8); c.lineTo(bx, by + 6); c.lineTo(bx + sd * 8, by + 20); c.stroke(); } c.restore(); }
    snowfall(c, t, { x0: cam.cx - 800, x1: cam.cx + 800, y0: cam.cy - 1100, h: 2300, n: 44, k: 1, wind: BAND(t, HIT.gust[0], HIT.gust[1], .2) });
  });
  snowfall(c, t + 7, { n: 14, k: 1.9, col: 'rgba(255,255,255,.75)', wind: BAND(t, HIT.gust[0], HIT.gust[1], .2) });   // lớp tuyết gần máy (toạ độ khung)
  return { cam, L };
}

/* ================= KÍNH LỚN: đóng băng → lau ra kính ấm → quả bóng ong → cận cánh ================= */
const lensBig = t => ({ x: 540 + 10 * osc(t, 5), y: 700 + 8 * osc(t, 6), r: 330 + 5 * osc(t, 8) });   // mặt Miss Loupe trên tấm phụ đề
const lensCam = t => ({ cx: 560 + 8 * osc(t, 3), cy: 1080 + 6 * osc(t, 4), z: 1.3 });
// trong tổ: tâm quả bóng (0, 0). Mặt trước tổ (trước khi lau) đặt sao cho cửa tổ ngay dưới quả bóng.
const FRONT = { x: 0, y: 190, s: .55 };
const WAGW = [0, 13], WK2 = 15;                                                  // Waggle giữa quả bóng (toạ độ trong tổ), cỡ
const WINGC = [2, -17];                                                          // tâm bốn cánh của Waggle (toạ độ trong tổ)
const FOCUS = K([
  [HIT.zoom[0], [0, 90, 1.5]], [HIT.wipe[0], [0, 70, 1.65]], [HIT.wipe[1], [0, 10, 2.1]], [HUDDLE, [0, 4, 2.35]], [HUDDLE + .45, [0, 2, 2.75]],
  [HIT.dive[0], [2, 2, 2.95]], [HIT.dive[1], [0, 6, 5.5]], [PULSE1[1] + .3, [-6, 5, 5.7]], [HEAT1, [6, 4, 5.8]], [HIT.wingTilt[0], [4, 2, 5.9]],
  [HIT.wingTilt[1], [WINGC[0], WINGC[1] + 6, 8.4]], [11.6, [WINGC[0] - 2, WINGC[1] + 7, 8.6]], [HIT.lensBack[0], [WINGC[0], WINGC[1] + 6, 8.7]],
]);
const shiverAt = t => Math.min(1, decay(t, [SHIV3, ...PULSE1], 4.5) + .8 * decay(t, [HEAT1], 3)) + (t > HIT.wingTilt[0] && t < HIT.lensBack[1] ? .7 : 0);
function insideWorld(c, t, P, S) {
  const wipe = seg(t, HIT.wipe[0], HIT.wipe[1]);
  if (wipe < 1) { winterSky(c, t); c.fillStyle = W.snow; c.fillRect(-900, FRONT.y - 4, 1800, 900); hiveBox(c, FRONT.x, FRONT.y, FRONT.s, 0, t); }
}
function warmWorld(c, t) {
  combWorld(c, t);
  const h = W01(t, HIT.warmOn[0], HIT.warmOn[1]), hud = W01(t, HUDDLE, HUDDLE + .45), sh = Math.min(1, shiverAt(t)), deep = W01(t, HIT.dive[0], HIT.dive[1]);
  beeBall(c, 0, 0, 60, t, { heat: .25 + .75 * h, huddle: hud, shiver: sh, glow: Math.min(1, decay(t, [HEAT1], 2.5)), detail: deep, hole: deep > .3 ? 24 : 0 });
  for (const p of [SHIV3, ...PULSE1, HEAT1]) heatWave(c, 0, 0, 14, seg(t, p, p + .9));
  if (deep > .02) {                                                              // Waggle ở tâm quả bóng: ngực rung, cánh đứng yên
    c.save(); c.globalAlpha *= deep;
    const sk = Math.min(1, decay(t, PULSE1, 5) + decay(t, [HEAT1], 4)) + (t > HIT.wingTilt[0] ? .6 : 0), jx = .7 * Math.sin(t * 90) * sk;
    circle(c, 0, 2, 22 + 2 * sk, W.hot3);
    waggleAt(c, WAGW[0] + jx, WAGW[1], WK2, { lift: 0, wing: 0, yaw: .35, E: ex(BY.waggle, sk > .3 ? 'excited' : 'laugh', { look: [.3, .2], blink: blinkAt(t, .6) }) });
    if (sk > .15) {                                                              // vạch rung quanh ngực
      c.strokeStyle = C.ink; c.lineWidth = 1.1; c.lineCap = 'round';
      for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) { const r0 = 13 + k * 3.2; c.beginPath(); c.arc(WAGW[0] + 1, WAGW[1] - 16, r0, sd > 0 ? -.55 : Math.PI - .55, sd > 0 ? .55 : Math.PI + .55); c.stroke(); }
    }
    const fr = W01(t, HIT.wingTilt[1] - .15, HIT.wingTilt[1] + .2);                // khung chấm quanh cánh đứng yên
    if (fr > 0) { c.save(); c.globalAlpha *= fr; c.strokeStyle = C.ink; c.lineWidth = .9; c.setLineDash([1.6, 2.2]); c.lineCap = 'round'; c.beginPath(); c.ellipse(WINGC[0], WINGC[1], 19, 13, 0, 0, TAU); c.stroke(); c.setLineDash([]); c.restore(); }
    c.restore();
  }
}
function loupeLensE(t) {
  const talk = talkAt(t), sx = singExpr(t);
  const name = sx || (t > HIT.warmOn[0] && t < HIT.warmOn[1] + .5 ? 'surprised' : t > HIT.frost && t < HIT.wipe[0] + .1 ? 'curious' : 'happy');
  return ex(BY.loupe, name, { talk, look: [.15, -.5], blink: talk ? 0 : blinkAt(t) });
}
function drawBigLens(c, t, L) {
  const [px, py, S] = FOCUS(t), P = [px + .4 * osc(t, 6), py + .3 * osc(t, 7)];
  const wipe = seg(t, HIT.wipe[0], HIT.wipe[1]);
  const pose = { ...(t > HIT.wipe[0] - .1 && t < HIT.wipe[1] + .1 ? ARM.point : t > HIT.dive[0] && t < HIT.lensBack[0] ? ARM.up : ARM.peer), scarf: true };
  loupe(c, L.x, L.y, L.r, {
    E: loupeLensE(t), rot: -.05, pose, mag: S, pan: P[0],
    inside: cc => {
      const tr = () => { cc.translate(L.x, L.y); cc.scale(S, S); cc.translate(-P[0], -P[1]); };
      if (wipe < 1) { cc.save(); tr(); insideWorld(cc, t, P, S); cc.restore(); }
      if (wipe > 0) {                                                            // kính ấm hiện ra theo quạt lau
        cc.save();
        if (wipe < 1) { const a0 = -Math.PI / 2, a1 = a0 + TAU * ss(wipe); cc.beginPath(); cc.moveTo(L.x, L.y); cc.arc(L.x, L.y, L.r + 4, a0, a1); cc.closePath(); cc.clip(); }
        tr(); warmWorld(cc, t); cc.restore();
      }
      const fa = W01(t, HIT.zoom[0] + .2, HIT.frost);
      frostLens(cc, L.x, L.y, L.r, fa, wipe, t);
      if (wipe > 0 && wipe < 1) {                                                // khăn lau quét theo vành
        const a = -Math.PI / 2 + TAU * ss(wipe), wx = L.x + Math.cos(a) * L.r * .62, wy = L.y + Math.sin(a) * L.r * .62;
        cc.save(); cc.translate(wx, wy); cc.rotate(a); rrect(cc, -34, -60, 68, 120, 30, C.skyL); rrect(cc, -34, -60, 68, 120, 30, 'rgba(255,255,255,.25)'); cc.restore();
      }
    },
  });
}
function sLens(c, t) {
  const L = lensBig(t);
  look(c, lensCam(t), () => { winterSky(c, t); winterGround(c, t); hiveStand(c); hiveBox(c, HIVE.x, HIVE.top, HIVE.s, 0, t); cobweb(c, WBX, WBY, 46); snowfall(c, t, { n: 50 }); });
  drawBigLens(c, t, L);
  return L;
}
// chuyển cảnh: kính của Miss Loupe trên sân khấu bật thành kính lớn (u 0→1), và ngược lại
function stageLensScreen(t) { const cam = stageCam(t), L = loupeStage(t), p = toScreen(cam, L.x, L.y); return { x: p[0], y: p[1], r: L.r * cam.z, L }; }
function lensTransition(c, t, u, tStage) {
  const S0 = stageLensScreen(tStage), B = lensBig(t), v = clamp(u);
  sStage(c, tStage, { noLoupe: true });
  c.save(); c.globalAlpha *= ss(v); look(c, lensCam(t), () => { winterSky(c, t); winterGround(c, t); hiveStand(c); hiveBox(c, HIVE.x, HIVE.top, HIVE.s, 0, t); snowfall(c, t, { n: 50 }); }); c.restore();
  const L = { x: lerp(S0.x, B.x, v), y: lerp(S0.y, B.y, v), r: lerp(S0.r, B.r, v) };
  drawBigLens(c, t, L);
}

export function drawFilm(c, t, o = {}) {                                        // o.noSub: ảnh bìa không có phụ đề
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.lensBack[1]) sStage(c, t);
  else if (t >= HIT.lensBack[0]) lensTransition(c, t, 1 - back(seg(t, HIT.lensBack[0], HIT.lensBack[1]), 1.2), HIT.lensBack[1]);
  else if (t >= HIT.zoom[1]) sLens(c, t);
  else if (t >= HIT.zoom[0]) lensTransition(c, t, back(seg(t, HIT.zoom[0], HIT.zoom[1]), 1.6), HIT.zoom[0]);
  else sStage(c, t);
  if (t >= HIT.zoom[0] && t < HIT.lensBack[1] + .25) bigWord(c, 'WINGS STILL!', 540, 300, 104, C.lemon, t, HIT.stillText, HIT.lensBack[1] + .22, { rot: -.04 });
  if (t < HIT.titleOut[1] + .05) hookTitle(c, HOOK.lines, t, { gone: W01(t, HIT.titleOut[0], HIT.titleOut[1]), cy: HOOK.cy, wob: decay(t, [HIT.startle], 5) * .05 * Math.sin(t * 16) });
  if (t >= HIT.recall) hookTitle(c, HOOK.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOK.cy });
  const card = !o.noSub && CARDS.find(x => t >= x.t0 && t < x.t1);
  if (card) subtitle(c, card, t, 500, SAFE.subY);
  c.restore();
}
