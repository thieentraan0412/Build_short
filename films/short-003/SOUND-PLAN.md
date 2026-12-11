# SHORT-003 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-003` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Night Band Drum" (Fa trưởng, swing ban nhạc đêm; điệp khúc "Ears on the legs, like a tiny drum!" ở trumpet). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–4,3 s: Playful Cartoon, Happy Kids; 120–132 BPM; vibraphone, xylophone
- **Diễn biến** 4,3–6,5 s: Magical Adventure; 112 BPM; sáo
- **Cao trào** 6,5–10,0 s: Bouncy Rhythm; 120 BPM; trumpet
- **Kết** 10,0–25,0 s: Cute & Sweet, Playful Cartoon, Funny Comedy, Bouncy Rhythm, Happy Kids; 108–124 BPM; piano đồ chơi, kazoo, bassoon, trumpet, marimba

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–2,8 s<br>*Mở đầu* | Máy lao vào Chirp đang vểnh chân nghe dưới trăng; vòng sóng chạm tai, đầu gối giật lên: "What if your ears were on your knees?" (đọc vào phách) | tò mò, bất ngờ · nhịp vừa | Playful Cartoon<br>swing, F | **vibraphone** (giai điệu) · phím điện · contrabass · jazz (búng tay, hi-hat, chổi) | 120 | dế gáy ×4, pop nốt nhạc ×3, boing + pop từng chữ ×2, dế xa ×2, pop chữ móc, +7 tiếng khác |
| 2,8–4,3 s<br>*Mở đầu* | Máy kéo xa, Miss Loupe trồi lên với kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính phóng vào ống chân | háo hức · nhịp nhanh | Happy Kids<br>pop nảy, F | **xylophone** (giai điệu) · banjo · bass gảy · pop (kick, vỗ tay, hi-hat) | 132 | tink kính, whoosh lao vào kính |
| 4,3–6,5 s<br>*Diễn biến* | Trong kính, cái tai ở ống chân trước sáng lên, kính lia dọc chân: "Its ears are on its front legs!" (đọc vào phách) | kỳ diệu, khám phá · nhịp vừa | Magical Adventure<br>rải lơ lửng, F | **sáo** (giai điệu) · đàn hạc · dây pizzicato · contrabass · triangle + shaker | 112 | lấp lánh, scan |
| 6,5–10,0 s<br>*Cao trào* | Điệp khúc lần 1 "Ears on the legs, like a tiny drum!": sóng âm từ con dế xa bay tới, mặt tai rung "bum" đúng chữ nhấn, chữ TINY DRUM! | phấn khích, vỡ lẽ · nhịp cao trào | Bouncy Rhythm<br>swing, F | **trumpet** (giai điệu) · piano · contrabass · trống tom | 120 | dế xa ×3, màng nhĩ rung ×3, whoosh ×2, lấp lánh vào điệp khúc, textpop, +2 tiếng khác |
| 10,0–12,2 s<br>*Kết* | Miss Loupe nhảy lên mép mũ nấm, thì thầm với cái chân: "Hello, little ears!" (đọc vào phách); Chirp khúc khích, tai lóe sáng | dễ thương, ấm áp · nhịp vừa | Cute & Sweet<br>hộp nhạc lấp lánh, F | **piano đồ chơi** (giai điệu) · vibraphone · contrabass · triangle + shaker | 108 | tiếng cười, lấp lánh, boing |
| 12,2–13,1 s<br>*Kết* | Kính "chụp" cái tai, máy xuyên qua mặt kính, sticker hiện trên trang sổ | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **đàn hạc** (giai điệu) · marimba | 120 | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang |
| 13,1–15,3 s<br>*Kết* | Sticker "Hear with legs" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!" | vui, tự hào · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, F | **kazoo** (giai điệu) · piano · contrabass · vỗ tay + lục lạc | 116 | countA ×2, dán sticker, ding, gohop |
| 15,3–17,4 s<br>*Kết* | Chirp nhảy vào sân sổ; Albie hỏi "Ears on its head?"; Miss Loupe đi vào từ bên phải | tinh nghịch, chờ đợi · nhịp vừa | Funny Comedy<br>ragtime piano, F | **bassoon** (giai điệu) · ukulele · tuba · mõ hai cao độ | 124 | nhảy (boing + whoosh), đáp xuống, bước chân, "NOPE!" bất ngờ |
| 17,4–18,3 s<br>*Kết* | Miss Loupe hét "NOPE!", chữ to bay vào, Chirp bịt chặt hai đầu gối, run run (vẫn cười) | bất ngờ, buồn cười · nhịp khựng | Khựng · Funny Comedy | **phím điện** (giai điệu) · vibraphone | — | lật trang, bóp |
| 18,3–22,8 s<br>*Kết* | "Oops! Sorry!"; Miss Loupe soi kính vào chân Chirp: mặt tai rung "bum" theo điệp khúc lần 2 "Ears on the legs, like a tiny drum!" | vui, đọc theo · nhịp nhanh | Bouncy Rhythm<br>swing, F | **trumpet** (giai điệu) · piano · contrabass · trống tom | 120 | dế xa ×3, màng nhĩ rung ×3, blip "…", pageup, lensup, +2 tiếng khác |
| 22,8–25,0 s<br>*Kết* | "Where are YOUR ears?" (đọc vào phách); Chirp khoe cái tai ở chân; chữ móc trở lại; vòng sóng mở ra khung đầu | háo hức, mời gọi · nhịp nhanh | Happy Kids<br>phi ngựa (nhịp kép), F | **marimba** (giai điệu) · ukulele · bass gảy · pop (kick, vỗ tay, hi-hat) | 120 (cảm giác 240) | dế xa ×3, khoe, chữ móc trở lại, nhấc chân, chuyển cảnh vòng sóng |

