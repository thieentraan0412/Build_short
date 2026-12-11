// SHORT-020 · Is a Spider a Bug? Nope! — mọi khung hình là hàm thuần của t (chuẩn 11/2026b, _shared/QUALITY.md §8).
// Phim phát vòng lặp: móc và kết là cùng một khung (Spindle thả mình lộn ngược trước kính của Miss Loupe trên bàn của Albie).
// Tập A 46 s: logo 0,8 s lồng vào cú lao vào kính (titleSting), ô sticker "1 2 3" (stickerSlots), kính lớn có máy trôi và lia trong kính,
// câu cửa miệng có hành động ("BZZT!": trang bật, Spindle vọt lên như yo-yo), phụ đề có từ nhấn ở vùng an toàn (SAFE.subY).
// Nhân vật v2, mặt luôn vui. Spindle ra mắt ở tập này (rig _shared/characters/cast/spindle.js: 8 chân, 8 mắt, không nanh, không lông).
import { LOOK } from '/_shared/characters/look.js';
LOOK.v = 2;            // phong cách nhân vật v2
LOOK.cheer = true;     // mặt nhân vật luôn vui tươi (QUALITY.md §5)
import { C, circle, ell, rrect, popText, subFont, clamp, lerp, seg, back, eo, TAU, ground, nope } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { makeTalk, blinkAt, ex, look, toScreen, loupe, ARM, badge, shadow, subtitle, LENS_UP, hookTitle, hookStack, stickerMatchCut, snapFlash, SAFE,
  titleSting, stickerSlots, flyBadge, albieAt, albiePageTip, rigPt } from '/_shared/episode.js';
import { W, GY, bigWord, qmark, ripple, countPop, room, pencilCup, eraser, CUP, silkThread, silkSticker, spiderFace, EYES8, inked } from './props.js';
import { LINES, CARDS, DUR, HIT, P, DOTCOUNT, PARTS, EYEPOP, BLINKS, ALBCOUNT, wordAt, spanEnd } from './timeline.js';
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
const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * 4 * u * (1 - u)];
const TT = t => (t > 45 ? t - DUR : t);                                           // giờ của móc kéo về trước điểm lặp (t âm = cuối phim)
// biểu cảm theo màu của câu (QUALITY.md §8.3): điệp khúc → excited · câu móc / khám phá → happy · giải thích / nói → explaining
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : 'explaining'; };
const B124 = 60 / 124;

/* ================= bố cục sân khấu (toạ độ cảnh): bàn của Albie ================= */
const LW = { x: 775, r: 92 }, AB = { x: 405, k: 118 }, DOT = { x: 528, k: 50, up: 36 }, SPX = 612, SPK = 88;
const lensY = r => GY - LENS_UP * r;

/* ---------- nhân vật ---------- */
function spindleAt(c, x, y, k, o = {}) {
  return drawChar(c, BY.spindle, { x, y, k, yaw: o.yaw ?? .25, lean: o.lean || 0, showFx: false, alpha: o.alpha ?? 1,
    expr: o.E || ex(BY.spindle, 'happy'), pose: { lift: o.lift || 0, ...(o.legs ? { legs: o.legs } : {}) } });
}
// treo lộn ngược trên sợi tơ: (x, y) = hàng bàn chân (trên cùng), thân rủ xuống; sợi tơ từ trên khung xuống bụng (vẽ trước: đi sau thân)
function spindleHang(c, x, y, k, t, o = {}) {
  const yaw = o.yaw ?? 0, ab = rigPt(x, y, k, yaw, Math.PI, [0, -.98, -.62]);
  silkThread(c, ab[0], y - 2600, ab[0], ab[1], t, { glint: o.glint });
  return spindleAt(c, x, y, k, { ...o, yaw, lean: Math.PI });
}
// treo thẳng người (đầu trên): sợi tơ từ trên xuống đỉnh bụng
function spindleDangle(c, x, y, k, t, o = {}) {
  const yaw = o.yaw ?? .2, top = rigPt(x, y, k, yaw, o.lean || 0, [0, -1.5, -.62]);
  silkThread(c, top[0] + (o.dx || 0), top[1] - 2600, top[0], top[1], t, { glint: o.glint });
  return spindleAt(c, x, y, k, { ...o, yaw });
}
function dotAt(c, x, y, k, o = {}) {
  return drawChar(c, BY.dot, { x, y, k, yaw: o.yaw ?? .45, showFx: false, expr: o.E || ex(BY.dot, 'happy'), pose: { lift: o.lift || 0, legsUp: o.legsUp || null } });
}
function rolloPeek(c, t, k = 40) {                                                // Mr. Rollo nấp sau hũ bút (trứng phục sinh)
  const u = Math.max(...HIT.rollo.map(([a, b]) => BAND(t, a, b, .3)));
  // trên bậu cửa sổ (trong nhà): ló ra sau cuốn sách nhỏ dựng ở đầu bậu
  if (u > .01) drawChar(c, BY.rollo, { x: 532 - 74 * u, y: SILL, k, yaw: -1.0, showFx: false, expr: ex(BY.rollo, u > .5 ? 'wink' : 'happy', { look: [-.5, .2], blink: blinkAt(t, .6) }), pose: { showBall: false } });
  inked(c, cc => cc.roundRect(522, SILL - 74, 40, 76, 6), C.tang, 5); inked(c, cc => cc.roundRect(530, SILL - 66, 24, 10, 4), C.lemon, 3);
}
const SILL = 962;                                                                // mặt bậu cửa sổ (props.js WIN: y + h + 22)
// tám chân xoè rộng để đếm (toạ độ rig, đứng trên bàn): trái 0–3 (trước → sau), phải 4–7; COUNT_ORDER: từ trái sang phải trên hình
const SPREAD = [[-.72, 0, 1.0], [-1.22, 0, .42], [-1.66, 0, -.3], [-2.0, 0, -.95], [.72, 0, 1.0], [1.22, 0, .42], [1.66, 0, -.3], [2.0, 0, -.95]];
const COUNT_ORDER = [3, 2, 1, 0, 4, 5, 6, 7];
// lộn ngược trên sợi tơ: tám chân xoè quanh mặt (toạ độ rig trước khi lật; y âm = phía dưới trên hình)
const HANG = [[-1.15, -2.05, .9], [-1.65, -1.55, .3], [-1.85, -.95, -.3], [-1.5, -.35, -.9], [1.15, -2.05, .9], [1.65, -1.55, .3], [1.85, -.95, -.3], [1.5, -.35, -.9]];
const wave8 = (t, a = 1, ph = 0) => SPREAD.map(([x, y, z], i) => [x * 1.05, y - a * (.35 + .25 * Math.sin(t * 9 + i * .8 + ph)), z]);   // tám chân vẫy
const DEF8 = [[-1.0, 0, 1.05], [-1.42, 0, .38], [-1.42, 0, -.42], [-1.05, 0, -1.15], [1.0, 0, 1.05], [1.42, 0, .38], [1.42, 0, -.42], [1.05, 0, -1.15]];
const dance8 = (t, a = 1) => DEF8.map(([x, y, z], i) => [x * .9, y - a * Math.max(0, Math.sin(t * 8 + i * 1.6)) * .55, z]);   // nhảy trên sân khấu: chân gọn, nhấc lần lượt

