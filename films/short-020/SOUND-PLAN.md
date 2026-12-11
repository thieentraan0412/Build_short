# SHORT-020 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-020` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Eight-Leg Tarantella" (Sol trưởng; tarantella 6/8: lục lạc, banjo chặn, accordion; điệp khúc "Eight legs, two parts? Not a bug!"). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–3,8 s: Playful Cartoon; 120 BPM; accordion
- **Diễn biến** 3,8–27,2 s: Bouncy Rhythm, Funny Comedy, Cute & Sweet, Happy Kids, Magical Adventure; 112–126 BPM; xylophone, marimba, clarinet, sáo, celesta, piano đồ chơi
- **Cao trào** 27,2–31,6 s: Epic Cartoon; 132 BPM; trumpet
- **Kết** 31,6–46,0 s: Funny Comedy, Magical Adventure, Happy Kids; 116–126 BPM; bassoon, kazoo, dàn dây spiccato, sáo, trống thép

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,0 s<br>*Mở đầu* | Spindle thả mình lộn ngược trên sợi tơ trước kính: "Is a spider a bug?" (nói); Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay một vòng chỉ vào Albie | bất ngờ, tò mò · nhịp vừa | Playful Cartoon<br>tarantella 6/8, G | **accordion** (giai điệu) · banjo · bass gảy · tarantella (trống khung, lục lạc) | 120 | boing + pop từng chữ ×2, pop chữ móc, silkboing, giật mình, đáp xuống, +4 tiếng khác |
| 3,0–3,8 s<br>*Mở đầu* | Máy lao vào mặt kính, logo bật lên | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **marimba** (giai điệu) · kèn đồ chơi · chuông | 120 | whoosh lao vào kính, logo lấp lánh, logopop, stingout |
| 3,8–9,8 s<br>*Diễn biến* | "Let's zoom in!" (nói theo phách): Spindle đứng xoè tám chân trên bàn; Dot nhảy dọc từng chân, đếm "One, two… eight legs!", mỗi chân sáng một số | hào hứng, đếm theo · nhịp nhanh | Bouncy Rhythm<br>shuffle nhảy chân sáo, G | **xylophone** (giai điệu) · ukulele · pizzicato trầm · gỗ (mõ, shaker) | 126 | đếm "1 2 3" ×8, nhảy sang (boing + whoosh), textpop |
| 9,8–13,4 s<br>*Diễn biến* | "Bugs have six legs. Spiders have eight!" (sing-talk): Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8) | buồn cười, so sánh · nhịp nhanh | Funny Comedy<br>nảy lệch phách, G | **marimba** (giai điệu) · piano (cao) · piano (cao) · bass gảy · mõ hai cao độ | 126 | sixpop, legwave, lensslide |
| 13,4–18,2 s<br>*Diễn biến* | Kính đặt Dot và Spindle cạnh nhau: số 1-2-3 bật trên thân Dot, số 1-2 trên thân Spindle; "Bugs have three body parts. Spiders have two!" (sing-talk) | tò mò, rõ ràng · nhịp vừa | Cute & Sweet<br>ragtime piano, G | **clarinet** (giai điệu) · piano · contrabass · rim click + shaker | 116 | partpop ×5, chụp sticker ×2, whoosh mỏng ×2, sticker vào ô ×2, textpop, +2 tiếng khác |
| 18,2–21,7 s<br>*Diễn biến* | Về bàn: cả nhóm nhún theo tarantella; "Eight legs, two parts? Not a bug!" (điệp khúc nói theo phách), ô 1, 2 nảy theo lời, ô 3 còn "?" | vui, đọc theo · nhịp nhanh | Happy Kids<br>tarantella 6/8, G | **sáo** (giai điệu) · banjo · glockenspiel · bass gảy · tarantella (trống khung, lục lạc) | 124 | gõ nhẹ ×5, lấp lánh vào điệp khúc, slotbounce, qpop, lensup |
| 21,7–24,7 s<br>*Diễn biến* | Spindle thả xuống trước kính lớn: cận mặt tám mắt; mỗi mắt bật lên một Miss Loupe tí hon; "Wow! Eight of me!" (half-sing) | kỳ diệu, ngạc nhiên · nhịp vừa | Magical Adventure<br>rải lơ lửng, G | **celesta** (giai điệu) · vibraphone · contrabass · rim click + shaker | 112 | eyepop ×8, silkdrop, silkboing, textpop |
| 24,7–27,2 s<br>*Diễn biến* | "Many spiders have eight eyes!" (half-sing): Spindle chớp từng mắt một, kính lia dọc hàng mắt | dễ thương, vui · nhịp vừa | Cute & Sweet<br>hộp nhạc lấp lánh, G | **piano đồ chơi** (giai điệu) · đàn hạc · pizzicato trầm · triangle + shaker | 112 | nháy mắt ×8, chụp sticker |
| 27,2–31,6 s<br>*Cao trào* | Chụp → match cut qua sticker → trang sổ: ba sticker; Spindle thả xuống trang, Albie gõ đếm chân, "BZZT! Not a bug!": trang bật, Spindle vọt lên như yo-yo | cao trào, buồn cười · nhịp cao trào | Epic Cartoon<br>tarantella 6/8, G | **trumpet** (giai điệu) · ukulele · tuba · tarantella (trống khung, lục lạc) | 132 | đếm "1 2 3" ×3, lật trang ×2, whoosh xuyên kính, whoosh lùi ra sổ, dán sticker, +5 tiếng khác |
| 31,6–34,5 s<br>*Kết* | Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp "Gulp!", nhai | tinh nghịch, hồi hộp vui · nhịp vừa | Funny Comedy<br>polka, G | **bassoon** (giai điệu) · ukulele · tuba · mõ hai cao độ | 120 | weave, lấp lánh, tiptoe, stick, ực, +1 tiếng khác |
| 34,5–35,2 s<br>*Kết* | Albie nhổ "PTOO!": sticker bay vèo, dính bẹp lên mặt kính của Miss Loupe | bất ngờ buồn cười · nhịp khựng | Khựng · Funny Comedy | vibraphone | — | ptoo, whoosh, bẹp! |
| 35,2–38,6 s<br>*Kết* | Spindle hy vọng: "Is it my turn yet?" (nói); Miss Loupe bóc sticker ra: "Nope!" (nói), dấu X; Spindle cười khúc khích, ôm sticker | buồn cười, đáng yêu · nhịp vừa | Funny Comedy<br>pop nảy, G | **kazoo** (giai điệu) · accordion · bass gảy · vỗ tay + lục lạc | 116 | "NOPE!" bất ngờ, peel, tiếng cười |
| 38,6–40,0 s<br>*Kết* | Spindle bắn tơ lên, đu một vòng như con lắc rồi đáp giữa nhóm | phấn khởi · nhịp nhanh | Magical Adventure<br>phiêu lưu nước kiệu, G | **dàn dây spiccato** (giai điệu) · piano (cao) · piano (cao) · pizzicato trầm · bongo + shaker | 126 | whee, đáp xuống |
| 40,0–43,1 s<br>*Kết* | Điệp khúc lần 2: cả nhóm nhảy, ba sticker bật lên trên đầu theo từng từ khoá | vui, đọc theo · nhịp nhanh | Happy Kids<br>tarantella 6/8, G | **sáo** (giai điệu) · banjo · glockenspiel · bass gảy · tarantella (trống khung, lục lạc) | 124 | gõ nhẹ ×5, badgepop ×3, lấp lánh vào điệp khúc |
| 43,1–46,0 s<br>*Kết* | "Spider legs, six or eight?" (nói): Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu) | mời gọi, vui · nhịp vừa | Happy Kids<br>ukulele nắng, G | **trống thép** (giai điệu) · banjo · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 120 | ngọ nguậy, zipup, chữ móc trở lại, silkdrop |

