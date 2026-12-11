# SHORT-010 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-010` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Rewind Pond Hop" (Mi giáng trưởng, lễ hội samba nghìn Crumb; mô-típ bốn nốt của Zip đi lên khi bay tới, đi ngược xuống khi bay lùi; điệp khúc "Big eyes, tiny eyes, flying backwards!" ở trumpet và trống thép). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–48,0 s: Funny Comedy; 120 BPM; dây pizzicato
- **Diễn biến** 4,3–18,8 s: Magical Adventure, Funny Comedy, Bouncy Rhythm; 108–132 BPM; glockenspiel, clarinet, bassoon trầm, xylophone, vibraphone
- **Cao trào** 18,8–29,1 s: Cute & Sweet, Happy Kids, Epic Cartoon, Funny Comedy; 108–124 BPM; piano đồ chơi, marimba, trumpet, trombone
- **Kết** 29,1–47,4 s: Epic Cartoon, Happy Kids, Funny Comedy, Playful Cartoon; 112–124 BPM; kèn đồ chơi, accordion, dây pizzicato, sáo, trống thép, kazoo

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,5 s<br>*Mở đầu* | Crumb nhón chân rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?" | tinh nghịch, bất ngờ · nhịp vừa | Funny Comedy<br>shuffle nhảy chân sáo, Eb | **dây pizzicato** (giai điệu) · bassoon · pizzicato trầm · gỗ (mõ, shaker) | 120 | tiptoe ×4, boing + pop từng chữ ×2, pop chữ móc, peek, zip vút, +5 tiếng khác |
| 3,5–4,3 s<br>*Mở đầu* | Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **marimba** (giai điệu) · kèn đồ chơi · chuông | 120 | whoosh lao vào kính, logo lấp lánh, stingout |
| 4,3–8,3 s<br>*Diễn biến* | "Let's zoom in!" — kính soi đầu Zip: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu: "Its eyes cover most of its head!" | kỳ diệu, tò mò · nhịp vừa | Magical Adventure<br>phiêu lưu nước kiệu, Eb | **glockenspiel** (giai điệu) · đàn hạc · contrabass · triangle + shaker | 108 | shine, lấp lánh |
| 8,3–11,7 s<br>*Diễn biến* | Vòng nhìn loang quanh Zip; Crumb rón rén đi một vòng, con ngươi của Zip theo mãi: "So it sees almost all around!"; chụp → sticker 1 | buồn cười, bị bắt quả tang · nhịp vừa | Funny Comedy<br>pop nảy, Eb | **clarinet** (giai điệu) · dây pizzicato · tuba · mõ hai cao độ | 116 | tiptoe ×5, peek ×3, ring, tiếng cười, chụp sticker, +1 tiếng khác |
| 11,7–13,3 s<br>*Diễn biến* | Crumb thì thầm: "Can I sneak up on it?" rồi rón rén tới gần Zip từ phía sau | tinh nghịch, háo hức · nhịp nhanh | Bouncy Rhythm<br>phi ngựa (nhịp kép), Eb | **bassoon trầm** (giai điệu) · pizzicato trầm · contrabass · chổi trống | 120 (cảm giác 240) | tiptoe ×3, sticker vào ô |
| 13,3–14,0 s<br>*Diễn biến* | Crumb nhún xuống, sắp vồ… khựng hài | tinh nghịch, chờ · nhịp khựng | Khựng · Funny Comedy | vibraphone | — | trống lăn thì thầm, nhảy (boing + whoosh), rewind |
| 14,0–17,0 s<br>*Diễn biến* | "Nope!" — Zip bay lùi vụt đi, Crumb vồ trượt; "It can even fly backwards!" Zip bay tới, bay lùi lần nữa | bất ngờ, phấn khích · nhịp nhanh | Bouncy Rhythm<br>samba lễ hội, Eb | **xylophone** (giai điệu) · marimba · bass gảy · samba (surdo, tamborim, agogô, ganzá) | 132 | flop, zip vút, rewind, hover |
| 17,0–18,8 s<br>*Diễn biến* | Zip đứng yên giữa trời trên đầu Crumb, cánh mờ nhoè; Crumb nhảy với; chụp → sticker 2 | ngạc nhiên, lơ lửng · nhịp vừa | Magical Adventure<br>rải lơ lửng, Ab | **vibraphone** (giai điệu) · đàn hạc · bass gảy | 108 | nhảy (boing + whoosh), chụp sticker, whoosh mỏng |
| 18,8–21,8 s<br>*Cao trào* | Kính đẩy vào vòm mắt và phình ra phủ cả khung: tổ ong hàng nghìn ô, "Each eye has thousands of tiny eyes!" | kinh ngạc · nhịp vừa | Cute & Sweet<br>hộp nhạc lấp lánh, Eb | **piano đồ chơi** (giai điệu) · celesta · bass gảy · triangle + shaker | 108 | sticker vào ô, dive, facets, pop, pop bật lên, +1 tiếng khác |
| 21,8–23,6 s<br>*Cao trào* | Crumb ló vào, mỗi ô mắt hiện một Crumb tí hon: "Hi there, everybody!" — nghìn Crumb vẫy tay theo | vui sướng, buồn cười · nhịp cao trào | Happy Kids<br>samba lễ hội, Eb | **marimba** (giai điệu) · ukulele · bass gảy · samba (surdo, tamborim, agogô, ganzá) | 124 | wave |
| 23,6–26,7 s<br>*Cao trào* | Điệp khúc lần 1 "Big eyes, tiny eyes, flying backwards!" (đọc vào phách): nghìn Crumb nhảy theo ba cụm từ (giơ tay · nhón chân · ngả người lùi), ô sticker sáng theo; Crumb thè lưỡi | phấn khích, vỡ oà · nhịp cao trào | Epic Cartoon<br>cao trào anh hùng, Eb | **trumpet** (giai điệu) · dàn dây spiccato · tuba · timpani + snare | 124 | dance ×3, lấp lánh vào điệp khúc, raspberry, zoomback |
| 26,7–29,1 s<br>*Cao trào* | Kính lùi ra; Miss Loupe cười: "That's a lot of Crumbs!"; Zip và Crumb cùng cười | buồn cười · nhịp vừa | Funny Comedy<br>ragtime piano, Eb | **trombone** (giai điệu) · piano · tuba · diễu hành (snare, lục lạc) | 124 | tiếng cười |
| 29,1–30,1 s<br>*Kết* | Kính "chụp", máy xuyên mặt kính, sticker 3 dán vào sổ | háo hức · nhịp khựng | Khựng · Happy Kids | **đàn hạc** (giai điệu) · marimba | — | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 30,1–33,2 s<br>*Kết* | Đủ ba sticker; Zip bay lùi vào; Albie: "Six legs? In you go!", Zip lao vào trang đúng "go!" | tự hào, vui · nhịp vừa | Epic Cartoon<br>samba lễ hội, Eb | **kèn đồ chơi** (giai điệu) · marimba · bass gảy · samba (surdo, tamborim, agogô, ganzá) | 116 | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, rewind, +3 tiếng khác |
| 33,2–37,6 s<br>*Kết* | Crumb xin cầm kính; Miss Loupe nháy mắt: "Not yet, Crumb!"; Crumb cười trừ | nũng nịu, vui · nhịp vừa | Happy Kids<br>ukulele nắng, Ab | **accordion** (giai điệu) · ukulele · bass gảy · chổi trống | 112 | lật trang, whoosh, Rollo lăn, deflate |
| 37,6–40,2 s<br>*Kết* | Crumb thấy Zip trên ngọn cỏ nến, lại rón rén tới; Zip bay lùi vụt ra khỏi khung phải; "One, two, three…" | tinh nghịch, vui · nhịp vừa | Funny Comedy<br>shuffle nhảy chân sáo, Eb | **dây pizzicato** (giai điệu) · bassoon · pizzicato trầm · gỗ (mõ, shaker) | 120 | tiptoe ×4, ding, rewind, "hử?" |
| 40,2–42,0 s<br>*Kết* | Crumb hét "boo!" vào chỗ trống; đúng lúc đó Zip vào lại từ khung trái, đuôi chạm Crumb; Crumb giật bắn, ngã ngồi cười | háo hức → bất ngờ vui · nhịp nhanh | Funny Comedy<br>nảy lệch phách, Eb | **sáo** (giai điệu) · ukulele · bass gảy · bongo + shaker | 124 | rewind, gõ nhẹ, boing, bump, tiếng cười |
| 42,0–45,3 s<br>*Kết* | Điệp khúc lần 2 "Big eyes, tiny eyes, flying backwards!": ba sticker bí mật bật lên trên trời theo ba cụm, Crumb nhảy theo, Zip bay lùi một vòng | vui, đọc theo · nhịp nhanh | Happy Kids<br>samba lễ hội, Eb | **trống thép** (giai điệu) · marimba · bass gảy · samba (surdo, tamborim, agogô, ganzá) | 124 | badgepop ×3, lấp lánh vào điệp khúc, chạy lon ton |
| 45,3–47,4 s<br>*Kết* | "Can YOU see who's behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại | vui, mời gọi · nhịp vừa | Playful Cartoon<br>polka, Eb | **kazoo** (giai điệu) · ukulele · tuba · đồ chơi (vỗ tay, shaker, phách gỗ) | 124 | tiptoe ×2, zip vút, chữ móc trở lại |
| 47,4–48,0 s<br>*Mở đầu* | Crumb lại nhón chân rón rén sau lưng Miss Loupe (đúng khung đầu) | tinh nghịch · nhịp vừa | Funny Comedy<br>shuffle nhảy chân sáo, Eb | **dây pizzicato** (giai điệu) · bassoon · pizzicato trầm · gỗ (mõ, shaker) | 120 | tiptoe ×2, đáp xuống |

