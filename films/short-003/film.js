// SHORT-003 · Crickets Have Ears on Their Legs?! — mọi khung hình là hàm thuần của t. Phim phát vòng lặp: khung cuối nối vào khung đầu.
// (23/11/2026, chuẩn 11/2026b theo SHORT-016, QUALITY.md §8) nhân vật v2 + mặt luôn vui; chữ móc ở giữa phía trên (hookStack), máy đặt cao
// trong 3 s đầu để mặt Chirp đứng dưới chữ; kính lớn (r ≈ 280 px) lia dọc ống chân, ghi độ phóng / lia trong kính (loupe … { mag, pan });
// điệp khúc 1 trong kính (sóng âm làm mặt tai rung "bum" đúng chữ nhấn); sân sổ có máy riêng: Albie đếm chân, Chirp nhảy tới, Miss Loupe
// đi vào và hét "NOPE!" trên hình, rồi soi kính vào chân Chirp cho điệp khúc 2 và hỏi câu kết.
import { LOOK } from '/_shared/characters/look.js';
import { C, REC, circle, ell, capsule, rrect, ground, popText, subFont, clamp, lerp, seg, back, eo, TAU } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { X } from '/_shared/characters/parts.js';
import { star } from '/_shared/characters/face.js';
import { makeTalk, blinkAt, ex, rigPt, look, toScreen, loupe, zoomIn, ARM, albieAt, badge, shadow, subtitle, hookTitle, hookStack, stickerMatchCut, snapFlash, SAFE } from '/_shared/episode.js';
import { stars, moon, grass, mushroom, farCricket, note } from './props.js';
import { LINES, CARDS, DUR, HIT } from './timeline.js';
import { track, ss, ei } from '/core/lib.js';
LOOK.v = 2;
LOOK.cheer = true;   // (11/2026) mặt nhân vật luôn vui tươi (QUALITY.md §5, stage.js cheerExpr)

const K = keys => track(keys);
const T = makeTalk(LINES);
export const setEnv = T.setEnv;
const talkAt = T.talkAt;
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const line = id => LINES.find(l => l.id === id);
const decay = (t, list, k = 6) => list.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);
// (19/11/2026) không ai hát: màu biểu cảm của Miss Loupe lấy từ tune.mode của câu nói theo phách
const lineAt = t => LINES.find(l => t >= l.t && t < l.t + l.dur + .1);
const singExpr = t => { const l = lineAt(t); if (!l || l.who !== 'loupe') return null; const m = (l.tune || {}).mode || 'speak'; return m === 'sing' ? 'excited' : m === 'half-sing' ? 'happy' : m === 'sing-talk' ? 'explaining' : null; };

/* ---------- Chirp: chân trước gần người xem (frontL) vểnh lên nghe; hai chân trước bắt chéo để "bịt đầu gối" ---------- */
const HIP_L = [-.24, -.7, .74], FOOT_L = [-.4, 0, 1.18], FOOT_R = [.4, 0, 1.18], UP_L = [-.48, -1.02, 2.2];   // UP_L: chân vươn lên và ra trước, tách khỏi đầu
const COVER_L = [.12, -.66, 1.3], COVER_R = [-.1, -.62, 1.34];       // hai bàn chân trước bắt chéo trước ngực
const frontAt = lift => L3(FOOT_L, UP_L, lift);
const HELLO_L = [-.45, -.45, 2.25];                               // chân đưa ra phía Miss Loupe như bắt tay (nhịp "ồ")
const earRigOf = f => { const knee = L3(HIP_L, f, .45); knee[1] += .12; return L3(knee, f, .32); };   // cùng công thức với rig (chirp.js)
const kneeRigOf = f => { const knee = L3(HIP_L, f, .45); knee[1] += .12; return knee; };
function chirpAt(c, x, y, k, o = {}) {
  const cover = o.cover || 0, fl = L3(L3(frontAt(o.lift || 0), HELLO_L, o.hello || 0), COVER_L, cover), fr = L3(FOOT_R, COVER_R, cover);
  return drawChar(c, BY.chirp, {
    x, y, k, yaw: o.yaw ?? 1.15, flip: !!o.flip, lean: o.lean || 0, detail: o.detail || 0, showFx: false,
    expr: o.E || ex(BY.chirp, 'happy', { look: [.4, 0] }),
    pose: { chirp: o.chirp || 0, frontL: fl, frontR: fr, earGlow: o.earGlow || 0, ant: o.ant || 0, lift: (o.hop || 0) - .07 * cover },
  });
}
const chirpE = (name, o = {}) => { const E = ex(BY.chirp, name, o); if (o.scale) E.eye = { ...E.eye, scale: o.scale, ...(o.pupil ? { pupil: o.pupil } : {}) }; return E; };
// mặt tai rung như mặt trống khi một vòng sóng chạm tới (0 khi yên)
const drumOf = (t, hits) => hits.reduce((a, h) => a + (t > h ? Math.sin((t - h) * 42) * Math.exp(-(t - h) * 8) : 0), 0);
// cái tai phóng to: mặt tai lõm vào / nảy ra theo w; ba cung sóng từ phía src hội tụ vào tai trước mỗi cú "bum"
function earDrum(c, t, E, ang, kk, hits, src, on) {
  if (on <= 0) return;
  const w = drumOf(t, hits), toS = Math.atan2(src[1] - E[1], src[0] - E[0]);
  for (const h of hits) { const q = seg(t, h - .45, h); if (q <= 0 || q >= 1) continue;
    for (let i = 0; i < 3; i++) { const r = lerp(kk * .63, kk * .05, Math.min(1, q + i * .12)); if (r <= kk * .06) continue; c.strokeStyle = C.lime; c.lineCap = 'round'; c.lineWidth = kk * (.032 - .005 * i); c.beginPath(); c.arc(E[0], E[1], r, toS - .55, toS + .55); c.stroke(); } }
  c.save(); c.translate(E[0], E[1]); c.rotate(ang);
  ell(c, 0, 0, kk * .088 * (1 + .45 * w), kk * .05 * (1 + .45 * w), 0, C.mint);                      // mặt tai lõm vào, nảy ra
  ell(c, -kk * .025 * w, 0, kk * .036 * on, kk * .018 * on, 0, C.cream);
  c.restore();
  if (Math.abs(w) > .15) for (const a of [-.9, 0, .9]) { const r0 = kk * .1, r1 = kk * (.13 + .05 * Math.abs(w)); capsule(c, E[0] + Math.cos(ang + Math.PI / 2 + a) * r0, E[1] + Math.sin(ang + Math.PI / 2 + a) * r0, E[0] + Math.cos(ang + Math.PI / 2 + a) * r1, E[1] + Math.sin(ang + Math.PI / 2 + a) * r1, kk * .013, C.cream); }
}

