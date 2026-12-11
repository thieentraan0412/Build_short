# SHORT-008 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-008` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Campfire Glow" (La giáng trưởng, tiệc disco que sáng; điệp khúc "Mix, pop, glow! Almost no heat!" ở trumpet). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–5,5 s: Funny Comedy, Bouncy Rhythm; 120–128 BPM; bassoon, marimba
- **Diễn biến** 5,5–18,7 s: Magical Adventure, Happy Kids, Cute & Sweet; 112–116 BPM; celesta, piano đồ chơi, sáo
- **Cao trào** 8,8–19,9 s: Happy Kids, Epic Cartoon; 120–132 BPM; trumpet, trombone
- **Kết** 19,9–25,0 s: Happy Kids, Playful Cartoon; 120 BPM; trumpet, glockenspiel

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,6 s<br>*Mở đầu* | Đêm lạnh: Miss Loupe quàng khăn hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy "BRRR!": "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!" | buồn cười, tò mò · nhịp vừa | Funny Comedy<br>nảy lệch phách, Ab | **bassoon** (giai điệu) · marimba · bass gảy · gỗ (mõ, shaker) | 120 | boing + pop từng chữ ×2, pop chữ móc, chatter, glowhum, breath, +6 tiếng khác |
| 3,6–5,5 s<br>*Mở đầu* | Đuôi Blink bùng sáng rực cả trại; Miss Loupe giơ kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn lao vào đèn đuôi | háo hức · nhịp nhanh | Bouncy Rhythm<br>disco, Ab | **marimba** (giai điệu) · dàn dây spiccato · bass gảy · disco (kick 4 phách, vỗ tay, hi-hat mở) | 128 | whoosh, whoosh lao vào kính, dive |
| 5,5–8,8 s<br>*Diễn biến* | Trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" (đọc vào phách) | kỳ diệu, khám phá · nhịp vừa | Magical Adventure<br>phiêu lưu nước kiệu, Ab | **celesta** (giai điệu) · dây pizzicato · đàn hạc · contrabass · trống tom | 112 | mix ×6, bong bóng ×2 |
| 8,8–12,7 s<br>*Cao trào* | Điệp khúc lần 1 "Mix, pop, glow! Almost no heat!": một tia, một tia to, buồng sáng bừng lên; nhiệt kế chỉ nhích một nấc; Blink nháy mắt | phấn khích, vỡ lẽ · nhịp cao trào | Happy Kids<br>disco, Ab | **trumpet** (giai điệu) · dàn dây spiccato · bass gảy · disco (kick 4 phách, vỗ tay, hi-hat mở) | 120 | mix ×2, lấp lánh vào điệp khúc, hoa nở, textpop, whoosh mỏng, +4 tiếng khác |
| 12,7–13,6 s<br>*Diễn biến* | Kính "chụp" buồng sáng, máy lao xuyên kính, sticker hiện trên trang sổ | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **đàn hạc** (giai điệu) · marimba | 120 | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng, +1 tiếng khác |
| 13,6–16,1 s<br>*Diễn biến* | Sticker "Mix and make light!" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng chữ "go!" | vui, tự hào · nhịp vừa | Happy Kids<br>pop nảy, Db | **piano đồ chơi** (giai điệu) · dàn dây spiccato · bass gảy · vỗ tay + lục lạc | 116 | đếm "1 2 3" ×3, dán sticker, ding, nhảy (boing + whoosh), ực, +1 tiếng khác |
| 16,1–18,7 s<br>*Diễn biến* | Trang sổ lật về trại: "You're so bright, Blink!" – Blink ngượng, lấy chân che mặt | ấm áp, ngượng ngùng · nhịp vừa | Cute & Sweet<br>ukulele nắng, Db | **sáo** (giai điệu) · đàn hạc · pizzicato trầm · chổi trống | 112 | lật trang, đỏ mặt lấp lánh |
| 18,7–19,9 s<br>*Cao trào* | Blink chối "I'm not glowing!" – đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt che kính | phấn khích, buồn cười · nhịp cao trào | Epic Cartoon<br>phi ngựa (nhịp kép), Ab | **trombone** (giai điệu) · dàn dây spiccato · tuba · timpani + snare | 132 (cảm giác 264) | blaze, "hử?", rub |
| 19,9–22,8 s<br>*Kết* | Điệp khúc lần 2 "Mix, pop, glow! Almost no heat!": Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ, tay vẫn lấp lánh băng, cô bật cười | vui, đọc theo · nhịp nhanh | Happy Kids<br>disco, Ab | **trumpet** (giai điệu) · dàn dây spiccato · bass gảy · disco (kick 4 phách, vỗ tay, hi-hat mở) | 120 | nháy sáng (glock) ×3, dim, lấp lánh vào điệp khúc, twinkle, whoosh đẩy vào |
| 22,8–25,0 s<br>*Kết* | "What would YOU light up?" (đọc vào phách); chữ móc trở lại; Miss Loupe lại chìa tay hơ, vòng sáng mở về khung đầu | vui, mời gọi · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, Ab | **glockenspiel** (giai điệu) · ukulele · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 120 | chữ móc trở lại, chuyển cảnh ánh sáng |