## Vì sao chọn nhạc này

1. **0,0–3,5 s · Crumb nhón chân rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?"** (Funny Comedy, 120 BPM): Nhảy chân sáo 120 BPM (phách của phim, vòng lặp khớp): pizzicato hát nhón từng bước, bassoon đệm như đang nín cười. Trẻ thấy Crumb, Miss Loupe thì không, nên nhạc "rình" cùng trẻ; sáo và glockenspiel chạy mô-típ bốn nốt đi lên khi Zip vụt lên (viết tay).
2. **3,5–4,3 s · Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên** (Nhạc hiệu kênh, 120 BPM): Nhạc hiệu 0,8 s của kênh (band.sting) ở Mi giáng, khớp đúng cú lao vào kính. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
3. **4,3–8,3 s · "Let's zoom in!" — kính soi đầu Zip: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu: "Its eyes cover most of its head!"** (Magical Adventure, 108 BPM): Phiêu lưu 108 BPM, đàn hạc đệm, glockenspiel hát như tia lấp lánh trên mắt; đàn hạc vuốt lên khi vòm mắt sáng viền (viết tay, nhỏ dưới lời). *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
4. **8,3–11,7 s · Vòng nhìn loang quanh Zip; Crumb rón rén đi một vòng, con ngươi của Zip theo mãi: "So it sees almost all around!"; chụp → sticker 1** (Funny Comedy, 116 BPM): Pop nảy 116 BPM: mỗi lần con ngươi trượt theo là một nốt marimba (viết tay); clarinet cười khúc khích khi Crumb bị bắt gặp, trumpet bịt "bị bắt rồi". *Vào cảnh:* trống dồn.
5. **11,7–13,3 s · Crumb thì thầm: "Can I sneak up on it?" rồi rón rén tới gần Zip từ phía sau** (Bouncy Rhythm, 120 (cảm giác 240) BPM): Phi ngựa nhịp kép 120 BPM ở giọng trưởng, chổi trống nhỏ dưới lời (không nhịp tim hồi hộp): câu hỏi thì thầm vẫn nổi lên và trẻ háo hức đoán. *Vào cảnh:* trống dồn.
6. **13,3–14,0 s · Crumb nhún xuống, sắp vồ… khựng hài** (Khựng · Funny Comedy, — BPM): Khựng hài < 0,8 s ở giọng trưởng (một lớp mỏng: vibraphone run run, trống lăn thì thầm, viết tay) để "Nope!" bật ra rõ. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **14,0–17,0 s · "Nope!" — Zip bay lùi vụt đi, Crumb vồ trượt; "It can even fly backwards!" Zip bay tới, bay lùi lần nữa** (Bouncy Rhythm, 132 BPM): Điệu riêng của tập vào lần đầu: samba 132 BPM (surdo, tamborim, agogô) cho màn bay tới – bay lùi; mô-típ của Zip chạy NGƯỢC xuống mỗi lần Zip bay lùi và đi lên khi bay tới (viết tay), nghe ra "tua ngược". *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
8. **17,0–18,8 s · Zip đứng yên giữa trời trên đầu Crumb, cánh mờ nhoè; Crumb nhảy với; chụp → sticker 2** (Magical Adventure, 108 BPM): Rải lơ lửng 108 BPM, không trống: nhạc "đứng yên" cùng Zip; vibraphone ngân như cánh rung, rồi hát giai điệu đặc trưng của tập. *Vào cảnh:* dâng lấp lánh.
9. **18,8–21,8 s · Kính đẩy vào vòm mắt và phình ra phủ cả khung: tổ ong hàng nghìn ô, "Each eye has thousands of tiny eyes!"** (Cute & Sweet, 108 BPM): Hộp nhạc lấp lánh 108 BPM: toy piano và celesta nhỏ như từng ô mắt; đàn hạc vuốt lên dài theo cú đẩy vào mắt (viết tay). *Vào cảnh:* nốt mồi của nhạc cụ mới.
10. **21,8–23,6 s · Crumb ló vào, mỗi ô mắt hiện một Crumb tí hon: "Hi there, everybody!" — nghìn Crumb vẫy tay theo** (Happy Kids, 124 BPM): Lễ hội samba 124 BPM (ukulele chặn như cavaquinho, marimba hát), như một lễ hội nghìn Crumb; làn mưa nốt toy piano lan từ giữa ra khi các hình phản chiếu hiện lên (viết tay). *Vào cảnh:* riser + chũm chọe ngược.
11. **23,6–26,7 s · Điệp khúc lần 1 "Big eyes, tiny eyes, flying backwards!" (đọc vào phách): nghìn Crumb nhảy theo ba cụm từ (giơ tay · nhón chân · ngả người lùi), ô sticker sáng theo; Crumb thè lưỡi** (Epic Cartoon, 124 BPM): Cao trào của tập: dàn dây spiccato, trumpet chơi giai điệu điệp khúc dưới câu để trẻ nhớ, timpani mở đầu, vỗ tay phách 2 và 4. *Vào cảnh:* dâng lấp lánh.
12. **26,7–29,1 s · Kính lùi ra; Miss Loupe cười: "That's a lot of Crumbs!"; Zip và Crumb cùng cười** (Funny Comedy, 124 BPM): Ragtime piano cho câu đùa, trombone "wah" cười theo; đàn hạc vuốt xuống khi kính lùi ra (viết tay). *Vào cảnh:* còi trượt xuống "bwomp".
13. **29,1–30,1 s · Kính "chụp", máy xuyên mặt kính, sticker 3 dán vào sổ** (Khựng · Happy Kids, — BPM): Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
14. **30,1–33,2 s · Đủ ba sticker; Zip bay lùi vào; Albie: "Six legs? In you go!", Zip lao vào trang đúng "go!"** (Epic Cartoon, 116 BPM): Samba của tập trở lại ở sổ, 116 BPM, kèn đồ chơi đáp: đủ ba bí mật là một lễ hội nhỏ; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
15. **33,2–37,6 s · Crumb xin cầm kính; Miss Loupe nháy mắt: "Not yet, Crumb!"; Crumb cười trừ** (Happy Kids, 112 BPM): Ukulele nắng 112 BPM ở La giáng, accordion hát vui; trombone "wah-WAH" đi lên tinh nghịch khi Crumb cười trừ (viết tay). *Vào cảnh:* trống dồn.
16. **37,6–40,2 s · Crumb thấy Zip trên ngọn cỏ nến, lại rón rén tới; Zip bay lùi vụt ra khỏi khung phải; "One, two, three…"** (Funny Comedy, 120 BPM): Nhạc rón rén của móc trở lại y nguyên (reprise): cùng mạch "Crumb đi rình". Mô-típ của Zip chạy ngược xuống khi Zip bay lùi ra (viết tay). *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
17. **40,2–42,0 s · Crumb hét "boo!" vào chỗ trống; đúng lúc đó Zip vào lại từ khung trái, đuôi chạm Crumb; Crumb giật bắn, ngã ngồi cười** (Funny Comedy, 124 BPM): Nảy lệch phách 124 BPM: "boo!" là cú chặn cả dàn hợp âm Mi giáng trưởng (viết tay), còi trượt lên khi Crumb giật bắn; sáo cười theo. *Vào cảnh:* trống dồn.
18. **42,0–45,3 s · Điệp khúc lần 2 "Big eyes, tiny eyes, flying backwards!": ba sticker bí mật bật lên trên trời theo ba cụm, Crumb nhảy theo, Zip bay lùi một vòng** (Happy Kids, 124 BPM): Samba của tập ở cả ban (marimba chặn, vỗ tay): trống thép chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo. *Vào cảnh:* riser + chũm chọe ngược.
19. **45,3–47,4 s · "Can YOU see who's behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại** (Playful Cartoon, 124 BPM): Polka 124 BPM, kazoo cười; dưới câu hỏi kết nhạc nhỏ lại để trẻ trả lời; chữ móc trở lại với hợp âm Mi giáng. *Vào cảnh:* nốt mồi của nhạc cụ mới.
20. **47,4–48,0 s · Crumb lại nhón chân rón rén sau lưng Miss Loupe (đúng khung đầu)** (Funny Comedy, 120 BPM): Mở đầu của vòng sau: nhạc rón rén của móc bắt đầu lại ngay sau câu hỏi kết, cùng 120 BPM, nên vòng lặp nghe liền một mạch. Phần kết của tập là polka ở cảnh trước. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,5 | móc · Crumb rón rén → logo · nhạc hiệu 0,8 s | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 4,3 | logo · nhạc hiệu 0,8 s → bí mật 1 · mắt chiếm gần hết đầu | viết tay (stinger, khựng, nhạc hiệu) | 120 → 108 |
| 8,3 | bí mật 1 · mắt chiếm gần hết đầu → Crumb đi một vòng, mắt theo mãi | trống dồn | 108 → 116 |
| 11,7 | Crumb đi một vòng, mắt theo mãi → bí mật 2 · "Can I sneak up on it?" | trống dồn | 116 → 120 |
| 13,3 | bí mật 2 · "Can I sneak up on it?" → khựng trước "Nope!" | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 14,0 | khựng trước "Nope!" → "Nope!" · Zip bay lùi | viết tay (stinger, khựng, nhạc hiệu) | 120 → 132 |
| 17,0 | "Nope!" · Zip bay lùi → đứng yên giữa trời | dâng lấp lánh | 132 → 108 |
| 18,8 | đứng yên giữa trời → vào mắt kép | nốt mồi của nhạc cụ mới | 108 |
| 21,8 | vào mắt kép → hàng nghìn Crumb tí hon | riser + chũm chọe ngược | 108 → 124 |
| 23,6 | hàng nghìn Crumb tí hon → điệp khúc 1 · nghìn Crumb nhảy | dâng lấp lánh | 124 |
| 26,7 | điệp khúc 1 · nghìn Crumb nhảy → "That's a lot of Crumbs!" | còi trượt xuống "bwomp" | 124 |
| 29,1 | "That's a lot of Crumbs!" → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 124 → 120 |
| 30,1 | chụp → sổ → sổ · samba | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 33,2 | sổ · samba → gag · "Can I hold the lens now?" | trống dồn | 116 → 112 |
| 37,6 | gag · "Can I hold the lens now?" → gag · lại rón rén | viết tay (stinger, khựng, nhạc hiệu) | 112 → 120 |
| 40,2 | gag · lại rón rén → "…boo!" · giật bắn | trống dồn | 120 → 124 |
| 42,0 | "…boo!" · giật bắn → điệp khúc 2 · ba sticker | riser + chũm chọe ngược | 124 |
| 45,3 | điệp khúc 2 · ba sticker → câu hỏi kết | nốt mồi của nhạc cụ mới | 124 |
| 47,4 | câu hỏi kết → lại rón rén (nối vòng lặp) | viết tay (stinger, khựng, nhạc hiệu) | 124 → 120 |

