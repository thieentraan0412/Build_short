// SHORT-005 · How Ants Say Hello: Tap, Tap! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: khung cuối mở về khung đầu.
// (23/11/2026, chuẩn 11/2026b theo SHORT-016, QUALITY.md §8) nhân vật v2 + mặt luôn vui; trời xanh thay trời hồng (nền tương phản với Miss Loupe);
// chữ móc ở giữa phía trên (hookStack 'mid'), máy đặt cao trong 3 s đầu để mặt Crumb và chị kiến đứng dưới chữ; máy đẩy liền và Crumb nảy theo mỗi
// cú chạm / hít; kính lớn r 300 bay lên trên hai cái đầu, phóng vào hai đầu râu đúng chữ "antennae", lùi ra cho điệp khúc 1, ghi độ phóng / lia
// trong kính (loupe … { mag, pan }); sổ: Albie đếm chân bằng đầu trang; gag: Crumb vẫy cái kính (thay câu "Hello, lens!"), "squeak", râu xoăn;
// điệp khúc 2: Miss Loupe bật lên, kính trùm hai cái đầu, Crumb và chị kiến chạm râu đúng hai chữ "Same"; câu hỏi kết: Crumb vẫy người xem.
import { LOOK } from '/_shared/characters/look.js';
import { C, REC, circle, ell, capsule, rrect, ground, popText, nope, subFont, clamp, lerp, seg, back, eo, TAU } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { star } from '/_shared/characters/face.js';
import { makeTalk, blinkAt, ex, rigPt, look, toScreen, loupe, zoomIn, ARM, albieAt, badge, shadow, subtitle, LENS_UP, hookTitle, hookStack, stickerMatchCut, snapFlash, SAFE } from '/_shared/episode.js';
import { antAt, antHead, antRelaxTip, smellCloud, wisp, morning, nearGround, stem, stemY, heart, squeakLines, SMELL, rgba } from './props.js';
import { LINES, CARDS, DUR, HIT } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';
LOOK.v = 2;
LOOK.cheer = true;   // (11/2026) mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const line = id => LINES.find(l => l.id === id);
const pulse = (t, list, a = .12, b = .1) => list.reduce((s, h) => s + Math.sin(Math.PI * seg(t, h - a, h + b)), 0);   // 0→1→0 quanh mỗi mốc
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
// (19/11/2026) không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };

/* ---------- Crumb: kiến con hổ phách; râu có thể với tới trước (reach) để chạm đầu râu ---------- */
const FEET = [[-.4, 0, .3], [-.48, 0, -.1], [.4, 0, .3], [.48, 0, -.1]];
const ARMS = { rest: { armL: [-.4, -1.0, .45], armR: [.42, -1.05, .45] }, wave: { armL: [-.4, -1.0, .45], armR: [.55, -2.65, .45] }, wave2: { armL: [-.4, -1.0, .45], armR: [.85, -2.45, .45] },
  hug: { armL: [-.1, -1.5, .75], armR: [.1, -1.5, .78] }, up: { armL: [-.62, -2.45, .2], armR: [.62, -2.45, .2] } };
function crumbAt(c, x, y, k, o = {}) {
  const w = o.walk || 0, ph = o.ph || 0;
  const feet = FEET.map((f, i) => { const s = Math.sin(ph * TAU + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)); return [f[0], -Math.max(0, s) * .14 * w, f[2] + s * .16 * w]; });
  const pose = { carry: null, q: o.q ?? 0, reach: o.reach ?? 0, lift: (o.hop || 0) + Math.abs(Math.sin(ph * TAU)) * .04 * w, bodyLean: o.lean || 0, feet, ...(o.arms || ARMS.rest) };
  return drawChar(c, BY.crumb, { x, y, k, yaw: o.yaw ?? CY, showFx: false, expr: o.E || ex(BY.crumb, 'happy'), pose });
}
const crumbE = (name, t, o = {}) => ex(BY.crumb, name, { talk: talkAt(t, 'crumb'), blink: talkAt(t, 'crumb') ? 0 : blinkAt(t, .6), ...o });
// đầu râu trước của Crumb (toạ độ cảnh), cùng công thức với rig (crumb.js: antennaElbow, antennaU, điểm (1, −0,72) của đường cong)
function crumbTip(x, y, k, yaw, reach, lift = 0) {
  const sd = yaw >= 0 ? 1 : -1, p = [sd * (.64 - .42 * reach), -2.32 - lift + .12 * reach - .3024, .34 + .78 * reach];
  return rigPt(x, y, k, yaw, 0, p);
}

