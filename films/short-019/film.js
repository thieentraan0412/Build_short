// SHORT-019 · Ladybugs Nap in a Big Cozy Pile! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: khung cuối (Dot giật mình tỉnh,
// đếm "1, 2, 3" trên đỉnh đống bọ rùa) là đúng khung đầu.
// Chuẩn 11/2026b (QUALITY.md §8): nhân vật v2, mặt luôn vui; chữ móc giữa phía trên (hookStack 'mid'), mặt Dot và Miss Loupe dưới chữ
// trong 3 s đầu; kính lớn ghi độ phóng / lia trong kính (loupe … { mag, pan }); mỗi 2–4 s một thay đổi hình có mục đích (SHOTS);
// phụ đề có từ nhấn ở SAFE.subY; mặt nhân vật đứng trên 1250 px khi có phụ đề.
import { LOOK } from '/_shared/characters/look.js';
import { C, circle, ell, rrect, popText, clamp, lerp, seg, back, TAU } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { makeTalk, blinkAt, ex, look, toScreen, loupe, ARM, shadow, subtitle, LENS_UP, hookTitle, hookStack, SAFE } from '/_shared/episode.js';
import { W, GY, LOG, logBottom, den, log, rock, WEB, PILE, SEAT, pile, sleepyBug, nearest, winterBack, snowGround, snowfall, gust, bigLeaf, countNum, zee, bigWord, qmark, poof } from './props.js';
import { LINES, CARDS, DUR, HIT, P, COUNT, wordAt, spanEnd } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';
LOOK.v = 2;
LOOK.cheer = true;   // mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const line = id => LINES.find(l => l.id === id);
const W01 = (t, a, b) => ss(seg(t, a, b));
const BAND = (t, a, b, f = .2) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b - f, b)));
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * 4 * u * (1 - u)];
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
// không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };
const CH = id => [line(id).t, spanEnd(id)];
const B124 = 60 / 124;

/* ================= chỗ đứng, số đếm ================= */
const ML = { x: 300, x2: 380, r: 95 }, DOTK = 66;
const LEAF0 = { x: 462, y: 1388, rot: .06, s: .55 };
// các bạn được đếm: "1, 2, 3" (khung đầu / cuối), 39–42 (gag), vòng sáng mời đếm (CTA)
const CNT_A = [nearest(448, 1368), nearest(476, 1336), nearest(504, 1306)];   // bên trái Dot (bên phải là cột nút của Shorts); "1" ở bên trái: trẻ đọc từ trái sang
const CNT_B = [nearest(614, 1262), nearest(690, 1292), nearest(624, 1326), nearest(706, 1336)];   // bên phải Dot (gag: Dot quay sang phải, xa Miss Loupe); hai số liền nhau cách nhau ≥ 70 px
const GLOW = [nearest(650, 1300), nearest(722, 1332), nearest(794, 1312)];
const pileXY = i => [PILE[i][0], PILE[i][1]];
// hai bạn leo lên đỉnh ụ ở điệp khúc 1 ("Pile up!"): từ sườn đống lên đỉnh, cạnh Dot
const CLIMB = [{ i: nearest(492, 1330), to: [508, 1228] }, { i: nearest(660, 1330), to: [616, 1234] }];