/* ================= SÂN KHẤU: bàn của Albie ================= */
const HOOKCAM = K([[-1.2, [618, 1076, 1.56]], [0, [618, 1072, 1.6]], [1.0, [616, 1070, 1.64]], [1.75, [612, 1074, 1.7]], [2.4, [616, 1070, 1.72]], [3.2, [622, 1066, 1.78]]]);
const sc = (z, cx) => [cx, +(GY - 365 / z).toFixed(1), z];              // máy sân khấu: mặt bàn ở y ≈ 1325 trên khung, mặt nhân vật trên tấm phụ đề
function stageCam(t) {
  let cam;
  if (t < 3.2 || t >= 45.0) { const [cx, cy, z] = HOOKCAM(TT(t)); cam = { cx, cy, z }; }
  else if (t < 21.5) {                                                          // điệp khúc 1: kính thu về, cả nhóm nhảy, máy đẩy nhẹ
    const u = ei(seg(t, HIT.back[0], HIT.back[1])), L0 = lensCamAt(LW.x, lensY(LW.r), 3.4);
    const A = K([[HIT.back[1], sc(1.66, 612)], [19.6, sc(1.74, 614)], [20.9, sc(1.8, 618)], [HIT.lensUp, sc(1.8, 618)], [P.eyes, sc(2.3, 740)]])(t), B0 = sc(1.66, 612);
    cam = t < HIT.back[1] ? { cx: lerp(L0.cx, B0[0], u), cy: lerp(L0.cy, B0[1], u), z: lerp(3.4, B0[2], u) } : { cx: A[0], cy: A[1], z: A[2] };
  } else {                                                                      // gag → điệp khúc 2 → CTA → về khung đầu
    const A = K([[HIT.flip[1], sc(1.8, 620)], [HIT.weave[1], sc(2.05, 618)], [HIT.sneak[1], sc(1.9, 580)], [HIT.gulp + .2, sc(1.95, 590)],
      [HIT.spit + .1, sc(1.8, 590)], [HIT.splat + .15, sc(2.05, 690)], [35.4, sc(1.9, 650)], [37.2, sc(1.86, 652)], [37.7, sc(2.05, 712)],
      [38.55, sc(1.8, 640)], [HIT.swing[0], sc(1.66, 614)], [P.ch2, sc(1.68, 612)], [42.8, sc(1.76, 614)], [44.0, sc(2.0, 630)], [44.9, sc(1.9, 622)], [45.0, [618, 1076, 1.56]]])(t);
    cam = { cx: A[0], cy: A[1], z: A[2] };
  }
  const sh = decay(t, [HIT.startle[0], HIT.splat], 9) + .5 * decay(t, [HIT.spit], 12);
  return { cx: cam.cx + 6 * Math.sin(t * 47) * sh, cy: cam.cy + 5 * Math.sin(t * 39) * sh, z: cam.z };
}
// lúc kính thu về / bung ra: máy đặt sao cho kính của Miss Loupe nằm đúng chỗ kính lớn (540, 700)
const lensCamAt = (lx, ly, z) => ({ cx: lx, cy: ly + 260 / z, z });