/* ================= ĐÊM: sân khấu nấm dưới trăng (một cảnh liền, máy quay theo keyframe) ================= */
// (11/2026b) chữ móc ở giữa phía trên (hookStack 'mid': khối chữ y ≈ 490–915); mặt Chirp ở y ≈ 1080 trên khung, dưới chữ
const TITLE = hookStack([{ text: 'EARS ON', px: 182, fill: C.lemon, shadow: X.nightD, t0: HIT.words[0] }, { text: 'KNEES?!', px: 206, fill: C.mint, shadow: X.nightD, t0: HIT.words[1] }], 'mid');
const MU = { x: 450, top: 1012, R: 330 };                       // mũ nấm
const CKX = 440, CKY = 1040, CKK = 190, CKYAW = 1.15;           // Chirp đứng trên mũ nấm, quay sang phải (về phía tiếng gáy xa)
const FC = { x: 905, y: 700, s: 66 };                           // con dế ở xa: bóng đen trên ngọn cỏ cao, in lên vầng trăng
const ckPt = p => rigPt(CKX, CKY, CKK, CKYAW, 0, p);
const EAR_UP = ckPt(earRigOf(frontAt(1))), KNEE_UP = ckPt(kneeRigOf(frontAt(1))), FOOT_UP = ckPt(frontAt(1));   // tai, đầu gối, bàn chân khi chân vểnh lên
const STAND = { x: 805, y: 872, r: 178 };                        // chỗ Miss Loupe đứng sát cây nấm sau khi kính rời chân
const CLOSE = { x: 770, y: 712, r: 150 };                        // nhịp "ồ": cô nhảy lên mép mũ nấm, mặt ngay cạnh cái tai
function cam(t) {
  // (11/2026b) 0–2,45 s máy đặt cao (cy ≈ 715–742): mặt Chirp (cảnh y ≈ 835) ở y ≈ 1080 trên khung, dưới chữ móc; kéo xa thì về toàn cảnh
  const [cx, cy, z] = K([[-1, [540, 715, 1.0]], [HIT.crash[0], [540, 715, 1.0]], [HIT.crash[1], [520, 737, 1.22]], [HIT.answer, [520, 737, 1.22]], [1.35, [498, 748, 1.34]], [HIT.listen2, [532, 752, 1.4]],
    [HIT.pull, [540, 753, 1.42]], [3.2, [540, 960, 1]], [HIT.push, [540, 960, 1]], [HIT.push + .7, [650, 930, 1.3]], [HIT.giggle, [660, 924, 1.36]], [HIT.snap, [656, 922, 1.38]], [15, [656, 922, 1.38]]])(t);
  return { cx, cy, z };
}
function chirpState(t) {
  const s = { lift: 1, chirp: 0, ant: t * 2.2, glow: 0, hello: 0, hop: 0, E: chirpE('curious', { look: [.6, -.15] }) };
  if (t >= HIT.hear && t < HIT.answer) {                         // nghe thấy! cái đầu gối giật lên trước, Chirp ngó xuống đầu gối mình
    s.lift = 1 + .3 * Math.sin(Math.PI * seg(t, HIT.hear, HIT.hear + .16));
    s.E = chirpE('surprised', { look: t < HIT.kneeLook[0] ? [.65, -.1] : [.35, .8], scale: lerp(1, 1.4, back(seg(t, HIT.hear, HIT.hear + .18), 3)), pupil: .3 });
  }
  else if (t >= HIT.answer && t < HIT.listen2) {                 // gáy đáp lại: hạ chân, cánh cọ nhanh
    s.lift = 1 - ss(seg(t, HIT.answer, HIT.answer + .2)); s.chirp = t < HIT.answerEnd ? Math.abs(Math.sin((t - HIT.answer) * TAU * 4)) : 0;
    s.hop = t < HIT.answerEnd ? .14 * Math.abs(Math.sin(Math.PI * (t - HIT.answer) / .25)) : 0;   // nảy lên ở mỗi tiếng gáy
    s.E = chirpE('excited', { look: [.5, -.2], scale: 1.15 });
  } else if (t >= HIT.listen2 && t < HIT.bend) {                 // lại vểnh chân nghe
    s.lift = clamp(back(seg(t, HIT.listen2, HIT.listen2 + .24), 2.2), 0, 1.15);
    s.E = chirpE(t > HIT.drumHit[0] && t < HIT.lensOut ? 'excited' : 'curious', { look: [.6, -.15], scale: 1.1, blink: blinkAt(t, .2) });
  } else if (t >= HIT.bend && t < HIT.giggle) {                  // nhìn Miss Loupe đang cúi xuống, đưa chân ra như bắt tay
    s.E = chirpE('happy', { look: [-.5, .35] }); s.hello = ss(seg(t, line('L05').t + .2, line('L05').t + .6));
  } else if (t >= HIT.giggle) {                                  // khúc khích, tai lóe sáng, hạ chân
    s.chirp = t < HIT.giggle + .6 ? Math.abs(Math.sin((t - HIT.giggle) * TAU * 6)) * .7 : 0;
    s.glow = t < HIT.giggle + .9 ? 1 : 0; s.lift = 1 - ss(seg(t, HIT.giggle + .3, HIT.giggle + .6)); s.hello = 1 - ss(seg(t, HIT.giggle, HIT.giggle + .3));
    s.E = chirpE(t < HIT.giggle + .9 ? 'laugh' : 'happy', { look: [-.3, .2] });
  }
  return s;
}
function nightWorld(c, t, detail, mid, noSky) {   // mid: vẽ thêm giữa cây nấm và Chirp (Miss Loupe đứng sau Chirp ở nhịp "ồ"). noSky: trời do lớp nền parallax vẽ
  if (!noSky) { ground(c, C.night); stars(c, t, 30, 1080, 1250, 3); moon(c, 930, 660, 118); }
  ell(c, 160, 1500, 760, 380, 0, C.nightL); ell(c, 1000, 1560, 660, 400, 0, C.grape);
  for (const [x, y, h] of [[60, 1330, 260], [250, 1300, 200], [700, 1320, 230], [880, 1360, 180], [1050, 1330, 250]]) grass(c, x, y, h, t);
  // con dế ở xa trên ngọn cỏ cao; tiếng gáy của nó lan ra thành những vòng sóng chanh (chỉ phía về Chirp)
  c.strokeStyle = X.nightD; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(FC.x + 60, 1400); c.quadraticCurveTo(FC.x + 90, FC.y + 300, FC.x - 30, FC.y + 60); c.stroke();
  const fw = Math.abs(Math.sin(t * TAU * 4)) * (((t % 2) + 2) % 2 < .55 ? 1 : 0);
  farCricket(c, FC.x, FC.y, FC.s, fw);
  if (t < HIT.drumIn - .5 || t > 11.5) c.save(), rings(c, FC.x - 40, FC.y - 10, 30, 560, 3, ((t * .9) % 1 + 1) % 1, C.lime, 10, Math.PI - .5, Math.PI + .5), c.restore();
  // cảnh đặc trưng: mỗi vòng sóng lan từ con dế xa tới, chạm mặt tai đúng lúc "bum" (đúng chữ nhấn của điệp khúc)
  const toEar = Math.hypot(FC.x - EAR_UP[0], FC.y - EAR_UP[1]), dirA = Math.atan2(EAR_UP[1] - FC.y, EAR_UP[0] - FC.x);
  for (const h of HIT.drumHit) {
    const q = seg(t, h - .45, h); if (q <= 0 || q >= 1) continue;
    c.strokeStyle = C.lime; c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); c.arc(FC.x, FC.y, 20 + (toEar - 20) * q, dirA - .32, dirA + .32); c.stroke();
  }
  mushroom(c, MU.x, MU.top, MU.R);
  if (mid) mid();
  shadow(c, CKX + 30, CKY + 4, 260, .2);
  const s = chirpState(t);
  chirpAt(c, CKX, CKY, CKK, { lift: s.lift, chirp: s.chirp, ant: s.ant, E: s.E, detail, hello: s.hello, hop: s.hop, earGlow: (detail && t > HIT.glow - .05) || s.glow ? 1 : 0 });
  // nốt nhạc bật lên khi Chirp gáy đáp
  for (let i = 0; i < 3; i++) {
    const t0 = HIT.answer + .08 + i * .3, q = seg(t, t0, t0 + .9); if (q <= 0 || q >= 1) continue;
    const w = ckPt([-.17, -1.35, -.2]); note(c, w[0] + 40 + i * 50 + 50 * q, w[1] - 30 - 170 * eo(q), 34 * Math.sin(Math.PI * Math.min(1, q * 1.6)), [C.lime, C.lemon, C.mint][i], -.2 + .2 * i);
  }
  if (!detail) return;
  // trong kính: vòng sóng hút vào tai (trước điệp khúc), mặt tai rung như mặt trống ở mỗi cú "bum"
  const E = ckPt(earRigOf(frontAt(s.lift))), kn = ckPt(kneeRigOf(frontAt(s.lift))), ft = ckPt(frontAt(s.lift)), ang = Math.atan2(ft[1] - kn[1], ft[0] - kn[0]);
  const on = ss(seg(t, HIT.glow - .05, HIT.glow + .3)) * (1 - ss(seg(t, HIT.lensOut, HIT.lensOut + .3)));
  if (on > 0 && t < HIT.drumIn) { c.save(); rings(c, E[0], E[1], 8, 70, 3, 1 - ((t * .9) % 1), C.mint, 4); c.restore(); }
  earDrum(c, t, E, ang, CKK, HIT.drumHit, [FC.x, FC.y], on);
}
function rings(c, x, y, r0, r1, n, phase, f, w, a0, a1) {   // các cung phẳng lan ra (giống kit.rings, có thêm góc)
  c.strokeStyle = f; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const p = (phase + i / n) % 1, r = lerp(r0, r1, p), k = 1 - p; if (k <= .02) continue; c.lineWidth = w * k; c.beginPath(); c.arc(x, y, r, a0 ?? 0, a1 ?? TAU); c.stroke(); }
}
// kính lia dọc ống chân: tai → bàn chân → đầu gối → tai (s 0..1)
const SCAN = [EAR_UP, FOOT_UP, KNEE_UP, EAR_UP];
function scanPos(s) { const k = clamp(s) * (SCAN.length - 1), i = Math.min(SCAN.length - 2, Math.floor(k)), u = ss(k - i); return [lerp(SCAN[i][0], SCAN[i + 1][0], u), lerp(SCAN[i][1], SCAN[i + 1][1], u)]; }
// Miss Loupe trong cảnh đêm (toạ độ cảnh); trả về tâm / bán kính kính, độ phóng, điểm nhìn trong kính
function lensState(t) {
  let [x, y, r] = K([[HIT.lensIn, [760, 1900, 220]], [3.4, [EAR_UP[0] + 25, EAR_UP[1] - 100, 280]]])(t);   // trồi lên từ mép dưới (mặt cô không lọt vào cột nút phải)
  const m0 = ss(seg(t, HIT.zoom, HIT.zoom + .5)), wave = ss(seg(t, HIT.drumIn, HIT.drumIn + .6)), out = ss(seg(t, HIT.lensOut, HIT.lensOut + .6));
  const up = ss(seg(t, HIT.bend, HIT.bend + .38)), hop = Math.sin(Math.PI * seg(t, HIT.bend, HIT.bend + .38)) * 110;   // nhảy lên mép mũ nấm
  x = lerp(x, lerp(STAND.x, CLOSE.x, up), out); y = lerp(y, lerp(STAND.y, CLOSE.y, up) - hop, out); r = lerp(r, lerp(STAND.r, CLOSE.r, up), out);
  const sc = seg(t, HIT.scan[0], HIT.scan[1]); let [fx, fy] = scanPos(sc);
  // điệp khúc 1: kính lùi theo sóng âm (bớt phóng) và nhích về phía con dế xa để thấy sóng bay tới
  fx = lerp(fx, EAR_UP[0] + (FC.x - EAR_UP[0]) * .12, wave); fy = lerp(fy, EAR_UP[1] + (FC.y - EAR_UP[1]) * .12, wave);
  const m = m0 * (1 - out), mag = lerp(1.4, lerp(3.6 - .5 * Math.sin(Math.PI * sc), 2.5, wave), m0);
  return { x, y, r, m, mag, fx, fy, out, bend: up };
}
function loupeNight(c, t) {
  if (t < HIT.lensIn) return;
  const L = lensState(t), talk = talkAt(t);
  let name = t < HIT.zoom ? 'happy' : t < HIT.lensOut ? (talk ? singExpr(t) || 'explaining' : t > HIT.glow - .05 && t < HIT.glow + .5 ? 'surprised' : 'happy') : 'happy', lk = [-.3, -.5], pose = L.out < .5 ? ARM.peer : {};
  if (L.out >= .5) { name = t < HIT.laugh ? (talk ? singExpr(t) || 'happy' : t < HIT.bend ? 'happy' : 'curious') : 'laugh'; lk = [-.75, -.1]; }
  shadow(c, STAND.x, STAND.y + STAND.r * 2.73, 150 * L.out * (1 - L.bend), .14 * L.out * (1 - L.bend));
  loupe(c, L.x, L.y, L.r, {
    E: ex(BY.loupe, name, { talk, look: lk, blink: name === 'happy' && !talk ? blinkAt(t) : 0 }), rot: lerp(-.3, lerp(-.06, -.1, L.bend), L.out), pose,
    ...(L.m > .01 && { mag: +L.mag.toFixed(3), pan: +L.fx.toFixed(1) }),                 // (11/2026b) độ phóng và lia trong kính, cho qa_musical.py
    inside: L.m > .01 ? zoomIn(L.x, L.y, L.mag, lerp(L.x, L.fx, L.m), lerp(L.y, L.fy, L.m), () => nightWorld(c, t, L.m > .3 ? 1 : 0)) : null,
  });
}
function sNight(c, t, o = {}) {
  const cm = cam(t);
  const behind = !o.noLup && t >= HIT.bend + .36;                // đã đứng trên mép mũ nấm: ở sau Chirp, chân có tai vươn ra trước mặt cô
  skyLayer(c, t, cm);                                            // nền (trời, sao, quầng trăng, đồi xa) trôi chậm hơn máy
  look(c, cm, () => { nightWorld(c, t, 0, behind ? () => loupeNight(c, t) : null, true); if (!o.noLup && !behind) loupeNight(c, t); });
  fgLayer(c, t, cm); motes(c, t, cm);                            // tiền cảnh cỏ tối trôi nhanh hơn máy; bụi trăng lơ lửng
  if (t < HIT.crash[1] + .1) speedLines(c, 1 - seg(t, HIT.crash[0], HIT.crash[1] + .1));
  // chữ móc: hiện đủ ở khung 0, từng dòng nảy có tiếng, lắc khi tiếng gáy chạm tai, thu nhỏ biến mất khi máy kéo xa
  const wob = t > HIT.hear ? Math.sin((t - HIT.hear) * 14) * Math.exp(-(t - HIT.hear) * 5) * .05 : 0;
  if (!o.noTitle && t < HIT.titleOut[1] + .05) hookTitle(c, TITLE.lines, t, { gone: ss(seg(t, HIT.titleOut[0], HIT.titleOut[1])), wob, cy: TITLE.cy });
  if (t > HIT.drumText - .05 && t < HIT.drumText + 2.3) {        // TINY DRUM! hiện cùng chữ "tiny" trong điệp khúc, nảy lên ở cú "bum" cuối
    const pu = 1 + .14 * Math.sin(Math.PI * seg(t, HIT.drumHit[2], HIT.drumHit[2] + .25));
    c.save(); c.translate(540, 360); c.scale(pu, pu); c.translate(-540, -360); popText(c, 'TINY DRUM!', 540, 380, 150, C.lemon, C.grape, t, HIT.drumText, { step: .03, sh: 10 }); c.restore();
  }
}