/* ================= Dot ================= */
// trạng thái theo t: ngồi đếm (khung đầu), ngả xuống đống, ngủ; gag: ngồi dậy đếm, gục, ngủ dưới chăn lá; giật mình, đếm lại (cuối)
function dotS(t) {
  // hướng mặt f: −1 quay trái (đếm "1, 2, 3" ở khung đầu / cuối, các bạn bên trái), +1 quay phải (gag: đếm 39–42 ở bên phải, xa Miss Loupe)
  const f = t < HIT.lensDown[0] ? -1 : t < HIT.wake[0] ? lerp(-1, 1, W01(t, HIT.lensDown[0], HIT.lensDown[0] + .5)) : lerp(1, -1, W01(t, HIT.wake[0], HIT.wake[1] + .1));
  const s = { x: SEAT[0], y: SEAT[1], k: DOTK, yaw: .3 * f, lean: 0, lift: 0, legsUp: null, E: null, sunk: 0 };
  const talk = talkAt(t, 'dot');
  const pointAt = (h, d = .32) => BAND(t, h - .08, h + d, .07);
  const POINT = f < 0 ? [[-.46, -.62, 1.0], 0, 0, 0, 0, 0] : [0, 0, 0, [.46, -.62, 1.0], 0, 0];
  // ngủ (nằm ngả lưng trong ụ đống, mắt nhắm cười, thở); lưng ở phía ngược hướng mặt
  const sleep = (k) => {
    const br = Math.sin(t * 2.3) * .5 + .5;
    s.lean = -f * .85 * k; s.y = SEAT[1] + 16 * k + 2 * br * k; s.sunk = k; s.lift = .02 * br * k;
    s.E = ex(BY.dot, 'happy', { closed: 'happy', look: [0, 0] });
  };
  const awake = (name, lk = [.6 * f, .3]) => { s.E = ex(BY.dot, talk ? 'excited' : name, { talk, look: lk, blink: talk ? 0 : blinkAt(t, .2) }); };
  if (t < HIT.flop[0]) {                                   // khung đầu = khung cuối: vừa đếm xong "3", còn ngồi mắt tròn
    awake('excited'); s.legsUp = pointAt(HIT.flop[0] - .9 + .55) > .3 ? POINT : null; return s;
  }
  if (t < HIT.zoom[0] + .2) {                              // ngả lưng xuống đống như xuống nệm, nảy, rúc vào ngủ
    const u = ei(seg(t, HIT.flop[0], HIT.flop[1])), bo = Math.sin(Math.PI * seg(t, HIT.flop[1], HIT.flop[1] + .35)) * (1 - seg(t, HIT.flop[1], HIT.bounce[1]));
    sleep(u); s.y -= 26 * bo; s.lean += f * .12 * bo;
    if (t < HIT.flop[1]) { s.E = ex(BY.dot, 'laugh', {}); s.legsUp = [[-.5, -.5, .5], 0, 0, [.5, -.5, .5], 0, 0]; }
    return s;
  }
  if (t < HIT.lensDown[0]) { sleep(1); return s; }          // trong kính: ngủ trên đỉnh ụ
  if (t < HIT.nod[0]) {                                     // gag: ngồi dậy, quay sang phải, chạm từng bạn đếm
    const up = W01(t, HIT.lensDown[0], HIT.lensDown[0] + .35); sleep(1 - up);
    const taps = [HIT.tap39, HIT.tap40, COUNT.n41, COUNT.n42], tap = Math.max(...taps.map(h => pointAt(h)));
    const drowsy = W01(t, COUNT.n42 + .2, HIT.nod[0]);
    s.lean += f * (.16 * drowsy * Math.sin(Math.PI * seg(t, COUNT.n42 + .2, HIT.nod[0])) + .04 * tap);   // gục ra trước
    s.lift = .06 * tap; s.legsUp = tap > .3 ? POINT : null;
    if (up > .5) {
      const blinkSlow = drowsy > .2 && ((t * 1.6) % 1) > .55;    // mắt díp lại từng nhịp (LOOK.cheer: mí sụp không vẽ được, nên nhắm cười ngắt quãng)
      s.E = blinkSlow && !talk ? ex(BY.dot, 'happy', { closed: 'happy' }) : ex(BY.dot, 'happy', { talk, look: [.6 * f, .35], blink: talk ? 0 : blinkAt(t, .2) });
    }
    return s;
  }
  if (t < HIT.wake[0]) {                                    // gục đầu rồi ngủ hẳn, ngáy; dưới chăn lá
    const nod = Math.sin(Math.PI * seg(t, HIT.nod[0], HIT.nod[1]));
    sleep(W01(t, HIT.nod[0] + .15, HIT.nod[1] + .1)); s.lean += f * .3 * nod;
    const sn = HIT.snores.reduce((m, h) => Math.max(m, BAND(t, h, h + .7, .25)), 0); s.lift += .05 * sn;
    if (t > P.ch2 && t < CH('L07')[1]) s.lift += .05 * Math.abs(Math.sin(Math.PI * (t - P.ch2) / (2 * B124)));   // điệp khúc 2: thở theo nhịp
    return s;
  }
  // giật mình tỉnh, ngồi bật dậy, quay sang trái, đếm "One, two, three..." (khớp khung đầu)
  const up = back(seg(t, HIT.wake[0], HIT.wake[1]), 2.2); sleep(1 - clamp(up)); s.lift = .25 * Math.sin(Math.PI * seg(t, HIT.wake[0], HIT.wake[1] + .15));
  if (up > .4) {
    awake(t < HIT.wake[1] + .2 ? 'surprised' : 'excited');
    const taps = [COUNT.n1, COUNT.n2, COUNT.n3], tap = Math.max(...taps.map(h => pointAt(h, .45)));
    s.legsUp = tap > .3 ? POINT : null; s.lean = f * .04 * tap;
  }
  return s;
}
function drawDot(c, s) {
  drawChar(c, BY.dot, { x: s.x, y: s.y, k: s.k, yaw: s.yaw, lean: s.lean, showFx: false, expr: s.E, pose: { lift: s.lift, scarf: true, legsUp: s.legsUp } });
}