/* ================= CÀNH CÂY: móc → soi → điệp khúc 1 → chú kiến lạ (một cảnh liền) ================= */
const CY = 1.0;                                                   // Crumb nhìn nghiêng sang phải
const CR = { x: 400, k: 150 }, SIS = { x: 805, s: 250 }, STR = { s: 250 };
const crY = x => stemY(x) - 2;
const ZC = { x: 565, y: 880 }, ZS = { x: 245, y: 880 };          // chỗ kính soi (toạ độ cảnh): chỗ hai đầu râu chạm nhau, rồi sang trái (chú kiến lạ)
export const BASE = { cx: 560, cy: 1030, z: 1.15 };
// (11/2026b) máy của móc đặt cao (cy ≈ 905): chữ móc ở trời (tâm y 700), mặt Crumb và chị kiến ở y ≈ 1080–1160, dưới chữ. Máy đẩy liền từ
// khung 0 tới khi chữ móc rời đi (chuyển động 1–2,5 s), rồi hạ về khung trung khi Miss Loupe vào. Khi soi: máy nghiêng xuống (cy 1034) để hai
// đầu râu nằm ở y ≈ 760, kính r 300 trùm lên mà mặt Miss Loupe (dưới kính) vẫn ở trên tấm phụ đề.
const LZ = { cx: 585, cy: 1034, z: 1.3 }, LS = { cx: 300, cy: 1034, z: 1.3 };
function twigCam(t) {
  const [cx, cy, z] = K([[-1, [560, 905, 1.06]], [HIT.crash[0], [560, 905, 1.06]], [HIT.crash[1], [562, 905, 1.15]], [HIT.sniff0[0], [568, 903, 1.19]],
    [HIT.turn0, [575, 900, 1.24]], [HIT.titleOut[1], [570, 930, 1.2]], [HIT.lensIn + .5, [BASE.cx, BASE.cy, BASE.z]], [HIT.zoom, [BASE.cx, BASE.cy, BASE.z]],
    [HIT.zoom + .4, [LZ.cx, LZ.cy, LZ.z]], [HIT.lensSlide[0], [LZ.cx, LZ.cy, LZ.z]], [HIT.lensSlide[1], [LS.cx, LS.cy, LS.z]], [HIT.back[0], [LS.cx, LS.cy, LS.z]],
    [HIT.back[1], [LZ.cx, LZ.cy, LZ.z]], [HIT.zoomIn[0] + 1, [LZ.cx, LZ.cy, LZ.z]]])(t);
  const sh = .8 * decay(t, HIT.tap0, 10) + .6 * decay(t, [HIT.clash], 9);
  return { cx: cx + 5 * Math.sin(t * 47) * sh, cy: cy + 4 * Math.sin(t * 39) * sh, z };
}
// Crumb: hướng mặt, độ với của râu, vị trí
function crumbState(t) {
  const s = { x: CR.x, yaw: CY, reach: .72, hop: 0, lean: 0, q: 0, arms: ARMS.rest, E: null };
  const tap = pulse(t, HIT.tap0) + pulse(t, HIT.tapZ) + pulse(t, HIT.tapS) + pulse(t, [HIT.tapB]);
  const toCam = ss(seg(t, HIT.turn0, HIT.turn0 + .3)) * (1 - ss(seg(t, HIT.turnBack, HIT.turnBack + .3)));
  const toLeft = ss(seg(t, HIT.turn1[0], HIT.turn1[1])) * (1 - ss(seg(t, HIT.back[0], HIT.back[1])));   // quay lại chị kiến sau khi chú kiến lạ đi
  s.yaw = lerp(lerp(CY, .25, toCam), -CY, toLeft);
  s.reach = lerp(.72 + .28 * tap, .15, toCam) * (1 - toLeft * (1 - ss(seg(t, HIT.lensSlide[0], HIT.lensSlide[1]))) * .8);
  s.reach = Math.max(s.reach, toLeft > .5 || t > HIT.back[1] ? .72 + .28 * tap : 0);
  const nz = Math.sin(Math.PI * seg(t, HIT.nuzzle[0], HIT.nuzzle[1]));
  s.lean = .2 * nz; s.x += 18 * nz;
  // (11/2026b) nảy theo từng cú chạm / hít ở móc (phản ứng bằng hành động 1–2,5 s), nảy khi quay ra người xem, nảy khi cùng mùi
  s.hop = .1 * pulse(t, HIT.tap0, .02, .2) + .14 * pulse(t, HIT.sniff0, .02, .22) + .16 * Math.sin(Math.PI * seg(t, HIT.turn0, HIT.turn0 + .35))
    + .12 * Math.sin(Math.PI * seg(t, HIT.match, HIT.match + .3)) + .08 * pulse(t, HIT.ch1, .02, .25);
  const sniff = pulse(t, HIT.sniff0, .1, .15);
  if (t > HIT.tap0[0] - .02 && t < HIT.tap0[0] + .35) s.E = crumbE('surprised', t, { look: [.75, -.4] });   // cú chạm đầu tiên "tê tê": tròn mắt
  else if (t < HIT.turn0) s.E = crumbE('happy', t, { look: [.7, -.25], closed: sniff > .3 ? 1 : 0 });
  else if (t < HIT.turnBack) { s.E = crumbE('excited', t, { look: [0, 0] }); s.arms = ARMS.wave; }
  else if (t < HIT.match) s.E = crumbE('curious', t, { look: [.7, -.3] });
  else if (t < HIT.nuzzle[1] + .2) { s.E = crumbE(nz > .2 ? 'laugh' : 'excited', t, { look: [.7, -.2] }); s.arms = nz > .1 ? ARMS.hug : ARMS.rest; }
  else if (t < HIT.clash) s.E = crumbE('curious', t, { look: [.7, -.2] });
  else if (t < HIT.leave[0]) s.E = crumbE('surprised', t, { look: [.7, -.3] });
  else s.E = crumbE('happy', t, { look: [.6, 0] });
  return s;
}
// chị kiến (phải, quay trái): đầu râu trước chạm đúng đầu râu Crumb ở mỗi cú "tách"
function sisterTip(t, cs, taps, hold = 0) {
  const relax = antRelaxTip(SIS.x, stemY(SIS.x), SIS.s, { dir: -1, wig: .05 * Math.sin(t * 6) });
  const ct = crumbTip(cs.x, crY(cs.x), CR.k, cs.yaw, cs.reach, cs.hop), tap = Math.min(1, pulse(t, taps) + hold);
  return [lerp(relax[0], ct[0] + 6, tap), lerp(relax[1], ct[1] + 2, tap)];
}
const holdMatch = t => t > HIT.match - .1 && t < HIT.nuzzle[1] ? ss(seg(t, HIT.match - .1, HIT.match)) * (1 - ss(seg(t, HIT.nuzzle[1] - .1, HIT.nuzzle[1] + .2))) : 0;
// chú kiến lạ (từ trái đi tới, trông y hệt chị kiến): x theo thời gian, hướng mặt, nhún vai
function strangerState(t) {
  const xin = K([[HIT.stranger[0], [-420]], [HIT.stranger[1], [40]]])(t)[0];
  const away = ss(seg(t, HIT.leave[0], HIT.leave[0] + .2)), x = t < HIT.leave[0] ? xin : lerp(40, -520, ss(seg(t, HIT.leave[0] + .15, HIT.leave[1])));
  return { x, dir: away > .5 ? -1 : 1, walk: (t > HIT.stranger[0] && t < HIT.stranger[1]) || t > HIT.leave[0] + .15 ? 1 : 0, shrug: Math.sin(Math.PI * seg(t, HIT.shrug, HIT.shrug + .45)), hop: Math.sin(Math.PI * seg(t, HIT.leave[0], HIT.leave[0] + .2)) * 26 };
}
// mây mùi quanh hai cái đầu (chỉ vẽ trong kính): nền tối lại để mây mùi sáng lên
function smellLayer(c, t, cs, sx, on, merge = 0) {
  c.fillStyle = `rgba(40,22,110,${.36 * on})`; c.fillRect(-2000, -2000, 5080, 5920);
  const ch = rigPt(cs.x, crY(cs.x), CR.k, cs.yaw, 0, [0, -1.58 - cs.hop, .14]), sh = antHead(sx, stemY(SIS.x), SIS.s, { dir: -1 });
  const mx = (ch[0] + sh[0]) / 2, my = (ch[1] + sh[1]) / 2 - 20;
  smellCloud(c, lerp(ch[0], mx, merge * .5), ch[1] - 20, 140 + 40 * merge, 160, t, SMELL.home, .62 * on, 0);
  smellCloud(c, lerp(sh[0] + 40, mx, merge * .5), sh[1] - 10, 175 + 30 * merge, 120 + 30 * merge, t, SMELL.home, .62 * on, 1.3);
  if (merge > .05) smellCloud(c, mx, my, 150 * merge, 110 * merge, t, SMELL.home, .5 * on * merge, 2.1);   // hai mây mùi hoà làm một
}
const SUN = { sunX: 1060, sunY: 760 };                          // mặt trời thấp bên phải, ngoài khối chữ móc
function twigWorld(c, t, detail, o = {}) {
  morning(c, t, SUN);
  stem(c, t);
  const cs = o.cs || crumbState(t), cy = crY(cs.x);
  const syy = stemY(SIS.x), sx = SIS.x - 16 * Math.sin(Math.PI * seg(t, HIT.nuzzle[0], HIT.nuzzle[1]));
  const st = !o.gag && t > HIT.stranger[0] && t < HIT.leave[1] ? strangerState(t) : null;
  if (detail) {
    const on = o.cloudOn ?? 1, merge = o.merge ?? 0;
    smellLayer(c, t, cs, sx, on, merge);
    if (st) { const h = antHead(st.x, stemY(Math.max(-200, st.x)) - st.hop, STR.s, { dir: st.dir }); smellCloud(c, h[0] - st.dir * 40, h[1] - 10, 175, 120, t, SMELL.away, .66 * on, 2.6); }
  }
  // chị kiến
  const taps = o.gag ? HIT.taps2 : [...HIT.tap0, ...HIT.tapZ, HIT.tapB], sTip = sisterTip(t, cs, taps, o.gag ? 0 : holdMatch(t));
  const nod = Math.sin(Math.PI * seg(t, HIT.nuzzle[0], HIT.nuzzle[1])) + (o.gag ? .6 * pulse(t, HIT.taps2, .05, .3) : .5 * pulse(t, HIT.sniff0, .05, .25));
  const sEye = o.gag ? (t > HIT.glass[0] && t < HIT.curl[1] ? 'wide' : t > HIT.taps2[0] - .1 && t < HIT.wave ? 'happy' : blinkAt(t, .3) ? 'shut' : 'open')
    : t > HIT.match && t < HIT.nuzzle[1] + .3 ? 'happy' : (t > HIT.clash && t < HIT.leave[0] + .3) || (t > HIT.tap0[0] - .02 && t < HIT.tap0[0] + .35) ? 'wide' : blinkAt(t, .3) ? 'shut' : 'open';
  shadow(c, sx - 60, syy + 2, 210, .16);
  antAt(c, sx, syy, SIS.s, 0, { dir: -1, walk: 0, tip: sTip, nod: Math.min(1, nod), eye: sEye, look: [.5, -.2] });
  // chú kiến lạ
  if (st) {
    const sy = stemY(Math.max(-200, st.x)) - st.hop;
    const cTip = crumbTip(cs.x, cy, CR.k, cs.yaw, cs.reach, cs.hop), tapS = pulse(t, HIT.tapS), relax = antRelaxTip(st.x, sy, STR.s, { dir: st.dir });
    const tip = st.dir > 0 ? [lerp(relax[0], cTip[0] - 6, Math.min(1, tapS)), lerp(relax[1], cTip[1] + 2, Math.min(1, tapS))] : null;
    antAt(c, st.x, sy, STR.s, t * 2.4, { dir: st.dir, walk: st.walk, tip, shrug: st.shrug, eye: st.shrug > .3 ? 'shut' : 'open', look: [.5, -.2] });
  }
  // Crumb (gag: vẽ sau kính, trước mặt kính, khi kính còn đứng trên cành)
  if (!o.noCrumb) { shadow(c, cs.x + 20, cy + 2, 150, .18); crumbAt(c, cs.x, cy, CR.k, { yaw: cs.yaw, reach: cs.reach, hop: cs.hop, lean: cs.lean, q: cs.q, arms: cs.arms, E: cs.E, walk: cs.walk || 0, ph: t * 2.4 }); }
  const ct = crumbTip(cs.x, cy, CR.k, cs.yaw, cs.reach, cs.hop);
  // tia sáng nhỏ ở mỗi cú chạm râu
  const sparks = o.gag ? HIT.taps2 : [...HIT.tap0, ...HIT.tapZ, ...HIT.tapS];
  for (const h of sparks) { const q = seg(t, h, h + .4); if (q <= 0 || q >= 1) continue; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + .3; star(c, ct[0] + Math.cos(a) * 34 * eo(q), ct[1] + Math.sin(a) * 34 * eo(q), 10 * (1 - q), C.lemon); } }
  // tim nhỏ khi dụi đầu (điệp khúc 1) và sau điệp khúc 2
  for (const h0 of o.gag ? [HIT.hearts2] : [HIT.hearts]) for (let i = 0; i < 3; i++) { const q = seg(t, h0 + i * .12, h0 + i * .12 + .9); if (q <= 0 || q >= 1) continue; heart(c, ct[0] - 30 + i * 40, ct[1] - 30 - 120 * eo(q), 22 * Math.sin(Math.PI * Math.min(1, q * 1.5)), [C.berry, C.pink, C.berry][i]); }
  if (!detail) return ct;
  // làn mùi bay vào đầu râu, đầu râu sáng màu mùi (bạc hà = cùng nhà, cam = khác nhà)
  if (!o.gag) {
    const wOn = Math.sin(Math.PI * seg(t, HIT.wisp[0] - .1, HIT.wisp[1] + .1));
    wisp(c, sx - 40, syy - 230, ct[0] + 6, ct[1], t, SMELL.home, wOn);
    if (st) wisp(c, st.x + 40, stemY(Math.max(-200, st.x)) - 230, ct[0] - 6, ct[1], t, SMELL.away, Math.sin(Math.PI * seg(t, HIT.wispS[0] - .1, HIT.wispS[1] + .1)));
  }
  const g = o.gag ? (t > HIT.taps2[0] - .05 && t < HIT.wave ? SMELL.home : null) : t > HIT.match - .05 && t < HIT.nuzzle[1] ? SMELL.home : t > HIT.clash - .05 && t < HIT.leave[0] ? SMELL.away : null;
  if (g) { const p = .5 + .5 * Math.sin(t * 12); circle(c, ct[0], ct[1], 22 * (1 + .25 * p), rgba(g, .55)); circle(c, ct[0], ct[1], 10, rgba(g, 1)); }
  return ct;
}
// kính (toạ độ khung): vào từ phải, đứng phía trước bên phải; khi soi bay lên trùm hai cái đầu (r 300); trong kính phóng thêm (mag) quanh tâm kính
const ENTRY = { x: 865, y: 790, r: 185 };
function lensState(t) {
  const zc = toScreen(LZ, ZC.x, ZC.y), zs = toScreen(LS, ZS.x, ZS.y);
  const [x, y, r] = K([[HIT.lensIn, [1360, 1150, 150]], [HIT.lensIn + .5, [ENTRY.x, ENTRY.y, ENTRY.r]], [HIT.zoom - .05, [ENTRY.x, ENTRY.y, ENTRY.r]], [HIT.zoom + .4, [zc[0], zc[1], 300]],
    [HIT.lensSlide[0], [zc[0], zc[1], 300]], [HIT.lensSlide[1], [zs[0], zs[1], 290]], [HIT.back[0], [zs[0], zs[1], 290]], [HIT.back[1], [zc[0], zc[1], 300]], [HIT.zoomIn[0], [zc[0], zc[1], 300]]])(t);
  const m = ss(seg(t, HIT.zoom, HIT.zoom + .35));
  // độ phóng trong kính: vào đầu râu đúng chữ "antennae", lùi ra thấy hai mây mùi ở "ding-dong", đẩy nhẹ ở "Same home!", lùi khi chú kiến lạ tới
  const a1 = Math.max(HIT.zoom + .42, HIT.tapZ[0] - .15);
  const [mag] = K([[HIT.zoom, [1]], [HIT.zoom + .4, [1.15]], [a1, [1.15]], [a1 + .45, [1.65]], [HIT.match - .25, [1.6]], [HIT.match + .2, [1.08]],
    [HIT.ch1[1] - .1, [1.08]], [HIT.ch1[1] + .3, [1.22]], [HIT.stranger[0], [1.22]], [HIT.lensSlide[0] + .2, [1.06]], [HIT.clash - .1, [1.06]], [HIT.clash + .2, [1.3]],
    [HIT.leave[0], [1.3]], [HIT.back[1], [1.12]]])(t);
  return { x, y, r, m, mag: lerp(1, mag, m) };
}
function loupeTwig(c, t) {
  if (t < HIT.lensIn) return;
  const L = lensState(t), cm = twigCam(t), talk = talkAt(t);
  const name = t < HIT.zoom ? (talk ? singExpr(t) || 'excited' : 'happy') : t < HIT.match ? (talk ? singExpr(t) || 'explaining' : 'curious') : t < HIT.clash ? (talk ? singExpr(t) || 'excited' : 'happy')
    : t < HIT.nope + .7 ? (t < HIT.nope ? 'surprised' : 'explaining') : 'laugh';
  const merge = ss(seg(t, HIT.ch1[0] - .1, HIT.ch1[0] + .5)) * (1 - ss(seg(t, HIT.nuzzle[1], HIT.nuzzle[1] + .4)));
  loupe(c, L.x, L.y, L.r, {
    E: ex(BY.loupe, name, { talk, look: L.m > .3 ? [-.3, -.55] : [-.7, -.3], blink: name === 'happy' && !talk ? blinkAt(t) : 0 }), rot: L.m > .3 ? -.2 : -.12,
    pose: L.m > .3 ? ARM.peer : t < HIT.zoom - .3 && talk ? ARM.wave : ARM.up,
    ...(L.m > .01 && { mag: +L.mag.toFixed(3), pan: +cm.cx.toFixed(1) }),          // (11/2026b) độ phóng và lia trong kính, cho qa_musical.py
    inside: L.m > .01 ? zoomIn(L.x, L.y, L.mag, L.x, L.y, () => look(c, cm, () => twigWorld(c, t, L.m > .3 ? 1 : 0, { cloudOn: ss(seg(t, HIT.clouds, HIT.clouds + .5)), merge }))) : null,
  });
  if (L.m > .5 && t > HIT.clash && t < HIT.leave[0] + .3) nope(c, L.x - L.r * .62, L.y - L.r * .62, 62, seg(t, HIT.clash, HIT.clash + .25));
}
const HOOK = hookStack([{ text: 'SNIFF', px: 196, fill: C.grape, shadow: C.cream, t0: HIT.words[0] }, { text: 'HELLO?!', px: 200, fill: C.berry, shadow: C.cream, t0: HIT.words[1] }], 'mid');
const TITLE = HOOK.lines;
function sTwig(c, t, o = {}) {
  look(c, twigCam(t), () => { twigWorld(c, t, 0); nearGround(c, 1560); });
  if (!o.noLup) loupeTwig(c, t);
  // tựa móc dùng chung (hookTitle + hookStack 'mid'): hiện đủ ở khung 0, từng dòng nảy có tiếng, lắc ở mỗi cú chạm, thu nhỏ biến mất trước khi Miss Loupe vào
  const wob = HIT.tap0.reduce((a, h) => a + (t > h ? Math.sin((t - h) * 16) * Math.exp(-(t - h) * 6) * .05 : 0), 0);
  if (t < HIT.titleOut[1] + .05) hookTitle(c, TITLE, t, { gone: ss(seg(t, HIT.titleOut[0], HIT.titleOut[1])), wob, cy: HOOK.cy });
  if (t > HIT.ch1[0] - .05 && t < HIT.nuzzle[1]) {
    const pu = 1 + .1 * Math.sin(Math.PI * seg(t, HIT.ch1[1], HIT.ch1[1] + .25));
    c.save(); c.translate(540, 330); c.scale(pu, pu); c.translate(-540, -330);
    popText(c, 'SAME', 540, 270, 150, C.grape, C.cream, t, HIT.ch1[0], { step: .03, sh: 9 }); popText(c, 'SMELL!', 540, 430, 160, C.leafD, C.cream, t, HIT.ch1[0] + .15, { step: .03, sh: 10 });
    c.restore();
  }
}