## Vì sao chọn nhạc này

1. **0,0–2,8 s · Máy lao vào Chirp đang vểnh chân nghe dưới trăng; vòng sóng chạm tai, đầu gối giật lên: "What if your ears were on your knees?" (đọc vào phách)** (Playful Cartoon, 120 BPM): Điệu riêng của tập: swing của ban nhạc đêm (contrabass đi bộ, búng tay, chổi) từ giây 0; phím điện đáp tiếng gáy của Chirp như hỏi – đáp, vibraphone "ping" khi sóng chạm tai.
2. **2,8–4,3 s · Máy kéo xa, Miss Loupe trồi lên với kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính phóng vào ống chân** (Happy Kids, 132 BPM): Pop nảy 132 BPM, banjo quạt hợp âm của bài; xylophone đáp sau câu cửa miệng như mở quà. *Vào cảnh:* trống dồn.
3. **4,3–6,5 s · Trong kính, cái tai ở ống chân trước sáng lên, kính lia dọc chân: "Its ears are on its front legs!" (đọc vào phách)** (Magical Adventure, 112 BPM): Rải lơ lửng 112 BPM (vẫn tươi): đàn hạc và pizzicato rải như ánh trăng, sáo đáp; vibraphone chơi mô-típ bí mật Fa–La–Đô đúng lúc cái tai sáng. *Vào cảnh:* vuốt đàn hạc.
4. **6,5–10,0 s · Điệp khúc lần 1 "Ears on the legs, like a tiny drum!": sóng âm từ con dế xa bay tới, mặt tai rung "bum" đúng chữ nhấn, chữ TINY DRUM!** (Bouncy Rhythm, 120 BPM): Cao trào của bí mật: swing đầy của ban nhạc với trống tom (cái tai là một mặt trống), trumpet chơi giai điệu điệp khúc dưới câu; mỗi cú "bum" là contrabass + tom viết tay; giữ 120 BPM để "bum" rơi đúng phách. *Vào cảnh:* riser + chũm chọe ngược.
5. **10,0–12,2 s · Miss Loupe nhảy lên mép mũ nấm, thì thầm với cái chân: "Hello, little ears!" (đọc vào phách); Chirp khúc khích, tai lóe sáng** (Cute & Sweet, 108 BPM): Hộp nhạc lấp lánh 108 BPM sau cao trào: vibraphone đệm, piano đồ chơi chen một câu nhỏ sau "Hello", vibraphone láy theo tiếng khúc khích. *Vào cảnh:* ngân đuôi, cảnh sau vào mềm.
6. **12,2–13,1 s · Kính "chụp" cái tai, máy xuyên qua mặt kính, sticker hiện trên trang sổ** (Nhạc hiệu kênh, 120 BPM): Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **13,1–15,3 s · Sticker "Hear with legs" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!"** (Playful Cartoon, 116 BPM): Shuffle piano và vỗ tay cho niềm vui sưu tầm; kazoo đáp sau câu cửa miệng như Albie khoe; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
8. **15,3–17,4 s · Chirp nhảy vào sân sổ; Albie hỏi "Ears on its head?"; Miss Loupe đi vào từ bên phải** (Funny Comedy, 124 BPM): Stride hài 124 BPM: tuba và ukulele nảy theo bước nhảy của Chirp, bassoon dò dẫm sau câu hỏi của Albie, dồn tới tiếng hét. *Vào cảnh:* chuỗi nốt đi xuống.
9. **17,4–18,3 s · Miss Loupe hét "NOPE!", chữ to bay vào, Chirp bịt chặt hai đầu gối, run run (vẫn cười)** (Khựng · Funny Comedy, — BPM): Khựng hài 0,9 s: cả ban nhạc chặn một phát rồi dừng, chỉ còn vibraphone run run theo Chirp (không im hẳn, không hồi hộp). *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
10. **18,3–22,8 s · "Oops! Sorry!"; Miss Loupe soi kính vào chân Chirp: mặt tai rung "bum" theo điệp khúc lần 2 "Ears on the legs, like a tiny drum!"** (Bouncy Rhythm, 120 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; trống tom cho mặt trống. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
11. **22,8–25,0 s · "Where are YOUR ears?" (đọc vào phách); Chirp khoe cái tai ở chân; chữ móc trở lại; vòng sóng mở ra khung đầu** (Happy Kids, 120 (cảm giác 240) BPM): Phi ngựa (nhịp kép) 120 BPM, marimba và ukulele sáng cho câu hỏi; kết trên hợp âm Đô nên vòng lặp về Fa của khung đầu. *Vào cảnh:* trống dồn.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 2,8 | móc · swing đêm → "Let's zoom in!" | trống dồn | 120 → 132 |
| 4,3 | "Let's zoom in!" → kính · cái tai sáng lên | vuốt đàn hạc | 132 → 112 |
| 6,5 | kính · cái tai sáng lên → điệp khúc 1 · mặt trống | riser + chũm chọe ngược | 112 → 120 |
| 10,0 | điệp khúc 1 · mặt trống → "Hello" · ồ | ngân đuôi, cảnh sau vào mềm | 120 → 108 |
| 12,2 | "Hello" · ồ → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 108 → 120 |
| 13,1 | chụp → sổ → sổ · Albie đếm chân | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 15,3 | sổ · Albie đếm chân → gag · Chirp nhảy tới, Miss Loupe đi vào | chuỗi nốt đi xuống | 116 → 124 |
| 17,4 | gag · Chirp nhảy tới, Miss Loupe đi vào → NOPE! · khựng hài | viết tay (stinger, khựng, nhạc hiệu) | 124 → 120 |
| 18,3 | NOPE! · khựng hài → "Oops!" · điệp khúc 2 · soi cái tai | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 22,8 | "Oops!" · điệp khúc 2 · soi cái tai → câu hỏi · về khung đầu | trống dồn | 120 |

## Chống trùng lặp

- 11 cảnh nhạc (9 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 6 phong cách nhạc: Playful Cartoon ×2, Happy Kids ×2, Bouncy Rhythm ×2, Magical Adventure ×1, Cute & Sweet ×1, Funny Comedy ×1.
- 8 nhạc cụ hát chính: trumpet ×2, vibraphone ×1, xylophone ×1, sáo ×1, piano đồ chơi ×1, kazoo ×1, bassoon ×1, marimba ×1.
- 12 họ nhạc cụ: bass, bộ gõ, chuông, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele, xylophone, đàn hạc.
- BPM: 108, 112, 116, 120, 124, 132 (6 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×4, trống dồn ×2, vuốt đàn hạc ×1, riser + chũm chọe ngược ×1, ngân đuôi, cảnh sau vào mềm ×1, chuỗi nốt đi xuống ×1.
- Câu đáp của nhạc giữa các câu thoại: 7.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–2,8 s | Máy lao vào Chirp đang vểnh chân nghe dưới trăng; vòng sóng chạm tai, đầu gối giật lên: "What if your ears were on your knees?" (đọc vào phách) | Playful Cartoon: swing, F, 120 BPM, giai điệu vibraphone · theo bài hát | L01 loupe: nói | dế gáy ×4, pop nốt nhạc ×3, boing + pop từng chữ ×2, dế xa ×2, pop chữ móc, +7 tiếng khác |
| 2,8–4,3 s | Máy kéo xa, Miss Loupe trồi lên với kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính phóng vào ống chân | Happy Kids: pop nảy, F, 132 BPM, giai điệu xylophone · theo bài hát | L02 loupe: nói<br>L03 loupe: nói | tink kính, whoosh lao vào kính |
| 4,3–6,5 s | Trong kính, cái tai ở ống chân trước sáng lên, kính lia dọc chân: "Its ears are on its front legs!" (đọc vào phách) | Magical Adventure: rải lơ lửng, F, 112 BPM, giai điệu sáo · theo bài hát | L03 loupe: nói | lấp lánh, scan |
| 6,5–10,0 s | Điệp khúc lần 1 "Ears on the legs, like a tiny drum!": sóng âm từ con dế xa bay tới, mặt tai rung "bum" đúng chữ nhấn, chữ TINY DRUM! | Bouncy Rhythm: swing, F, 120 BPM, giai điệu trumpet · theo bài hát | L04 loupe: nói | dế xa ×3, màng nhĩ rung ×3, whoosh ×2, lấp lánh vào điệp khúc, textpop, +2 tiếng khác |
| 10,0–12,2 s | Miss Loupe nhảy lên mép mũ nấm, thì thầm với cái chân: "Hello, little ears!" (đọc vào phách); Chirp khúc khích, tai lóe sáng | Cute & Sweet: hộp nhạc lấp lánh, F, 108 BPM, giai điệu piano đồ chơi · theo bài hát | L05 loupe: nói | tiếng cười, lấp lánh, boing |
| 12,2–13,1 s | Kính "chụp" cái tai, máy xuyên qua mặt kính, sticker hiện trên trang sổ | Nhạc hiệu kênh | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang |
| 13,1–15,3 s | Sticker "Hear with legs" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!" | Playful Cartoon: shuffle nhảy chân sáo, F, 116 BPM, giai điệu kazoo | L06 albie: nói | countA ×2, dán sticker, ding, gohop |
| 15,3–17,4 s | Chirp nhảy vào sân sổ; Albie hỏi "Ears on its head?"; Miss Loupe đi vào từ bên phải | Funny Comedy: ragtime piano, F, 124 BPM, giai điệu bassoon | L06 albie: nói<br>L07 albie: nói | nhảy (boing + whoosh), đáp xuống, bước chân, "NOPE!" bất ngờ |
| 17,4–18,3 s | Miss Loupe hét "NOPE!", chữ to bay vào, Chirp bịt chặt hai đầu gối, run run (vẫn cười) | Khựng · Funny Comedy | L08 loupe: nói | lật trang, bóp |
| 18,3–22,8 s | "Oops! Sorry!"; Miss Loupe soi kính vào chân Chirp: mặt tai rung "bum" theo điệp khúc lần 2 "Ears on the legs, like a tiny drum!" | Bouncy Rhythm: swing, F, 120 BPM, giai điệu trumpet · theo bài hát | L09 loupe: nói<br>L11 loupe: nói | dế xa ×3, màng nhĩ rung ×3, blip "…", pageup, lensup, +2 tiếng khác |
| 22,8–25,0 s | "Where are YOUR ears?" (đọc vào phách); Chirp khoe cái tai ở chân; chữ móc trở lại; vòng sóng mở ra khung đầu | Happy Kids: phi ngựa (nhịp kép), F, 120 (cảm giác 240) BPM, giai điệu marimba · theo bài hát | L10 loupe: nói | dế xa ×3, khoe, chữ móc trở lại, nhấc chân, chuyển cảnh vòng sóng |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | What if your ears were on your knees? | nói | — |  | ears, knees |
| L02 (2,9 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L03 (4,2 s) | loupe | Its ears are on its front legs! | nói | — |  | ears, legs |
| L04 (6,6 s) | loupe | Ears on the legs, like a tiny drum! | nói | — |  | ears, legs, drum |
| L05 (10,2 s) | loupe | Hello, little ears! | nói | — |  | ears |
| L06 (13,2 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L07 (15,8 s) | albie | Ears on its head? | nói | — |  | head |
| L08 (17,4 s) | loupe | NOPE! | nói | — |  |  |
| L09 (18,3 s) | loupe | Oops! I'm sorry! | nói | — |  | sorry |
| L11 (19,6 s) | loupe | Ears on the legs, like a tiny drum! | nói | — |  | ears, legs, drum |
| L10 (22,9 s) | loupe | Where are YOUR ears? | nói | — |  | your, ears |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/54); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | va chạm hoạt hình |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | dế xa |  |
| 0,1 | boing + pop từng chữ |  |
| 0,5 | tai "nghe" |  |
| 0,5 | giật nhẹ |  |
| 0,8 | dế gáy | answer |
| 0,9 | pop nốt nhạc | notes |
| 1,1 | dế gáy | answer |
| 1,2 | pop nốt nhạc | notes |
| 1,3 | dế gáy | answer |
| 1,5 | pop nốt nhạc | notes |
| 1,6 | dế gáy | answer |
| 1,8 | nhấc chân |  |
| 2,0 | dế xa |  |
| 2,5 | whoosh kéo xa |  |
| 2,5 | thu nhỏ |  |
| 2,6 | whoosh mỏng |  |
| 3,4 | tink kính |  |
| 3,6 | whoosh lao vào kính |  |
| 4,4 | lấp lánh |  |
| 4,7 | scan |  |
| 6,6 | whoosh |  |
| 6,7 | lấp lánh vào điệp khúc |  |
| 7,0 | dế xa | wave1 |
| 7,4 | màng nhĩ rung | drum1 |
| 8,1 | dế xa | wave1 |
| 8,4 | dế xa | wave1 |
| 8,5 | textpop |  |
| 8,5 | màng nhĩ rung | drum1 |
| 8,9 | màng nhĩ rung | drum1 |
| 9,6 | whoosh lùi |  |
| 9,7 | whoosh |  |
| 9,8 | whoosh đẩy vào |  |
| 11,7 | tiếng cười |  |
| 11,7 | lấp lánh |  |
| 11,9 | boing |  |
| 12,2 | chụp sticker |  |
| 12,2 | whoosh xuyên kính |  |
| 12,6 | whoosh lùi ra sổ |  |
| 13,0 | lật trang |  |
| 13,1 | dán sticker |  |
| 13,1 | ding |  |
| 13,2 | countA | albiecount |
| 13,6 | countA | albiecount |
| 14,9 | gohop |  |
| 15,3 | nhảy (boing + whoosh) |  |
| 15,8 | đáp xuống |  |
| 16,1 | bước chân |  |
| 17,3 | "NOPE!" bất ngờ |  |
| 17,6 | bóp |  |
| 18,1 | lật trang |  |
| 18,8 | blip "…" |  |
| 19,0 | pageup |  |
| 19,3 | lensup |  |
| 19,4 | nhấc chân |  |
| 19,7 | lấp lánh vào điệp khúc |  |
| 20,0 | dế xa | wave2 |
| 20,4 | màng nhĩ rung | drum2 |
| 21,1 | dế xa | wave2 |
| 21,4 | dế xa | wave2 |
| 21,5 | màng nhĩ rung | drum2 |
| 21,9 | màng nhĩ rung | drum2 |
| 23,0 | khoe |  |
| 24,2 | chữ móc trở lại |  |
| 24,5 | nhấc chân |  |
| 24,5 | chuyển cảnh vòng sóng |  |
| 24,6 | dế xa | far3 |
| 24,8 | dế xa | far3 |
| 24,9 | dế xa | far3 |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–2,8 s · Máy lao vào Chirp đang vểnh chân nghe dưới trăng; vòng sóng chạm tai, đầu gối giật lên: "What if your ears were on your knees?" (đọc vào phách)**

```
Genre: Playful Cartoon kids' music, swing. Mood: cheerful, medium energy, major key (F). BPM: 120.
Instruments: vibraphone, electric piano, upright bass, finger snaps and brushes. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "What if your ears were on your knees?".
Melody: lead vibraphone answers in the gaps between lines; backing follows the vocal melody's chords, F C. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.8 s.
```

**2,8–4,3 s · Máy kéo xa, Miss Loupe trồi lên với kính: "Let's zoom in!" (câu cửa miệng, vào phách), kính phóng vào ống chân**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, high energy, major key (F). BPM: 132.
Instruments: xylophone, banjo, plucked bass, kick, claps and hi-hat. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Miss Loupe (cheerful woman, clear) spoken: "Its ears are on its front legs!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, Bb C. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 1.5 s.
```

**4,3–6,5 s · Trong kính, cái tai ở ống chân trước sáng lên, kính lia dọc chân: "Its ears are on its front legs!" (đọc vào phách)**

```
Genre: Magical Adventure kids' music, floating arpeggios. Mood: cheerful, medium energy, major key (F). BPM: 112.
Instruments: flute, harp, pizzicato strings, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Its ears are on its front legs!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, F Dm Bb C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 2.2 s.
```

**6,5–10,0 s · Điệp khúc lần 1 "Ears on the legs, like a tiny drum!": sóng âm từ con dế xa bay tới, mặt tai rung "bum" đúng chữ nhấn, chữ TINY DRUM!**

```
Genre: Bouncy Rhythm kids' music, swing. Mood: cheerful, high energy, major key (F). BPM: 120.
Instruments: trumpet, piano, upright bass, soft toms. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Ears on the legs, like a tiny drum!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, Am F. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a soft tail. Length: 3.5 s.
```

**10,0–12,2 s · Miss Loupe nhảy lên mép mũ nấm, thì thầm với cái chân: "Hello, little ears!" (đọc vào phách); Chirp khúc khích, tai lóe sáng**

```
Genre: Cute & Sweet kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (F). BPM: 108.
Instruments: toy piano, vibraphone, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Hello, little ears!".
Melody: lead toy piano answers in the gaps between lines; backing follows the vocal melody's chords, Bb F. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.2 s.
```

**13,1–15,3 s · Sticker "Hear with legs" dán vào sổ; Albie đếm chân bằng đầu trang: "Six legs? In you go!", nảy lên đúng "go!"**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (F). BPM: 116.
Instruments: kazoo, piano, upright bass, hand claps and tambourine. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead kazoo answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 2.3 s.
```

**15,3–17,4 s · Chirp nhảy vào sân sổ; Albie hỏi "Ears on its head?"; Miss Loupe đi vào từ bên phải**

```
Genre: Funny Comedy kids' music, stride piano. Mood: cheerful, medium energy, major key (F). BPM: 124.
Instruments: bassoon, ukulele, tuba, two-tone wood blocks. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!"; Albie (warm low man) spoken: "Ears on its head?".
Melody: lead bassoon answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.1 s.
```

**17,4–18,3 s · Miss Loupe hét "NOPE!", chữ to bay vào, Chirp bịt chặt hai đầu gối, run run (vẫn cười)**

```
Genre: comic stop. Mood: cheerful, medium energy, major key (F). BPM: —.
Instruments: electric piano, vibraphone. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "NOPE!".
Melody: lead electric piano answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.8 s.
```

**18,3–22,8 s · "Oops! Sorry!"; Miss Loupe soi kính vào chân Chirp: mặt tai rung "bum" theo điệp khúc lần 2 "Ears on the legs, like a tiny drum!"**

```
Genre: Bouncy Rhythm kids' music, swing. Mood: cheerful, high energy, major key (F). BPM: 120.
Instruments: trumpet, piano, upright bass, soft toms. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Oops! I'm sorry!"; Miss Loupe (cheerful woman, clear) spoken: "Ears on the legs, like a tiny drum!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, C Am F C. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 4.5 s.
```

**22,8–25,0 s · "Where are YOUR ears?" (đọc vào phách); Chirp khoe cái tai ở chân; chữ móc trở lại; vòng sóng mở ra khung đầu**

```
Genre: Happy Kids kids' music, gallop. Mood: cheerful, medium energy, major key (F). BPM: 120 (cảm giác 240).
Instruments: marimba, ukulele, plucked bass, kick, claps and hi-hat. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Where are YOUR ears?".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, F C C Am. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.2 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** swing, chiếm 43 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** pop nảy + xylophone (001, 009); rải lơ lửng + sáo (004, 007); hộp nhạc lấp lánh + piano đồ chơi (010).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–2,8 s · hook | mạnh | L01 loupe · curious · half-sing | móc · swing đêm | chirp, crash, farchirp, hear, legup, notepop, pullback, shrink, swipe, titlepop, twitch, wordpop | vườn đêm: gió nhẹ, dế xa |
| 2,8–4,3 s · zoom | thường | L02 loupe · excited · half-sing | "Let's zoom in!" | tink, zoom | vườn đêm: gió nhẹ, dế xa |
| 4,3–6,5 s · ears | êm | L03 loupe · surprised · sing-talk | kính · cái tai sáng lên | scan, sparkle | vườn đêm: gió nhẹ, dế xa |
| 6,5–10,0 s · chorus1 | cao trào | L04 loupe · excited · sing | điệp khúc 1 · mặt trống | chorus, drum, farchirp, push, swish, swishout, textpop | vườn đêm: gió nhẹ, dế xa |
| 10,0–12,2 s · hello | êm | L05 loupe · happy · half-sing | "Hello" · ồ<br>chụp → sổ | boing, giggle, snap, sparkle | vườn đêm: gió nhẹ, dế xa |
| 12,2–15,3 s · album | thường | L06 albie · proud · speak | chụp → sổ<br>sổ · Albie đếm chân | countA, ding, gohop, page, stamp, zoomin, zoomout | vườn đêm: gió nhẹ, dế xa |
| 15,3–18,3 s · gag | mạnh | L07 albie · curious · speak<br>L08 loupe · startled · speak | gag · Chirp nhảy tới, Miss Loupe đi vào<br>NOPE! · khựng hài | hop, land, nope, pages, squeeze, steps | vườn đêm: gió nhẹ, dế xa |
| 18,3–22,8 s · chorus2 | mạnh | L09 loupe · playful · speak<br>L11 loupe · happy · sing | "Oops!" · điệp khúc 2 · soi cái tai | blip, chorus, drum, farchirp, legup, lensup, pageup | vườn đêm: gió nhẹ, dế xa |
| 22,8–25,0 s · cta | thường | L10 loupe · happy · half-sing | câu hỏi · về khung đầu | farchirp, legup, recall, ringiris, show | vườn đêm: gió nhẹ, dế xa |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 10 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-003` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