## Vì sao chọn nhạc này

1. **0,0–3,0 s · Spindle thả mình lộn ngược trên sợi tơ trước kính: "Is a spider a bug?" (nói); Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay một vòng chỉ vào Albie** (Playful Cartoon, 120 BPM): Điệu riêng của tập: tarantella 6/8 (tên điệu và tên "tarantula" cùng gốc thành phố Taranto), lục lạc rung từng móc đơn, banjo chặn như mandolin, accordion hát chính: "nhện đến chơi" ngay giây đầu.
2. **3,0–3,8 s · Máy lao vào mặt kính, logo bật lên** (Nhạc hiệu kênh, 120 BPM): Nhạc hiệu của kênh (cố ý giống mọi tập), rút còn 0,8 s. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
3. **3,8–9,8 s · "Let's zoom in!" (nói theo phách): Spindle đứng xoè tám chân trên bàn; Dot nhảy dọc từng chân, đếm "One, two… eight legs!", mỗi chân sáng một số** (Bouncy Rhythm, 126 BPM): Shuffle nhảy chân sáo 126 BPM, xylophone gỗ gõ như từng bước nhảy của Dot; mỗi số một nốt xylophone viết tay leo lên theo thang. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
4. **9,8–13,4 s · "Bugs have six legs. Spiders have eight!" (sing-talk): Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8)** (Funny Comedy, 126 BPM): Nảy lệch phách 126 BPM, marimba và mõ hai cao độ cho màn khoe chân: sáu bên này, tám bên kia. *Vào cảnh:* trống dồn.
5. **13,4–18,2 s · Kính đặt Dot và Spindle cạnh nhau: số 1-2-3 bật trên thân Dot, số 1-2 trên thân Spindle; "Bugs have three body parts. Spiders have two!" (sing-talk)** (Cute & Sweet, 116 BPM): Ragtime nhẹ 116 BPM: piano "oom-pah" đếm phách như đếm phần thân, clarinet đồ chơi hát chính; chậm hơn cảnh trước để lời giải thích rõ. *Vào cảnh:* dâng lấp lánh.
6. **18,2–21,7 s · Về bàn: cả nhóm nhún theo tarantella; "Eight legs, two parts? Not a bug!" (điệp khúc nói theo phách), ô 1, 2 nảy theo lời, ô 3 còn "?"** (Happy Kids, 124 BPM): Tarantella 124 BPM (điệu riêng), sáo chơi giai điệu điệp khúc dưới câu nói để trẻ đọc theo; vỗ tay phách 2 và 4. *Vào cảnh:* nốt mồi của nhạc cụ mới.
7. **21,7–24,7 s · Spindle thả xuống trước kính lớn: cận mặt tám mắt; mỗi mắt bật lên một Miss Loupe tí hon; "Wow! Eight of me!" (half-sing)** (Magical Adventure, 112 BPM): Rải lơ lửng 112 BPM, celesta hát chính và vibraphone đệm như ánh sáng phản chiếu trong tám mắt bóng; celesta viết tay bật theo từng hình phản chiếu. *Vào cảnh:* vuốt đàn hạc.
8. **24,7–27,2 s · "Many spiders have eight eyes!" (half-sing): Spindle chớp từng mắt một, kính lia dọc hàng mắt** (Cute & Sweet, 112 BPM): Hộp nhạc lấp lánh 112 BPM, piano đồ chơi hát chính, đàn hạc đệm: mỗi cái chớp mắt một tiếng "ting" nhỏ. *Vào cảnh:* ngân đuôi, cảnh sau vào mềm.
9. **27,2–31,6 s · Chụp → match cut qua sticker → trang sổ: ba sticker; Spindle thả xuống trang, Albie gõ đếm chân, "BZZT! Not a bug!": trang bật, Spindle vọt lên như yo-yo** (Epic Cartoon, 132 BPM): Cảnh sổ phối theo điệu riêng của tập: tarantella 132 BPM (nhanh nhất phim), tuba "oom-pa", trumpet hát chính và lục lạc dồn dập (khác móc: accordion); còi "bzzt" và kèn trombone hài đúng chữ BZZT. *Vào cảnh:* riser + chũm chọe ngược.
10. **31,6–34,5 s · Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp "Gulp!", nhai** (Funny Comedy, 120 BPM): Polka 120 BPM, bassoon hát chính kiểu rón rén hoạt hình nhưng giọng trưởng; ukulele chặn nhẹ cho từng bước nhón chân. *Vào cảnh:* chuỗi nốt đi xuống.
11. **34,5–35,2 s · Albie nhổ "PTOO!": sticker bay vèo, dính bẹp lên mặt kính của Miss Loupe** (Khựng · Funny Comedy, — BPM): Khựng hài 0,65 s (còn vibraphone run run, không im hẳn), còi trượt theo đường bay, "splat" khi dính. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
12. **35,2–38,6 s · Spindle hy vọng: "Is it my turn yet?" (nói); Miss Loupe bóc sticker ra: "Nope!" (nói), dấu X; Spindle cười khúc khích, ôm sticker** (Funny Comedy, 116 BPM): Pop nảy 116 BPM, kazoo hát chính kiểu hoạt hình cho câu cửa miệng của Spindle và chữ "Nope!" của cả tập; trombone "wah-wah" sau "Nope!". *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
13. **38,6–40,0 s · Spindle bắn tơ lên, đu một vòng như con lắc rồi đáp giữa nhóm** (Magical Adventure, 126 BPM): Phiêu lưu nước kiệu 126 BPM, dàn dây spiccato hát chính như một cú đu ngoạn mục, dẫn vào điệp khúc cuối. *Vào cảnh:* riser + chũm chọe ngược.
14. **40,0–43,1 s · Điệp khúc lần 2: cả nhóm nhảy, ba sticker bật lên trên đầu theo từng từ khoá** (Happy Kids, 124 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise) để trẻ nhận ra và đọc theo. *Vào cảnh:* nốt mồi của nhạc cụ mới.
15. **43,1–46,0 s · "Spider legs, six or eight?" (nói): Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu)** (Happy Kids, 120 BPM): Ukulele nắng 120 BPM (lưới của phim, nối vòng lặp), trống thép hát chính tròn và ấm, banjo chặn như ở móc; Rê bảy dẫn về Sol của khung đầu. *Vào cảnh:* chuỗi nốt đi xuống.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,0 | móc · Spindle lộn ngược trước kính → logo · nhạc hiệu 0,8 s | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 3,8 | logo · nhạc hiệu 0,8 s → Dot đếm tám chân | viết tay (stinger, khựng, nhạc hiệu) | 120 → 126 |
| 9,8 | Dot đếm tám chân → 6 chân và 8 chân | trống dồn | 126 |
| 13,4 | 6 chân và 8 chân → ba phần thân, hai phần thân | dâng lấp lánh | 126 → 116 |
| 18,2 | ba phần thân, hai phần thân → điệp khúc 1 | nốt mồi của nhạc cụ mới | 116 → 124 |
| 21,7 | điệp khúc 1 → tám mắt · tám Miss Loupe | vuốt đàn hạc | 124 → 112 |
| 24,7 | tám mắt · tám Miss Loupe → tám mắt chớp lần lượt | ngân đuôi, cảnh sau vào mềm | 112 |
| 27,2 | tám mắt chớp lần lượt → sổ · "BZZT! Not a bug!" | riser + chũm chọe ngược | 112 → 132 |
| 31,6 | sổ · "BZZT! Not a bug!" → gag · sticker bằng tơ | chuỗi nốt đi xuống | 132 → 120 |
| 34,5 | gag · sticker bằng tơ → khựng · "PTOO!" | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 35,2 | khựng · "PTOO!" → "Is it my turn yet?" — "Nope!" | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 38,6 | "Is it my turn yet?" — "Nope!" → Spindle đu tơ | riser + chũm chọe ngược | 116 → 126 |
| 40,0 | Spindle đu tơ → điệp khúc 2 | nốt mồi của nhạc cụ mới | 126 → 124 |
| 43,1 | điệp khúc 2 → CTA · vòng lặp | chuỗi nốt đi xuống | 124 → 120 |