/* ================= SỔ: một sticker, Albie đếm chân ================= */
const SLOT = { x: 280, y: 480, r: 140 };
function stickerArt(cc) {                                         // hình trong sticker: Crumb và chị kiến chạm râu (cỡ theo SLOT.r)
  crumbAt(cc, -62, 92, 52, { yaw: CY, reach: 1, E: ex(BY.crumb, 'happy', { look: [.7, -.2] }) });
  const tp = crumbTip(-62, 92, 52, CY, 1);
  antAt(cc, 92, 94, 88, 0, { dir: -1, walk: 0, tip: [tp[0] + 3, tp[1]], eye: 'happy' });
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .4; star(cc, tp[0] + Math.cos(a) * 16, tp[1] + Math.sin(a) * 16, 6, C.lemon); }
}
const AL = { x: 262, y: 1440, k: 240 };
function albumCam(t) {                                            // máy của trang sổ: đẩy vào Albie khi đếm chân
  const [cx, cy, z] = K([[HIT.zoomOut[1], [540, 960, 1]], [HIT.counts[0] - .2, [540, 960, 1]], [HIT.counts[1] + .2, [480, 1030, 1.08]]])(t);   // giữ máy tới khi lật trang (cú lùi trước khi lật trang không có tiếng)
  return { cx, cy, z };
}
function sAlbum(c, t) {
  ground(c, C.pink);
  look(c, albumCam(t), () => {
    ell(c, 200, 1760, 900, 420, 0, '#FFB3D1'); ell(c, 540, 1730, 980, 330, 0, C.leaf); ell(c, 540, 1770, 900, 280, 0, C.leafD);
    rrect(c, 96, 218, 890, 560, 54, C.grape); rrect(c, 84, 200, 890, 560, 54, C.cream);
    const t0 = HIT.stamp;
    circle(c, 280, 480, 142, '#EBDDBC');
    if (t >= HIT.zoomOut[0]) {                                     // sticker nằm sẵn ở chỗ (máy lùi ra từ chính nó), nảy lên ở cú dán, lắc ở "go!"
      const p = t >= t0 ? back(seg(t, t0, t0 + .22), 2.6) : 1, wig = .1 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .3));
      badge(c, SLOT.x, SLOT.y, SLOT.r, C.mint, stickerArt, -.05 + .12 * Math.sin((t - HIT.go) * 20) * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .4)), (t >= t0 ? lerp(1.2, 1, p) : 1) + wig);
      popText(c, 'Sniff', 470, 468, 122, C.berry, null, t, t0 + .1, { align: 'left', step: .02 });
      popText(c, 'to say hi', 470, 560, 76, C.ink, null, t, t0 + .2, { align: 'left', step: .012, font: subFont });
      if (t > HIT.go && t < HIT.go + .6) { const b = seg(t, HIT.go, HIT.go + .6); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; star(c, 280 + Math.cos(a) * 170 * eo(b), 480 + Math.sin(a) * 170 * eo(b), 15 * (1 - b), C.lemon); } }
    }
    // Albie: đếm chân trên sticker bằng đầu trang ("Six legs?"), nảy lên đúng "go!"
    const talk = talkAt(t, 'albie'), cnt = HIT.counts.reduce((a, h) => a + Math.sin(Math.PI * seg(t, h - .03, h + .17)), 0), counting = t > HIT.counts[0] - .3 && t < HIT.go - .1;
    const hop = .1 * Math.sin(Math.PI * seg(t, t0, t0 + .22)) + .3 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .34)) + .05 * cnt;
    const name = counting ? 'happy' : t > HIT.go ? 'laugh' : 'happy', lk = counting ? [.1, -.95] : talk ? [.45, -.65] : [.55, .1];
    shadow(c, AL.x + 18, AL.y + 4, 220, .18);
    albieAt(c, AL.x, AL.y, AL.k, { E: ex(BY.albie, name, { talk, look: lk, blink: talk ? 0 : blinkAt(t, .4) }), hop, page: counting ? [.95 + .1 * cnt, -1.9 + .12 * cnt, -.7] : null, curl: .3 - .5 * cnt });
    // Crumb ngó vào trang sổ từ góc phải, vẫy chào sticker của mình
    const peek = ss(seg(t, HIT.peek[0], HIT.peek[1]));
    if (peek > 0) crumbAt(c, lerp(1250, 830, peek), 1395, 115, { yaw: -.75, E: ex(BY.crumb, t > HIT.go ? 'laugh' : 'excited', { look: [-.6, -.4], talk: 0, blink: blinkAt(t, .2) }), arms: { armL: [-.55, -2.65, .45], armR: [.42, -1.05, .45] }, hop: .1 * Math.abs(Math.sin((t - HIT.peek[1]) * 5)) * peek });
  });
}