## Vì sao chọn nhạc này

1. **0,0–3,6 s · Đêm lạnh: Miss Loupe quàng khăn hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy "BRRR!": "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!"** (Funny Comedy, 120 BPM): Nảy hài ở La giáng trưởng thay cho rón rén Fa thứ của bản cũ: marimba gõ nhanh như "run cầm cập", bassoon là cái lạnh, phách gỗ như răng va; nhạc chạy từ giây 0 dưới câu móc.
2. **3,6–5,5 s · Đuôi Blink bùng sáng rực cả trại; Miss Loupe giơ kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn lao vào đèn đuôi** (Bouncy Rhythm, 128 BPM): Điệu riêng của tập vào lần đầu: disco 128 BPM (kick bốn phách, hi-hat mở, dàn dây chặn) như một bữa tiệc que phát sáng; marimba đáp ngay sau câu cửa miệng. *Vào cảnh:* trống dồn.
3. **5,5–8,8 s · Trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" (đọc vào phách)** (Magical Adventure, 112 BPM): Phiêu lưu 112 BPM: trống tom như đi vào bên trong, đàn hạc rải; mỗi tia "pop" là một nốt glockenspiel viết tay đi lên, nhanh dần theo câu. *Vào cảnh:* vuốt đàn hạc.
4. **8,8–12,7 s · Điệp khúc lần 1 "Mix, pop, glow! Almost no heat!": một tia, một tia to, buồng sáng bừng lên; nhiệt kế chỉ nhích một nấc; Blink nháy mắt** (Happy Kids, 120 BPM): Cao trào của bí mật: disco đầy đủ, trumpet chơi giai điệu điệp khúc dưới câu (ba bậc leo lên như ánh sáng bừng), vỗ tay; giữ 120 BPM để "mix" rơi đúng phách 1. *Vào cảnh:* riser + chũm chọe ngược.
5. **12,7–13,6 s · Kính "chụp" buồng sáng, máy lao xuyên kính, sticker hiện trên trang sổ** (Nhạc hiệu kênh, 120 BPM): Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
6. **13,6–16,1 s · Sticker "Mix and make light!" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng chữ "go!"** (Happy Kids, 116 BPM): Pop nảy 116 BPM, dàn dây chặn, piano đồ chơi đáp sau câu cửa miệng (pop nảy + xylophone đã quen ở 3 tập), vỗ tay; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **16,1–18,7 s · Trang sổ lật về trại: "You're so bright, Blink!" – Blink ngượng, lấy chân che mặt** (Cute & Sweet, 112 BPM): Nắng ấm dễ thương 112 BPM (thay nửa nhịp đung đưa 104 BPM của bản cũ): đàn hạc và sáo mềm như lời khen, chổi trống khẽ; để cú bùng chói sau đó bật ra. *Vào cảnh:* trống dồn.
8. **18,7–19,9 s · Blink chối "I'm not glowing!" – đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt che kính** (Epic Cartoon, 132 (cảm giác 264) BPM): Cao trào hài: phi nước kiệu nhanh nhất tập 132 BPM, dàn dây spiccato, trombone, timpani nhấn phách đầu; "ta-da" kèn trumpet ngay sau câu chối (viết tay), không đè lên chữ "glowing". *Vào cảnh:* dâng lấp lánh.
9. **19,9–22,8 s · Điệp khúc lần 2 "Mix, pop, glow! Almost no heat!": Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ, tay vẫn lấp lánh băng, cô bật cười** (Happy Kids, 120 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4. *Vào cảnh:* nốt mồi của nhạc cụ mới.
10. **22,8–25,0 s · "What would YOU light up?" (đọc vào phách); chữ móc trở lại; Miss Loupe lại chìa tay hơ, vòng sáng mở về khung đầu** (Playful Cartoon, 120 BPM): Shuffle ukulele 120 BPM, glockenspiel nhắc lại "tiếng của ánh sáng"; kết trên hợp âm Rê giáng nên vòng lặp về La giáng của khung đầu. *Vào cảnh:* trống dồn.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,6 | móc · run cầm cập → "Let's zoom in!" · disco | trống dồn | 120 → 128 |
| 5,5 | "Let's zoom in!" · disco → buồng sáng · trộn và "pop" | vuốt đàn hạc | 128 → 112 |
| 8,8 | buồng sáng · trộn và "pop" → điệp khúc 1 · mix, pop, glow! | riser + chũm chọe ngược | 112 → 120 |
| 12,7 | điệp khúc 1 · mix, pop, glow! → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 13,6 | chụp → sổ → sổ · Albie đếm chân | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 16,1 | sổ · Albie đếm chân → về trại · "You're so bright!" | trống dồn | 116 → 112 |
| 18,7 | về trại · "You're so bright!" → "I'm not glowing!" · bùng chói | dâng lấp lánh | 112 → 132 |
| 19,9 | "I'm not glowing!" · bùng chói → điệp khúc 2 · tay vẫn lạnh | nốt mồi của nhạc cụ mới | 132 → 120 |
| 22,8 | điệp khúc 2 · tay vẫn lạnh → câu hỏi · về khung đầu | trống dồn | 120 |

## Chống trùng lặp

- 10 cảnh nhạc (9 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 7 phong cách nhạc: Happy Kids ×3, Funny Comedy ×1, Bouncy Rhythm ×1, Magical Adventure ×1, Cute & Sweet ×1, Epic Cartoon ×1, Playful Cartoon ×1.
- 8 nhạc cụ hát chính: trumpet ×2, bassoon ×1, marimba ×1, celesta ×1, piano đồ chơi ×1, sáo ×1, trombone ×1, glockenspiel ×1.
- 11 họ nhạc cụ: bass, bộ gõ, chuông, dàn dây, dây pizzicato, kèn gỗ, kèn đồng, marimba, piano, ukulele, đàn hạc.
- BPM: 112, 116, 120, 128, 132 (5 mức).
- Chuyển cảnh: trống dồn ×3, viết tay (stinger, khựng, nhạc hiệu) ×2, vuốt đàn hạc ×1, riser + chũm chọe ngược ×1, dâng lấp lánh ×1, nốt mồi của nhạc cụ mới ×1.
- Câu đáp của nhạc giữa các câu thoại: 5.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,6 s | Đêm lạnh: Miss Loupe quàng khăn hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy "BRRR!": "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!" | Funny Comedy: nảy lệch phách, Ab, 120 BPM, giai điệu bassoon · theo bài hát | L01 loupe: nói<br>L02 blink: nói | boing + pop từng chữ ×2, pop chữ móc, chatter, glowhum, breath, +6 tiếng khác |
| 3,6–5,5 s | Đuôi Blink bùng sáng rực cả trại; Miss Loupe giơ kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn lao vào đèn đuôi | Bouncy Rhythm: disco, Ab, 128 BPM, giai điệu marimba · theo bài hát | L03 loupe: nói | whoosh, whoosh lao vào kính, dive |
| 5,5–8,8 s | Trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" (đọc vào phách) | Magical Adventure: phiêu lưu nước kiệu, Ab, 112 BPM, giai điệu celesta · theo bài hát | L04 loupe: nói | mix ×6, bong bóng ×2 |
| 8,8–12,7 s | Điệp khúc lần 1 "Mix, pop, glow! Almost no heat!": một tia, một tia to, buồng sáng bừng lên; nhiệt kế chỉ nhích một nấc; Blink nháy mắt | Happy Kids: disco, Ab, 120 BPM, giai điệu trumpet · theo bài hát | L05 loupe: nói | mix ×2, lấp lánh vào điệp khúc, hoa nở, textpop, whoosh mỏng, +4 tiếng khác |
| 12,7–13,6 s | Kính "chụp" buồng sáng, máy lao xuyên kính, sticker hiện trên trang sổ | Nhạc hiệu kênh | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng, +1 tiếng khác |
| 13,6–16,1 s | Sticker "Mix and make light!" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng chữ "go!" | Happy Kids: pop nảy, Db, 116 BPM, giai điệu piano đồ chơi | L06 albie: nói | đếm "1 2 3" ×3, dán sticker, ding, nhảy (boing + whoosh), ực, +1 tiếng khác |
| 16,1–18,7 s | Trang sổ lật về trại: "You're so bright, Blink!" – Blink ngượng, lấy chân che mặt | Cute & Sweet: ukulele nắng, Db, 112 BPM, giai điệu sáo | L07 loupe: nói<br>L08 blink: nói | lật trang, đỏ mặt lấp lánh |
| 18,7–19,9 s | Blink chối "I'm not glowing!" – đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt che kính | Epic Cartoon: phi ngựa (nhịp kép), Ab, 132 (cảm giác 264) BPM, giai điệu trombone | L08 blink: nói | blaze, "hử?", rub |
| 19,9–22,8 s | Điệp khúc lần 2 "Mix, pop, glow! Almost no heat!": Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ, tay vẫn lấp lánh băng, cô bật cười | Happy Kids: disco, Ab, 120 BPM, giai điệu trumpet · theo bài hát | L10 loupe: nói | nháy sáng (glock) ×3, dim, lấp lánh vào điệp khúc, twinkle, whoosh đẩy vào |
| 22,8–25,0 s | "What would YOU light up?" (đọc vào phách); chữ móc trở lại; Miss Loupe lại chìa tay hơ, vòng sáng mở về khung đầu | Playful Cartoon: shuffle nhảy chân sáo, Ab, 120 BPM, giai điệu glockenspiel · theo bài hát | L09 loupe: nói | chữ móc trở lại, chuyển cảnh ánh sáng |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | Could you glow without getting hot? | nói | — |  | glow, hot |
| L02 (2,7 s) | blink | Watch me shine! | nói | — |  | shine |
| L03 (3,9 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L04 (5,6 s) | loupe | Tiny bits mix together and make light! | nói | — |  | mix, light |
| L05 (8,9 s) | loupe | Mix, pop, glow! Almost no heat! | nói | — |  | mix, pop, glow, heat |
| L06 (13,8 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L07 (16,6 s) | loupe | You're so bright, Blink! | nói | — |  | bright |
| L08 (18,5 s) | blink | I'm not glowing! | nói | — |  | not |
| L10 (19,9 s) | loupe | Mix, pop, glow! Almost no heat! | nói | — |  | mix, pop, glow, heat |
| L09 (22,9 s) | loupe | What would YOU light up? | nói | — |  | you, light |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/48); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | chatter |  |
| 0,1 | glowhum |  |
| 0,1 | boing + pop từng chữ |  |
| 0,5 | breath |  |
| 0,7 | frost |  |
| 1,2 | giật mình |  |
| 1,2 | brrr |  |
| 1,4 | tiếng cười |  |
| 2,3 | thu nhỏ |  |
| 3,1 | bùng sáng |  |
| 4,0 | whoosh |  |
| 5,0 | whoosh lao vào kính |  |
| 5,5 | dive |  |
| 6,0 | bong bóng |  |
| 6,3 | mix | pops |
| 6,7 | mix | pops |
| 7,1 | mix | pops |
| 7,3 | mix | pops |
| 7,5 | mix | pops |
| 7,7 | mix | pops |
| 8,4 | bong bóng |  |
| 8,9 | mix | pops |
| 9,0 | lấp lánh vào điệp khúc |  |
| 9,4 | mix | pops |
| 9,9 | hoa nở |  |
| 9,9 | textpop |  |
| 10,2 | whoosh mỏng |  |
| 10,6 | chatter |  |
| 11,1 | tíc tắc |  |
| 11,7 | whoosh |  |
| 12,2 | nháy mắt |  |
| 12,7 | chụp sticker |  |
| 12,8 | whoosh xuyên kính |  |
| 13,1 | whoosh lùi ra sổ |  |
| 13,2 | whoosh mỏng |  |
| 13,4 | lật trang |  |
| 13,5 | zip vút |  |
| 13,6 | dán sticker |  |
| 13,6 | ding |  |
| 13,8 | đếm "1 2 3" | albiecount |
| 14,2 | đếm "1 2 3" | albiecount |
| 14,5 | đếm "1 2 3" | albiecount |
| 15,1 | nhảy (boing + whoosh) |  |
| 15,5 | ực |  |
| 15,7 | chuỗi pop |  |
| 16,1 | lật trang |  |
| 17,6 | đỏ mặt lấp lánh |  |
| 18,9 | blaze |  |
| 19,0 | "hử?" |  |
| 19,7 | rub |  |
| 19,9 | dim |  |
| 19,9 | nháy sáng (glock) | flash2 |
| 20,0 | lấp lánh vào điệp khúc |  |
| 20,4 | nháy sáng (glock) | flash2 |
| 20,9 | nháy sáng (glock) | flash2 |
| 21,4 | twinkle |  |
| 22,6 | whoosh đẩy vào |  |
| 24,2 | chữ móc trở lại |  |
| 24,4 | chuyển cảnh ánh sáng |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,6 s · Đêm lạnh: Miss Loupe quàng khăn hơ tay bên "lửa trại" Blink, băng mọc trên tay, cô giật nảy "BRRR!": "Could you glow without getting hot?" (đọc vào phách) – "Watch me shine!"**

```
Genre: Funny Comedy kids' music, hopping off-beat groove. Mood: cheerful, medium energy, major key (Ab). BPM: 120.
Instruments: bassoon, marimba, plucked bass, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Could you glow without getting hot?"; Blink (high giggly kid voice, British) spoken: "Watch me shine!".
Melody: lead bassoon answers in the gaps between lines; backing follows the vocal melody's chords, Ab Db. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.6 s.
```

**3,6–5,5 s · Đuôi Blink bùng sáng rực cả trại; Miss Loupe giơ kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn lao vào đèn đuôi**

```
Genre: Bouncy Rhythm kids' music, disco. Mood: cheerful, high energy, major key (Ab). BPM: 128.
Instruments: marimba, spiccato strings, plucked bass, four-on-the-floor disco drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, Db Ab. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 1.9 s.
```

**5,5–8,8 s · Trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau, "pop!" nhanh dần: "Tiny bits mix together and make light!" (đọc vào phách)**

```
Genre: Magical Adventure kids' music, adventure quest. Mood: cheerful, medium energy, major key (Ab). BPM: 112.
Instruments: celesta, pizzicato strings, harp, upright bass, soft toms. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Tiny bits mix together and make light!".
Melody: lead celesta answers in the gaps between lines; backing follows the vocal melody's chords, Ab Fm Db Eb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 3.3 s.
```

**8,8–12,7 s · Điệp khúc lần 1 "Mix, pop, glow! Almost no heat!": một tia, một tia to, buồng sáng bừng lên; nhiệt kế chỉ nhích một nấc; Blink nháy mắt**

```
Genre: Happy Kids kids' music, disco. Mood: cheerful, high energy, major key (Ab). BPM: 120.
Instruments: trumpet, spiccato strings, plucked bass, four-on-the-floor disco drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Mix, pop, glow! Almost no heat!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, Ab Eb Db Eb. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 3.8 s.
```

**13,6–16,1 s · Sticker "Mix and make light!" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng chữ "go!"**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (Db). BPM: 116.
Instruments: toy piano, spiccato strings, plucked bass, hand claps and tambourine. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead toy piano answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.6 s.
```

**16,1–18,7 s · Trang sổ lật về trại: "You're so bright, Blink!" – Blink ngượng, lấy chân che mặt**

```
Genre: Cute & Sweet kids' music, sunny ukulele pop. Mood: cheerful, medium energy, major key (Db). BPM: 112.
Instruments: flute, harp, low pizzicato, brushes. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "You're so bright, Blink!"; Blink (high giggly kid voice, British) spoken: "I'm not glowing!".
Melody: lead flute answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 2.6 s.
```

**18,7–19,9 s · Blink chối "I'm not glowing!" – đúng lúc đuôi bùng chói cả trại, Miss Loupe nheo mắt che kính**

```
Genre: Epic Cartoon kids' music, gallop. Mood: cheerful, high energy, major key (Ab). BPM: 132 (cảm giác 264).
Instruments: trombone, spiccato strings, tuba, timpani and snare. Vocal style: Blink (high giggly kid voice, British) spoken: "I'm not glowing!".
Melody: lead trombone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 1.2 s.
```

**19,9–22,8 s · Điệp khúc lần 2 "Mix, pop, glow! Almost no heat!": Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ, tay vẫn lấp lánh băng, cô bật cười**

```
Genre: Happy Kids kids' music, disco. Mood: cheerful, high energy, major key (Ab). BPM: 120.
Instruments: trumpet, spiccato strings, plucked bass, four-on-the-floor disco drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Mix, pop, glow! Almost no heat!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, Eb Ab Eb Db. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.9 s.
```

**22,8–25,0 s · "What would YOU light up?" (đọc vào phách); chữ móc trở lại; Miss Loupe lại chìa tay hơ, vòng sáng mở về khung đầu**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (Ab). BPM: 120.
Instruments: glockenspiel, ukulele, plucked bass, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "What would YOU light up?".
Melody: lead glockenspiel answers in the gaps between lines; backing follows the vocal melody's chords, Eb Db Eb Ab. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.2 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 003, 004, 005, 006, 007, 009, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** disco, chiếm 35 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** pop nảy + piano đồ chơi (007); ukulele nắng + sáo (015).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,6 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 blink · playful · speak | móc · run cầm cập | breath, brrr, chatter, flare, frost, giggle, glowhum, shrink, startle, titlepop, wordpop | vườn đêm: gió nhẹ, dế xa |
| 3,6–5,5 s · zoom | thường | L03 loupe · excited · half-sing | "Let's zoom in!" · disco | dive, swish, zoom | vườn đêm: gió nhẹ, dế xa |
| 5,5–8,8 s · lamp | êm | L04 loupe · surprised · sing-talk | buồng sáng · trộn và "pop" | bubbles, mix | vườn đêm: gió nhẹ, dế xa |
| 8,8–11,8 s · chorus1 | cao trào | L05 loupe · excited · sing | điệp khúc 1 · mix, pop, glow! | bloom, chatter, chorus, mix, swipe, swish, textpop, tick | vườn đêm: gió nhẹ, dế xa |
| 11,8–12,8 s · wink | thường | — | điệp khúc 1 · mix, pop, glow!<br>chụp → sổ | snap, wink | vườn đêm: gió nhẹ, dế xa |
| 12,8–16,6 s · album | thường | L06 albie · proud · speak | chụp → sổ<br>sổ · Albie đếm chân<br>về trại · "You're so bright!" | count, ding, flip, gulp, jump, page, pops, stamp, swipe, zip, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 16,6–18,7 s · praise | êm | L07 loupe · happy · speak | về trại · "You're so bright!" | blush | vườn đêm: gió nhẹ, dế xa |
| 18,7–19,9 s · blaze | cao trào | L08 blink · playful · speak | "I'm not glowing!" · bùng chói | blaze, huh, rub | vườn đêm: gió nhẹ, dế xa |
| 19,9–22,8 s · chorus2 | mạnh | L10 loupe · happy · sing | điệp khúc 2 · tay vẫn lạnh | chorus, dim, flash, push, twinkle | vườn đêm: gió nhẹ, dế xa |
| 22,8–25,0 s · cta | thường | L09 loupe · happy · half-sing | câu hỏi · về khung đầu | glowiris, recall | vườn đêm: gió nhẹ, dế xa |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 16 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-008` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