/* ================= Miss Loupe (cỡ trung, toạ độ cảnh): đặt theo tâm kính ================= */
function loupeS(t) {
  const talk = talkAt(t), r = ML.r;
  let x = ML.x; const st = seg(t, HIT.step[0], HIT.step[1]);
  if (t >= HIT.step[0]) x = lerp(ML.x, ML.x2, ss(st));
  const back_ = seg(t, 23.0, 23.6); if (back_ > 0) x = lerp(ML.x2, ML.x, ss(back_));
  const hop = (st > 0 && st < 1 ? Math.abs(Math.sin(Math.PI * st * 2)) * 18 : 0) + (back_ > 0 && back_ < 1 ? Math.abs(Math.sin(Math.PI * back_ * 2)) * 14 : 0);
  const ly = GY - LENS_UP * r;
  let name = 'happy', look_ = [.85, .35], pose = ARM.peer, rot = -.1 + .03 * Math.sin(t * 1.7), dy = -hop;
  const startle = BAND(t, HIT.startle, HIT.startle + .45, .08);
  if (t < HIT.flop[0]) { name = talk ? (singExpr(t) || 'happy') : 'curious'; }
  else if (startle > .2) { name = 'surprised'; pose = ARM.up; dy -= 30 * startle; rot = -.2; }
  else if (t < HIT.puzzle[0]) { name = talk ? 'happy' : 'laugh'; }
  else if (t < HIT.step[0]) { name = talk ? 'happy' : 'curious'; look_ = [.9, .3]; rot = -.16; }
  else if (t < HIT.zoom[0]) { name = talk ? 'excited' : 'excited'; pose = t > line('L02').t ? ARM.peer : ARM.point; look_ = [.6, .2]; }
  else if (t < HIT.tuck[0]) {                                // gag: nhìn Dot đếm; cười khi Dot ngủ gật
    name = t > HIT.nod[1] ? 'laugh' : 'happy'; look_ = [.9, .25];
  } else if (t < P.ch2 - .1) {                              // đắp chăn lá: nghiêng người, tay vươn
    const k = BAND(t, HIT.tuck[0] - .1, HIT.tuck[1] + .2, .25); name = 'happy'; pose = ARM.point; rot = -.1 + .22 * k; look_ = [.9, .3];
  } else if (t < line('L08').t) {                            // điệp khúc 2: đung đưa theo nhịp, tay vẫy
    const ph = Math.floor((t - P.ch2) / B124); name = singExpr(t) || 'excited'; pose = ph % 2 ? ARM.wave : ARM.up; rot = -.1 + .07 * Math.sin(Math.PI * (t - P.ch2) / B124); look_ = [.7, .2];
  } else if (t < HIT.wake[0]) { name = talk ? (singExpr(t) || 'happy') : 'happy'; pose = ARM.point; look_ = [.2, .1]; }
  else if (t < HIT.wake[1] + .3) { name = 'surprised'; pose = ARM.up; look_ = [.9, .3]; }
  else { name = 'happy'; look_ = [.85, .35]; pose = ARM.peer; }
  const E = ex(BY.loupe, name, { talk, look: look_, blink: talk ? 0 : blinkAt(t), fx: name === 'curious' && t > HIT.puzzle[0] });
  return { x, y: ly + dy, r, rot, pose, E };
}
function drawLoupe(c, L) { shadow(c, L.x + 8, GY + 2, 120, .2); loupe(c, L.x, L.y, L.r, { E: L.E, rot: L.rot, pose: L.pose, fx: L.E.fx }); }