/* ================= GAG: lại cành cây; Miss Loupe đứng trên cành, kính giữa Crumb và chị kiến; Crumb chào cái kính ================= */
const GL = { x: 600, r: 150 };
const glY = () => stemY(GL.x) - LENS_UP * GL.r - 6;
// điệp khúc 2: kính trùm hai cái đầu (toạ độ cảnh); câu hỏi kết: kính nhỏ lại, dời lên phải để Crumb vẫy người xem
const UP = { x: 575, y: 900, r: 230 }, ASK = { x: 735, y: 760, r: 170 };
function gagCrumb(t) {
  const s = { x: lerp(250, CR.x, ss(seg(t, HIT.walkG[0], HIT.walkG[1]))), yaw: CY, reach: .2, hop: 0, lean: 0, q: 0, arms: ARMS.rest, walk: t > HIT.walkG[0] && t < HIT.walkG[1] ? 1 : 0, E: null };
  const [g1, g2] = HIT.glass, tp = pulse(t, HIT.glass, .14, .12);
  const curl = t > HIT.curl[0] && t < HIT.curl[1];
  s.reach = t < g1 - .5 ? .2 : t < HIT.curl[0] ? lerp(.55, 1, Math.min(1, tp)) : lerp(.55, .3, ss(seg(t, HIT.curl[1], HIT.curl[1] + .3)));
  if (curl) s.q = 1;
  // điệp khúc 2: râu với tới chị kiến, chạm đúng hai chữ "Same"
  const ch = ss(seg(t, HIT.lensUp[0], HIT.lensUp[1]));
  if (ch > 0) { s.q = 0; s.reach = lerp(s.reach, .72 + .28 * Math.min(1, pulse(t, HIT.taps2)), ch); }
  if (t < HIT.walkG[1] + .1) s.E = crumbE('excited', t, { look: [.6, -.3] });
  else if (t < g1) { s.E = crumbE('excited', t, { look: [.7, -.3] }); s.arms = ARMS.wave; }                  // vẫy cái kính (thay câu "Hello, lens!")
  else if (t < HIT.curl[0]) s.E = crumbE('curious', t, { look: [.7, -.3] });
  else if (t < HIT.curl[1]) s.E = crumbE(t < HIT.curl[0] + .5 ? 'surprised' : 'curious', t, { look: [.7, -.1], closed: t > HIT.sniffG && t < HIT.sniffG + .35 ? 1 : 0 });
  else if (t < HIT.wave) s.E = crumbE(t > HIT.taps2[0] - .1 ? 'laugh' : 'happy', t, { look: [.7, -.25] });
  else { s.E = crumbE('excited', t, { look: [0, 0] }); s.arms = Math.floor((t - HIT.wave) / .25) % 2 ? ARMS.wave : ARMS.wave2; }   // câu hỏi kết: quay ra vẫy người xem
  const toCam = ss(seg(t, HIT.wave, HIT.wave + .3)) * (1 - ss(seg(t, HIT.puff[0] - .1, HIT.puff[0] + .2)));
  s.yaw = lerp(CY, .25, toCam); s.reach = lerp(s.reach, .15, toCam);
  s.hop = .16 * Math.sin(Math.PI * seg(t, g2, g2 + .3)) + .12 * pulse(t, HIT.taps2, .02, .25) + .15 * Math.sin(Math.PI * seg(t, HIT.wave, HIT.wave + .35));
  return s;
}
function gagCam(t) {
  const push = .05 * ss(seg(t, HIT.glass[0] - .3, HIT.glass[0])) * (1 - ss(seg(t, HIT.curl[1], HIT.lensUp[0] + .2)));
  const ch = ss(seg(t, HIT.lensUp[0] - .1, HIT.lensUp[1] + .2)), ask = ss(seg(t, HIT.wave - .1, HIT.wave + .4));
  const sh = .7 * decay(t, HIT.glass, 12);
  const cx = BASE.cx + 25 * ch - 15 * ask, cy = BASE.cy + 30 * ch - 10 * ask, z = BASE.z * (1 + push) + .1 * ch - .06 * ask;
  const k = ss(seg(t, HIT.recall - .35, HIT.recall + .3)), h = twigCam(0);   // về máy của khung đầu trước khi chữ móc trở lại (mặt dưới chữ)
  return { cx: lerp(cx, h.cx, k) + 5 * Math.sin(t * 47) * sh, cy: lerp(cy, h.cy, k) + 4 * Math.sin(t * 41) * sh, z: lerp(z, h.z, k) };
}
function sGag(c, t, o = {}) {
  const cs = gagCrumb(t), shake = HIT.glass.reduce((a, h) => a + (t > h ? Math.sin((t - h) * 60) * Math.exp(-(t - h) * 9) : 0), 0);
  const laugh = t > HIT.laugh && t < HIT.lensUp[1] + .3, up = ss(seg(t, HIT.lensUp[0], HIT.lensUp[1])), ask = ss(seg(t, HIT.wave - .05, HIT.wave + .4)), lift = ss(seg(t, HIT.lift[0], HIT.lift[1]));
  const cm = gagCam(t);
  look(c, cm, () => {
    // chị kiến chờ bên phải, thò đầu nhìn; điệp khúc 2: chạm râu với Crumb
    twigWorld(c, t, 0, { gag: true, cs, noCrumb: up < .05 });
    // Miss Loupe đứng trên cành, giữ kính ngang tầm râu; cười; điệp khúc 2: bật lên, kính trùm hai cái đầu; câu hỏi: dời lên phải, chỉ người xem; bay lên
    if (!o.noLup && lift < 1) {
      const hop = laugh ? Math.abs(Math.sin((t - HIT.laugh) * 9)) * 12 : 0;
      let lx = lerp(GL.x + shake * 6, UP.x, eo(up)), ly = lerp(glY() - hop, UP.y, eo(up)) - 40 * Math.sin(Math.PI * up), lr = lerp(GL.r, UP.r, eo(up));
      lx = lerp(lx, ASK.x, ask); ly = lerp(ly, ASK.y, ask); lr = lerp(lr, ASK.r, ask);
      lx += 520 * lift; ly -= 900 * lift * lift;
      const talk = talkAt(t), name = t > HIT.wave - .05 ? (talk ? singExpr(t) || 'happy' : 'happy') : up > .5 ? (talk ? singExpr(t) || 'excited' : 'excited') : laugh ? 'laugh' : t > HIT.glass[0] ? 'surprised' : 'happy';
      const inner = up > .02 && ask < .98;
      loupe(c, lx, ly, lr, {
        E: ex(BY.loupe, name, { talk, look: ask > .5 ? [0, 0] : up > .5 ? [-.2, -.5] : [-.8, .2], blink: talk ? 0 : blinkAt(t) }), rot: -.04 + shake * .03 + .1 * Math.sin(Math.PI * up),
        pose: ask > .5 ? ARM.point : up > .5 ? ARM.peer : laugh ? ARM.up : {},
        ...(inner && { mag: 1.1, pan: +lx.toFixed(1) }),
        inside: inner ? cc => { cc.translate(lx, ly); cc.scale(1.1, 1.1); cc.translate(-lx, -ly); twigWorld(cc, t, 1, { gag: true, cs, cloudOn: up * (1 - ask), merge: ss(seg(t, HIT.taps2[1] - .1, HIT.taps2[1] + .4)) }); } : null,
      });
    }
    // Crumb (vẽ trước mặt kính: đầu râu chạm mặt kính)
    const ct = crumbTip(cs.x, crY(cs.x), CR.k, cs.yaw, cs.reach, cs.hop);
    if (up < .05) { shadow(c, cs.x + 20, crY(cs.x) + 2, 150, .18); crumbAt(c, cs.x, crY(cs.x), CR.k, { ...cs, ph: t * 2.4 }); }
    HIT.glass.forEach(h => squeakLines(c, ct[0] + 10, ct[1], seg(t, h, h + .35)));
    nearGround(c, 1560);
  });
  if (t > HIT.glass[0] - .02 && t < Math.max(HIT.curl[1], HIT.glass[0] + 2.05)) {          // chữ giữ ≥ 2 s (readcheck)
    const pu = 1 + .12 * Math.sin(Math.PI * seg(t, HIT.glass[1], HIT.glass[1] + .25));
    c.save(); c.translate(540, 360); c.scale(pu, pu); c.rotate(.04 * Math.sin(t * 30) * (t < HIT.glass[1] + .4 ? 1 : 0)); c.translate(-540, -360);
    popText(c, 'SQUEAK!', 540, 400, 170, C.grape, C.cream, t, HIT.glass[0], { step: .03, sh: 11 }); c.restore();
  }
}