/* ================= SÂN SỔ: sticker, Albie đếm chân, Chirp nhảy tới, Miss Loupe đi vào; gag "NOPE!"; điệp khúc 2; câu hỏi kết ================= */
// toạ độ cảnh (máy riêng acam); máy ở (540, 960, 1) khi sticker vừa dán để match cut khớp đúng chỗ của sticker
const AL = { x: 230, y: 1440, k: 220 }, CH2 = { x: 610, y: 1420, k: 160, yaw: 1.15 }, LP = { x: 960, foot: 1440, r: 125 };
const MOON2 = { x: 945, y: 905 }, FC2 = { x: 960, y: 930 };
function acam(t) {
  const L09 = line('L09'), L10 = line('L10');
  const [cx, cy, z] = K([[HIT.zoomOut[1], [540, 960, 1]], [HIT.stamp, [540, 960, 1]], [HIT.stamp + .5, [470, 1000, 1.08]], [HIT.go + .15, [480, 1010, 1.09]],
    [HIT.hopLand + .15, [600, 1050, 1.02]], [HIT.loupeIn[0], [600, 1050, 1.02]], [HIT.loupeIn[1], [640, 1080, 1.0]], [HIT.nope, [640, 1080, 1.0]], [HIT.nope + .3, [622, 1088, 1.07]],
    [L09.t, [622, 1088, 1.07]], [L09.t + .5, [700, 1105, 1.14]], [HIT.lensUp[0], [720, 1110, 1.16]], [HIT.lensUp[1] + .25, [770, 1150, 1.3]], [HIT.ch2End, [760, 1145, 1.34]],
    [L10.t + .5, [640, 1095, 1.1]], [HIT.recall, [632, 1090, 1.1]], [DUR, [626, 1088, 1.09]]])(t);
  const sh = decay(t, [HIT.nope], 7);
  return { cx: cx + 10 * Math.sin(t * 61) * sh, cy: cy + 7 * Math.sin(t * 47) * sh, z };
}
// Chirp ở sân sổ: nhảy vào (quay trái, nhìn Albie); "NOPE!" thì quay phắt về phía Miss Loupe, bịt chặt đầu gối; điệp khúc 2 vểnh chân vào kính
function albumChirp(t) {
  const s = { x: CH2.x, y: CH2.y, hop: 0, lift: 0, cover: 0, chirp: 0, flip: true, glow: 0, E: chirpE('happy', { look: [.35, .05] }) };
  if (t < HIT.hopLand) { const p = ss(seg(t, HIT.hop, HIT.hopLand)); s.x = lerp(1250, CH2.x, p); s.y = lerp(1300, CH2.y, p) - Math.sin(Math.PI * p) * 220; s.E = chirpE('excited', { look: [.4, .2] }); }
  else if (t < HIT.nope) s.E = chirpE(talkAt(t, 'albie') ? 'curious' : 'happy', { look: [.45, -.05], blink: blinkAt(t, .3) });
  const turn = seg(t, HIT.nope, HIT.nope + .18); if (turn >= .5) s.flip = false;   // quay phắt lại về phía tiếng hét
  s.hop += .18 * Math.sin(Math.PI * turn);
  s.cover = ss(seg(t, HIT.cover, HIT.cover + .14)) * (1 - ss(seg(t, HIT.peek + .2, HIT.peek + .5)));
  if (t >= HIT.cover && t < HIT.peek) { s.E = chirpE('laugh', { closed: 1 }); s.x += Math.sin(t * 70) * 3 * s.cover; }   // mắt nhắm tịt, run run (vẫn cười)
  else if (t >= HIT.peek && t < HIT.lensUp[0]) s.E = chirpE('curious', { look: [.6, -.3], blink: t < HIT.peek + .5 ? .45 : 0 });   // hé mắt nhìn Miss Loupe
  else if (t >= HIT.lensUp[0] && t < HIT.show) {                 // điệp khúc 2: vểnh chân vào kính của Miss Loupe, nhún theo phách
    s.lift = ss(seg(t, HIT.lensUp[0], HIT.lensUp[1])); s.glow = s.lift > .5 ? 1 : 0;
    s.hop = .05 * Math.abs(Math.sin(Math.PI * (t - HIT.lensUp[1]) * 2)) * s.lift;
    s.E = chirpE(t < HIT.ch2End ? 'excited' : 'happy', { look: [.55, -.25], scale: 1.1 });
  } else if (t >= HIT.show && t < HIT.listen3) {                 // câu hỏi kết: khoe cái tai ở chân (ta-da), nhìn ra người xem
    s.lift = 1 + .15 * back(seg(t, HIT.show, HIT.show + .3), 2); s.hop = .12 * Math.sin(Math.PI * seg(t, HIT.show, HIT.show + .35)); s.glow = t < HIT.show + .9 ? 1 : 0;
    s.E = chirpE('excited', { look: [-.05, -.1], scale: 1.15 });
  } else if (t >= HIT.listen3) { s.lift = 1; s.E = chirpE('curious', { look: [.6, -.35], scale: 1.1 }); }   // quay về phía tiếng gáy xa: đúng tư thế khung đầu
  if (HIT.far3.some(f => t > f + .45 && t < f + .8)) s.glow = 1;
  return s;
}
const chirpRig = (s, p) => { const q = rigPt(s.x, s.y, CH2.k, CH2.yaw, 0, p); return s.flip ? [2 * s.x - q[0], q[1]] : q; };
// Miss Loupe ở sân sổ: đi vào từ phải; "NOPE!"; ngượng; điệp khúc 2 đưa kính tới cái tai ở chân Chirp; câu hỏi kết quay ra người xem
function albumLoupe(t, cs) {
  const L10 = line('L10'), walk = seg(t, HIT.loupeIn[0], HIT.loupeIn[1]), talk = talkAt(t);
  const fx = lerp(1260, LP.x, ss(walk)), bob = walk > 0 && walk < 1 ? Math.abs(Math.sin(walk * Math.PI * 4)) * 14 : 0;
  // kính: đứng thẳng (tâm kính trên đầu) ↔ đưa ra trước, nghiêng sang trái tới cái tai của Chirp
  const reach = ss(seg(t, HIT.lensUp[0], HIT.lensUp[1])) * (1 - ss(seg(t, HIT.ch2End, HIT.ch2End + .4)));
  const ear = chirpRig(cs, earRigOf(frontAt(1)));
  const rot0 = -.06 + .03 * Math.sin(t * 1.7), rot = lerp(rot0, -.37, reach);
  const lx0 = fx - Math.sin(rot0) * 2.73 * LP.r * 0, ly0 = LP.foot - 2.73 * LP.r;
  const lx = lerp(lx0, ear[0] + 20, reach), ly = lerp(ly0, ear[1] - 110, reach);
  const nope = seg(t, HIT.nope, HIT.nope + .5), jump = Math.sin(Math.PI * nope) * 30;
  let name = 'happy', pose = ARM.peer, lk = [-.7, -.1];
  if (walk < 1) { name = 'happy'; lk = [-.8, 0]; }
  else if (t < HIT.nope) { name = 'curious'; lk = [-.8, -.05]; }
  else if (t < HIT.nope + .8) { name = 'excited'; pose = ARM.up; lk = [-.8, .1]; }               // "NOPE!" (to quá)
  else if (t < HIT.lensUp[0]) { name = talk ? 'shy' : 'shy'; pose = ARM.shrug; lk = [-.7, .2]; }  // "Oops! Sorry!"
  else if (t < HIT.ch2End) { name = talk ? singExpr(t) || 'excited' : 'happy'; lk = [-.6, .3]; }
  else if (t < L10.t + L10.dur + .2) { name = talk ? singExpr(t) || 'happy' : 'happy'; pose = ARM.point; lk = [-.1, 0]; }   // câu hỏi kết: nhìn ra người xem
  else { name = 'happy'; lk = [-.6, -.3]; }
  const E = ex(BY.loupe, name, { talk, look: lk, blink: talk ? 0 : blinkAt(t), fx: name === 'shy' });
  return { x: lx, y: ly - bob - jump, r: lerp(LP.r, 150, reach), rot, pose, E, reach, ear, walk };   // điệp khúc 2: kính to hơn khi đưa tới cái tai
}
function albumWorld(c, t, o = {}) {                               // toạ độ cảnh; o.detail: vẽ trong kính (cái tai, mặt trống), o.noLoupe
  const pageOff = ss(seg(t, HIT.lensUp[0] - .25, HIT.lensUp[0] + .2));   // trang sổ trượt lên khỏi khung khi máy nâng lên cho điệp khúc 2 (chữ không lọt vào vùng trên); chữ móc trở lại trên nền đêm
  for (const [r, a] of [[120, .05], [92, .08]]) circle(c, MOON2.x, MOON2.y, r, `rgba(255,248,231,${a})`);
  moon(c, MOON2.x, MOON2.y, 62);
  const farOn = HIT.far3.some(f => t > f && t < f + .2) || HIT.ch2Hit.some(h => t > h - .55 && t < h - .35);
  farCricket(c, FC2.x, FC2.y, 30, Math.abs(Math.sin(t * TAU * 4)) * (farOn ? 1 : 0));   // con dế xa trên vầng trăng
  for (const f of HIT.far3) { const q = seg(t, f, f + 1.1); if (q > 0 && q < 1) { c.strokeStyle = C.lime; c.lineCap = 'round'; c.lineWidth = 8 * (1 - q); c.beginPath(); c.arc(FC2.x, FC2.y, 30 + 520 * q, Math.PI * .75, Math.PI * 1.1); c.stroke(); } }
  ell(c, 200, 1760, 900, 420, 0, C.nightL); ell(c, 540, 1730, 980, 330, 0, C.grape); ell(c, 540, 1770, 900, 280, 0, X.nightD);
  // trang sổ: một sticker lớn; nảy ở cú dán; lắc ở "go!"
  c.save(); c.translate(0, -1000 * pageOff);
  rrect(c, 96, 218, 890, 560, 54, C.grape); rrect(c, 84, 200, 890, 560, 54, C.cream);
  circle(c, 280, 480, 142, '#EBDDBC');
  if (t >= HIT.zoomOut[0]) {
    const p = t >= HIT.stamp ? back(seg(t, HIT.stamp, HIT.stamp + .22), 2.6) : 1, wig = .1 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .3));
    badge(c, 280, 480, 140, C.mint, stickerDraw, -.05 + .12 * Math.sin((t - HIT.go) * 20) * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .4)), (t >= HIT.stamp ? lerp(1.2, 1, p) : 1) + wig);
    if (!o.detail) { popText(c, 'Hear', 470, 468, 122, C.berry, null, t, HIT.stamp + .1, { align: 'left', step: .02 }); popText(c, 'with legs', 470, 560, 76, C.ink, null, t, HIT.stamp + .2, { align: 'left', step: .012, font: subFont }); }
    if (t > HIT.go && t < HIT.go + .6) { const b = seg(t, HIT.go, HIT.go + .6); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; star(c, 280 + Math.cos(a) * 170 * eo(b), 480 + Math.sin(a) * 170 * eo(b), 15 * (1 - b), C.lemon); } }
  }
  c.restore();
  // Albie: đếm chân trên sticker bằng đầu trang ("Six legs?"), nảy lên đúng "go!"; hỏi "Ears on its head?"; giật mình vui ở "NOPE!"; nhún theo điệp khúc 2
  const talkA = talkAt(t, 'albie'), shout = seg(t, HIT.nope, HIT.nope + 1.4);
  const cnt = HIT.counts.reduce((a, h) => a + Math.sin(Math.PI * seg(t, h - .03, h + .17)), 0), counting = t > HIT.counts[0] - .3 && t < HIT.go - .1;
  const hopA = .1 * Math.sin(Math.PI * seg(t, HIT.stamp, HIT.stamp + .22)) + .3 * Math.sin(Math.PI * seg(t, HIT.go, HIT.go + .34)) + .16 * Math.sin(Math.PI * seg(t, HIT.nope, HIT.nope + .3)) + .05 * cnt
    + (t > HIT.lensUp[1] && t < HIT.ch2End ? .04 * Math.abs(Math.sin(Math.PI * (t - HIT.lensUp[1]) * 2)) : 0);
  let nameA = 'happy', lkA = [.45, -.65];
  if (t < HIT.stamp + .9) lkA = [.2, -.9];
  else if (counting) { nameA = talkA ? 'happy' : 'happy'; lkA = [.1, -.95]; }
  else if (t < HIT.hop) nameA = t > HIT.go ? 'laugh' : 'happy';
  else if (t < HIT.nope) { nameA = talkA ? 'curious' : 'happy'; lkA = [.75, .2]; }
  else if (t < HIT.nope + 1.6) { nameA = 'surprised'; lkA = [.8, -.2]; }
  else { nameA = 'happy'; lkA = [.75, .1]; }
  const page = counting ? [.95 + .1 * cnt, -1.9 + .12 * cnt, -.7] : null;
  shadow(c, AL.x + 18, AL.y + 4, 200, .18);
  albieAt(c, AL.x, AL.y, AL.k, { E: ex(BY.albie, nameA, { talk: talkA, look: lkA, blink: talkA ? 0 : blinkAt(t, .4) }), hop: hopA, page, curl: .3 - .5 * cnt, tabsUp: shout > 0 && shout < 1 ? 1 - shout : 0, fx: t >= HIT.nope && t < HIT.nope + 1.6 });
  // Chirp
  const s = albumChirp(t);
  if (t >= HIT.hop) {
    shadow(c, s.x + (s.flip ? -20 : 20), CH2.y + 4, 180 * (1 - .4 * Math.min(1, Math.max(0, (CH2.y - s.y) / 220))), .2);
    chirpAt(c, s.x, s.y, CH2.k, { flip: s.flip, yaw: CH2.yaw, lift: s.lift, cover: s.cover, chirp: s.chirp, E: s.E, ant: t * 2.2, detail: o.detail || 0,
      earGlow: (t >= HIT.nope - .05 && t < HIT.cover + .1) || s.glow ? 1 : 0, lean: .07 * ss(seg(t, HIT.listen3 + .3, HIT.listen3 + .5)) });
    if (s.cover > .5 && t < HIT.peek) for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const x0 = s.x + sd * (CH2.k * 1.45 + i * 26), y0 = s.y - CH2.k * (.9 + .25 * i), j = Math.sin(t * 50 + i) * 4; capsule(c, x0 + j, y0 - 22, x0 + j + sd * 8, y0 + 22, 7, C.cream); }   // vạch run run
    if (t > HIT.show && t < HIT.show + .7) { const [ex2, ey2] = chirpRig(s, earRigOf(frontAt(s.lift))), b = seg(t, HIT.show, HIT.show + .7); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; star(c, ex2 + Math.cos(a) * 70 * eo(b), ey2 + Math.sin(a) * 70 * eo(b), 13 * (1 - b), C.lemon); } }   // ta-da quanh cái tai
    if (t >= HIT.hopLand && t < HIT.hopLand + .5) { const b = seg(t, HIT.hopLand, HIT.hopLand + .5); for (let i = 0; i < 4; i++) star(c, CH2.x - 60 + i * 40, CH2.y - 10 - 26 * eo(b), 9 * (1 - b), C.lemon); }
    // điệp khúc 2: sóng âm từ con dế trên trăng bay tới cái tai; trong kính mặt tai rung "bum"
    const E = chirpRig(s, earRigOf(frontAt(s.lift))), kn = chirpRig(s, kneeRigOf(frontAt(s.lift))), ft = chirpRig(s, frontAt(s.lift)), ang = Math.atan2(ft[1] - kn[1], ft[0] - kn[0]);
    if (!s.flip && s.lift > .5) {
      const dA = Math.atan2(E[1] - FC2.y, E[0] - FC2.x), toE = Math.hypot(E[0] - FC2.x, E[1] - FC2.y);
      for (const h of HIT.ch2Hit) { const q = seg(t, h - .45, h); if (q <= 0 || q >= 1) continue; c.strokeStyle = C.lime; c.lineCap = 'round'; c.lineWidth = 8; c.beginPath(); c.arc(FC2.x, FC2.y, 20 + (toE - 20) * q, dA - .3, dA + .3); c.stroke(); }
      if (o.detail) earDrum(c, t, E, ang, CH2.k, HIT.ch2Hit, [FC2.x, FC2.y], ss(seg(t, HIT.lensUp[0], HIT.lensUp[1])));
    }
  }
  // Miss Loupe (vẽ sau Chirp: kính ở trước cái chân)
  if (!o.noLoupe && t >= HIT.loupeIn[0]) {
    const lp = albumLoupe(t, s);
    shadow(c, lerp(1260, LP.x, ss(lp.walk)) + 10, LP.foot + 4, 120, .16);
    loupe(c, lp.x, lp.y, lp.r, { E: lp.E, rot: lp.rot, pose: lp.pose,
      ...(lp.reach > .01 && { mag: 2.4, pan: +lp.ear[0].toFixed(1) }),
      inside: lp.reach > .02 ? zoomIn(lp.x, lp.y, 2.4, lerp(lp.x, lp.ear[0], lp.reach), lerp(lp.y, lp.ear[1], lp.reach), () => albumWorld(c, t, { detail: 1, noLoupe: true })) : null });
    // "NOPE!": vạch hét toả ra từ miệng cô
    if (t >= HIT.nope && t < HIT.nope + .9) {
      const q = ss(seg(t, HIT.nope + .55, HIT.nope + .9)), mx = lp.x - 10, my = lp.y + LP.r * 1.45;
      for (let i = 0; i < 6; i++) { const a = Math.PI + (i - 2.5) * .24, r0 = 90 + 160 * eo(seg(t, HIT.nope, HIT.nope + .35)), r1 = r0 + 70; capsule(c, mx + Math.cos(a) * r0, my + Math.sin(a) * r0, mx + Math.cos(a) * r1, my + Math.sin(a) * r1, 11 * (1 - q), C.cream); }
    }
  }
}
function sAlbum(c, t) {
  ground(c, C.night); stars(c, t, 16, 1080, 1100, 9);             // trời (toạ độ khung)
  look(c, acam(t), () => albumWorld(c, t));
  motes(c, t, { cx: 540, cy: 960 }, 10);
  // "NOPE!": chữ to bay vào (toạ độ khung, giữ yên để đọc), rung
  if (t >= HIT.nope - .1 && t < HIT.nope + 2.1) {
    const p = back(seg(t, HIT.nope - .1, HIT.nope + .1), 2.4), q = ss(seg(t, HIT.nope + 1.75, HIT.nope + 2.1));
    c.save(); c.translate(lerp(1300, 560, Math.min(1, p)), 820); c.rotate(-.08 + Math.sin(t * 30) * .015); const s = Math.max(.01, (1 - q) * (.6 + .4 * p)); c.scale(s, s);
    popText(c, 'NOPE!', 0, 0, 225, C.berry, C.cream, -1, -1, { sh: 13 }); c.restore();
  }
}

