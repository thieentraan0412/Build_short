# SHORT-007 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-007` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Glow-Code Bossa" (Si giáng trưởng, bossa nova — phím điện, rim clave, glockenspiel "tiếng của ánh sáng"; điệp khúc "Cold light, beetle wings, secret code!" ở kèn đồ chơi và trống thép). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–48,0 s: Playful Cartoon; 120 BPM; glockenspiel
- **Diễn biến** 3,8–26,0 s: Magical Adventure, Funny Comedy, Playful Cartoon, Bouncy Rhythm, Cute & Sweet; 112–126 BPM; vibraphone, bassoon, sáo, trumpet bịt, xylophone, celesta
- **Cao trào** 26,0–31,4 s: Epic Cartoon; 120 BPM; kèn đồ chơi
- **Kết** 31,4–47,4 s: Happy Kids, Funny Comedy, Bouncy Rhythm, Cute & Sweet; 112–132 BPM; xylophone, clarinet, marimba, trống thép, piano đồ chơi

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,0 s<br>*Mở đầu* | Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — "My tummy can!", đuôi bùng sáng | bất ngờ, tò mò · nhịp vừa | Playful Cartoon<br>bossa nova, Bb | **glockenspiel** (giai điệu) · phím điện · bass gảy · rim click + shaker | 120 | boing + pop từng chữ ×2, nháy sáng (glock) ×2, pop chữ móc, zip vút, giật mình, +5 tiếng khác |
| 3,0–3,8 s<br>*Mở đầu* | Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên | phấn khích · nhịp bừng lên | Nhạc hiệu kênh | **marimba** (giai điệu) · kèn đồ chơi · chuông | 120 | whoosh lao vào kính, logo lấp lánh, stingout |
| 3,8–7,5 s<br>*Diễn biến* | "Let's zoom in!" Trong kính lớn, đèn đuôi của Blink sáng nhịp nhàng; Crumb chìa kẹo dẻo vào ánh đèn: "Fireflies make cold light!" | kỳ diệu, tò mò · nhịp vừa | Magical Adventure<br>rải lơ lửng, Bb | **vibraphone** (giai điệu) · celesta · contrabass · triangle + shaker | 112 | tíc tắc ×3, bước chân |
| 7,5–10,5 s<br>*Diễn biến* | Tíc tắc… kẹo dẻo không chín, râu Crumb thành dấu hỏi; "Look! No fire!"; Crumb nhồm nhoàm ăn; chụp → sticker 1 | hài hước, chờ đợi · nhịp vừa | Funny Comedy<br>shuffle nhảy chân sáo, Bb | **bassoon** (giai điệu) · dây pizzicato · pizzicato trầm · gỗ (mõ, shaker) | 112 | "hử?", nhồm nhoàm, chụp sticker, loé sáng, whoosh mỏng, +1 tiếng khác |
| 10,5–12,5 s<br>*Diễn biến* | Sticker 1 bay lên ô; "Is a firefly a fly?" — bong bóng nghĩ hình con ruồi | thắc mắc, tinh nghịch · nhịp nhanh | Playful Cartoon<br>pop nảy, Bb | **sáo** (giai điệu) · dây pizzicato · bass gảy · trống tom | 126 | bong bóng, trống lăn thì thầm |
| 12,5–13,0 s<br>*Diễn biến* | Bong bóng nghĩ phồng lên… khựng | buồn cười, chờ · nhịp khựng | Khựng · Funny Comedy | vibraphone | — | — |
| 13,0–18,1 s<br>*Diễn biến* | "Nope!" Dot nhảy vào: "I'm a little beetle!" — Blink và Dot cùng bật tấm cánh tách tách: "See? Beetle wing cases!"; chụp → sticker 2 | bất ngờ, vui · nhịp nhanh | Bouncy Rhythm<br>nảy lệch phách, Bb | **trumpet bịt** (giai điệu) · marimba · bass gảy · bongo + shaker | 126 | tách tách (cánh) ×4, pop, nhảy (boing + whoosh), đáp xuống, chụp sticker, +2 tiếng khác |
| 18,1–23,0 s<br>*Diễn biến* | "Blink, any more secrets?" — "No!" (khoanh tay) nhưng đuôi tự nháy lộ… "Oh, okay, yes!" | tinh nghịch, hài · nhịp vừa | Funny Comedy<br>polka, Bb | **xylophone** (giai điệu) · accordion · tuba · mõ hai cao độ | 116 | nháy sáng (glock) ×3, sticker vào ô, quay người, đỏ mặt lấp lánh |
| 23,0–26,0 s<br>*Diễn biến* | "Some fireflies flash a secret code!" Blink nháy ngắn-ngắn-dài, dải mật mã hiện dưới kính; một bạn ở xa nháy đáp | kỳ diệu, bí ẩn vui · nhịp vừa | Cute & Sweet<br>hộp nhạc lấp lánh, Bb | **celesta** (giai điệu) · phím điện · bass gảy · rim click + shaker | 116 | mật mã ánh sáng ×3 |
| 26,0–31,4 s<br>*Cao trào* | Lùi ra toàn cảnh: "Light up, everyone!"; cả vườn nháy theo nhịp dế của Chirp, điệp khúc lần 1 "Cold light, beetle wings, secret code!" (đọc vào phách), ô sticker sáng theo từng cụm; Rollo lăn ngang mặt trăng | phấn khích, vỡ oà · nhịp cao trào | Epic Cartoon<br>cao trào anh hùng, Bb | **kèn đồ chơi** (giai điệu) · piano · dàn dây spiccato · tuba · timpani + snare | 120 | nháy đồng loạt ×6, nháy đáp ×2, whoosh, Rollo lăn, lấp lánh vào điệp khúc |
| 31,4–32,2 s<br>*Kết* | Kính chụp đám đom đóm, máy xuyên mặt kính, sticker 3 dán vào sổ | háo hức · nhịp khựng | Khựng · Happy Kids | **đàn hạc** (giai điệu) · marimba | — | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 32,2–35,4 s<br>*Kết* | Đủ ba sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang | vui, thoả mãn · nhịp vừa | Happy Kids<br>bossa nova, F | **xylophone** (giai điệu) · ukulele · bass gảy · rim click + shaker | 116 | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, zip vút, +3 tiếng khác |
| 35,4–39,5 s<br>*Kết* | Lật trang về vườn đêm: ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp… "Is it winking at me?" | ngờ vực, buồn cười · nhịp vừa | Funny Comedy<br>ragtime piano, Bb | **clarinet** (giai điệu) · piano · tuba · jazz (búng tay, hi-hat, chổi) | 112 | nháy đáp ×3, loé sáng ×2, lật trang, nháy mắt |
| 39,5–42,0 s<br>*Kết* | Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng nhỏ nháy đáp ba lần rồi bay vòng lên vui sướng | vui, ấm áp · nhịp nhanh | Bouncy Rhythm<br>bossa nova, Bb | **marimba** (giai điệu) · phím điện · bass gảy · rim click + shaker | 132 | loé sáng ×3, nháy đáp ×3, zip vút |
| 42,0–45,2 s<br>*Kết* | Điệp khúc lần 2 "Cold light, beetle wings, secret code!": đốm sáng nhỏ nháy theo ba cụm, ba sticker bí mật bật lên trên trời | vui, đọc theo · nhịp nhanh | Happy Kids<br>bossa nova, Bb | **trống thép** (giai điệu) · marimba · bass gảy · vỗ tay + lục lạc | 120 | badgepop ×3, lấp lánh vào điệp khúc, whoosh |
| 45,2–47,4 s<br>*Kết* | "Can YOU blink a secret code?" (trẻ nháy mắt theo); chữ móc trở lại | tinh nghịch, mời gọi · nhịp vừa | Cute & Sweet<br>pop nảy, Bb | **piano đồ chơi** (giai điệu) · đàn hạc · bass gảy · pop (kick, vỗ tay, hi-hat) | 120 | chữ móc trở lại, liftfly |
| 47,4–48,0 s<br>*Mở đầu* | Đốm sáng phình thành vòng tròn, mở về khung đầu (Blink vụt qua kính) | tò mò · nhịp vừa | Playful Cartoon<br>bossa nova, Bb | **glockenspiel** (giai điệu) · phím điện · bass gảy · rim click + shaker | 120 | chuyển cảnh ánh sáng, whoosh |