## Chống trùng lặp

- 15 cảnh nhạc (13 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 7 phong cách nhạc: Funny Comedy ×3, Happy Kids ×3, Cute & Sweet ×2, Magical Adventure ×2, Playful Cartoon ×1, Bouncy Rhythm ×1, Epic Cartoon ×1.
- 12 nhạc cụ hát chính: sáo ×2, accordion ×1, xylophone ×1, marimba ×1, clarinet ×1, celesta ×1, piano đồ chơi ×1, trumpet ×1, bassoon ×1, kazoo ×1, dàn dây spiccato ×1, trống thép ×1.
- 13 họ nhạc cụ: bass, bộ gõ, chuông, dàn dây, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele, xylophone, đàn hạc.
- BPM: 112, 116, 120, 124, 126, 132 (6 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×4, nốt mồi của nhạc cụ mới ×2, riser + chũm chọe ngược ×2, chuỗi nốt đi xuống ×2, trống dồn ×1, dâng lấp lánh ×1, vuốt đàn hạc ×1, ngân đuôi, cảnh sau vào mềm ×1.
- Câu đáp của nhạc giữa các câu thoại: 13.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,0 s | Spindle thả mình lộn ngược trên sợi tơ trước kính: "Is a spider a bug?" (nói); Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay một vòng chỉ vào Albie | Playful Cartoon: tarantella 6/8, G, 120 BPM, giai điệu accordion · theo bài hát | L01 spindle: nói | boing + pop từng chữ ×2, pop chữ móc, silkboing, giật mình, đáp xuống, +4 tiếng khác |
| 3,0–3,8 s | Máy lao vào mặt kính, logo bật lên | Nhạc hiệu kênh | không lời | whoosh lao vào kính, logo lấp lánh, logopop, stingout |
| 3,8–9,8 s | "Let's zoom in!" (nói theo phách): Spindle đứng xoè tám chân trên bàn; Dot nhảy dọc từng chân, đếm "One, two… eight legs!", mỗi chân sáng một số | Bouncy Rhythm: shuffle nhảy chân sáo, G, 126 BPM, giai điệu xylophone · theo bài hát | L02 loupe: nói<br>L03 dot: nói | đếm "1 2 3" ×8, nhảy sang (boing + whoosh), textpop |
| 9,8–13,4 s | "Bugs have six legs. Spiders have eight!" (sing-talk): Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8) | Funny Comedy: nảy lệch phách, G, 126 BPM, giai điệu marimba · theo bài hát | L04 loupe: nói | sixpop, legwave, lensslide |
| 13,4–18,2 s | Kính đặt Dot và Spindle cạnh nhau: số 1-2-3 bật trên thân Dot, số 1-2 trên thân Spindle; "Bugs have three body parts. Spiders have two!" (sing-talk) | Cute & Sweet: ragtime piano, G, 116 BPM, giai điệu clarinet · theo bài hát | L05 loupe: nói<br>L06 loupe: nói | partpop ×5, chụp sticker ×2, whoosh mỏng ×2, sticker vào ô ×2, textpop, +2 tiếng khác |
| 18,2–21,7 s | Về bàn: cả nhóm nhún theo tarantella; "Eight legs, two parts? Not a bug!" (điệp khúc nói theo phách), ô 1, 2 nảy theo lời, ô 3 còn "?" | Happy Kids: tarantella 6/8, G, 124 BPM, giai điệu sáo · theo bài hát | L06 loupe: nói | gõ nhẹ ×5, lấp lánh vào điệp khúc, slotbounce, qpop, lensup |
| 21,7–24,7 s | Spindle thả xuống trước kính lớn: cận mặt tám mắt; mỗi mắt bật lên một Miss Loupe tí hon; "Wow! Eight of me!" (half-sing) | Magical Adventure: rải lơ lửng, G, 112 BPM, giai điệu celesta · theo bài hát | L07 loupe: nói | eyepop ×8, silkdrop, silkboing, textpop |
| 24,7–27,2 s | "Many spiders have eight eyes!" (half-sing): Spindle chớp từng mắt một, kính lia dọc hàng mắt | Cute & Sweet: hộp nhạc lấp lánh, G, 112 BPM, giai điệu piano đồ chơi · theo bài hát | L08 loupe: nói | nháy mắt ×8, chụp sticker |
| 27,2–31,6 s | Chụp → match cut qua sticker → trang sổ: ba sticker; Spindle thả xuống trang, Albie gõ đếm chân, "BZZT! Not a bug!": trang bật, Spindle vọt lên như yo-yo | Epic Cartoon: tarantella 6/8, G, 132 BPM, giai điệu trumpet | L09 albie: nói | đếm "1 2 3" ×3, lật trang ×2, whoosh xuyên kính, whoosh lùi ra sổ, dán sticker, +5 tiếng khác |
| 31,6–34,5 s | Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp "Gulp!", nhai | Funny Comedy: polka, G, 120 BPM, giai điệu bassoon | L14 dot: nói | weave, lấp lánh, tiptoe, stick, ực, +1 tiếng khác |
| 34,5–35,2 s | Albie nhổ "PTOO!": sticker bay vèo, dính bẹp lên mặt kính của Miss Loupe | Khựng · Funny Comedy | không lời | ptoo, whoosh, bẹp! |
| 35,2–38,6 s | Spindle hy vọng: "Is it my turn yet?" (nói); Miss Loupe bóc sticker ra: "Nope!" (nói), dấu X; Spindle cười khúc khích, ôm sticker | Funny Comedy: pop nảy, G, 116 BPM, giai điệu kazoo | L10 spindle: nói<br>L11 loupe: nói | "NOPE!" bất ngờ, peel, tiếng cười |
| 38,6–40,0 s | Spindle bắn tơ lên, đu một vòng như con lắc rồi đáp giữa nhóm | Magical Adventure: phiêu lưu nước kiệu, G, 126 BPM, giai điệu dàn dây spiccato | không lời | whee, đáp xuống |
| 40,0–43,1 s | Điệp khúc lần 2: cả nhóm nhảy, ba sticker bật lên trên đầu theo từng từ khoá | Happy Kids: tarantella 6/8, G, 124 BPM, giai điệu sáo · theo bài hát | L12 loupe: nói | gõ nhẹ ×5, badgepop ×3, lấp lánh vào điệp khúc |
| 43,1–46,0 s | "Spider legs, six or eight?" (nói): Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu) | Happy Kids: ukulele nắng, G, 120 BPM, giai điệu trống thép | L13 loupe: nói | ngọ nguậy, zipup, chữ móc trở lại, silkdrop |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,3 s) | spindle | Is a spider a bug? | nói | — |  | spider, bug |
| L02 (3,9 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L03 (5,3 s) | dot | One, two, three, four, five, six, seven, eight legs! | nói | — |  | eight, legs |
| L04 (9,9 s) | loupe | Bugs have six legs. Spiders have eight! | nói | — |  | six, eight |
| L05 (13,5 s) | loupe | Bugs have three body parts. Spiders have two! | nói | — |  | three, parts, two |
| L06 (18,1 s) | loupe | Eight legs, two parts? Not a bug! | nói | — |  | eight, two, bug |
| L07 (22,4 s) | loupe | Wow! Eight of me! | nói | — |  | eight |
| L08 (24,8 s) | loupe | Many spiders have eight eyes! | nói | — |  | eight, eyes |
| L09 (29,4 s) | albie | BZZT! Not a bug! | nói | — |  | not |
| L14 (32,2 s) | dot | Wow! A silk sticker! | nói | — |  | silk |
| L10 (35,4 s) | spindle | Is it my turn yet? | nói | — |  |  |
| L11 (37,4 s) | loupe | Nope! | nói | — |  |  |
| L12 (40,1 s) | loupe | Eight legs, two parts? Not a bug! | nói | — |  | eight, two, bug |
| L13 (43,1 s) | loupe | Spider legs, six or eight? | nói | — |  | legs, eight |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/74); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | silkboing |  |
| 0,1 | boing + pop từng chữ |  |
| 0,1 | giật mình |  |
| 0,6 | đáp xuống |  |
| 1,0 | pop bật lên |  |
| 1,8 | twirl |  |
| 2,2 | "hử?" |  |
| 2,8 | ô sticker hiện |  |
| 3,0 | whoosh lao vào kính |  |
| 3,1 | logo lấp lánh |  |
| 3,2 | logopop |  |
| 3,6 | stingout |  |
| 5,1 | nhảy sang (boing + whoosh) |  |
| 5,3 | đếm "1 2 3" | dotcount |
| 5,7 | đếm "1 2 3" | dotcount |
| 6,0 | đếm "1 2 3" | dotcount |
| 6,4 | đếm "1 2 3" | dotcount |
| 6,8 | đếm "1 2 3" | dotcount |
| 7,4 | đếm "1 2 3" | dotcount |
| 7,9 | đếm "1 2 3" | dotcount |
| 8,7 | đếm "1 2 3" | dotcount |
| 9,2 | textpop |  |
| 10,6 | sixpop |  |
| 12,8 | lensslide |  |
| 12,8 | legwave |  |
| 13,4 | chụp sticker |  |
| 13,5 | whoosh mỏng |  |
| 14,0 | sticker vào ô |  |
| 14,3 | partpop | parts |
| 14,5 | partpop | parts |
| 14,7 | partpop | parts |
| 16,0 | textpop |  |
| 16,9 | partpop | parts |
| 17,1 | partpop | parts |
| 17,6 | chụp sticker |  |
| 17,6 | whoosh mỏng |  |
| 18,1 | slotbounce |  |
| 18,1 | sticker vào ô |  |
| 18,1 | kính hạ xuống |  |
| 18,2 | lấp lánh vào điệp khúc |  |
| 18,8 | gõ nhẹ | dance1 |
| 19,1 | slotbounce |  |
| 19,3 | gõ nhẹ | dance1 |
| 19,8 | gõ nhẹ | dance1 |
| 20,1 | qpop |  |
| 20,2 | gõ nhẹ | dance1 |
| 20,7 | gõ nhẹ | dance1 |
| 21,1 | lensup |  |
| 21,7 | silkdrop |  |
| 22,2 | silkboing |  |
| 23,2 | eyepop | eyes |
| 23,3 | eyepop | eyes |
| 23,4 | eyepop | eyes |
| 23,5 | eyepop | eyes |
| 23,6 | eyepop | eyes |
| 23,7 | eyepop | eyes |
| 23,8 | eyepop | eyes |
| 23,9 | eyepop | eyes |
| 24,4 | textpop |  |
| 25,0 | nháy mắt | blinks |
| 25,3 | nháy mắt | blinks |
| 25,6 | nháy mắt | blinks |
| 25,8 | nháy mắt | blinks |
| 26,1 | nháy mắt | blinks |
| 26,3 | nháy mắt | blinks |
| 26,6 | nháy mắt | blinks |
| 26,9 | nháy mắt | blinks |
| 27,1 | chụp sticker |  |
| 27,2 | whoosh xuyên kính |  |
| 27,6 | whoosh lùi ra sổ |  |
| 27,9 | lật trang |  |
| 28,0 | dán sticker |  |
| 28,0 | ding |  |
| 28,1 | silkdrop |  |
| 28,6 | đáp xuống |  |
| 28,8 | đếm "1 2 3" | albiecount |
| 29,0 | đếm "1 2 3" | albiecount |
| 29,2 | đếm "1 2 3" | albiecount |
| 29,5 | bzzt |  |
| 29,6 | yoyo |  |
| 31,2 | lật trang |  |
| 31,8 | weave |  |
| 33,2 | lấp lánh |  |
| 33,2 | tiptoe |  |
| 33,7 | stick |  |
| 33,9 | ực |  |
| 34,0 | chew |  |
| 34,5 | ptoo |  |
| 34,6 | whoosh |  |
| 35,0 | bẹp! |  |
| 37,4 | "NOPE!" bất ngờ |  |
| 37,5 | peel |  |
| 38,2 | tiếng cười |  |
| 38,6 | whee |  |
| 39,8 | đáp xuống |  |
| 40,0 | lấp lánh vào điệp khúc |  |
| 40,1 | badgepop |  |
| 40,6 | gõ nhẹ | dance2 |
| 41,1 | gõ nhẹ | dance2 |
| 41,1 | badgepop |  |
| 41,6 | gõ nhẹ | dance2 |
| 42,0 | gõ nhẹ | dance2 |
| 42,5 | badgepop |  |
| 42,5 | gõ nhẹ | dance2 |
| 43,1 | ngọ nguậy |  |
| 45,1 | zipup |  |
| 45,4 | chữ móc trở lại |  |
| 45,5 | silkdrop |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,0 s · Spindle thả mình lộn ngược trên sợi tơ trước kính: "Is a spider a bug?" (nói); Miss Loupe giật mình nhảy lùi, Dot ló ra, Spindle xoay một vòng chỉ vào Albie**