/* ---------- vòng lặp: Chirp lại vểnh chân nghe; vòng sóng âm từ cái tai mở ra đúng khung đầu ---------- */
function loopOut(c, t) {
  if (t < HIT.ring) return;
  const s = albumChirp(t), [wx, wy] = chirpRig(s, earRigOf(frontAt(1))), [ex_, ey] = toScreen(acam(t), wx, wy);
  const u = ss(seg(t, HIT.ring, DUR - .06)), H = lerp(0, 2300, u * u);
  const cx = lerp(ex_, 540, u), cy = lerp(ey, 960, u);
  for (let i = 0; i < 3; i++) { const p = ((t - HIT.ring) * 1.6 + i / 3) % 1; c.strokeStyle = C.mint; c.lineWidth = 12 * (1 - p); c.beginPath(); c.arc(cx, cy, H + 30 + p * 240, 0, TAU); c.stroke(); }
  circle(c, cx, cy, H + 24, C.lime); circle(c, cx, cy, H + 10, C.cream);
  c.save(); c.beginPath(); c.arc(cx, cy, H, 0, TAU); c.clip(); REC.mute++; sNight(c, t - DUR, { noTitle: true }); REC.mute--; c.restore();
}

/* ---------- lớp chiều sâu (nền parallax, tiền cảnh, bụi trăng), vệt tốc độ của hook ---------- */
function skyLayer(c, t, cm, k = .35) {
  const pc = { cx: 540 + (cm.cx - 540) * k, cy: 960 + (cm.cy - 960) * k, z: 1 + (cm.z - 1) * k };
  look(c, pc, () => {
    ground(c, C.night); stars(c, t, 30, 1080, 1250, 3);
    for (const [r, a] of [[260, .05], [200, .07], [150, .09]]) circle(c, 930, 660, r, `rgba(255,248,231,${a})`);   // quầng trăng
    moon(c, 930, 660, 118);
    for (let x = -300, i = 0; x < 1500; x += 260, i++) ell(c, x, 1300 + (i % 2) * 30, 230, 130, 0, i % 2 ? '#2F1880' : '#34198C');   // đồi xa
  });
}
function fgLayer(c, t, cm, k = 1.5) {                          // cỏ tối ở hai góc dưới, trôi nhanh hơn máy, lắc nhẹ; không che nhân vật
  const dx = -(cm.cx - 540) * (k - 1) * cm.z, dy = -(cm.cy - 960) * (k - 1) * cm.z, sc = 1 + (cm.z - 1) * .5;
  c.save(); c.translate(dx, dy);
  for (const [x, y, h, a] of [[-30, 1960, 360, .25], [40, 1990, 300, .05], [110, 1975, 240, -.15], [1000, 1980, 340, -.2], [1080, 1960, 300, .1], [930, 2000, 220, .3]]) {
    const sw = Math.sin(t * 1.3 + x * .02) * .06; c.fillStyle = '#22105E'; c.beginPath(); c.moveTo(x - 26 * sc, y); c.quadraticCurveTo(x + Math.sin(a + sw) * h * .5, y - h * .6 * sc, x + Math.sin(a + sw) * h * .45, y - h * sc); c.quadraticCurveTo(x + Math.sin(a + sw) * h * .2 + 10, y - h * .5 * sc, x + 26 * sc, y); c.fill();
  }
  c.restore();
}
function motes(c, t, cm, n = 16) {                              // bụi trăng: chấm kem nhỏ bay lên chậm, lấp lánh
  for (let i = 0; i < n; i++) {
    const ph = (t * .05 + i * .137) % 1, x = ((i * 233) % 1080) + Math.sin(t * .7 + i) * 24 - (cm.cx - 540) * .6, y = 1700 - ph * 1500 - (cm.cy - 960) * .6;
    circle(c, x, y, (2.5 + (i % 3)) * (.6 + .4 * Math.sin(t * 3 + i * 2)), `rgba(255,248,231,${.55 * Math.sin(Math.PI * ph)})`);
  }
}
function speedLines(c, a) {                                    // vệt tốc độ toả từ giữa khung lúc máy lao vào (khối phẳng)
  if (a <= 0) return; c.strokeStyle = `rgba(255,248,231,${.35 * a})`; c.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const ang = i / 18 * TAU + .1, r0 = 520 + (i % 3) * 60, r1 = r0 + 260 * a; c.lineWidth = 10 * a; c.beginPath(); c.moveTo(540 + Math.cos(ang) * r0, 960 + Math.sin(ang) * r0 * 1.4); c.lineTo(540 + Math.cos(ang) * r1, 960 + Math.sin(ang) * r1 * 1.4); c.stroke(); }
}