## Chống trùng lặp

- 20 cảnh nhạc (17 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 7 phong cách nhạc: Funny Comedy ×6, Happy Kids ×3, Magical Adventure ×2, Bouncy Rhythm ×2, Epic Cartoon ×2, Cute & Sweet ×1, Playful Cartoon ×1.
- 15 nhạc cụ hát chính: dây pizzicato ×3, glockenspiel ×1, clarinet ×1, bassoon trầm ×1, xylophone ×1, vibraphone ×1, piano đồ chơi ×1, marimba ×1, trumpet ×1, trombone ×1, kèn đồ chơi ×1, accordion ×1, sáo ×1, trống thép ×1, kazoo ×1.
- 13 họ nhạc cụ: bass, bộ gõ, chuông, dàn dây, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele, xylophone, đàn hạc.
- BPM: 108, 112, 116, 120, 124, 132 (6 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×8, trống dồn ×4, dâng lấp lánh ×2, nốt mồi của nhạc cụ mới ×2, riser + chũm chọe ngược ×2, còi trượt xuống "bwomp" ×1.
- Câu đáp của nhạc giữa các câu thoại: 10.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,5 s | Crumb nhón chân rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?" | Funny Comedy: shuffle nhảy chân sáo, Eb, 120 BPM, giai điệu dây pizzicato · theo bài hát | L01 loupe: nói<br>L02 crumb: nói | tiptoe ×4, boing + pop từng chữ ×2, pop chữ móc, peek, zip vút, +5 tiếng khác |
| 3,5–4,3 s | Miss Loupe giơ kính, máy lao vào mặt kính, logo bật lên | Nhạc hiệu kênh | không lời | whoosh lao vào kính, logo lấp lánh, stingout |
| 4,3–8,3 s | "Let's zoom in!" — kính soi đầu Zip: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu: "Its eyes cover most of its head!" | Magical Adventure: phiêu lưu nước kiệu, Eb, 108 BPM, giai điệu glockenspiel · theo bài hát | L03 loupe: nói<br>L04 loupe: nói | shine, lấp lánh |
| 8,3–11,7 s | Vòng nhìn loang quanh Zip; Crumb rón rén đi một vòng, con ngươi của Zip theo mãi: "So it sees almost all around!"; chụp → sticker 1 | Funny Comedy: pop nảy, Eb, 116 BPM, giai điệu clarinet · theo bài hát | L05 loupe: nói | tiptoe ×5, peek ×3, ring, tiếng cười, chụp sticker, +1 tiếng khác |
| 11,7–13,3 s | Crumb thì thầm: "Can I sneak up on it?" rồi rón rén tới gần Zip từ phía sau | Bouncy Rhythm: phi ngựa (nhịp kép), Eb, 120 (cảm giác 240) BPM, giai điệu bassoon trầm · theo bài hát | L06 crumb: nói | tiptoe ×3, sticker vào ô |
| 13,3–14,0 s | Crumb nhún xuống, sắp vồ… khựng hài | Khựng · Funny Comedy | không lời | trống lăn thì thầm, nhảy (boing + whoosh), rewind |
| 14,0–17,0 s | "Nope!" — Zip bay lùi vụt đi, Crumb vồ trượt; "It can even fly backwards!" Zip bay tới, bay lùi lần nữa | Bouncy Rhythm: samba lễ hội, Eb, 132 BPM, giai điệu xylophone · theo bài hát | L07 loupe: nói<br>L08 loupe: nói | flop, zip vút, rewind, hover |
| 17,0–18,8 s | Zip đứng yên giữa trời trên đầu Crumb, cánh mờ nhoè; Crumb nhảy với; chụp → sticker 2 | Magical Adventure: rải lơ lửng, Ab, 108 BPM, giai điệu vibraphone | không lời | nhảy (boing + whoosh), chụp sticker, whoosh mỏng |
| 18,8–21,8 s | Kính đẩy vào vòm mắt và phình ra phủ cả khung: tổ ong hàng nghìn ô, "Each eye has thousands of tiny eyes!" | Cute & Sweet: hộp nhạc lấp lánh, Eb, 108 BPM, giai điệu piano đồ chơi · theo bài hát | L09 loupe: nói | sticker vào ô, dive, facets, pop, pop bật lên, +1 tiếng khác |
| 21,8–23,6 s | Crumb ló vào, mỗi ô mắt hiện một Crumb tí hon: "Hi there, everybody!" — nghìn Crumb vẫy tay theo | Happy Kids: samba lễ hội, Eb, 124 BPM, giai điệu marimba · theo bài hát | L10 crumb: nói | wave |
| 23,6–26,7 s | Điệp khúc lần 1 "Big eyes, tiny eyes, flying backwards!" (đọc vào phách): nghìn Crumb nhảy theo ba cụm từ (giơ tay · nhón chân · ngả người lùi), ô sticker sáng theo; Crumb thè lưỡi | Epic Cartoon: cao trào anh hùng, Eb, 124 BPM, giai điệu trumpet · theo bài hát | L17 loupe: nói | dance ×3, lấp lánh vào điệp khúc, raspberry, zoomback |
| 26,7–29,1 s | Kính lùi ra; Miss Loupe cười: "That's a lot of Crumbs!"; Zip và Crumb cùng cười | Funny Comedy: ragtime piano, Eb, 124 BPM, giai điệu trombone · theo bài hát | L11 loupe: nói | tiếng cười |
| 29,1–30,1 s | Kính "chụp", máy xuyên mặt kính, sticker 3 dán vào sổ | Khựng · Happy Kids | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 30,1–33,2 s | Đủ ba sticker; Zip bay lùi vào; Albie: "Six legs? In you go!", Zip lao vào trang đúng "go!" | Epic Cartoon: samba lễ hội, Eb, 116 BPM, giai điệu kèn đồ chơi | L12 albie: nói | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, rewind, +3 tiếng khác |
| 33,2–37,6 s | Crumb xin cầm kính; Miss Loupe nháy mắt: "Not yet, Crumb!"; Crumb cười trừ | Happy Kids: ukulele nắng, Ab, 112 BPM, giai điệu accordion | L13 crumb: nói<br>L14 loupe: nói | lật trang, whoosh, Rollo lăn, deflate |
| 37,6–40,2 s | Crumb thấy Zip trên ngọn cỏ nến, lại rón rén tới; Zip bay lùi vụt ra khỏi khung phải; "One, two, three…" | Funny Comedy: shuffle nhảy chân sáo, Eb, 120 BPM, giai điệu dây pizzicato | L15 crumb: nói | tiptoe ×4, ding, rewind, "hử?" |
| 40,2–42,0 s | Crumb hét "boo!" vào chỗ trống; đúng lúc đó Zip vào lại từ khung trái, đuôi chạm Crumb; Crumb giật bắn, ngã ngồi cười | Funny Comedy: nảy lệch phách, Eb, 124 BPM, giai điệu sáo · theo bài hát | L15 crumb: nói | rewind, gõ nhẹ, boing, bump, tiếng cười |
| 42,0–45,3 s | Điệp khúc lần 2 "Big eyes, tiny eyes, flying backwards!": ba sticker bí mật bật lên trên trời theo ba cụm, Crumb nhảy theo, Zip bay lùi một vòng | Happy Kids: samba lễ hội, Eb, 124 BPM, giai điệu trống thép · theo bài hát | L18 loupe: nói | badgepop ×3, lấp lánh vào điệp khúc, chạy lon ton |
| 45,3–47,4 s | "Can YOU see who's behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại | Playful Cartoon: polka, Eb, 124 BPM, giai điệu kazoo · theo bài hát | L16 loupe: nói | tiptoe ×2, zip vút, chữ móc trở lại |
| 47,4–48,0 s | Crumb lại nhón chân rón rén sau lưng Miss Loupe (đúng khung đầu) | Funny Comedy: shuffle nhảy chân sáo, Eb, 120 BPM, giai điệu dây pizzicato | không lời | tiptoe ×2, đáp xuống |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | Could you see behind your head? | nói | — |  | behind, head |
| L02 (2,2 s) | crumb | Hey! How did it see me? | nói | — |  | how |
| L03 (4,5 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L04 (5,8 s) | loupe | Its eyes cover most of its head! | nói | — |  | eyes, head |
| L05 (8,4 s) | loupe | So it sees almost all around! | nói | — |  | all, around |
| L06 (11,9 s) | crumb | Can I sneak up on it? | nói | — |  | sneak |
| L07 (14,1 s) | loupe | Nope! | nói | — |  |  |
| L08 (15,0 s) | loupe | It can even fly backwards! | nói | — |  | fly, backwards |
| L09 (19,0 s) | loupe | Each eye has thousands of tiny eyes! | nói | — |  | thousands, tiny |
| L10 (22,0 s) | crumb | Hi there, everybody! | nói | — |  | everybody |
| L17 (23,6 s) | loupe | Big eyes, tiny eyes, flying backwards! | nói | — |  | big, eyes, tiny, backwards |
| L11 (27,0 s) | loupe | That's a lot of Crumbs! | nói | — |  | lot, crumbs |
| L12 (30,4 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L13 (34,0 s) | crumb | Can I hold the lens now? | nói | — |  | hold |
| L14 (35,6 s) | loupe | Not yet, Crumb! | nói | — |  | yet |
| L15 (39,9 s) | crumb | One, two, three, boo! | nói | — |  | three |
| L18 (42,0 s) | loupe | Big eyes, tiny eyes, flying backwards! | nói | — |  | big, eyes, tiny, backwards |
| L16 (45,4 s) | loupe | Can YOU see who's behind me? | nói | — |  | you, behind |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/91); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | tiptoe | tiphook |
| 0,1 | boing + pop từng chữ |  |
| 0,4 | tiptoe | tiphook |
| 0,8 | tiptoe | tiphook |
| 1,0 | peek |  |
| 1,2 | tiptoe | tiphook |
| 1,4 | zip vút |  |
| 1,4 | giật mình |  |
| 1,7 | bump |  |
| 1,9 | quay người |  |
| 2,0 | whoosh |  |
| 2,2 | ô sticker hiện |  |
| 3,5 | whoosh lao vào kính |  |
| 3,8 | logo lấp lánh |  |
| 4,2 | stingout |  |
| 6,3 | shine |  |
| 6,8 | lấp lánh |  |
| 8,3 | ring |  |
| 8,6 | tiptoe | tipwalk |
| 8,9 | tiptoe | tipwalk |
| 9,2 | peek | peeks |
| 9,3 | tiptoe | tipwalk |
| 9,8 | tiptoe | tipwalk |
| 9,8 | peek | peeks |
| 10,2 | tiptoe | tipwalk |
| 10,3 | peek | peeks |
| 10,6 | tiếng cười |  |
| 11,1 | chụp sticker |  |
| 11,2 | whoosh mỏng |  |
| 11,7 | sticker vào ô |  |
| 11,9 | tiptoe | tipsneak |
| 12,3 | tiptoe | tipsneak |
| 12,8 | tiptoe | tipsneak |
| 13,3 | trống lăn thì thầm |  |
| 13,9 | nhảy (boing + whoosh) |  |
| 14,0 | rewind |  |
| 14,2 | flop |  |
| 15,2 | zip vút |  |
| 15,8 | rewind |  |
| 16,4 | hover |  |
| 17,3 | nhảy (boing + whoosh) |  |
| 18,1 | chụp sticker |  |
| 18,1 | whoosh mỏng |  |
| 18,8 | sticker vào ô |  |
| 18,9 | dive |  |
| 19,6 | facets |  |
| 20,4 | pop |  |
| 21,6 | pop bật lên |  |
| 21,8 | reflect |  |
| 22,6 | wave |  |
| 23,6 | dance | dance1 |
| 23,7 | lấp lánh vào điệp khúc |  |
| 24,7 | dance | dance1 |
| 25,3 | dance | dance1 |
| 26,4 | raspberry |  |
| 26,6 | zoomback |  |
| 28,4 | tiếng cười |  |
| 29,1 | chụp sticker |  |
| 29,2 | whoosh xuyên kính |  |
| 29,6 | whoosh lùi ra sổ |  |
| 29,9 | lật trang |  |
| 29,9 | whoosh mỏng |  |
| 30,1 | dán sticker |  |
| 30,1 | ding |  |
| 30,3 | sticker vào ô |  |
| 30,3 | rewind |  |
| 30,9 | đếm "1 2 3" | albiecount |
| 31,1 | đếm "1 2 3" | albiecount |
| 31,2 | đếm "1 2 3" | albiecount |
| 31,8 | nhảy (boing + whoosh) |  |
| 32,2 | ực |  |
| 32,4 | chuỗi pop |  |
| 33,2 | lật trang |  |
| 35,6 | whoosh |  |
| 37,0 | deflate |  |
| 37,2 | Rollo lăn |  |
| 37,6 | ding |  |
| 37,8 | tiptoe | tipgag |
| 38,2 | tiptoe | tipgag |
| 38,5 | tiptoe | tipgag |
| 38,8 | rewind |  |
| 38,9 | tiptoe | tipgag |
| 39,3 | "hử?" |  |
| 40,3 | rewind |  |
| 41,0 | gõ nhẹ |  |
| 41,1 | boing |  |
| 41,5 | bump |  |
| 41,6 | tiếng cười |  |
| 42,0 | badgepop |  |
| 42,3 | lấp lánh vào điệp khúc |  |
| 43,1 | badgepop |  |
| 43,7 | badgepop |  |
| 45,0 | chạy lon ton |  |
| 46,6 | zip vút |  |
| 46,8 | tiptoe | tiphome |
| 46,8 | chữ móc trở lại |  |
| 47,1 | tiptoe | tiphome |
| 47,5 | đáp xuống |  |
| 47,5 | tiptoe | tiphome |
| 48,0 | tiptoe | tiphome |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,5 s · Crumb nhón chân rón rén sau lưng Miss Loupe định hù: "Could you see behind your head?" — con ngươi của Zip trượt ra sau, Zip vụt lên, Crumb ngã ngồi: "Hey! How did it see me?"**

```
Genre: Funny Comedy kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (Eb). BPM: 120.
Instruments: pizzicato strings, bassoon, low pizzicato, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Could you see behind your head?"; Crumb (little kid voice) spoken: "Hey! How did it see me?".
Melody: lead pizzicato strings answers in the gaps between lines; backing follows the vocal melody's chords, Eb Bb. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 3.5 s.
```

**4,3–8,3 s · "Let's zoom in!" — kính soi đầu Zip: hai vòm mắt sáng viền, tia lấp lánh trên đỉnh đầu: "Its eyes cover most of its head!"**

```
Genre: Magical Adventure kids' music, adventure quest. Mood: cheerful, medium energy, major key (Eb). BPM: 108.
Instruments: glockenspiel, harp, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Miss Loupe (cheerful woman, clear) spoken: "Its eyes cover most of its head!".
Melody: lead glockenspiel answers in the gaps between lines; backing follows the vocal melody's chords, Eb Cm Ab Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 4.0 s.
```

**8,3–11,7 s · Vòng nhìn loang quanh Zip; Crumb rón rén đi một vòng, con ngươi của Zip theo mãi: "So it sees almost all around!"; chụp → sticker 1**

```
Genre: Funny Comedy kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (Eb). BPM: 116.
Instruments: clarinet, pizzicato strings, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "So it sees almost all around!".
Melody: lead clarinet answers in the gaps between lines; backing follows the vocal melody's chords, Eb Ab. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.4 s.
```

**11,7–13,3 s · Crumb thì thầm: "Can I sneak up on it?" rồi rón rén tới gần Zip từ phía sau**

```
Genre: Bouncy Rhythm kids' music, gallop. Mood: cheerful, medium energy, major key (Eb). BPM: 120 (cảm giác 240).
Instruments: low bassoon, low pizzicato, upright bass, brushes. Vocal style: Crumb (little kid voice) spoken: "Can I sneak up on it?".
Melody: lead low bassoon answers in the gaps between lines; backing follows the vocal melody's chords, Eb Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 1.6 s.
```

**13,3–14,0 s · Crumb nhún xuống, sắp vồ… khựng hài**

```
Genre: comic stop. Mood: cheerful, low energy, major key (Eb). BPM: —.
Instruments: vibraphone. Vocal style: instrumental only (no vocals).
Melody: no lead melody, light accompaniment. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.8 s.
```

**14,0–17,0 s · "Nope!" — Zip bay lùi vụt đi, Crumb vồ trượt; "It can even fly backwards!" Zip bay tới, bay lùi lần nữa**

```
Genre: Bouncy Rhythm kids' music, samba. Mood: cheerful, high energy, major key (Eb). BPM: 132.
Instruments: xylophone, marimba, plucked bass, samba percussion. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Nope!"; Miss Loupe (cheerful woman, clear) spoken: "It can even fly backwards!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, Eb Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 3.0 s.
```

**17,0–18,8 s · Zip đứng yên giữa trời trên đầu Crumb, cánh mờ nhoè; Crumb nhảy với; chụp → sticker 2**

```
Genre: Magical Adventure kids' music, floating arpeggios. Mood: cheerful, medium energy, major key (Ab). BPM: 108.
Instruments: vibraphone, harp, plucked bass. Vocal style: instrumental only (no vocals).
Melody: lead vibraphone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 1.8 s.
```

**18,8–21,8 s · Kính đẩy vào vòm mắt và phình ra phủ cả khung: tổ ong hàng nghìn ô, "Each eye has thousands of tiny eyes!"**

```
Genre: Cute & Sweet kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (Eb). BPM: 108.
Instruments: toy piano, celesta, plucked bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Each eye has thousands of tiny eyes!".
Melody: lead toy piano answers in the gaps between lines; backing follows the vocal melody's chords, Eb Ab Eb Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 3.0 s.
```

**21,8–23,6 s · Crumb ló vào, mỗi ô mắt hiện một Crumb tí hon: "Hi there, everybody!" — nghìn Crumb vẫy tay theo**

```
Genre: Happy Kids kids' music, samba. Mood: cheerful, high energy, major key (Eb). BPM: 124.
Instruments: marimba, ukulele, plucked bass, samba percussion. Vocal style: Crumb (little kid voice) spoken: "Hi there, everybody!".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb Ab Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 1.8 s.
```

**23,6–26,7 s · Điệp khúc lần 1 "Big eyes, tiny eyes, flying backwards!" (đọc vào phách): nghìn Crumb nhảy theo ba cụm từ (giơ tay · nhón chân · ngả người lùi), ô sticker sáng theo; Crumb thè lưỡi**

```
Genre: Epic Cartoon kids' music, heroic fanfare. Mood: cheerful, high energy, major key (Eb). BPM: 124.
Instruments: trumpet, spiccato strings, tuba, timpani and snare. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Big eyes, tiny eyes, flying backwards!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb Ab Bb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a slide-whistle drop. Length: 3.1 s.
```

**26,7–29,1 s · Kính lùi ra; Miss Loupe cười: "That's a lot of Crumbs!"; Zip và Crumb cùng cười**

```
Genre: Funny Comedy kids' music, stride piano. Mood: cheerful, medium energy, major key (Eb). BPM: 124.
Instruments: trombone, piano, tuba, snare and tambourine. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "That's a lot of Crumbs!".
Melody: lead trombone answers in the gaps between lines; backing follows the vocal melody's chords, Ab Bb Bb Eb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.4 s.
```

**29,1–30,1 s · Kính "chụp", máy xuyên mặt kính, sticker 3 dán vào sổ**

```
Genre: comic stop. Mood: cheerful, medium energy, major key (Eb). BPM: —.
Instruments: harp, marimba. Vocal style: instrumental only (no vocals).
Melody: lead harp answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.9 s.
```

**30,1–33,2 s · Đủ ba sticker; Zip bay lùi vào; Albie: "Six legs? In you go!", Zip lao vào trang đúng "go!"**

```
Genre: Epic Cartoon kids' music, samba. Mood: cheerful, medium energy, major key (Eb). BPM: 116.
Instruments: toy horn, marimba, plucked bass, samba percussion. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead toy horn answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.2 s.
```

**33,2–37,6 s · Crumb xin cầm kính; Miss Loupe nháy mắt: "Not yet, Crumb!"; Crumb cười trừ**

```
Genre: Happy Kids kids' music, sunny ukulele pop. Mood: cheerful, medium energy, major key (Ab). BPM: 112.
Instruments: accordion, ukulele, plucked bass, brushes. Vocal style: Crumb (little kid voice) spoken: "Can I hold the lens now?"; Miss Loupe (cheerful woman, clear) spoken: "Not yet, Crumb!".
Melody: lead accordion answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 4.4 s.
```

**37,6–40,2 s · Crumb thấy Zip trên ngọn cỏ nến, lại rón rén tới; Zip bay lùi vụt ra khỏi khung phải; "One, two, three…"**

```
Genre: Funny Comedy kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (Eb). BPM: 120.
Instruments: pizzicato strings, bassoon, low pizzicato, wood blocks and shaker. Vocal style: Crumb (little kid voice) spoken: "One, two, three, boo!".
Melody: lead pizzicato strings answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.6 s.
```

**40,2–42,0 s · Crumb hét "boo!" vào chỗ trống; đúng lúc đó Zip vào lại từ khung trái, đuôi chạm Crumb; Crumb giật bắn, ngã ngồi cười**

```
Genre: Funny Comedy kids' music, hopping off-beat groove. Mood: cheerful, high energy, major key (Eb). BPM: 124.
Instruments: flute, ukulele, plucked bass, bongos and shaker. Vocal style: Crumb (little kid voice) spoken: "One, two, three, boo!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb Ab Bb. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 1.8 s.
```

**42,0–45,3 s · Điệp khúc lần 2 "Big eyes, tiny eyes, flying backwards!": ba sticker bí mật bật lên trên trời theo ba cụm, Crumb nhảy theo, Zip bay lùi một vòng**

```
Genre: Happy Kids kids' music, samba. Mood: cheerful, high energy, major key (Eb). BPM: 124.
Instruments: steel drum, marimba, plucked bass, samba percussion. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Big eyes, tiny eyes, flying backwards!".
Melody: lead steel drum answers in the gaps between lines; backing follows the vocal melody's chords, Bb Eb Ab Bb. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 3.3 s.
```

**45,3–47,4 s · "Can YOU see who's behind me?" — Crumb chạy về rón rén sau lưng Miss Loupe (trẻ đáp "Crumb!"); Zip đáp lên vành kính; chữ móc trở lại**

```
Genre: Playful Cartoon kids' music, polka. Mood: cheerful, medium energy, major key (Eb). BPM: 124.
Instruments: kazoo, ukulele, tuba, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Can YOU see who's behind me?".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, Ab Bb Bb Eb. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.1 s.
```

**47,4–48,0 s · Crumb lại nhón chân rón rén sau lưng Miss Loupe (đúng khung đầu)**

```
Genre: Funny Comedy kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (Eb). BPM: 120.
Instruments: pizzicato strings, bassoon, low pizzicato, wood blocks and shaker. Vocal style: instrumental only (no vocals).
Melody: lead pizzicato strings answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 0.6 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 003, 004, 005, 006, 007, 008, 009, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** samba lễ hội, chiếm 23 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** pop nảy + clarinet (006); rải lơ lửng + vibraphone (007, 016); hộp nhạc lấp lánh + piano đồ chơi (003); cao trào anh hùng + trumpet (013); ragtime piano + trombone (013, 015); ukulele nắng + accordion (004); polka + kazoo (005, 016).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,5 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 crumb · surprised · half-sing | móc · Crumb rón rén | bump, peek, slots, startle, swish, tiptoe, titlepop, turn, wordpop, zip | mép ao: nước lăn tăn, chim xa |
| 3,5–4,3 s · title | mạnh | — | logo · nhạc hiệu 0,8 s | logo, stingout, zoom | mép ao: nước lăn tăn, chim xa |
| 4,3–8,3 s · eyes | thường | L03 loupe · excited · half-sing<br>L04 loupe · surprised · sing-talk | bí mật 1 · mắt chiếm gần hết đầu | shine, sparkle | mép ao: nước lăn tăn, chim xa |
| 8,3–11,7 s · ring | thường | L05 loupe · happy · half-sing | Crumb đi một vòng, mắt theo mãi | giggle, peek, ring, snap, swipe, tiptoe | mép ao: nước lăn tăn, chim xa |
| 11,7–13,3 s · sneak | thường | L06 crumb · playful · half-sing | bí mật 2 · "Can I sneak up on it?" | slotstamp, tiptoe | mép ao: nước lăn tăn, chim xa |
| 13,3–14,1 s · pause | êm | — | khựng trước "Nope!" | hush, jump, rewind | mép ao: nước lăn tăn, chim xa |
| 14,1–17,0 s · nope | mạnh | L07 loupe · playful · sing-talk<br>L08 loupe · excited · sing-talk | "Nope!" · Zip bay lùi | flop, hover, rewind, zip | mép ao: nước lăn tăn, chim xa |
| 17,0–18,8 s · hover | êm | — | đứng yên giữa trời | hop, snap, swipe | mép ao: nước lăn tăn, chim xa |
| 18,8–21,8 s · dive | thường | L09 loupe · surprised · sing-talk | vào mắt kép | dive, facets, pop, popup, reflect, slotstamp | mép ao: nước lăn tăn, chim xa |
| 21,8–23,6 s · crumbs | mạnh | L10 crumb · excited · speak | hàng nghìn Crumb tí hon | wave | mép ao: nước lăn tăn, chim xa |
| 23,6–26,7 s · chorus1 | cao trào | L17 loupe · happy · sing | điệp khúc 1 · nghìn Crumb nhảy | chorus, dance, raspberry, zoomback | mép ao: nước lăn tăn, chim xa |
| 26,7–29,1 s · lots | thường | L11 loupe · playful · half-sing | "That's a lot of Crumbs!" | giggle | mép ao: nước lăn tăn, chim xa |
| 29,1–29,2 s · snap3 | mạnh | — | chụp → sổ | snap | mép ao: nước lăn tăn, chim xa |
| 29,2–33,7 s · album | thường | L12 albie · proud · speak | chụp → sổ<br>sổ · samba<br>gag · "Can I hold the lens now?" | count, ding, flip, gulp, jump, page, pops, rewind, slotstamp, stamp, swipe, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 33,7–37,6 s · gag | êm | L13 crumb · curious · speak<br>L14 loupe · playful · speak | gag · "Can I hold the lens now?" | deflate, roll, swish | mép ao: nước lăn tăn, chim xa |
| 37,6–40,2 s · tiptoe | thường | — | gag · lại rón rén | ding, huh, rewind, tiptoe | mép ao: nước lăn tăn, chim xa |
| 40,2–42,0 s · boo | mạnh | L15 crumb · playful · speak | "…boo!" · giật bắn | boing, bump, giggle, rewind, tap | mép ao: nước lăn tăn, chim xa |
| 42,0–45,3 s · chorus2 | mạnh | L18 loupe · happy · sing | điệp khúc 2 · ba sticker | badgepop, chorus, scurry | mép ao: nước lăn tăn, chim xa |
| 45,3–48,0 s · cta | thường | L16 loupe · happy · half-sing | câu hỏi kết<br>lại rón rén (nối vòng lặp) | land, recall, tiptoe, zip | mép ao: nước lăn tăn, chim xa |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 31 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-010` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
