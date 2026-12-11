// Ảnh bìa riêng: Shorts 9:16 (poster) và thumbnail YouTube 16:9 (thumb), vẽ bằng đúng code của phim.
// Poster: khung móc (bông tuyết trên kính, chữ SIX ARMS? A BUG?!). Thumbnail: kính với sáu cánh đã đánh số + chữ móc.
import { C, ground, popText } from '/_shared/kit.js';
import { drawFilm } from './film.js';
export function poster(c) { drawFilm(c, .45); }
export function thumb(c) {
  ground(c, '#8ED6FF');
  c.save(); c.translate(1000, -300); c.scale(.8, .8); drawFilm(c, 5.0, { noSub: true }); c.restore();
  popText(c, 'SIX ARMS?', 500, 430, 170, C.lemon, C.ink, -1, -1, { read: false, sh: 12 });
  popText(c, 'A BUG?!', 500, 690, 250, C.cream, C.berryD, -1, -1, { read: false, sh: 16 });
}