// Miss Loupe trên sân khấu
function loupeStage(t) {
  const tt = TT(t), talk = talkAt(t), sx = singExpr(t);
  let x = LW.x, rot = -.08 + .03 * Math.sin(tt * 1.7), pose = ARM.peer, name = 'happy', lookD = [-.4, .1], hop = 0;
  if (t < 3.2 || t >= 45.0) {                                                   // móc: giật mình nhảy lùi (vẫn cười), rồi nhìn Spindle tò mò
    const st = Math.sin(Math.PI * seg(tt, HIT.startle[0], HIT.startle[1]));
    hop = .45 * st; x = LW.x + 34 * st; rot += -.22 * st;
    pose = st > .2 ? ARM.up : tt > HIT.puzzle[0] ? ARM.shrug : ARM.peer;
    name = st > .2 ? 'surprised' : tt > HIT.puzzle[0] ? 'curious' : 'happy';
    lookD = tt < 0 ? [-.5, -.7] : [-.85, -.15];
  } else if (t < P.eyes) {                                                        // điệp khúc 1: nhún theo phách
    const ph = (t - P.ch1) * 124 / 60, dance = t > P.ch1 - .1 && t < spanEnd('L06') + .2;
    hop = dance ? .14 * Math.abs(Math.sin(ph * Math.PI)) : 0; rot += dance ? .08 * Math.sin(ph * Math.PI) : 0;
    pose = dance ? (Math.floor(ph) % 2 ? ARM.wave : ARM.up) : ARM.peer; name = sx || (dance ? 'laugh' : 'happy'); lookD = [-.5, 0];
  } else {                                                                      // gag → điệp khúc 2 → CTA
    const sp = BAND(t, HIT.splat, HIT.peel[1], .12), nopeT = line('L11').t;
    rot += .2 * Math.sin((t - HIT.splat) * 22) * decay(t, [HIT.splat], 5) + (t > nopeT && t < nopeT + .9 ? .2 * Math.sin((t - nopeT) * 18) : 0);
    const ch2 = t >= line('L12').t && t < spanEnd('L12'), ph = (t - line('L12').t) * 124 / 60;
    if (ch2) { hop = .14 * Math.abs(Math.sin(ph * Math.PI)); rot += .08 * Math.sin(ph * Math.PI); }
    pose = sp > .3 ? (t > HIT.peel[0] ? ARM.point : ARM.shrug) : ch2 ? (Math.floor(ph) % 2 ? ARM.wave : ARM.up) : t > line('L13').t - .2 && t < 45.1 ? ARM.point : ARM.peer;
    name = sx || (sp > .3 ? (t < HIT.splat + .4 ? 'surprised' : 'laugh') : t > HIT.giggle && t < 39.0 ? 'laugh' : 'happy');
    lookD = t > HIT.gulp - .4 && t < HIT.splat ? [-.8, .1] : [-.55, .1];
  }
  const ly = lensY(LW.r) - hop * LW.r;
  return { x, y: ly, r: LW.r, rot, pose, E: ex(BY.loupe, name, { talk, look: lookD, blink: talk ? 0 : blinkAt(t) }) };
}
// Albie trên sân khấu
function albieStage(t) {
  const tt = TT(t), talk = talkAt(t, 'albie');
  let x = AB.x, hop = 0, tilt = 0, tabs = 0, name = 'happy', lookD = [.6, -.1], page = null, mouth;
  if (t < 3.2 || t >= 45.0) {
    const pz = BAND(tt, HIT.puzzle[0], 3.1, .15); name = tt > HIT.startle[0] && tt < 1.2 ? 'surprised' : pz > .3 ? 'curious' : 'happy';
    tilt = .05 * pz; lookD = [.8, -.25];
  } else if (t < P.eyes) {
    const ph = (t - P.ch1) * 124 / 60, dance = t > P.ch1 - .1 && t < spanEnd('L06') + .2;
    hop = dance ? .16 * Math.abs(Math.sin(ph * Math.PI + .5)) : 0; tilt = dance ? .1 * Math.sin(ph * Math.PI) : 0; tabs = dance ? .6 : 0; name = dance ? 'laugh' : 'happy';
  } else {
    // gag: chìa trang ra (Spindle dán sticker) → há miệng, đớp, nhai, "PTOO!" nhổ ra → cười
    const offer = BAND(t, HIT.sneak[0], HIT.gulp, .15), open = ss(seg(t, HIT.gulp - .35, HIT.gulp - .1)) * (1 - seg(t, HIT.gulp, HIT.gulp + .07));
    const chew = BAND(t, HIT.chew[0], HIT.chew[1], .08), spit = BAND(t, HIT.spit - .12, HIT.spit + .3, .06);
    if (offer > .2) page = [.75, -1.25, .05];
    hop = .3 * Math.sin(Math.PI * seg(t, HIT.gulp, HIT.gulp + .3)) + .06 * chew * Math.abs(Math.sin(t * 22)) + .2 * spit;
    tilt = -.06 * open + .1 * spit * Math.sin(t * 30) + .03 * chew * Math.sin(t * 18);
    tabs = Math.max(open, spit, .5 * chew);
    name = spit > .3 ? 'excited' : open > .3 ? 'surprised' : chew > .3 ? 'curious' : t > HIT.giggle - .2 && t < 39.2 ? 'laugh' : 'happy';
    mouth = open > .3 || spit > .4 ? 'shout' : chew > .3 ? 'smile' : undefined;
    const ch2 = t >= line('L12').t && t < spanEnd('L12'), ph = (t - line('L12').t) * 124 / 60;
    if (ch2) { hop += .16 * Math.abs(Math.sin(ph * Math.PI + .5)); tilt += .1 * Math.sin(ph * Math.PI); tabs = .6; name = 'excited'; }
    // về khung đầu
    lookD = t > HIT.sneak[0] && t < HIT.spit ? [.7, .3] : [.75, -.1];
  }
  const E = ex(BY.albie, name, { talk: mouth ? 0 : talk, look: lookD, blink: talk ? 0 : blinkAt(t, .4), mouth });
  return { x, hop, tilt, tabs, page, E };
}
// Dot trên sân khấu: ló ra sau lưng Albie ở móc; nhảy theo điệp khúc; về chỗ nấp khi Spindle kéo tơ lên (vòng lặp)
function dotStage(t) {
  const tt = TT(t);
  let x = DOT.x, lift = 0, legsUp = null, name = 'happy', lookD = [.6, -.3], hide = 0;
  if (t < 3.2 || t >= 45.0) { hide = 1 - W01(tt, HIT.dotPeek[0], HIT.dotPeek[1]); if (t >= 45.0) hide = W01(t, 45.0, 45.45); lift = .3 * Math.sin(Math.PI * seg(tt, HIT.dotPeek[0], HIT.dotPeek[1] + .15)); name = 'curious'; lookD = [.8, -.5]; }
  else {
    const chA = t > P.ch1 - .1 && t < spanEnd('L06') + .2, chB = t >= line('L12').t && t < spanEnd('L12');
    const ph = (t - (chA ? P.ch1 : line('L12').t)) * 124 / 60;
    if (chA || chB) { lift = .16 * Math.abs(Math.sin(ph * Math.PI + 1)); name = 'excited'; legsUp = Math.floor(ph) % 2 ? [0, 0, 0, [.45, -.95, .8], 0, 0] : [[-.45, -.95, .8], 0, 0, 0, 0, 0]; }
    if (t > HIT.giggle - .1 && t < 39.0) { name = 'laugh'; lift = .06 * Math.abs(Math.sin(t * 16)); }
    if (t > line('L13').t && t < 45.0) { name = 'curious'; lookD = [.7, -.2]; }
  }
  x = lerp(x, AB.x + 30, hide);
  return { x, lift, legsUp, hide, E: ex(BY.dot, name, { talk: talkAt(t, 'dot'), look: lookD, blink: blinkAt(t, .2) }) };
}
// Spindle trên sân khấu
function spindleStage(t) {
  const tt = TT(t), talk = talkAt(t, 'spindle');
  if (t < 3.2 || t >= 45.5) {                                                   // móc: lộn ngược trên sợi tơ, nảy như lò xo, xoay một vòng, chỉ chân về phía Albie
    let y = 1052 + (tt >= 0 ? 46 * Math.exp(-3.2 * tt) * Math.sin(13 * tt) : 0);
    if (tt < 0) { const u = seg(tt, HIT.dropBack[0] - DUR, 0); y = lerp(300, 1052, u * u); }
    const tw = seg(tt, HIT.twirl[0], HIT.twirl[1]), yaw = TAU * ss(tw) + .1 * Math.sin(tt * 2);
    const pt = BAND(tt, HIT.twirl[1] - .05, 3.2, .15), legs = HANG.map((v, i) => i === 4 && pt > .2 ? [2.0, -1.4, .6] : [v[0] + .06 * Math.sin(tt * 5 + i), v[1] + .08 * Math.sin(tt * 4 + i * 1.3), v[2]]);
    const name = talk ? 'happy' : tt < 0 ? 'excited' : pt > .2 ? 'excited' : 'happy';
    return { mode: 'hang', x: SPX, y, yaw, legs, E: ex(BY.spindle, name, { talk, look: pt > .2 ? [.8, -.3] : [.8, .25], blink: talk ? 0 : blinkAt(t, .3) }) };
  }
  if (t < P.eyes) {                                                             // điệp khúc 1: đứng trên bàn, nhún, vẫy chân
    const ph = (t - P.ch1) * 124 / 60, dance = t > P.ch1 - .1 && t < spanEnd('L06') + .2;
    return { mode: 'stand', x: SPX, y: GY, yaw: .15, lift: dance ? .12 * Math.abs(Math.sin(ph * Math.PI)) : 0, legs: dance ? dance8(t, .8) : null,
      E: ex(BY.spindle, dance ? 'laugh' : 'happy', { look: [.2, -.1], blink: blinkAt(t, .3) }) };
  }
  // gag: hạ xuống bàn → dệt sticker → rón rén sang Albie, dán → về chỗ → "Is it my turn yet?" → cười → đu tơ → điệp khúc → vẫy tám chân (CTA) → kéo tơ vọt lên
  const land = W01(t, HIT.flip[1] - .2, HIT.flip[1] + .2);
  let x = SPX, y = lerp(GY - 300, GY, land), yaw = .2, lift = 0, legs = null, name = 'happy', lookD = [.4, -.2], mode = land < 1 ? 'dangle' : 'stand';
  const weave = BAND(t, HIT.weave[0], HIT.weave[1] + .1, .15);
  if (weave > 0 || (t > HIT.sneak[0] && t < HIT.sneak[1])) { legs = [[-.62, -2.05, .9], 0, 0, 0, [.62, -2.05, .9], 0, 0, 0].map((v, i) => v ? [v[0] + .1 * Math.sin(t * 16 + i) * weave, v[1] + .08 * Math.sin(t * 13 + i) * weave, v[2]] : 0); name = 'excited'; lookD = [0, -.7]; }
  const sn = seg(t, HIT.sneak[0], HIT.sneak[1]), back_ = seg(t, HIT.spit + .2, HIT.spit + .75);
  x = lerp(lerp(SPX, 575, ss(sn)), SPX, ss(back_)); if (sn > 0 && sn < 1) { lift = .12 * Math.abs(Math.sin(sn * Math.PI * 4)); yaw = -.9; name = 'wink'; }
  if (t > HIT.sneak[1] && t < HIT.spit + .2) { yaw = -.7; name = t > HIT.gulp ? 'surprised' : 'happy'; lookD = [-.7, -.3]; }
  if (talk || (t > line('L10').t - .2 && t < line('L10').t + line('L10').dur + .3)) { name = 'happy'; yaw = .1; lookD = [.3, -.2]; legs = [0, 0, 0, [-.6, -1.2, .9], 0, 0, 0, [.6, -1.2, .9]]; }
  if (t > HIT.peel[1] + .3 && t < HIT.swing[0]) legs = [[-.62, -2.05, .9], 0, 0, 0, [.62, -2.05, .9], 0, 0, 0];
  if (t > HIT.giggle - .1 && t < HIT.swing[0]) { name = 'laugh'; lift = .05 * Math.abs(Math.sin(t * 15)); }
  const sw = seg(t, HIT.swing[0], HIT.swing[1]);
  if (sw > 0 && sw < 1) { mode = 'swing'; name = 'excited'; }
  const ch2 = t >= line('L12').t && t < spanEnd('L12'), ph = (t - line('L12').t) * 124 / 60;
  if (ch2) { lift = .12 * Math.abs(Math.sin(ph * Math.PI)); legs = dance8(t, .8); name = 'laugh'; }
  const cta = BAND(t, line('L13').t - .1, 45.15, .15);
  if (cta > .1) { yaw = 0; legs = wave8(t * 1.2, .9 * cta); name = 'excited'; lookD = [0, 0]; }
  if (t >= HIT.zipUp[0]) { mode = 'dangle'; y = GY - 1500 * ei(seg(t, HIT.zipUp[0], HIT.zipUp[1])); name = 'excited'; }
  return { mode, x, y, yaw, lift, legs, sw, E: ex(BY.spindle, name, { talk, look: lookD, blink: talk ? 0 : blinkAt(t, .3) }) };
}
function drawSpindleStage(c, t, s) {
  if (s.mode === 'hang') return spindleHang(c, s.x, s.y, SPK, t, { yaw: s.yaw, legs: s.legs, E: s.E });
  if (s.mode === 'dangle') return spindleDangle(c, s.x, s.y, SPK, t, { yaw: s.yaw, legs: s.legs, E: s.E });
  if (s.mode === 'swing') {                                                     // đu tơ: con lắc treo từ (SPX, GY − 520), vòng ra trái rồi về
    const a = -.55 * Math.sin(Math.PI * s.sw) * (1 - .3 * s.sw), px = SPX, py = GY - 560, R = 520 - 80 * Math.sin(Math.PI * s.sw);
    const bx = px + Math.sin(a) * R, by = py + Math.cos(a) * R;
    silkThread(c, px, py - 2400, px, py, t, { glint: false }); silkThread(c, px, py, bx, by - SPK * 1.5, t);
    return spindleAt(c, bx, by, SPK, { yaw: .3, lean: a * .6, legs: wave8(t, .5), E: s.E });
  }
  shadow(c, s.x + 6, GY + 4, 92, .16);
  return spindleAt(c, s.x, s.y, SPK, { yaw: s.yaw, lift: s.lift, legs: s.legs, E: s.E });
}
const HOOK = hookStack([{ text: 'A SPIDER', px: 172, fill: C.lemon, shadow: C.ink, t0: HIT.words[0] }, { text: 'A BUG?!', px: 230, fill: C.cream, shadow: C.berryD, t0: HIT.words[1] }], 'mid');
// sticker bằng tơ trên sân khấu: dệt giữa hai chân trước → mang sang Albie → dán lên trang → bị đớp → nhổ ra bay lên kính → bóc ra, rơi xuống
function stageSticker(c, t, S, A, L) {
  if (t < HIT.weave[0] || t > HIT.swing[0] + .3) return;
  const wv = ss(seg(t, HIT.weave[0] + .1, HIT.weave[1]));
  const over = [S.x, GY - 2.25 * SPK + 6 * Math.sin(t * 5)];                                  // trên đầu Spindle, hai chân trước giơ lên đỡ
  const tip = rigPt(A.x, GY - (A.hop || 0) * AB.k, AB.k, .32, 0, albiePageTip([.75, -1.25, .05])), mouth = rigPt(A.x, GY, AB.k, .32, 0, [.05, -1.0, .4]);
  let p = over, r = 62, rot = .08, s = 1;
  if (t >= HIT.sneak[1] - .1 && t < HIT.spit) {                                               // dán lên trang của Albie → bị đớp
    const u = ss(seg(t, HIT.sneak[1] - .1, HIT.sneak[1] + .1)); p = [lerp(over[0], tip[0] + 20, u), lerp(over[1], tip[1] - 30, u)];
    if (t >= HIT.gulp - .3) { const v = ss(seg(t, HIT.gulp - .3, HIT.gulp)); p = [lerp(tip[0] + 20, mouth[0], v), lerp(tip[1] - 30, mouth[1], v)]; s = 1 - .75 * v; if (t >= HIT.gulp) return; }
  } else if (t >= HIT.spit) {                                                                  // nhổ ra → bay lên kính → dính → bóc ra, rơi xuống tay Spindle
    const u = seg(t, HIT.flyLens[0], HIT.flyLens[1]), lens = [L.x + 2, L.y + 4];
    p = arcP(mouth, lens, ei(u), 160); s = lerp(.35, 1.4, u); rot = 6 * u;
    if (t >= HIT.splat) { p = lens; s = 1.4 + .1 * decay(t, [HIT.splat], 8); rot = .12; }
    if (t >= HIT.peel[0]) { const v = seg(t, HIT.peel[0], HIT.peel[1] + .6); p = arcP(lens, over, ss(v), -40); s = lerp(1.4, 1, v); rot = .12 + 1.2 * v; }
    if (t >= HIT.peel[1] + .6) { p = over; s = 1; rot = .1; }
  }
  silkSticker(c, p[0], p[1], r * s, t, { weave: wv, rot, glow: t > HIT.weave[1] - .1 && t < HIT.sneak[0] + .2 ? 1 : 0, wiggle: t > HIT.splat && t < HIT.peel[0] ? .6 : 0 });
}
function sStage(c, t, o = {}) {
  const cam = stageCam(t), L = loupeStage(t), A = albieStage(t), D = dotStage(t), S = spindleStage(t);
  look(c, cam, () => {
    room(c, t);
    rolloPeek(c, t); pencilCup(c, t);
    // Dot đứng sau Albie khi nấp (vẽ trước Albie)
    const dy = DOT.up * (1 - D.hide);
    const drawDot = () => { dotAt(c, D.x, GY - dy, DOT.k, { E: D.E, lift: D.lift, legsUp: D.legsUp, yaw: .5 }); };
    eraser(c, DOT.x, GY);
    if (D.hide > .5) drawDot();
    shadow(c, A.x + 14, GY + 4, 92, .16); albieAt(c, A.x, GY, AB.k, { E: A.E, hop: A.hop, tilt: A.tilt, tabsUp: A.tabs, page: A.page });
    shadow(c, L.x + 8, GY + 4, 80, .16);
    loupe(c, L.x, L.y, L.r, { E: L.E, rot: L.rot, pose: L.pose, inside: o.inside ? cc => o.inside(cc, L) : null });
    drawSpindleStage(c, t, S);
    if (D.hide <= .5) drawDot();                                                // Dot trên cục tẩy, trước Spindle
    stageSticker(c, t, S, A, L);
    // móc: dấu hỏi trên Albie và Miss Loupe
    const qa = t < 4 ? BAND(TT(t), HIT.puzzle[0], 3.1, .15) : 0;
    if (qa > 0) { qmark(c, L.x - 10, L.y - 140 - 6 * Math.sin(t * 9), .9, qa); qmark(c, A.x + 10, GY - 2.4 * AB.k - 6 * Math.sin(t * 9 + 1), .9, qa); }
    // gag: dấu X "Nope!" cạnh kính, ripple khi sticker dính lên kính
    const nt = line('L11').t + .05; if (t > nt && t < nt + 1.0) nope(c, L.x + 120, L.y - 70, 34, seg(t, nt, nt + .3) * (1 - seg(t, nt + .75, nt + 1.0)));
    if (t > HIT.splat && t < HIT.splat + .6) ripple(c, L.x, L.y, 60, seg(t, HIT.splat, HIT.splat + .6), C.lemon);
    if (t > HIT.spit && t < HIT.spit + .5) { const p = seg(t, HIT.spit, HIT.spit + .5); for (let k = 0; k < 6; k++) { const a = -1.2 + k * .5; circle(c, A.x + 30 + Math.cos(a) * 90 * p, GY - 150 + Math.sin(a) * 70 * p, 7 * (1 - p), C.white); } }
  });
  if (!o.noTitle && t < 3.2) hookTitle(c, HOOK.lines, t, { gone: W01(t, HIT.titleOut[0], HIT.titleOut[1]), cy: HOOK.cy, wob: decay(t, [HIT.startle[0]], 5) * .05 * Math.sin(t * 16) });
  // chữ to của gag (toạ độ khung)
  bigWord(c, 'PTOO!', 330, 760, 120, C.mint, t, HIT.spit, HIT.spit + .9, { rot: -.12, read: false });     // từ tượng thanh đi cùng tiếng động: hình, không phải chữ để đọc
  bigWord(c, 'Gulp!', 330, 760, 104, C.lemon, t, HIT.gulp, HIT.gulp + .55, { rot: .08, read: false });
  return { cam, L, A, S };
}