## Vì sao chọn nhạc này

1. **0,0–3,0 s · Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — "My tummy can!", đuôi bùng sáng** (Playful Cartoon, 120 BPM): Điệu riêng của tập: bossa nova vào ngay giây 0 (rim clave, phím điện, bass gốc – năm) cho đêm vườn lấp lánh; glockenspiel là "tiếng của ánh sáng" xuyên suốt tập, nên móc giới thiệu nó trước. 120 BPM: phách của phim, vòng lặp khớp.
2. **3,0–3,8 s · Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên** (Nhạc hiệu kênh, 120 BPM): Nhạc hiệu 0,8 s của kênh (kèn đồ chơi, marimba tí hon, chuông) ở nốt chủ Si giáng, nối thẳng vào cảnh sau. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
3. **3,8–7,5 s · "Let's zoom in!" Trong kính lớn, đèn đuôi của Blink sáng nhịp nhàng; Crumb chìa kẹo dẻo vào ánh đèn: "Fireflies make cold light!"** (Magical Adventure, 112 BPM): Lần đầu nhìn vào trong kính: rải lơ lửng 112 BPM (bản cũ 100 BPM), celesta rải như ánh sáng lạnh, vibraphone hát trong khoảng nghỉ lời, triangle. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
4. **7,5–10,5 s · Tíc tắc… kẹo dẻo không chín, râu Crumb thành dấu hỏi; "Look! No fire!"; Crumb nhồm nhoàm ăn; chụp → sticker 1** (Funny Comedy, 112 BPM): Trò thử kẹo dẻo là gag nhỏ: pizzicato nhảy chân sáo (bản cũ: rón rén), bassoon "bùm-bùm" đáp sau "No fire!", mõ gỗ giữ nhịp chờ; marimba chạy lên lúc chụp. *Vào cảnh:* nhấn "ta!" ở dải cao (đổi cảnh dưới lời).
5. **10,5–12,5 s · Sticker 1 bay lên ô; "Is a firefly a fly?" — bong bóng nghĩ hình con ruồi** (Playful Cartoon, 126 BPM): Câu đố vui, giọng trưởng (bản cũ: nhịp tim hồi hộp Sol thứ 96 BPM): pop nảy 126 BPM, sáo hỏi, trống tom giữ nhịp tới chỗ khựng. *Vào cảnh:* nốt mồi của nhạc cụ mới.
6. **12,5–13,0 s · Bong bóng nghĩ phồng lên… khựng** (Khựng · Funny Comedy, — BPM): Khựng hài < 0,5 s ở giọng trưởng (một lớp mỏng còn lại, viết tay) để "Nope!" bật ra rõ. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **13,0–18,1 s · "Nope!" Dot nhảy vào: "I'm a little beetle!" — Blink và Dot cùng bật tấm cánh tách tách: "See? Beetle wing cases!"; chụp → sticker 2** (Bouncy Rhythm, 126 BPM): Đáp án bật ra thành màn đồng diễn: nảy lệch phách 126 BPM, marimba chặn hợp âm, bongo, trumpet bịt "wah" đáp theo mỗi cú bật cánh. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
8. **18,1–23,0 s · "Blink, any more secrets?" — "No!" (khoanh tay) nhưng đuôi tự nháy lộ… "Oh, okay, yes!"** (Funny Comedy, 116 BPM): Tật chối "No!… okay, yes" là gag tính cách: polka "oom-pah" 116 BPM ở giọng trưởng (bản cũ: rình rập Mi giáng), tuba, accordion, xylophone lí lắc như cười trộm (polka + kazoo đã quen ở 3 tập). *Vào cảnh:* trống dồn.
9. **23,0–26,0 s · "Some fireflies flash a secret code!" Blink nháy ngắn-ngắn-dài, dải mật mã hiện dưới kính; một bạn ở xa nháy đáp** (Cute & Sweet, 116 BPM): Mật mã ánh sáng là một câu nhạc: hộp nhạc 3+3+2 trên phím điện, rim click của bossa, celesta đáp đúng lúc bạn ở xa nháy lại. *Vào cảnh:* dâng lấp lánh.
10. **26,0–31,4 s · Lùi ra toàn cảnh: "Light up, everyone!"; cả vườn nháy theo nhịp dế của Chirp, điệp khúc lần 1 "Cold light, beetle wings, secret code!" (đọc vào phách), ô sticker sáng theo từng cụm; Rollo lăn ngang mặt trăng** (Epic Cartoon, 120 BPM): Cao trào của tập: dàn dây spiccato, kèn đồ chơi chơi giai điệu điệp khúc dưới câu để trẻ nhớ, timpani mở đầu, tiếng dế của Chirp mỗi phách, vỗ tay phách 2 và 4. 120 BPM vì cả vườn nháy đúng phách của hình. *Vào cảnh:* riser + chũm chọe ngược.
11. **31,4–32,2 s · Kính chụp đám đom đóm, máy xuyên mặt kính, sticker 3 dán vào sổ** (Khựng · Happy Kids, — BPM): Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
12. **32,2–35,4 s · Đủ ba sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang** (Happy Kids, 116 BPM): Sau cao trào là niềm vui thu hoạch: bossa của tập trở lại, ukulele gảy kiểu guitar bossa, xylophone đáp sau câu cửa miệng; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
13. **35,4–39,5 s · Lật trang về vườn đêm: ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp… "Is it winking at me?"** (Funny Comedy, 112 BPM): Gag cần nhạc nhẹ để nghe từng cú lóe: ragtime 112 BPM ở giọng trưởng (bản cũ: rón rén Sol thứ), clarinet hỏi "hử?" giữa các cú lóe, búng tay. *Vào cảnh:* trống dồn.
14. **39,5–42,0 s · Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng nhỏ nháy đáp ba lần rồi bay vòng lên vui sướng** (Bouncy Rhythm, 132 BPM): Gag được giải: bossa nhanh nhất tập (132 BPM), marimba reo theo ba cú nháy đáp. *Vào cảnh:* chuỗi nốt đi xuống.
15. **42,0–45,2 s · Điệp khúc lần 2 "Cold light, beetle wings, secret code!": đốm sáng nhỏ nháy theo ba cụm, ba sticker bí mật bật lên trên trời** (Happy Kids, 120 BPM): Bossa của tập ở cả ban (marimba chặn, vỗ tay): trống thép chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo. *Vào cảnh:* trống dồn.
16. **45,2–47,4 s · "Can YOU blink a secret code?" (trẻ nháy mắt theo); chữ móc trở lại** (Cute & Sweet, 120 BPM): Nảy nhẹ 120 BPM, piano đồ chơi hát, đàn hạc đệm: câu hỏi gọn, ấm; chữ móc trở lại với hợp âm Si giáng. *Vào cảnh:* nốt mồi của nhạc cụ mới.
17. **47,4–48,0 s · Đốm sáng phình thành vòng tròn, mở về khung đầu (Blink vụt qua kính)** (Playful Cartoon, 120 BPM): Mở đầu của vòng sau: bossa của móc bắt đầu lại ngay trước điểm lặp, cùng 120 BPM, nên vòng lặp nghe liền một mạch. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,0 | móc · bossa lấp lánh → logo · nhạc hiệu 0,8 s | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 3,8 | logo · nhạc hiệu 0,8 s → ánh sáng lạnh | viết tay (stinger, khựng, nhạc hiệu) | 120 → 112 |
| 7,5 | ánh sáng lạnh → kẹo dẻo · tíc tắc | nhấn "ta!" ở dải cao (đổi cảnh dưới lời) | 112 |
| 10,5 | kẹo dẻo · tíc tắc → đom đóm là ruồi? | nốt mồi của nhạc cụ mới | 112 → 126 |
| 12,5 | đom đóm là ruồi? → khựng trước "Nope!" | viết tay (stinger, khựng, nhạc hiệu) | 126 → 120 |
| 13,0 | khựng trước "Nope!" → họ bọ cánh cứng · đồng diễn | viết tay (stinger, khựng, nhạc hiệu) | 120 → 126 |
| 18,1 | họ bọ cánh cứng · đồng diễn → "No!" · Oh, okay, yes | trống dồn | 126 → 116 |
| 23,0 | "No!" · Oh, okay, yes → mật mã · hộp nhạc | dâng lấp lánh | 116 |
| 26,0 | mật mã · hộp nhạc → cả vườn · điệp khúc 1 | riser + chũm chọe ngược | 116 → 120 |
| 31,4 | cả vườn · điệp khúc 1 → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 32,2 | chụp → sổ → sổ · bossa sáo | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 35,4 | sổ · bossa sáo → gag · ánh lóe trên kính | trống dồn | 116 → 112 |
| 39,5 | gag · ánh lóe trên kính → nháy đáp · vui | chuỗi nốt đi xuống | 112 → 132 |
| 42,0 | nháy đáp · vui → điệp khúc 2 · ba sticker | trống dồn | 132 → 120 |
| 45,2 | điệp khúc 2 · ba sticker → câu hỏi kết | nốt mồi của nhạc cụ mới | 120 |
| 47,4 | câu hỏi kết → nối vòng lặp | viết tay (stinger, khựng, nhạc hiệu) | 120 |