```
Genre: Playful Cartoon kids' music, 6/8 tarantella. Mood: cheerful, medium energy, major key (G). BPM: 120.
Instruments: accordion, banjo, plucked bass, frame drum and tambourine. Vocal style: spindle spoken: "Is a spider a bug?".
Melody: lead accordion answers in the gaps between lines; backing follows the vocal melody's chords, G D7. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 3.0 s.
```

**3,8–9,8 s · "Let's zoom in!" (nói theo phách): Spindle đứng xoè tám chân trên bàn; Dot nhảy dọc từng chân, đếm "One, two… eight legs!", mỗi chân sáng một số**

```
Genre: Bouncy Rhythm kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (G). BPM: 126.
Instruments: xylophone, ukulele, low pizzicato, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Dot (bright kid voice, British) spoken: "One, two, three, four, five, six, seven, eight legs!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, G C D7 G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 6.0 s.
```

**9,8–13,4 s · "Bugs have six legs. Spiders have eight!" (sing-talk): Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8)**

```
Genre: Funny Comedy kids' music, hopping off-beat groove. Mood: cheerful, medium energy, major key (G). BPM: 126.
Instruments: marimba, bright piano, plucked bass, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Bugs have six legs. Spiders have eight!".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, G G C D7. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 3.6 s.
```