/* ================= chăn lá ================= */
function leafS(t) {
  const o = { ...LEAF0 }, cover = { x: SEAT[0] - 12, y: SEAT[1] + 4, rot: -.55, s: .5 };   // Dot ngủ ngả lưng sang trái (gag: mặt quay phải)
  if (t < HIT.tuck[0] || t >= HIT.wake[0] + .7) return o;
  if (t < HIT.tuck[1]) { const u = ss(seg(t, HIT.tuck[0], HIT.tuck[1])), p = arcP([LEAF0.x, LEAF0.y], [cover.x, cover.y], u, 120); return { x: p[0], y: p[1], rot: lerp(LEAF0.rot, cover.rot, u) + .4 * Math.sin(Math.PI * u), s: lerp(LEAF0.s, cover.s, u) }; }
  if (t < HIT.wake[0]) {                                    // trên người Dot: phập phồng theo hơi thở (điệp khúc 2: theo nhịp)
    const br = t > P.ch2 && t < CH('L07')[1] ? Math.abs(Math.sin(Math.PI * (t - P.ch2) / (2 * B124))) : Math.sin(t * 2.3) * .5 + .5;
    return { ...cover, y: cover.y - 4 * br };
  }
  const u = seg(t, HIT.wake[0], HIT.wake[0] + .7), p = arcP([cover.x, cover.y], [LEAF0.x, LEAF0.y], ss(u), 160);
  return { x: p[0], y: p[1], rot: lerp(cover.rot, LEAF0.rot + TAU, ss(u)), s: lerp(cover.s, LEAF0.s, u) };
}

/* ================= THẾ GIỚI (toạ độ cảnh) ================= */
// o: { bounce (nảy của đống), climb (0..1 hai bạn leo lên), climbAwake, beat (thở theo nhịp), glow {i: a}, wind (gió tuyết ngoài hốc), spindle (0..1) }
function world(c, t, o = {}) {
  winterBack(c, t);
  snowGround(c, t);
  snowfall(c, t, { n: o.snowN || 46, k: .9, wind: o.wind || 0 });
  den(c, t);
  rock(c);
  const skip = new Set(), d = o.dot;
  if (o.climb > 0) CLIMB.forEach(cb => skip.add(cb.i));
  pile(c, t, { bounce: o.bounce || 0, bt: o.bt || 0, beat: o.beat || 0, glow: o.glow || {}, skip });
  if (o.climb > 0) CLIMB.forEach((cb, k) => {
    const [x0, y0, s, rot, col] = PILE[cb.i], u = clamp(o.climb * 1.15 - k * .15), p = arcP([x0, y0], cb.to, ss(u), 70);
    sleepyBug(c, p[0], p[1], s * 1.05, lerp(rot, k ? .3 : -.3, u) + .3 * Math.sin(Math.PI * u), col, { awake: o.climbAwake ?? 0 });
  });
  if (d) {
    drawDot(c, d);
    if (d.sunk > .3) PILE.forEach(([x, y, s, rot, col, ph], i) => {      // bạn ở hàng trước đè lên chân Dot khi Dot rúc vào đống
      if (Math.abs(x - SEAT[0]) < 62 && y > SEAT[1] + 14 && !skip.has(i)) sleepyBug(c, x, y, s * (1 + .035 * Math.sin(t * 2.1 + ph)), rot, col);
    });
  }
  if (o.leaf) bigLeaf(c, o.leaf.x, o.leaf.y, o.leaf.s, o.leaf.rot);
  log(c, t, { webGlint: o.webGlint || 0 });
  if (o.spindle > 0) {                                       // Spindle thả mình xuống từ mạng nhện góc hốc (chỉ phần dưới mép gỗ)
    const [wx, wy] = WEB(), h = 62 * Math.sin(Math.PI * clamp(o.spindle));
    c.save(); c.beginPath(); c.rect(wx - 200, wy + 2, 400, 400); c.clip();
    c.strokeStyle = W.silk; c.lineWidth = 2; c.beginPath(); c.moveTo(wx + 4, wy); c.lineTo(wx + 4, wy + h - 30); c.stroke();
    drawChar(c, BY.spindle, { x: wx + 4, y: wy + h, k: 19, yaw: .15, showFx: false, expr: ex(BY.spindle, 'happy', { look: [-.6, .5] }), pose: { lift: 0 } });
    c.restore();
  }
  if (o.ls) drawLoupe(c, o.ls);
  if (o.after) o.after(c);
}