/* ---------- kính "chụp" cái tai → máy xuyên qua mặt kính → hình trong kính thành sticker → máy lùi ra, lộ trang sổ ---------- */
const SLOT = { x: 280, y: 480, r: 140 };
const stickerDraw = cc => chirpAt(cc, -34, 52, 62, { detail: 1, earGlow: 1, lift: 1, yaw: 1.2 });
function lensScreen(t) { const cm = cam(t), L = lensState(t), [x, y] = toScreen(cm, L.x, L.y); return { x, y, r: L.r * cm.z }; }
function matchCut(c, t) {
  stickerMatchCut(c, t, { t0: HIT.zoomIn[0], t1: HIT.zoomOut[0], t2: HIT.zoomOut[1], lens: lensScreen(HIT.zoomIn[0]), from: cc => sNight(cc, HIT.zoomIn[0]),
    to: (cc, tt) => sAlbum(cc, tt), slot: SLOT, fill: C.mint, draw: stickerDraw });
}
function recallTitle(c, t) {                                   // chữ móc trở lại ở cuối, đúng chỗ và đúng cỡ của khung đầu (vòng lặp liền)
  const a = back(seg(t, HIT.recall, HIT.recall + .32), 2.4);
  hookTitle(c, TITLE.lines, -1, { gone: 1 - a, cy: TITLE.cy });
}

export function drawFilm(c, t) {
  t = clamp(t, 0, DUR - .001);
  c.save();
  const shk = t > HIT.hear && t < HIT.hear + .25 ? 1 - seg(t, HIT.hear, HIT.hear + .25) : 0;   // rung nhẹ khi vòng sóng chạm tai
  if (t >= HIT.zoomIn[0] && t < HIT.zoomOut[1]) matchCut(c, t);
  else if (t < HIT.zoomIn[0]) { c.save(); c.translate(Math.sin(t * 90) * 7 * shk, Math.cos(t * 70) * 5 * shk); sNight(c, t); c.restore(); snapFlash(c, t, HIT.snap, lensScreen(Math.min(t, HIT.zoomIn[0]))); }
  else { sAlbum(c, t); loopOut(c, t); }
  if (t >= HIT.recall) recallTitle(c, t);
  const l = CARDS.find(x => t >= x.t0 && t < x.t1);
  if (l) subtitle(c, l, t, 510, SAFE.subY);                       // (11/2026b) tấm ≤ 7 từ, từ nhấn (subtitleEm), ở vùng an toàn của Shorts
  c.restore();
}
// cho poster.js và sheets.js
export { chirpAt, TITLE };