/* ================= KÍNH LỚN (bí mật 1, 2: bàn; bí mật 3: cận mặt Spindle) ================= */
const lensBig = t => ({ x: 540 + 10 * Math.sin(t * 1.3), y: 700 + 8 * Math.sin(t * 1.7), r: 330 + 5 * Math.sin(t * 2.1) });   // mặt Miss Loupe trên tấm phụ đề
const lensCam = t => ({ cx: 560 + 8 * Math.sin(t * .4), cy: 1080 + 6 * Math.sin(t * .5), z: 1.3 });
const LX = { dot: 505, sp: 650 };                                                // bí mật 1: Dot bên trái, Spindle giữa bàn
// điểm bàn chân i của Spindle (toạ độ cảnh) khi đứng xoè chân để đếm
const SPYAW = 0;
const footPt = (i, k = SPK) => rigPt(LX.sp, GY, k, SPYAW, 0, SPREAD[i]);
// Dot nhảy dọc tám chân: vị trí theo các mốc đếm
function dotCountPos(t) {
  const L3 = line('L03'), start = [LX.dot, GY];
  const pts = COUNT_ORDER.map(i => { const f = footPt(i); return [f[0], GY + 6]; });
  if (t < DOTCOUNT[0] - .3) { const u = seg(t, L3.t - .55, DOTCOUNT[0] - .3); return { p: arcP(start, pts[0], ss(u), 60 * Math.sin(Math.PI * u) > 0 ? 50 : 0), k: -1 }; }
  for (let i = 0; i < 8; i++) {
    const t0 = DOTCOUNT[i] - .28, t1 = DOTCOUNT[i];
    if (t < t1) { const a = i ? pts[i - 1] : pts[0], u = seg(t, t0, t1); return { p: arcP(a, pts[i], ss(u), i ? 40 : 0), k: i - 1 }; }
    if (i === 7 || t < DOTCOUNT[i + 1] - .28) return { p: pts[i], k: i };
  }
  return { p: pts[7], k: 7 };
}
// Dot sau khi đếm: nhảy về bên trái (để so 6 chân và 8 chân)
function dotLensPos(t) {
  if (t < DOTCOUNT[7] + .5) return dotCountPos(t).p;
  const u = seg(t, DOTCOUNT[7] + .5, DOTCOUNT[7] + 1.0), a = dotCountPos(DOTCOUNT[7] + .5).p;
  return arcP(a, [LX.dot, GY], ss(u), 70);
}
const LEGFOCUS = K([[3.8, [630, 1300, 1.55]], [line('L03').t, [590, 1320, 1.8]], [DOTCOUNT[2], [560, 1325, 2.0]], [DOTCOUNT[4], [650, 1325, 2.0]], [DOTCOUNT[7], [720, 1325, 2.0]],
  [DOTCOUNT[7] + .8, [620, 1305, 1.65]], [HIT.sixUp - .1, [565, 1310, 1.7]], [HIT.eightUp - .2, [640, 1300, 1.7]], [HIT.snap1, [640, 1300, 1.7]],
  // bí mật 2: hai bạn cạnh nhau (Dot quay sang phải, Spindle quay sang trái)
  [HIT.stamp1, [600, 1310, 1.75]], [PARTS[0] - .2, [550, 1320, 2.05]], [PARTS[2] + .5, [565, 1320, 2.05]], [PARTS[3] - .2, [640, 1310, 1.95]], [HIT.snap2, [630, 1310, 1.9]]]);