**13,4–18,2 s · Kính đặt Dot và Spindle cạnh nhau: số 1-2-3 bật trên thân Dot, số 1-2 trên thân Spindle; "Bugs have three body parts. Spiders have two!" (sing-talk)**

```
Genre: Cute & Sweet kids' music, stride piano. Mood: cheerful, medium energy, major key (G). BPM: 116.
Instruments: clarinet, piano, upright bass, rim clicks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Bugs have three body parts. Spiders have two!"; Miss Loupe (cheerful woman, clear) spoken: "Eight legs, two parts? Not a bug!".
Melody: lead clarinet answers in the gaps between lines; backing follows the vocal melody's chords, G C D7 G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 4.8 s.
```

**18,2–21,7 s · Về bàn: cả nhóm nhún theo tarantella; "Eight legs, two parts? Not a bug!" (điệp khúc nói theo phách), ô 1, 2 nảy theo lời, ô 3 còn "?"**

```
Genre: Happy Kids kids' music, 6/8 tarantella. Mood: cheerful, high energy, major key (G). BPM: 124.
Instruments: flute, banjo, glockenspiel, plucked bass, frame drum and tambourine. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Eight legs, two parts? Not a bug!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, D7 G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 3.5 s.
```

**21,7–24,7 s · Spindle thả xuống trước kính lớn: cận mặt tám mắt; mỗi mắt bật lên một Miss Loupe tí hon; "Wow! Eight of me!" (half-sing)**

