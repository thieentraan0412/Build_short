// Ảnh bìa riêng: Shorts 9:16 (poster) và thumbnail YouTube 16:9 (thumb), vẽ bằng đúng code của phim.
// Poster: khung móc (chữ LADYBUG PILE?!, khúc gỗ phủ tuyết, đống bọ rùa, Dot trên đỉnh, Miss Loupe ghé kính).
// Thumbnail: kính lớn lia dọc đống bọ rùa (HUNDREDS!) + chữ móc.
import { C, ground, popText } from '/_shared/kit.js';
import { drawFilm } from './film.js';
export function poster(c) { drawFilm(c, .45); }
export function thumb(c) {
  ground(c, '#8ED6FF');
  c.save(); c.translate(1000, -330); c.scale(.82, .82); drawFilm(c, 7.0, { noSub: true }); c.restore();
  popText(c, 'LADYBUG', 500, 430, 170, C.lemon, C.ink, -1, -1, { read: false, sh: 12 });
  popText(c, 'PILE?!', 500, 690, 250, C.cream, C.berryD, -1, -1, { read: false, sh: 16 });
}