/* ================= CẢNH MÓC (0–4,15 s) và CẢNH CUỐI dùng chung máy ================= */
// máy đặt cao trong 3 s đầu (mặt Dot ≈ y 1000, mặt Miss Loupe ≈ y 1150 trên khung, dưới chữ móc), đẩy dần
const HOOKCAM = K([[-1.2, [462, 1172, 2.02]], [0, [460, 1170, 2.02]], [HIT.flop[0], [466, 1170, 2.06]], [HIT.puzzle[0], [452, 1166, 1.98]],
  [HIT.step[0], [456, 1170, 2.0]], [HIT.step[1], [470, 1176, 2.05]], [HIT.zoom[0] + 1, [470, 1176, 2.05]]]);
function hookCam(t) {
  const [cx, cy, z] = HOOKCAM(t), sh = decay(t, [HIT.flop[1]], 9);
  return { cx: cx + 6 * Math.sin(t * 47) * sh, cy: cy + 5 * Math.sin(t * 39) * sh, z };
}
const HOOK = hookStack([{ text: 'LADYBUG', px: 172, fill: C.lemon, shadow: C.ink, t0: HIT.words[0] }, { text: 'PILE?!', px: 230, fill: C.cream, shadow: C.berryD, t0: HIT.words[1] }], 'mid');
// số đếm trên đầu các bạn (toạ độ cảnh): "1, 2, 3" ở cuối phim, còn trên hình qua điểm lặp
function loopCounts(c, t) {
  const tt = t < 2 ? t + DUR : t;
  [COUNT.n1, COUNT.n2, COUNT.n3].forEach((h, k) => { const [x, y] = pileXY(CNT_A[k]); countNum(c, String(k + 1), x, y - 22, tt, h, { life: 2.3, px: 52 }); });
}
function sHook(c, t, o = {}) {
  const d = dotS(t), ls = loupeS(t), bt = t - HIT.flop[1];
  look(c, hookCam(t), () => world(c, t, {
    dot: d, ls, leaf: leafS(t), bounce: t > HIT.flop[1] && t < HIT.bounce[1] + .3 ? 1 - seg(t, HIT.flop[1], HIT.bounce[1] + .3) : 0, bt,
    after: cc => {
      loopCounts(cc, t);
      poof(cc, SEAT[0] - 10, SEAT[1] + 10, 40, seg(t, HIT.flop[1] - .05, HIT.flop[1] + .55));
      const pz = BAND(t, HIT.puzzle[0], HIT.puzzle[1], .15); qmark(cc, ls.x + 90, ls.y - 150, 1, pz);
    },
  }));
  if (!o.noTitle && t < HIT.titleOut[1] + .05) {
    const wob = t > HIT.flop[1] ? Math.sin((t - HIT.flop[1]) * 16) * Math.exp(-(t - HIT.flop[1]) * 5) * .05 : 0;
    hookTitle(c, HOOK.lines, t, { gone: ss(seg(t, HIT.titleOut[0], HIT.titleOut[1])), cy: HOOK.cy, wob });
  }
}