```
Genre: Magical Adventure kids' music, floating arpeggios. Mood: cheerful, medium energy, major key (G). BPM: 112.
Instruments: celesta, vibraphone, upright bass, rim clicks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Wow! Eight of me!".
Melody: lead celesta answers in the gaps between lines; backing follows the vocal melody's chords, G G C D7. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a soft tail. Length: 3.0 s.
```

**24,7–27,2 s · "Many spiders have eight eyes!" (half-sing): Spindle chớp từng mắt một, kính lia dọc hàng mắt**

```
Genre: Cute & Sweet kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (G). BPM: 112.
Instruments: toy piano, harp, low pizzicato, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Many spiders have eight eyes!".
Melody: lead toy piano answers in the gaps between lines; backing follows the vocal melody's chords, G C D7 G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 2.6 s.
```

**27,2–31,6 s · Chụp → match cut qua sticker → trang sổ: ba sticker; Spindle thả xuống trang, Albie gõ đếm chân, "BZZT! Not a bug!": trang bật, Spindle vọt lên như yo-yo**

```
Genre: Epic Cartoon kids' music, 6/8 tarantella. Mood: cheerful, high energy, major key (G). BPM: 132.
Instruments: trumpet, ukulele, tuba, frame drum and tambourine. Vocal style: Albie (warm low man) spoken: "BZZT! Not a bug!".
Melody: lead trumpet answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 4.4 s.
```

