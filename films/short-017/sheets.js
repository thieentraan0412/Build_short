// Trang kiểm tra: bảng nhân vật của tập và storyboard, vẽ bằng đúng code của phim.
import { C, ground, subFont } from '/_shared/kit.js';
import { drawChar } from '/_shared/characters/stage.js';
import { BY } from '/_shared/characters/cast/index.js';
import { ex, loupe, ARM } from '/_shared/episode.js';
import { drawFilm } from './film.js';
import { BOARD } from './timeline.js';
import { beeBall, scarfRoll, miniBee, hiveBox, hiveStand, cobweb, W } from './props.js';

const label = (c, s, x, y, px = 26, f = C.ink) => { c.font = subFont(px); c.fillStyle = f; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, x, y); };
export function modelSheet(c) {
  ground(c, C.cream); label(c, 'SHORT-017 · Bees Shiver to Keep Warm! · model sheet (style v2, cheer)', 40, 50, 34);
  loupe(c, 260, 520, 120, { E: ex(BY.loupe, 'happy'), pose: { ...ARM.peer, scarf: true } }); label(c, 'Miss Loupe (scarf)', 150, 1260, 26);
  loupe(c, 620, 520, 120, { E: ex(BY.loupe, 'surprised'), pose: { handL: [.28, -1.18, .78], handR: [-.28, -1.12, .78], elbowL: [-.78, -1.0, .55], elbowR: [.78, -1.0, .55] } }); label(c, 'Miss Loupe (brrr, no scarf)', 500, 1260, 26);
  drawChar(c, BY.waggle, { x: 1000, y: 700, k: 110, yaw: .35, expr: ex(BY.waggle, 'excited'), pose: { lift: .1, wing: 0 } }); label(c, 'Waggle (shivering: wings still)', 880, 760, 26);
  drawChar(c, BY.spindle, { x: 1000, y: 1000, k: 60, yaw: .2, lean: Math.PI, expr: ex(BY.spindle, 'happy') }); label(c, 'Spindle cameo (upside down)', 880, 1100, 26);
  c.fillStyle = W.coldA; c.fillRect(1260, 120, 600, 520); beeBall(c, 1560, 380, 150, 0, { heat: 1, huddle: 1, shiver: .6, detail: 1 }); label(c, 'Warm view: the bee ball', 1280, 670, 26);
  scarfRoll(c, 1560, 1000, 1.1, .3, .8, 0); label(c, 'Scarf full of bees', 1400, 1050, 26);
  for (let i = 0; i < 5; i++) miniBee(c, 1320 + i * 110, 1200, 2.2, 0, i);
  c.save(); c.translate(1350, 1150); hiveStand(c); c.restore();
}
export function storyboard(c, W_, H, off) {
  ground(c, C.ink); label(c, 'SHORT-017 — storyboard (frames drawn with the film\'s own code)', 30, 44, 30, C.cream);
  const fw = 340, fh = 604, gap = 26;
  BOARD.forEach((b, i) => {
    const x = gap + (i % 5) * (fw + gap), y = 84 + Math.floor(i / 5) * (fh + 160);
    const oc = off.getContext('2d'); oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, 1080, 1920); drawFilm(oc, b.t);
    c.drawImage(off, x, y, fw, fh); label(c, `${b.shot} · ${b.frame} · ${b.dur}`, x, y + fh + 24, 18, C.cream); label(c, b.line, x, y + fh + 54, 18, C.lemon);
  });
}