/* ---------- vòng lặp: một đám mây mùi bạc hà phồng ra từ chỗ hai đầu râu, mở về đúng khung đầu ---------- */
function puffIris(c, t) {
  sGag(c, t, { noLup: true });
  const u = ei(seg(t, HIT.puff[0], DUR - .04)), R = lerp(10, 2300, u), cm = gagCam(t), ct = toScreen(cm, ...crumbTip(CR.x, crY(CR.x), CR.k, CY, .72));
  const [cx, cy] = [lerp(ct[0], 540, u), lerp(ct[1], 960, u)];
  const blob = (r, f) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t; c.moveTo(cx + Math.cos(a) * r * .8 + r * .3, cy + Math.sin(a) * r * .8); c.arc(cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8, r * .3, 0, TAU); } c.moveTo(cx + r * .85, cy); c.arc(cx, cy, r * .85, 0, TAU); c.fill(); };
  blob(R + 46, C.mint); blob(R + 22, C.mintL);
  c.save(); c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t; c.moveTo(cx + Math.cos(a) * R * .8 + R * .3, cy + Math.sin(a) * R * .8); c.arc(cx + Math.cos(a) * R * .8, cy + Math.sin(a) * R * .8, R * .3, 0, TAU); } c.moveTo(cx + R * .85, cy); c.arc(cx, cy, R * .85, 0, TAU); c.clip();
  REC.mute++; sTwig(c, t - DUR, { noLup: true }); REC.mute--; c.restore();
}

