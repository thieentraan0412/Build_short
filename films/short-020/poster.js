// Ảnh bìa riêng: Shorts 9:16 (poster) và thumbnail YouTube 16:9 (thumb), vẽ bằng đúng code của phim.
// Poster: khung móc (chữ A SPIDER / A BUG?!, Spindle lộn ngược trước kính, Albie, Miss Loupe). Thumbnail: cận mặt tám mắt với tám Miss Loupe + chữ móc.
import { C, ground, popText } from '/_shared/kit.js';
import { drawFilm } from './film.js';
export function poster(c) { drawFilm(c, .45); }
export function thumb(c) {
  ground(c, '#7FCBFF');
  c.save(); c.translate(1000, -300); c.scale(.8, .8); drawFilm(c, 23.9, { noSub: true }); c.restore();
  popText(c, 'A SPIDER', 500, 430, 170, C.lemon, C.ink, -1, -1, { read: false, sh: 12 });
  popText(c, 'A BUG?!', 500, 690, 250, C.cream, C.berryD, -1, -1, { read: false, sh: 16 });
}
