// Ảnh bìa riêng: Shorts 9:16 (poster) và thumbnail YouTube 16:9 (thumb), vẽ bằng đúng code của phim (khung điệp khúc 1: Waggle run giữa quả bóng ong).
import { C, popText } from '/_shared/kit.js';
import { drawFilm } from './film.js';
export function poster(c) {
  drawFilm(c, 9.85, { noSub: true });
  popText(c, 'BEES', 540, 1580, 190, C.lemon, C.ink, -1, -1, { read: false, sh: 14 });
  popText(c, 'SHIVER!', 540, 1760, 170, C.cream, C.berryD, -1, -1, { read: false, sh: 13 });
}
export function thumb(c) {
  c.save(); c.translate(420, -380); drawFilm(c, 9.85, { noSub: true }); c.restore();
  popText(c, 'BEES', 320, 380, 170, C.lemon, C.ink, -1, -1, { read: false, sh: 13 });
  popText(c, 'SHIVER!', 320, 600, 136, C.cream, C.berryD, -1, -1, { read: false, sh: 12 });
}