/* ---------- chuyển cảnh: kính "chụp" → sticker → trang sổ · trang sổ lật sang cành cây ---------- */
function matchCut(c, t) {
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: lensState(HIT.zoomIn[0]), from: cc => sTwig(cc, HIT.zoomIn[0]), to: (cc, tt) => sAlbum(cc, tt), slot: SLOT, fill: C.mint, draw: stickerArt });
}
function recallTitle(c, t) {                                   // chữ móc trở lại ở cuối, đúng chỗ và đúng cỡ của khung đầu
  hookTitle(c, TITLE, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOK.cy });
}
function pageFlip(c, t) {
  const u = ss(seg(t, HIT.flip[0], HIT.flip[1])), w = 1080 * (1 - u);
  sGag(c, Math.max(t, HIT.flip[1]));
  c.save(); c.beginPath(); c.rect(0, 0, w, 1920); c.clip(); sAlbum(c, t); c.restore();
  c.fillStyle = 'rgba(30,27,58,.22)'; c.fillRect(w, 0, 34 * (1 - u), 1920);                 // bóng mép trang
  rrect(c, w - 60 * Math.sin(Math.PI * u), 0, 60 * Math.sin(Math.PI * u) + 2, 1920, 0, C.cream);   // mép trang cong
}

export function drawFilm(c, t) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.puff[0]) puffIris(c, t);
  else if (t >= HIT.flip[1]) sGag(c, t);
  else if (t >= HIT.flip[0]) pageFlip(c, t);
  else if (t >= HIT.zoomOut[1]) sAlbum(c, t);
  else if (t >= HIT.zoomIn[0]) matchCut(c, t);
  else { sTwig(c, t); snapFlash(c, t, HIT.snap, lensState(t)); }
  if (t >= HIT.recall) recallTitle(c, t);
  const l = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (l) subtitle(c, l, t, 510, SAFE.subY);                    // (11/2026b) tấm ≤ 7 từ, từ nhấn (subtitleEm), ở vùng an toàn của Shorts
  c.restore();
}
// cho poster.js và sheets.js
export { crumbAt, crumbTip, twigWorld, twigCam, TITLE, HOOK, CY, CR, SIS };