/* ================= KÍNH LỚN (4,15–12,55 s): đống bọ rùa dài, HUNDREDS!, gió tuyết, điệp khúc 1 ================= */
const Z0 = 2.05;                                             // độ phóng của máy lúc kính bật (để ghi mag theo kính)
const FOCUS = K([
  [HIT.zoom[0], [540, 1226, 1.2]], [HIT.glide[0], [566, 1244, 1.35]], [6.0, [740, 1286, 1.5]], [7.2, [980, 1318, 1.65]], [HIT.glide[1], [1220, 1338, 1.75]],
  [HIT.pull[1], [470, 1176, .95]], [9.9, [480, 1182, 1.02]], [P.ch1 + .1, [548, 1206, 1.4]], [P.ch1 + .6, [560, 1214, 1.75]], [HIT.lensDown[0], [560, 1212, 1.85]],
]);
function lensBig(t) {
  const big = ss(seg(t, HIT.zoom[0], HIT.zoom[1])), cam = hookCam(HIT.zoom[0]), L0 = loupeS(HIT.zoom[0] - .01), st = toScreen(cam, L0.x, L0.y);
  const bx = 540 + 10 * Math.sin(t * 1.3), by = 700 + 8 * Math.sin(t * 1.7), br = 322 + 5 * Math.sin(t * 2.1);
  const hop = Math.sin(Math.PI * seg(t, HIT.zoom[0], HIT.zoom[1])) * 110;
  return { x: lerp(st[0], bx, big), y: lerp(st[1], by, big) - hop, r: lerp(ML.r * cam.z, br, big), big };
}
function lensE(t) {
  const talk = talkAt(t), sx = singExpr(t);
  const name = sx || (t > HIT.hundreds && t < HIT.hundreds + .6 ? 'surprised' : t > HIT.pileUp[0] && t < 12.5 ? 'laugh' : 'happy');
  return ex(BY.loupe, name, { talk, look: [.15, -.5], blink: talk ? 0 : blinkAt(t) });
}
function sLens(c, t) {
  const L = lensBig(t), [fx0, fy0, mag] = FOCUS(t), fx = fx0 + 4 * Math.sin(t * .6), fy = fy0 + 3 * Math.sin(t * .8), S = lerp(1, mag, L.big) * Z0;
  const cam = hookCam(t), d = dotS(t);
  look(c, cam, () => world(c, t, { dot: d, leaf: leafS(t), ls: L.big < .3 ? loupeS(Math.min(t, HIT.zoom[0] - .01)) : null }));
  const gp = HIT.gusts ? [seg(t, HIT.gusts[0], HIT.gusts[0] + .9), seg(t, HIT.gusts[1] - .2, HIT.gusts[1] + .6)] : [0, 0];
  const climb = seg(t, wordAt('L05', 0) - .05, wordAt('L05', 1) + .25), napk = W01(t, wordAt('L05', 2), wordAt('L05', 2) + .2);
  loupe(c, L.x, L.y, L.r, {
    E: lensE(t), rot: -.05, pose: ARM.peer, mag: +(S / Z0).toFixed(3), pan: +fx.toFixed(1),
    inside: L.big > .02 ? cc => {
      cc.translate(L.x, L.y); cc.scale(S, S); cc.translate(-fx, -fy);
      world(cc, t, {
        dot: d, leaf: leafS(t), wind: t > HIT.gusts[0] - .3 && t < HIT.gusts[1] + .8 ? -220 : 0, snowN: t > HIT.pull[0] && t < P.ch1 ? 110 : 46,
        climb: t > P.ch1 && t < HIT.lensDown[1] ? climb : 0, climbAwake: napk < .5 ? 1 : 0,
        beat: t > P.ch1 ? .5 * Math.abs(Math.sin(Math.PI * (t - P.ch1) / (2 * B124))) * W01(t, P.ch1, P.ch1 + .3) : 0,
        after: c2 => {
          gust(c2, LOG.B[0] - 40, 1230, 520, gp[0], -1); gust(c2, LOG.B[0] - 40, 1290, 520, gp[1], -1);   // gió tuyết thổi ngang cửa khe
          // điệp khúc 1: chữ "z" bay lên từ đỉnh ụ khi "Nap all winter!"
          for (let k = 0; k < 3; k++) zee(c2, SEAT[0] - 40 + 40 * k, SEAT[1] - 70, t, HIT.napZ[0] + .35 * k, 30, 1.5);
          for (let k = 0; k < 2; k++) zee(c2, SEAT[0] - 10 + 30 * k, SEAT[1] - 60, t, 4.6 + .9 * k, 26, 1.6);   // Dot ngủ trong kính: "z" nhỏ
        },
      });
    } : null,
  });
  if (L.big < .9) return L;
  bigWord(c, 'HUNDREDS!', 540, 330, 124, C.tang, t, HIT.hundreds, HIT.hundreds + 2.15, { rot: -.04 });
  return L;
}
// kính hạ xuống (12,55–13,0 s): mặt kính thu nhỏ về tay Miss Loupe trong khung gag, cảnh gag hiện ra quanh kính
function sLensDown(c, t) {
  const u = ei(seg(t, HIT.lensDown[0], HIT.lensDown[1])), L1 = lensBig(HIT.lensDown[0]), cam = gagCam(t), ls = loupeS(t), st = toScreen(cam, ls.x, ls.y);
  sGag(c, t, { noLoupe: u < .98 });
  if (u < .98) {
    const x = lerp(L1.x, st[0], u), y = lerp(L1.y, st[1], u), r = lerp(L1.r, ls.r * cam.z, u);
    const [fx, fy, mag] = FOCUS(HIT.lensDown[0]), S = mag * Z0;
    loupe(c, x, y, r, {
      E: lensE(t), rot: lerp(-.05, ls.rot, u), pose: ARM.peer, mag: +(lerp(mag, 1, u)).toFixed(3), pan: +fx.toFixed(1),
      inside: cc => { cc.translate(x, y); cc.scale(lerp(S, cam.z, u), lerp(S, cam.z, u)); cc.translate(-lerp(fx, ls.x, u * 0), -fy); world(cc, t, { dot: dotS(t), leaf: leafS(t) }); },
    });
  }
}