## Chống trùng lặp

- 17 cảnh nhạc (14 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 7 phong cách nhạc: Playful Cartoon ×3, Funny Comedy ×3, Bouncy Rhythm ×2, Cute & Sweet ×2, Happy Kids ×2, Magical Adventure ×1, Epic Cartoon ×1.
- 12 nhạc cụ hát chính: glockenspiel ×2, xylophone ×2, vibraphone ×1, bassoon ×1, sáo ×1, trumpet bịt ×1, celesta ×1, kèn đồ chơi ×1, clarinet ×1, marimba ×1, trống thép ×1, piano đồ chơi ×1.
- 13 họ nhạc cụ: bass, bộ gõ, chuông, dàn dây, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele, xylophone, đàn hạc.
- BPM: 112, 116, 120, 126, 132 (5 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×7, trống dồn ×3, nốt mồi của nhạc cụ mới ×2, nhấn "ta!" ở dải cao (đổi cảnh dưới lời) ×1, dâng lấp lánh ×1, riser + chũm chọe ngược ×1, chuỗi nốt đi xuống ×1.
- Câu đáp của nhạc giữa các câu thoại: 10.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,0 s | Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — "My tummy can!", đuôi bùng sáng | Playful Cartoon: bossa nova, Bb, 120 BPM, giai điệu glockenspiel · theo bài hát | L01 loupe: nói<br>L02 blink: nói | boing + pop từng chữ ×2, nháy sáng (glock) ×2, pop chữ móc, zip vút, giật mình, +5 tiếng khác |
| 3,0–3,8 s | Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên | Nhạc hiệu kênh | không lời | whoosh lao vào kính, logo lấp lánh, stingout |
| 3,8–7,5 s | "Let's zoom in!" Trong kính lớn, đèn đuôi của Blink sáng nhịp nhàng; Crumb chìa kẹo dẻo vào ánh đèn: "Fireflies make cold light!" | Magical Adventure: rải lơ lửng, Bb, 112 BPM, giai điệu vibraphone · theo bài hát | L03 loupe: nói<br>L04 loupe: nói | tíc tắc ×3, bước chân |
| 7,5–10,5 s | Tíc tắc… kẹo dẻo không chín, râu Crumb thành dấu hỏi; "Look! No fire!"; Crumb nhồm nhoàm ăn; chụp → sticker 1 | Funny Comedy: shuffle nhảy chân sáo, Bb, 112 BPM, giai điệu bassoon · theo bài hát | L05 blink: nói | "hử?", nhồm nhoàm, chụp sticker, loé sáng, whoosh mỏng, +1 tiếng khác |
| 10,5–12,5 s | Sticker 1 bay lên ô; "Is a firefly a fly?" — bong bóng nghĩ hình con ruồi | Playful Cartoon: pop nảy, Bb, 126 BPM, giai điệu sáo · theo bài hát | L06 loupe: nói | bong bóng, trống lăn thì thầm |
| 12,5–13,0 s | Bong bóng nghĩ phồng lên… khựng | Khựng · Funny Comedy | không lời | — |
| 13,0–18,1 s | "Nope!" Dot nhảy vào: "I'm a little beetle!" — Blink và Dot cùng bật tấm cánh tách tách: "See? Beetle wing cases!"; chụp → sticker 2 | Bouncy Rhythm: nảy lệch phách, Bb, 126 BPM, giai điệu trumpet bịt · theo bài hát | L07 loupe: nói<br>L08 blink: nói<br>L09 loupe: nói | tách tách (cánh) ×4, pop, nhảy (boing + whoosh), đáp xuống, chụp sticker, +2 tiếng khác |
| 18,1–23,0 s | "Blink, any more secrets?" — "No!" (khoanh tay) nhưng đuôi tự nháy lộ… "Oh, okay, yes!" | Funny Comedy: polka, Bb, 116 BPM, giai điệu xylophone · theo bài hát | L10 loupe: nói<br>L11 blink: nói<br>L12 blink: nói | nháy sáng (glock) ×3, sticker vào ô, quay người, đỏ mặt lấp lánh |
| 23,0–26,0 s | "Some fireflies flash a secret code!" Blink nháy ngắn-ngắn-dài, dải mật mã hiện dưới kính; một bạn ở xa nháy đáp | Cute & Sweet: hộp nhạc lấp lánh, Bb, 116 BPM, giai điệu celesta · theo bài hát | L12 blink: nói<br>L13 loupe: nói | mật mã ánh sáng ×3 |
| 26,0–31,4 s | Lùi ra toàn cảnh: "Light up, everyone!"; cả vườn nháy theo nhịp dế của Chirp, điệp khúc lần 1 "Cold light, beetle wings, secret code!" (đọc vào phách), ô sticker sáng theo từng cụm; Rollo lăn ngang mặt trăng | Epic Cartoon: cao trào anh hùng, Bb, 120 BPM, giai điệu kèn đồ chơi · theo bài hát | L13 loupe: nói<br>L14 blink: nói<br>L18 loupe: nói | nháy đồng loạt ×6, nháy đáp ×2, whoosh, Rollo lăn, lấp lánh vào điệp khúc |
| 31,4–32,2 s | Kính chụp đám đom đóm, máy xuyên mặt kính, sticker 3 dán vào sổ | Khựng · Happy Kids | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 32,2–35,4 s | Đủ ba sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang | Happy Kids: bossa nova, F, 116 BPM, giai điệu xylophone | L15 albie: nói | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, zip vút, +3 tiếng khác |
| 35,4–39,5 s | Lật trang về vườn đêm: ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp… "Is it winking at me?" | Funny Comedy: ragtime piano, Bb, 112 BPM, giai điệu clarinet | L16 loupe: nói | nháy đáp ×3, loé sáng ×2, lật trang, nháy mắt |
| 39,5–42,0 s | Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng nhỏ nháy đáp ba lần rồi bay vòng lên vui sướng | Bouncy Rhythm: bossa nova, Bb, 132 BPM, giai điệu marimba | không lời | loé sáng ×3, nháy đáp ×3, zip vút |
| 42,0–45,2 s | Điệp khúc lần 2 "Cold light, beetle wings, secret code!": đốm sáng nhỏ nháy theo ba cụm, ba sticker bí mật bật lên trên trời | Happy Kids: bossa nova, Bb, 120 BPM, giai điệu trống thép · theo bài hát | L19 loupe: nói | badgepop ×3, lấp lánh vào điệp khúc, whoosh |
| 45,2–47,4 s | "Can YOU blink a secret code?" (trẻ nháy mắt theo); chữ móc trở lại | Cute & Sweet: pop nảy, Bb, 120 BPM, giai điệu piano đồ chơi · theo bài hát | L17 loupe: nói | chữ móc trở lại, liftfly |
| 47,4–48,0 s | Đốm sáng phình thành vòng tròn, mở về khung đầu (Blink vụt qua kính) | Playful Cartoon: bossa nova, Bb, 120 BPM, giai điệu glockenspiel · theo bài hát | không lời | chuyển cảnh ánh sáng, whoosh |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | Could your tummy glow? | nói | — |  | tummy, glow |
| L02 (1,9 s) | blink | My tummy can! | nói | — |  | can |
| L03 (3,9 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L04 (5,3 s) | loupe | Fireflies make cold light! | nói | — |  | cold, light |
| L05 (8,0 s) | blink | Look! No fire! | nói | — |  | fire |
| L06 (10,6 s) | loupe | Is a firefly a fly? | nói | — |  | firefly, fly |
| L07 (13,0 s) | loupe | Nope! | nói | — |  |  |
| L08 (14,0 s) | blink | I'm a little beetle! | nói | — |  | beetle |
| L09 (15,4 s) | loupe | See? Beetle wing cases! | nói | — |  | beetle, wing, cases |
| L10 (18,2 s) | loupe | Blink, any more secrets? | nói | — |  | secrets |
| L11 (20,4 s) | blink | No, no! | nói | — |  |  |
| L12 (21,8 s) | blink | Oh, okay, yes! | nói | — |  | oh, yes |
| L13 (23,4 s) | loupe | Some fireflies flash a secret code! | nói | — |  | flash, secret, code |
| L14 (26,6 s) | blink | Light up, everyone! | nói | — |  | light |
| L18 (28,4 s) | loupe | Cold light, beetle wings, secret code! | nói | — |  | cold, light, beetle, wings, secret, code |
| L15 (32,5 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L16 (37,9 s) | loupe | Is it winking at me? | nói | — |  | winking |
| L19 (42,4 s) | loupe | Cold light, beetle wings, secret code! | nói | — |  | cold, light, beetle, wings, secret, code |
| L17 (45,4 s) | loupe | Can YOU blink a secret code? | nói | — |  | you, blink, code |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/77); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | zip vút |  |
| 0,1 | giật mình |  |
| 0,1 | boing + pop từng chữ |  |
| 0,2 | nháy sáng (glock) |  |
| 0,5 | nháy sáng (glock) |  |
| 1,1 | đáp xuống |  |
| 1,4 | quay người |  |
| 2,3 | bùng sáng |  |
| 2,5 | loé sáng |  |
| 2,8 | ô sticker hiện |  |
| 3,0 | whoosh lao vào kính |  |
| 3,2 | logo lấp lánh |  |
| 3,7 | stingout |  |
| 4,5 | bước chân |  |
| 6,6 | tíc tắc | ticks |
| 7,0 | tíc tắc | ticks |
| 7,4 | tíc tắc | ticks |
| 7,7 | "hử?" |  |
| 9,2 | nhồm nhoàm |  |
| 9,8 | chụp sticker |  |
| 9,8 | loé sáng |  |
| 9,8 | whoosh mỏng |  |
| 10,4 | sticker vào ô |  |
| 10,8 | bong bóng |  |
| 12,5 | trống lăn thì thầm |  |
| 13,0 | pop |  |
| 13,4 | nhảy (boing + whoosh) |  |
| 13,9 | đáp xuống |  |
| 15,3 | tách tách (cánh) | clacks |
| 15,9 | tách tách (cánh) | clacks |
| 16,4 | tách tách (cánh) | clacks |
| 17,1 | tách tách (cánh) | clacks |
| 17,5 | chụp sticker |  |
| 17,5 | loé sáng |  |
| 17,6 | whoosh mỏng |  |
| 18,1 | sticker vào ô |  |
| 20,2 | quay người |  |
| 20,9 | nháy sáng (glock) | tattle |
| 21,2 | nháy sáng (glock) | tattle |
| 21,4 | nháy sáng (glock) | tattle |
| 21,8 | đỏ mặt lấp lánh |  |
| 24,1 | mật mã ánh sáng | code |
| 24,4 | mật mã ánh sáng | code |
| 25,1 | mật mã ánh sáng | code |
| 26,3 | nháy đáp |  |
| 26,4 | whoosh |  |
| 26,7 | nháy đáp |  |
| 27,4 | Rollo lăn |  |
| 28,4 | lấp lánh vào điệp khúc |  |
| 28,5 | nháy đồng loạt | sync |
| 29,0 | nháy đồng loạt | sync |
| 29,5 | nháy đồng loạt | sync |
| 30,0 | nháy đồng loạt | sync |
| 30,5 | nháy đồng loạt | sync |
| 31,0 | nháy đồng loạt | sync |
| 31,4 | chụp sticker |  |
| 31,4 | whoosh xuyên kính |  |
| 31,8 | whoosh lùi ra sổ |  |
| 32,1 | lật trang |  |
| 32,1 | whoosh mỏng |  |
| 32,2 | dán sticker |  |
| 32,3 | ding |  |
| 32,5 | sticker vào ô |  |
| 32,5 | zip vút |  |
| 33,0 | đếm "1 2 3" | albiecount |
| 33,2 | đếm "1 2 3" | albiecount |
| 33,4 | đếm "1 2 3" | albiecount |
| 33,9 | nhảy (boing + whoosh) |  |
| 34,4 | ực |  |
| 34,5 | chuỗi pop |  |
| 35,4 | lật trang |  |
| 36,3 | loé sáng | glints12 |
| 36,6 | nháy đáp | replies12 |
| 37,0 | loé sáng | glints12 |
| 37,4 | nháy đáp | replies12 |
| 37,6 | nháy đáp | replies12 |
| 39,5 | nháy mắt |  |
| 39,5 | loé sáng | glints3 |
| 39,8 | loé sáng | glints3 |
| 40,0 | loé sáng | glints3 |
| 40,3 | nháy đáp | replies3 |
| 40,5 | nháy đáp | replies3 |
| 40,7 | nháy đáp | replies3 |
| 40,8 | zip vút |  |
| 42,4 | badgepop |  |
| 42,4 | lấp lánh vào điệp khúc |  |
| 43,0 | badgepop |  |
| 43,8 | badgepop |  |
| 45,1 | whoosh |  |
| 46,5 | chữ móc trở lại |  |
| 46,6 | liftfly |  |
| 47,5 | chuyển cảnh ánh sáng |  |
| 47,8 | whoosh |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,0 s · Blink vụt qua sát mặt kính, đuôi nháy chùm, Miss Loupe giật nảy: "Could your tummy glow?" — "My tummy can!", đuôi bùng sáng**

```
Genre: Playful Cartoon kids' music, bossa nova. Mood: cheerful, medium energy, major key (Bb). BPM: 120.
Instruments: glockenspiel, electric piano, plucked bass, rim clicks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Could your tummy glow?"; Blink (high giggly kid voice, British) spoken: "My tummy can!".
Melody: lead glockenspiel answers in the gaps between lines; backing follows the vocal melody's chords, Bb F. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 3.0 s.
```

**3,8–7,5 s · "Let's zoom in!" Trong kính lớn, đèn đuôi của Blink sáng nhịp nhàng; Crumb chìa kẹo dẻo vào ánh đèn: "Fireflies make cold light!"**

```
Genre: Magical Adventure kids' music, floating arpeggios. Mood: cheerful, medium energy, major key (Bb). BPM: 112.
Instruments: vibraphone, celesta, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Miss Loupe (cheerful woman, clear) spoken: "Fireflies make cold light!".
Melody: lead vibraphone answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb F Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with bump. Length: 3.7 s.
```

**7,5–10,5 s · Tíc tắc… kẹo dẻo không chín, râu Crumb thành dấu hỏi; "Look! No fire!"; Crumb nhồm nhoàm ăn; chụp → sticker 1**

```
Genre: Funny Comedy kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (Bb). BPM: 112.
Instruments: bassoon, pizzicato strings, low pizzicato, wood blocks and shaker. Vocal style: Blink (high giggly kid voice, British) spoken: "Look! No fire!".
Melody: lead bassoon answers in the gaps between lines; backing follows the vocal melody's chords, Eb F Bb Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 3.0 s.
```

**10,5–12,5 s · Sticker 1 bay lên ô; "Is a firefly a fly?" — bong bóng nghĩ hình con ruồi**

```
Genre: Playful Cartoon kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (Bb). BPM: 126.
Instruments: flute, pizzicato strings, plucked bass, soft toms. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Is a firefly a fly?".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, Bb Gm Eb F. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.0 s.
```

**12,5–13,0 s · Bong bóng nghĩ phồng lên… khựng**

```
Genre: comic stop. Mood: cheerful, low energy, major key (Bb). BPM: —.
Instruments: vibraphone. Vocal style: instrumental only (no vocals).
Melody: no lead melody, light accompaniment. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.5 s.
```

**13,0–18,1 s · "Nope!" Dot nhảy vào: "I'm a little beetle!" — Blink và Dot cùng bật tấm cánh tách tách: "See? Beetle wing cases!"; chụp → sticker 2**

```
Genre: Bouncy Rhythm kids' music, hopping off-beat groove. Mood: cheerful, high energy, major key (Bb). BPM: 126.
Instruments: muted trumpet, marimba, plucked bass, bongos and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Nope!"; Blink (high giggly kid voice, British) spoken: "I'm a little beetle!"; Miss Loupe (cheerful woman, clear) spoken: "See? Beetle wing cases!".
Melody: lead muted trumpet answers in the gaps between lines; backing follows the vocal melody's chords, Gm Eb F Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 5.1 s.
```

**18,1–23,0 s · "Blink, any more secrets?" — "No!" (khoanh tay) nhưng đuôi tự nháy lộ… "Oh, okay, yes!"**

```
Genre: Funny Comedy kids' music, polka. Mood: cheerful, medium energy, major key (Bb). BPM: 116.
Instruments: xylophone, accordion, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Blink, any more secrets?"; Blink (high giggly kid voice, British) spoken: "No, no!"; Blink (high giggly kid voice, British) spoken: "Oh, okay, yes!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb Bb F. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 4.9 s.
```

**23,0–26,0 s · "Some fireflies flash a secret code!" Blink nháy ngắn-ngắn-dài, dải mật mã hiện dưới kính; một bạn ở xa nháy đáp**

```
Genre: Cute & Sweet kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (Bb). BPM: 116.
Instruments: celesta, electric piano, plucked bass, rim clicks. Vocal style: Blink (high giggly kid voice, British) spoken: "Oh, okay, yes!"; Miss Loupe (cheerful woman, clear) spoken: "Some fireflies flash a secret code!".
Melody: lead celesta answers in the gaps between lines; backing follows the vocal melody's chords, Bb F Bb Eb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 3.0 s.
```

**26,0–31,4 s · Lùi ra toàn cảnh: "Light up, everyone!"; cả vườn nháy theo nhịp dế của Chirp, điệp khúc lần 1 "Cold light, beetle wings, secret code!" (đọc vào phách), ô sticker sáng theo từng cụm; Rollo lăn ngang mặt trăng**

```
Genre: Epic Cartoon kids' music, heroic fanfare. Mood: cheerful, high energy, major key (Bb). BPM: 120.
Instruments: toy horn, piano, spiccato strings, tuba, timpani and snare. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Some fireflies flash a secret code!"; Blink (high giggly kid voice, British) spoken: "Light up, everyone!"; Miss Loupe (cheerful woman, clear) spoken: "Cold light, beetle wings, secret code!".
Melody: lead toy horn answers in the gaps between lines; backing follows the vocal melody's chords, Bb F Bb Eb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 5.4 s.
```

**31,4–32,2 s · Kính chụp đám đom đóm, máy xuyên mặt kính, sticker 3 dán vào sổ**

```
Genre: comic stop. Mood: cheerful, medium energy, major key (Bb). BPM: —.
Instruments: harp, marimba. Vocal style: instrumental only (no vocals).
Melody: lead harp answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.9 s.
```

**32,2–35,4 s · Đủ ba sticker; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang**

```
Genre: Happy Kids kids' music, bossa nova. Mood: cheerful, medium energy, major key (F). BPM: 116.
Instruments: xylophone, ukulele, plucked bass, rim clicks. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead xylophone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.1 s.
```

**35,4–39,5 s · Lật trang về vườn đêm: ánh trăng lóe trên vành kính, đốm sáng dưới cỏ nháy đáp… "Is it winking at me?"**

```
Genre: Funny Comedy kids' music, stride piano. Mood: cheerful, medium energy, major key (Bb). BPM: 112.
Instruments: clarinet, piano, tuba, finger snaps and brushes. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Is it winking at me?".
Melody: lead clarinet answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 4.1 s.
```

**39,5–42,0 s · Miss Loupe nháy mắt, kính lóe ba lần, đốm sáng nhỏ nháy đáp ba lần rồi bay vòng lên vui sướng**

```
Genre: Bouncy Rhythm kids' music, bossa nova. Mood: cheerful, high energy, major key (Bb). BPM: 132.
Instruments: marimba, electric piano, plucked bass, rim clicks. Vocal style: instrumental only (no vocals).
Melody: lead marimba answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.5 s.
```

**42,0–45,2 s · Điệp khúc lần 2 "Cold light, beetle wings, secret code!": đốm sáng nhỏ nháy theo ba cụm, ba sticker bí mật bật lên trên trời**

```
Genre: Happy Kids kids' music, bossa nova. Mood: cheerful, high energy, major key (Bb). BPM: 120.
Instruments: steel drum, marimba, plucked bass, hand claps and tambourine. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Cold light, beetle wings, secret code!".
Melody: lead steel drum answers in the gaps between lines; backing follows the vocal melody's chords, F Bb Eb F. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 3.2 s.
```

**45,2–47,4 s · "Can YOU blink a secret code?" (trẻ nháy mắt theo); chữ móc trở lại**

```
Genre: Cute & Sweet kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (Bb). BPM: 120.
Instruments: toy piano, harp, plucked bass, kick, claps and hi-hat. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Can YOU blink a secret code?".
Melody: lead toy piano answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb F F. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.2 s.
```

**47,4–48,0 s · Đốm sáng phình thành vòng tròn, mở về khung đầu (Blink vụt qua kính)**

```
Genre: Playful Cartoon kids' music, bossa nova. Mood: cheerful, medium energy, major key (Bb). BPM: 120.
Instruments: glockenspiel, electric piano, plucked bass, rim clicks. Vocal style: instrumental only (no vocals).
Melody: lead glockenspiel answers in the gaps between lines; backing follows the vocal melody's chords, Eb F F Bb. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 0.6 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 003, 004, 005, 006, 008, 009, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** bossa nova, chiếm 26 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** rải lơ lửng + vibraphone (010, 016); pop nảy + piano đồ chơi (008).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,0 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 blink · excited · half-sing | móc · bossa lấp lánh | flare, flash, glint, land, slots, startle, titlepop, turn, wordpop, zip | vườn đêm: gió nhẹ, dế xa |
| 3,0–3,8 s · title | mạnh | — | logo · nhạc hiệu 0,8 s | logo, stingout, zoom | vườn đêm: gió nhẹ, dế xa |
| 3,8–7,5 s · cold | thường | L03 loupe · excited · half-sing<br>L04 loupe · surprised · sing-talk | ánh sáng lạnh | steps, tick | vườn đêm: gió nhẹ, dế xa |
| 7,5–10,5 s · mallow | thường | L05 blink · playful · half-sing | kẹo dẻo · tíc tắc | glint, huh, munch, slotstamp, snap, swipe | vườn đêm: gió nhẹ, dế xa |
| 10,5–12,5 s · riddle | thường | L06 loupe · curious · half-sing | đom đóm là ruồi? | bubble, hush | vườn đêm: gió nhẹ, dế xa |
| 12,5–13,0 s · pause | êm | — | khựng trước "Nope!" | — | vườn đêm: gió nhẹ, dế xa |
| 13,0–18,1 s · beetle | mạnh | L07 loupe · playful · sing-talk<br>L08 blink · proud · half-sing<br>L09 loupe · excited · sing-talk | họ bọ cánh cứng · đồng diễn | clack, glint, hop, land, pop, snap, swipe | vườn đêm: gió nhẹ, dế xa |
| 18,1–23,0 s · no | thường | L10 loupe · curious · half-sing<br>L11 blink · playful · speak<br>L12 blink · playful · speak | "No!" · Oh, okay, yes | blush, flash, slotstamp, turn | vườn đêm: gió nhẹ, dế xa |
| 23,0–26,4 s · code | êm | L13 loupe · surprised · sing-talk | mật mã · hộp nhạc<br>cả vườn · điệp khúc 1 | code, reply | vườn đêm: gió nhẹ, dế xa |
| 26,4–31,4 s · chorus1 | cao trào | L14 blink · excited · half-sing<br>L18 loupe · happy · sing | cả vườn · điệp khúc 1 | chorus, reply, roll, swish, sync | vườn đêm: gió nhẹ, dế xa |
| 31,4–31,4 s · snap3 | mạnh | — | chụp → sổ | snap | vườn đêm: gió nhẹ, dế xa |
| 31,4–35,9 s · album | thường | L15 albie · proud · speak | chụp → sổ<br>sổ · bossa sáo<br>gag · ánh lóe trên kính | count, ding, flip, gulp, jump, page, pops, slotstamp, stamp, swipe, zip, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 35,9–39,5 s · gag | êm | L16 loupe · curious · speak | gag · ánh lóe trên kính | glint, reply, wink | vườn đêm: gió nhẹ, dế xa |
| 39,5–42,0 s · joy | mạnh | — | nháy đáp · vui | glint, reply, zip | vườn đêm: gió nhẹ, dế xa |
| 42,0–45,2 s · chorus2 | mạnh | L19 loupe · happy · sing | điệp khúc 2 · ba sticker | badgepop, chorus, swish | vườn đêm: gió nhẹ, dế xa |
| 45,2–48,0 s · cta | thường | L17 loupe · happy · half-sing | câu hỏi kết<br>nối vòng lặp | glowiris, liftfly, recall, swish | vườn đêm: gió nhẹ, dế xa |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 33 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-007` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