const DOTPARTS = [[0, -.55, .78], [0, -.62, .42], [0, -.7, -.25]];               // đầu · tấm ngực · vòm cánh (toạ độ rig của Dot)
const SPPARTS = [[0, -.8, .34], [0, -.98, -.62]];                                // đầu-ngực · bụng (toạ độ rig của Spindle)
const PART_COL = ['#FFE34D', '#7BF0D0', '#7EDCFF'];
const ring = (c, x, y, r, col) => { c.save(); c.lineWidth = Math.max(3, r * .22); c.strokeStyle = 'rgba(30,27,58,.55)'; c.beginPath(); c.arc(x, y, r + 2, 0, TAU); c.stroke(); c.strokeStyle = col; c.lineWidth = Math.max(2, r * .16); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.restore(); };
function legsWorld(c, t) {
  room(c, t);
  const body = t >= HIT.stamp1 - .3, cnt = dotCountPos(t);
  // Spindle: đứng xoè tám chân giữa bàn (bí mật 1) → quay sang trái, đứng cạnh Dot (bí mật 2)
  const sixT = HIT.sixUp, eightT = HIT.eightUp;
  const wave = BAND(t, eightT - .05, eightT + 1.6, .2);
  const spE = ex(BY.spindle, t > DOTCOUNT[7] && t < DOTCOUNT[7] + 1 ? 'laugh' : wave > .3 ? 'excited' : 'happy', { look: body ? [-.6, 0] : [-.5, .3], blink: blinkAt(t, .3) });
  shadow(c, LX.sp + 4, GY + 4, 150, .14);
  if (!body) spindleAt(c, LX.sp, GY, SPK, { yaw: SPYAW, legs: wave > .05 ? wave8(t, .8 * wave).map((v, i) => [lerp(SPREAD[i][0], v[0], wave), lerp(0, v[1], wave), SPREAD[i][2]]) : SPREAD, E: spE, lift: .08 * wave });
  else spindleAt(c, 705, GY, SPK, { yaw: -1.15, E: spE });
  // chân đã đếm sáng lên
  if (!body) COUNT_ORDER.forEach((li, i) => {
    const h = DOTCOUNT[i]; if (t < h) return; const f = footPt(li), g = Math.exp(-(t - h) * 1.2);
    circle(c, f[0], f[1] - 6, 18 + 6 * g, `rgba(255,227,77,${.25 + .4 * g})`);
  });
  // Dot: nhảy dọc các chân (đếm), giơ sáu chân (6), rồi đứng cạnh Spindle (phần thân)
  const six = BAND(t, sixT - .05, sixT + 1.4, .2);
  const dp = body ? [500, GY] : dotLensPos(t), dk = body ? 56 : 40;
  const dL = !body && t > DOTCOUNT[0] - .3 && t < DOTCOUNT[7] + .2 ? .25 * Math.sin(Math.PI * clamp((t - (DOTCOUNT[Math.max(0, cnt.k)] ?? 0)) / .28)) : 0;
  shadow(c, dp[0] + 3, GY + 3, dk * .9, .14);
  dotAt(c, dp[0], dp[1], dk, { yaw: body ? 1.25 : .3, lift: dL + .1 * six, legsUp: six > .3 ? [[-.42, -.7, .7], [-.6, -.6, 0], [-.42, -.7, -.5], [.42, -.7, .7], [.6, -.6, 0], [.42, -.7, -.5]] : null,
    E: ex(BY.dot, talkAt(t, 'dot') ? 'excited' : six > .3 ? 'laugh' : 'happy', { talk: talkAt(t, 'dot'), look: body ? [.7, -.1] : [.5, -.3], blink: blinkAt(t, .2) }) });
  // bí mật 2: vòng sáng trên từng phần thân
  if (body) {
    DOTPARTS.forEach((pp, i) => { const h = PARTS[i]; if (t < h) return; const q = rigPt(500, GY, 56, 1.25, 0, pp); ring(c, q[0], q[1], 17 * back(seg(t, h, h + .25), 2), PART_COL[i]); });
    SPPARTS.forEach((pp, i) => { const h = PARTS[3 + i]; if (t < h) return; const q = rigPt(705, GY, SPK, -1.15, 0, pp); ring(c, q[0], q[1], 38 * back(seg(t, h, h + .25), 2), PART_COL[i]); });
  }
  rolloPeek(c, -10); pencilCup(c, t);
}
function lensWorldNums(c, t, Lz, P0, S) {                                         // số đếm (toạ độ khung, ngoài lớp phủ của kính để chữ rõ)
  const toLens = (wx, wy) => [Lz.x + (wx - P0[0]) * S, Lz.y + (wy - P0[1]) * S];
  const inLens = (q, m = 30) => Math.hypot(q[0] - Lz.x, q[1] - Lz.y) < Lz.r - m;
  if (t < HIT.stamp1 - .3) COUNT_ORDER.forEach((li, i) => {
    const h = DOTCOUNT[i]; if (t < h || t > HIT.sixUp - .2) return; const f = footPt(li), q = toLens(f[0], f[1] - 70 - 26 * (i % 2));
    if (inLens(q)) countPop(c, i + 1, q[0], q[1], t, h, { r: 30, fill: C.berry, t1: HIT.sixUp - .2 });
  });
  if (t > HIT.sixUp - .1 && t < HIT.snap1) { const dp = dotLensPos(t), q = toLens(dp[0], dp[1] - 110); if (inLens(q, 10)) countPop(c, 6, q[0], q[1], t, HIT.sixUp, { r: 44, fill: C.leaf }); }
  if (t > HIT.eightUp - .1 && t < HIT.snap1) { const q = toLens(LX.sp, GY - 290); if (inLens(q, 10)) countPop(c, 8, q[0], q[1], t, HIT.eightUp, { r: 44, fill: C.berry }); }
  if (t > PARTS[0] - .1 && t < HIT.snap2 + .1) {
    DOTPARTS.forEach((pp, i) => { const w = rigPt(500, GY, 56, 1.25, 0, pp), q = toLens(w[0] + 28 - 28 * i, w[1] - 80 - 30 * (i % 2)); if (inLens(q, 6)) countPop(c, i + 1, q[0], q[1], t, PARTS[i], { r: 26, fill: C.leafD }); });
    SPPARTS.forEach((pp, i) => { const w = rigPt(705, GY, SPK, -1.15, 0, pp), q = toLens(w[0], w[1] - 95); if (inLens(q, 6)) countPop(c, i + 1, q[0], q[1], t, PARTS[3 + i], { r: 30, fill: C.berry }); });
  }
}
function loupeLensE(t, surpriseAt) {
  const talk = talkAt(t), sx = singExpr(t);
  const name = sx || (surpriseAt && t > surpriseAt && t < surpriseAt + .7 ? 'surprised' : 'happy');
  return ex(BY.loupe, name, { talk, look: [.15, -.5], blink: talk ? 0 : blinkAt(t) });
}
function sLensLegs(c, t) {
  const L = lensBig(t), [px, py, S] = LEGFOCUS(t), P0 = [px + 4 * Math.sin(t * .6), py + 3 * Math.sin(t * .8)];
  look(c, lensCam(t), () => { room(c, t); });
  loupe(c, L.x, L.y, L.r, {
    E: loupeLensE(t), rot: -.05 + .04 * Math.sin(t * 1.1), pose: talkAt(t) ? ARM.point : ARM.peer, mag: S, pan: P0[0],
    inside: cc => { cc.translate(L.x, L.y); cc.scale(S, S); cc.translate(-P0[0], -P0[1]); legsWorld(cc, t); },
  });
  lensWorldNums(c, t, L, P0, S);
  bigWord(c, '8 LEGS!', 540, 392, 110, C.lemon, t, DOTCOUNT[7] + .4, DOTCOUNT[7] + 2.45, { rot: -.05 });
  bigWord(c, '6 vs 8', 540, 392, 110, C.cream, t, DOTCOUNT[7] + 2.5, HIT.snap1 + .15, { rot: .04 });
  bigWord(c, '3 vs 2', 540, 392, 110, C.cream, t, PARTS[3] - .9, HIT.stamp2 + .05, { rot: -.04 });
  return L;
}