/* ================= GAG (13,0–24 s): Dot đếm, ngủ gật; chăn lá; điệp khúc 2; CTA; vòng lặp ================= */
const GAGCAM = K([[HIT.lensDown[0], [546, 1176, 1.9]], [HIT.lensDown[1], [552, 1180, 2.0]], [15.0, [560, 1178, 2.1]], [HIT.nod[1], [556, 1176, 2.12]],
  [HIT.nod[1] + .45, [540, 1172, 2.0]], [HIT.tuck[0], [520, 1168, 1.85]], [HIT.tuck[1], [486, 1160, 1.6]], [P.ch2, [482, 1158, 1.55]],
  [line('L08').t, [486, 1160, 1.55]], [line('L08').t + .6, [590, 1186, 1.72]], [HIT.recall, [540, 1180, 1.66]]]);
function gagCam(t) {
  let [cx, cy, z] = GAGCAM(t);
  const sh = decay(t, [HIT.nod[1]], 8), sw = t > P.ch2 && t < CH('L07')[1] ? Math.sin(Math.PI * (t - P.ch2) / (2 * B124)) : 0;
  cx += 10 * sw;
  const k = ss(seg(t, HIT.recall, 23.7)), h = hookCam(t - DUR);
  return { cx: lerp(cx, h.cx, k) + 6 * Math.sin(t * 47) * sh, cy: lerp(cy, h.cy, k) + 4 * Math.sin(t * 41) * sh, z: lerp(z, h.z, k) };
}
function sGag(c, t, o = {}) {
  const cam = gagCam(t), d = dotS(t), ls = o.noLoupe ? null : loupeS(t), lf = leafS(t);
  const glow = {}; GLOW.forEach((i, k) => { const h = HIT.glows[0] + .45 * k; glow[i] = BAND(t, h, h + 1.3, .15); });
  const beat = t > P.ch2 && t < CH('L07')[1] ? .7 * Math.abs(Math.sin(Math.PI * (t - P.ch2) / (2 * B124))) : 0;
  const spin = seg(t, HIT.spindle[0], HIT.spindle[1]);
  look(c, cam, () => world(c, t, {
    dot: d, ls, leaf: lf, glow, beat, spindle: spin > 0 && spin < 1 ? spin : 0, webGlint: BAND(t, HIT.spindle[0] - .4, HIT.spindle[0] + .2, .1),
    after: cc => {
      // số đếm 39–42 trên đầu các bạn được chạm
      [HIT.tap39, HIT.tap40, COUNT.n41, COUNT.n42].forEach((h, k) => { const [x, y] = pileXY(CNT_B[k]); countNum(cc, String(39 + k), x, y - 32, t, h, { life: .8, px: 50 }); });
      // ngáy: chữ "z" bay lên từ Dot (ngủ gật, dưới chăn lá, điệp khúc 2)
      for (const [h, n] of [[HIT.snores[0], 2], [HIT.snores[1], 2], [P.ch2 + .2, 3], [P.ch2 + 1.2, 2]]) for (let k = 0; k < n; k++) zee(cc, d.x - 20 + 26 * k, d.y - 70, t, h + .3 * k, 30, 1.5);
      if (t >= HIT.wake[0] - .1) loopCounts(cc, t);
      poof(cc, SEAT[0], SEAT[1], 34, seg(t, HIT.wake[0], HIT.wake[0] + .5));
    },
  }));
}

/* ---------- chữ móc trở lại ---------- */
function recallTitle(c, t) { hookTitle(c, HOOK.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOK.cy }); }

export function drawFilm(c, t, o = {}) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.lensDown[1]) sGag(c, t);
  else if (t >= HIT.lensDown[0]) sLensDown(c, t);
  else if (t >= HIT.zoom[0]) sLens(c, t);
  else sHook(c, t);
  if (t >= HIT.recall) recallTitle(c, t);
  const card = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (card && !o.noSub) subtitle(c, card, t, 510, SAFE.subY);
  c.restore();
}
// cho poster.js và sheets.js
export { world, hookCam, dotS, loupeS, leafS, HOOK, sHook };