**31,6–34,5 s · Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp "Gulp!", nhai**

```
Genre: Funny Comedy kids' music, polka. Mood: cheerful, medium energy, major key (G). BPM: 120.
Instruments: bassoon, ukulele, tuba, two-tone wood blocks. Vocal style: Dot (bright kid voice, British) spoken: "Wow! A silk sticker!".
Melody: lead bassoon answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.9 s.
```

**34,5–35,2 s · Albie nhổ "PTOO!": sticker bay vèo, dính bẹp lên mặt kính của Miss Loupe**

```
Genre: comic stop. Mood: cheerful, medium energy, major key (G). BPM: —.
Instruments: vibraphone. Vocal style: instrumental only (no vocals).
Melody: no lead melody, light accompaniment. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.6 s.
```

**35,2–38,6 s · Spindle hy vọng: "Is it my turn yet?" (nói); Miss Loupe bóc sticker ra: "Nope!" (nói), dấu X; Spindle cười khúc khích, ôm sticker**

```
Genre: Funny Comedy kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (G). BPM: 116.
Instruments: kazoo, accordion, plucked bass, hand claps and tambourine. Vocal style: spindle spoken: "Is it my turn yet?"; Miss Loupe (cheerful woman, clear) spoken: "Nope!".
Melody: lead kazoo answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 3.5 s.
```