/* ---------- bí mật 3: cận mặt Spindle, tám mắt, tám Miss Loupe ---------- */
const EYECAM = K([[P.eyes, [0, -40, 1.0]], [HIT.drop2[1], [0, 0, 1.0]], [22.0, [0, 10, 1.12]], [EYEPOP[0], [0, 30, 1.3]], [EYEPOP[7] + .5, [0, 26, 1.34]],
  [BLINKS[0], [-70, 30, 1.42]], [BLINKS[3], [70, 30, 1.42]], [BLINKS[4], [-60, 80, 1.46]], [BLINKS[7], [60, 80, 1.46]], [HIT.snap3, [0, 30, 1.34]]]);
function eyesInside(cc, t, L) {
  const [pxo, pyo, Z] = EYECAM(t), drop = ss(seg(t, HIT.drop2[0], HIT.drop2[1])), bounce = 30 * Math.exp(-4 * Math.max(0, t - HIT.drop2[1])) * Math.sin(12 * Math.max(0, t - HIT.drop2[1]));
  ground(cc, W.wall);
  for (let y = -40; y < 1960; y += 120) for (let x = (y / 120 & 1) * 60; x < 1100; x += 120) circle(cc, x, y, 12, W.wallS);
  const R = 220 * Z, fx = L.x - pxo * Z, fy = L.y + 40 * Z - pyo * Z + lerp(-700, 0, drop) + bounce;
  silkThread(cc, fx, fy - 2000, fx, fy - R * 1.6, t, { w: 6 });
  const bl = EYES8.map((_, i) => { const h = BLINKS[i]; return Math.sin(Math.PI * clamp((t - h) / .24)); });
  spiderFace(cc, fx, fy, R, t, { talk: 0, blink: bl, refl: (c2, ex_, ey_, er, i) => {
    const h = EYEPOP[i]; if (t < h) return; const s = back(seg(t, h, h + .25), 2.4);
    c2.fillStyle = '#3E3570'; c2.fillRect(ex_ - er, ey_ - er, er * 2, er * 2);
    const rr = er * .36 * s;
    loupe(c2, ex_ + er * .04, ey_ - er * .3, rr, { E: ex(BY.loupe, singExpr(t) || 'happy', { talk: talkAt(t), look: [-.1, .2], blink: blinkAt(t) }), rot: -.1 + .06 * Math.sin(t * 3 + i), pose: talkAt(t) ? ARM.up : ARM.peer });
  } });
  return [fx, fy, R];
}
function sLensEyes(c, t) {
  const L = lensBig(t), [pxo, , Z] = EYECAM(t);
  look(c, lensCam(t), () => { room(c, t); });
  let face = null;
  loupe(c, L.x, L.y, L.r, {
    E: loupeLensE(t, EYEPOP[0]), rot: -.05 + .05 * Math.sin(t * 1.2), pose: t > EYEPOP[0] && t < EYEPOP[7] + .8 ? ARM.up : ARM.peer, mag: +(Z * 3).toFixed(3), pan: pxo,
    inside: cc => { face = eyesInside(cc, t, L); },
  });
  bigWord(c, '8 EYES!', 540, 392, 116, C.lemon, t, EYEPOP[7] + .45, BLINKS[0] + 1.4, { rot: -.05 });
  return L;
}

/* ================= SỔ (bí mật xong → "BZZT! Not a bug!") ================= */
const PAGE = { x: 56, y: 190, w: 968, h: 760 }, P3 = [{ x: 228, y: 430, r: 118 }, { x: 540, y: 430, r: 118 }, { x: 852, y: 430, r: 118 }];
const LABELS = ['8 legs', '2 parts', '8 eyes'], AL = { x: 250, y: 1450, k: 240 };
function art1(cc) { cc.fillStyle = W.lav; cc.fillRect(-120, -120, 240, 240); spindleAt(cc, 0, 52, 44, { yaw: 0, legs: SPREAD, E: ex(BY.spindle, 'laugh') }); popText(cc, '8', 62, -36, 64, C.lemon, C.ink, -1, -1, { read: false, sh: 4 }); }
function art2(cc) { cc.fillStyle = C.mintL; cc.fillRect(-120, -120, 240, 240); spindleAt(cc, 4, 46, 56, { yaw: -1.15, E: ex(BY.spindle, 'happy') }); countPop(cc, 1, -30, -50, 1, 0, { r: 18, read: false }); countPop(cc, 2, 40, -66, 1, 0, { r: 18, read: false }); }
function art3(cc) { cc.fillStyle = C.skyL; cc.fillRect(-120, -120, 240, 240); spiderFace(cc, 0, 18, 58, 0, {}); }
const FILLS = [{ t: HIT.stamp1, fill: W.lav, draw: art1, r0: 100 }, { t: HIT.stamp2, fill: C.mintL, draw: art2, r0: 100 }, { t: HIT.stamp3, fill: C.skyL, draw: art3, r0: 100 }];
const SLOTS = [{ x: 380, y: 232, r: 52 }, { x: 540, y: 232, r: 52 }, { x: 700, y: 232, r: 52 }];
function sAlbum(c, t) {
  const bz = HIT.bzzt, shake = decay(t, [bz], 7), push = 1 + .04 * Math.sin(Math.PI * seg(t, bz - .05, bz + .6));
  c.save(); c.translate(540 + 8 * Math.sin(t * 60) * shake, 700); c.scale(push, push); c.translate(-540, -700);
  ground(c, W.wall); for (let y = 0; y < 1960; y += 110) for (let x = (y / 110 & 1) * 55; x < 1100; x += 110) circle(c, x, y, 9, W.wallS);
  rrect(c, -40, 1380, 1160, 600, 0, W.wood); rrect(c, -40, 1376, 1160, 12, 0, W.woodL);
  const flap = .05 * Math.sin((t - bz) * 30) * decay(t, [bz], 4);
  c.save(); c.translate(540, PAGE.y + PAGE.h); c.rotate(flap); c.translate(-540, -(PAGE.y + PAGE.h));
  rrect(c, PAGE.x + 12, PAGE.y + 18, PAGE.w, PAGE.h, 54, C.grape); rrect(c, PAGE.x, PAGE.y, PAGE.w, PAGE.h, 54, C.cream);
  P3.forEach((S, i) => {
    circle(c, S.x, S.y, S.r + 4, '#EBDDBC');
    const st = i === 2 ? HIT.stamp3 : HIT.zoomOut[1] - .3, p = t >= st ? back(seg(t, st, st + .22), 2.6) : 1;
    if (i === 2 && t < HIT.zoomOut[0]) return;
    badge(c, S.x, S.y, S.r, FILLS[i].fill, cc => { const k = S.r / 100; cc.scale(k, k); FILLS[i].draw(cc); }, [-.05, .04, -.03][i], t >= st ? lerp(1.18, 1, p) : 1);
    popText(c, LABELS[i], S.x, S.y + S.r + 70, 46, C.ink, null, t, st + .05, { step: .015, font: subFont });
  });
  c.restore();
  // Spindle thả xuống trang, đứng giữa (hy vọng); "BZZT!": trang bật, cô vọt lên theo sợi tơ như yo-yo rồi treo lủng lẳng, vẫn cười
  const land = ss(seg(t, HIT.hopIn[0], HIT.hopIn[1])), yo = seg(t, HIT.yoyo[0], HIT.yoyo[1]);
  let sy = lerp(-300, 900, land);
  if (t > HIT.bzzt) sy = 900 - 560 * Math.sin(Math.PI * Math.min(1, yo * 1.6)) * (yo < .62 ? 1 : 0) - (yo >= .62 ? lerp(0, 200, ss((yo - .62) / .38)) + 0 : 0);
  if (t > HIT.bzzt && yo >= .62) sy = 900 - 200 * ss((yo - .62) / .38);
  const counting = t > ALBCOUNT[0] - .3 && t < HIT.bzzt;
  const spE = ex(BY.spindle, t > HIT.bzzt ? (yo < .5 ? 'surprised' : 'laugh') : counting ? 'excited' : 'happy', { look: [-.6, .2], blink: blinkAt(t, .3) });
  if (t < HIT.bzzt) { if (land > .98) shadow(c, 700, 905, 90, .14); spindleDangle(c, 700, sy, 64, t, { yaw: -.2, E: spE, legs: counting ? SPREAD : null }); }
  else spindleDangle(c, 700, sy, 64, t, { yaw: -.2 + .4 * Math.sin(t * 6) * (1 - yo), E: spE, legs: wave8(t, .5) });
  // Albie: gõ trang theo chân Spindle, rồi "BZZT! Not a bug!" (trang bật, lắc người)
  const talk = talkAt(t, 'albie'), cnt = ALBCOUNT.reduce((s, h) => s + Math.sin(Math.PI * seg(t, h - .03, h + .17)), 0), bzz = BAND(t, bz - .05, bz + .7, .08);
  const E = ex(BY.albie, bzz > .3 ? 'excited' : counting ? 'curious' : t > bz + .7 ? 'laugh' : 'happy', { talk, look: [.7, -.5], blink: talk ? 0 : blinkAt(t, .4), mouth: bzz > .3 ? 'shout' : undefined });
  shadow(c, AL.x + 18, AL.y + 4, 220, .18);
  albieAt(c, AL.x, AL.y, AL.k, { E, hop: .05 * cnt + .25 * bzz * Math.abs(Math.sin(t * 25)), tilt: .08 * bzz * Math.sin(t * 40), tabsUp: Math.max(bzz, .4 * cnt), page: counting ? [.95 + .1 * cnt, -1.3 + .12 * cnt, -.25] : null });
  if (bzz > 0) { c.save(); c.strokeStyle = C.lemon; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha *= bzz;
    for (const [x0, y0, sd] of [[470, 1010, 1], [120, 1040, -1]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + 30 * sd, y0 - 40); c.lineTo(x0 + 10 * sd, y0 - 50); c.lineTo(x0 + 45 * sd, y0 - 95); c.stroke(); } c.restore(); }
  c.restore();
  bigWord(c, 'BZZT!', 640, 1130, 150, C.berry, t, bz, bz + 1.95, { rot: -.08 });
}