**38,6–40,0 s · Spindle bắn tơ lên, đu một vòng như con lắc rồi đáp giữa nhóm**

```
Genre: Magical Adventure kids' music, adventure quest. Mood: cheerful, medium energy, major key (G). BPM: 126.
Instruments: spiccato strings, bright piano, low pizzicato, bongos and shaker. Vocal style: instrumental only (no vocals).
Melody: lead spiccato strings answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 1.4 s.
```

**40,0–43,1 s · Điệp khúc lần 2: cả nhóm nhảy, ba sticker bật lên trên đầu theo từng từ khoá**

```
Genre: Happy Kids kids' music, 6/8 tarantella. Mood: cheerful, high energy, major key (G). BPM: 124.
Instruments: flute, banjo, glockenspiel, plucked bass, frame drum and tambourine. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Eight legs, two parts? Not a bug!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, D7 G. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 3.1 s.
```

**43,1–46,0 s · "Spider legs, six or eight?" (nói): Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên rồi thả xuống lại, chữ móc trở lại (khung đầu)**

```
Genre: Happy Kids kids' music, sunny ukulele pop. Mood: cheerful, medium energy, major key (G). BPM: 120.
Instruments: steel drum, banjo, plucked bass, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Spider legs, six or eight?".
Melody: lead steel drum answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.9 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 19 Short khác (001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** tarantella 6/8, chiếm 30 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** shuffle nhảy chân sáo + xylophone (004); nảy lệch phách + marimba (011, 018); ragtime piano + clarinet (007); rải lơ lửng + celesta (002, 006); hộp nhạc lấp lánh + piano đồ chơi (003, 010); polka + bassoon (002, 012); pop nảy + kazoo (013); ukulele nắng + trống thép (016).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,0 s · hook | mạnh | L01 spindle · curious · speak | móc · Spindle lộn ngược trước kính | huh, land, popup, silkboing, slots, startle, titlepop, twirl, wordpop | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 3,0–3,8 s · title | mạnh | — | logo · nhạc hiệu 0,8 s | logo, logopop, stingout, zoom | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 3,8–9,8 s · legs | thường | L02 loupe · excited · half-sing<br>L03 dot · excited · sing-talk | Dot đếm tám chân | count, hopL, textpop | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 9,8–13,4 s · sixeight | thường | L04 loupe · calm · sing-talk | 6 chân và 8 chân | legwave, lensslide, sixpop | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 13,4–18,1 s · body | êm | L05 loupe · calm · sing-talk | ba phần thân, hai phần thân | partpop, slotbounce, slotstamp, snap, swipe, textpop | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 18,1–21,7 s · chorus1 | mạnh | L06 loupe · happy · sing | điệp khúc 1 | chorus, lensdown, lensup, qpop, slotbounce, slotstamp, tap | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 21,7–24,7 s · eyes | thường | L07 loupe · surprised · half-sing | tám mắt · tám Miss Loupe | eyepop, silkboing, silkdrop, textpop | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 24,7–27,2 s · blink | thường | L08 loupe · curious · half-sing | tám mắt chớp lần lượt | snap, wink | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 27,2–31,6 s · album | cao trào | L09 albie · proud · speak | sổ · "BZZT! Not a bug!" | bzzt, count, ding, flip, land, page, silkdrop, stamp, yoyo, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 31,6–34,5 s · weave | thường | L14 dot · excited · speak | gag · sticker bằng tơ | chew, gulp, sparkle, stick, tiptoe, weave | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 34,5–40,1 s · splat | thường | L10 spindle · happy · speak<br>L11 loupe · playful · speak | khựng · "PTOO!"<br>"Is it my turn yet?" — "Nope!"<br>Spindle đu tơ<br>điệp khúc 2 | chorus, giggle, land, nope, peel, ptoo, splat, whee, whoosh | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 40,1–43,1 s · chorus2 | mạnh | L12 loupe · happy · sing | điệp khúc 2 | badgepop, tap | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 43,1–46,0 s · cta | thường | L13 loupe · happy · speak | CTA · vòng lặp | recall, silkdrop, wiggle, zipup | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 26 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-020` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