/* ---------- chuyển cảnh ---------- */
function matchCut(c, t) {
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: lensBig(HIT.zoomIn[0]), from: cc => sLensEyes(cc, HIT.zoomIn[0]), to: (cc, tt) => sAlbum(cc, tt),
    slot: P3[2], fill: C.skyL, draw: cc => { cc.scale(P3[2].r / 100, P3[2].r / 100); art3(cc); }, rim: C.berry });
}
function recallTitle(c, t) { hookTitle(c, HOOK.lines, -1, { gone: 1 - back(seg(t, HIT.recall, HIT.recall + .32), 2.4), cy: HOOK.cy }); }
function pageFlip(c, t) {
  const u = ss(seg(t, HIT.flip[0], HIT.flip[1])), w = 1080 * (1 - u);
  sStage(c, Math.max(t, HIT.flip[1]));
  c.save(); c.beginPath(); c.rect(0, 0, w, 1920); c.clip(); sAlbum(c, t); c.restore();
  c.fillStyle = 'rgba(30,27,58,.22)'; c.fillRect(w, 0, 34 * (1 - u), 1920);
  rrect(c, w - 60 * Math.sin(Math.PI * u), 0, 60 * Math.sin(Math.PI * u) + 2, 1920, 0, C.cream);
}
// kính của Miss Loupe trên sân khấu (toạ độ khung) lúc logo lao vào
const hookLensScreen = () => { const cam = stageCam(HIT.sting[0] - .01), L = loupeStage(HIT.sting[0] - .01), p = toScreen(cam, L.x, L.y); return { x: p[0], y: p[1], r: L.r * cam.z }; };
function flyToSlot(c, t) {
  const u1 = seg(t, HIT.fly1[0], HIT.fly1[1]); if (u1 > 0 && u1 < 1) { const L = lensBig(HIT.fly1[0]); flyBadge(c, u1, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[0], FILLS[0].fill, FILLS[0].draw, 100); }
  const u2 = seg(t, HIT.fly2[0], HIT.fly2[1]); if (u2 > 0 && u2 < 1) { const L = lensBig(HIT.fly2[0]); flyBadge(c, u2, { x: L.x, y: L.y, r: L.r * .8 }, SLOTS[1], FILLS[1].fill, FILLS[1].draw, 100); }
}
// kính lớn thu về sân khấu (bí mật 2 → điệp khúc): máy lùi ra từ chính kính của Miss Loupe; trong kính vẫn là cảnh hai bạn
const stageInsideLens = (cc, L) => { const S = 1.9; cc.translate(L.x, L.y); cc.scale(S, S); cc.translate(-630, -1310); legsWorld(cc, HIT.snap2); };
// điệp khúc 1: ô nảy theo từ khoá ("Eight legs" → ô 1, "two parts" → ô 2, "bug" → ô 3 còn "?")
function slotBounce(c, t) {
  const l = line('L06'); if (t < l.t || t > l.t + l.dur + .3) return;
  [[0, wordAt('L06', 0)], [1, wordAt('L06', 2)], [2, wordAt('L06', 6)]].forEach(([i, h]) => {
    const p = Math.sin(Math.PI * seg(t, h, h + .4)); if (p <= 0) return;
    const S = SLOTS[i]; c.save(); c.strokeStyle = C.lemon; c.lineWidth = 8; c.beginPath(); c.arc(S.x, S.y, S.r * (1.15 + .25 * p), 0, TAU); c.stroke(); c.restore();
    if (i === 2) qmark(c, S.x + 54, S.y - 40 - 20 * p, .7, p);
  });
}
// điệp khúc 2: ba sticker bật lên trên đầu cả nhóm theo từng từ khoá
function chorusBadges(c, t) {
  const l = line('L12'); if (t < l.t || t > line('L13').t + .2) return;
  [[0, wordAt('L12', 0), 300], [1, wordAt('L12', 2), 540], [2, wordAt('L12', 6), 780]].forEach(([i, h, x]) => {
    if (t < h) return;
    const p = back(seg(t, h, h + .35), 2.4), fade = 1 - ss(seg(t, line('L13').t - .1, line('L13').t + .2));
    c.save(); c.globalAlpha *= fade; badge(c, x, 420 + 8 * Math.sin(t * 4 + i), 92, FILLS[i].fill, cc => { cc.scale(.92, .92); FILLS[i].draw(cc); }, [-.06, .03, -.04][i], p); c.restore();
  });
}

export function drawFilm(c, t, o = {}) {                                       // o.noSub: ảnh bìa không có phụ đề
  t = clamp(t, 0, DUR - .001);
  c.save();
  if (t >= HIT.flip[1]) sStage(c, t);
  else if (t >= HIT.flip[0]) pageFlip(c, t);
  else if (t >= HIT.zoomOut[1]) sAlbum(c, t);
  else if (t >= HIT.zoomIn[0]) matchCut(c, t);
  else if (t >= P.eyes) { sLensEyes(c, t); if (t >= HIT.snap3 && t < HIT.snap3 + .35) snapFlash(c, t, HIT.snap3, lensBig(t)); }
  else if (t >= HIT.back[1]) sStage(c, t);
  else if (t >= HIT.back[0]) sStage(c, t, { inside: stageInsideLens });
  else if (t >= HIT.sting[0]) {
    sLensLegs(c, t);
    for (const s of [HIT.snap1, HIT.snap2]) if (t >= s && t < s + .35) snapFlash(c, t, s, lensBig(t));
    titleSting(c, t, { t0: HIT.sting[0], t1: HIT.sting[1], from: hookLensScreen() });
  }
  else sStage(c, t);
  flyToSlot(c, t);
  stickerSlots(c, t, { t0: HIT.slots, slots: SLOTS, fills: FILLS, to: { t0: HIT.zoomOut[1] - .55, t1: HIT.zoomOut[1] - .05, slots: P3 } });
  slotBounce(c, t);
  chorusBadges(c, t);
  if (t >= HIT.recall) recallTitle(c, t);
  const card = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (card && !o.noSub) subtitle(c, card, t, 510, SAFE.subY);
  c.restore();
}
