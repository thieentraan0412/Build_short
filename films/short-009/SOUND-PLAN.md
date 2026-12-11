# SHORT-009 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-009` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Sunset Counting Ska" (Rê trưởng, bài đếm số theo phách lẻ ska; điệp khúc "Count the wings to find the fly!" ở trumpet). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–6,3 s: Funny Comedy, Happy Kids; 120–126 BPM; kazoo, xylophone
- **Diễn biến** 6,3–18,8 s: Bouncy Rhythm, Magical Adventure, Playful Cartoon; 112–116 BPM; vibraphone, đàn hạc, accordion
- **Cao trào** 13,2–20,4 s: Happy Kids, Funny Comedy; 116–128 BPM; trumpet, kazoo
- **Kết** 20,4–25,0 s: Happy Kids, Bouncy Rhythm; 128 BPM; trumpet, sáo

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,9 s<br>*Mở đầu* | Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ hai chân trước; Blink bắt chước: "Which one is a fly?" (đọc vào phách) – Blink giành nhận "Me, me! I'm a firefly!" | tò mò, buồn cười · nhịp vừa | Funny Comedy<br>ska phách lẻ, D | **kazoo** (giai điệu) · piano · bass gảy · ska (snare, hi-hat, mõ) | 120 | boing + pop từng chữ ×2, rub ×2, pop chữ móc, đáp xuống, buzzout, +3 tiếng khác |
| 3,9–6,3 s<br>*Mở đầu* | Miss Loupe bật vào: "Nope!" – Blink xìu; "Let's zoom in!" (câu cửa miệng, vào phách) | bất ngờ, háo hức · nhịp nhanh | Happy Kids<br>pop nảy, D | **xylophone** (giai điệu) · đàn hạc · bass gảy · pop (kick, vỗ tay, hi-hat) | 126 | zip vút, landL, deflate, whoosh, whoosh lao vào kính |
| 6,3–8,7 s<br>*Diễn biến* | Kính lớn soi Fizz xoè cánh, số "1", "2" bật đúng chữ "two", "wings": "A fly has two wings." (đọc vào phách) | vui, rõ ràng · nhịp vừa | Bouncy Rhythm<br>nảy lệch phách, D | **vibraphone** (giai điệu) · ukulele · bass gảy · bongo + shaker | 112 | đếm "1 2 3" ×2, buzz, whoosh |
| 8,7–13,2 s<br>*Diễn biến* | Kính lia sang Blink: tấm cánh bật lên "1, 2", hai cánh mỏng mở ra "3, 4": "Blink has wing cases on top!" – Blink vỡ lẽ: "So I'm a beetle!" | kỳ diệu, vỡ lẽ · nhịp vừa | Magical Adventure<br>phiêu lưu nước kiệu, D | **đàn hạc** (giai điệu) · dây pizzicato · celesta · contrabass · trống tom | 116 | đếm "1 2 3" ×4, tách tách (cánh), unfold, lấp lánh, textpop, +2 tiếng khác |
| 13,2–15,4 s<br>*Cao trào* | Điệp khúc lần 1 "Count the wings to find the fly!": kính lia về Fizz, Fizz vỗ hai cánh ở "wings" (số 1, 2), nhún chào ở "fly"; Blink ngoài kính chỉ sang Fizz | phấn khích, vỡ lẽ · nhịp cao trào | Happy Kids<br>ska phách lẻ, D | **trumpet** (giai điệu) · kèn đồ chơi · bass gảy · ska (snare, hi-hat, mõ) | 128 | flap ×2, nhảy (boing + whoosh) |
| 15,4–16,4 s<br>*Diễn biến* | Kính "chụp" Fizz đang xoè cánh, máy lao xuyên kính, sticker Blink "Beetle!" hiện trên trang sổ | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **đàn hạc** (giai điệu) · marimba | 120 | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 16,4–18,8 s<br>*Diễn biến* | Sticker "Beetle! wing cases" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng "go!" | vui, tự hào · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, G | **accordion** (giai điệu) · ukulele · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 116 | countA ×3, dán sticker, ding, zip vút, nhảy (boing + whoosh), +2 tiếng khác |
| 18,8–20,4 s<br>*Cao trào* | Trang sổ lật về chiếc lá: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì" (FIZZ!) | buồn cười · nhịp vừa | Funny Comedy<br>ragtime piano, D | **kazoo** (giai điệu) · piano · tuba · mõ hai cao độ | 116 | lật trang, buzz, strain, fizzle, textpop, +2 tiếng khác |
| 20,4–22,8 s<br>*Kết* | Điệp khúc lần 2 "Count the wings to find the fly!": Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), nhún chào; Blink vỗ tay theo | vui, đọc theo · nhịp nhanh | Happy Kids<br>ska phách lẻ, D | **trumpet** (giai điệu) · kèn đồ chơi · bass gảy · ska (snare, hi-hat, mõ) | 128 | flap ×2, nhảy (boing + whoosh), whoosh đẩy vào |
| 22,8–25,0 s<br>*Kết* | "How many wings on a fly?" (đọc vào phách) – Fizz vỗ hai cánh, cất cánh bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu | háo hức, mời gọi · nhịp nhanh | Bouncy Rhythm<br>phi ngựa (nhịp kép), D | **sáo** (giai điệu) · marimba · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 128 (cảm giác 256) | buzzloop, chữ móc trở lại, hopout |

## Vì sao chọn nhạc này

1. **0,0–3,9 s · Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ hai chân trước; Blink bắt chước: "Which one is a fly?" (đọc vào phách) – Blink giành nhận "Me, me! I'm a firefly!"** (Funny Comedy, 120 BPM): Điệu riêng của tập vào ngay giây 0: ska 120 BPM, piano chặn ở mọi phách lẻ như đang đếm, kazoo "vè vè" là giọng của Fizz; cả bài là một bài đếm số, nên móc đã đếm theo phách.
2. **3,9–6,3 s · Miss Loupe bật vào: "Nope!" – Blink xìu; "Let's zoom in!" (câu cửa miệng, vào phách)** (Happy Kids, 126 BPM): Pop nảy 126 BPM ngay sau "Nope!" (thay khoảng khựng hồi hộp của bản cũ); trombone "wah-wah" đi xuống khi Blink xìu (viết tay), xylophone đáp sau "zoom in". *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
3. **6,3–8,7 s · Kính lớn soi Fizz xoè cánh, số "1", "2" bật đúng chữ "two", "wings": "A fly has two wings." (đọc vào phách)** (Bouncy Rhythm, 112 BPM): Bài đếm số nảy 112 BPM (bản cũ: ska 104): ukulele và bongo gõ từng phách như tiếng đếm, vibraphone đáp; mỗi số là một nốt marimba cao (viết tay), trẻ đếm theo được. *Vào cảnh:* vuốt đàn hạc.
4. **8,7–13,2 s · Kính lia sang Blink: tấm cánh bật lên "1, 2", hai cánh mỏng mở ra "3, 4": "Blink has wing cases on top!" – Blink vỡ lẽ: "So I'm a beetle!"** (Magical Adventure, 116 BPM): Phiêu lưu 116 BPM, đàn hạc hát và celesta rải khi tấm cánh bật; bốn nốt marimba đi tiếp lên từ hai nốt của ruồi, nên "4" nghe rõ là nhiều hơn "2"; trumpet ba nốt đi lên trước câu vỡ lẽ của Blink (viết tay). *Vào cảnh:* trống dồn.
5. **13,2–15,4 s · Điệp khúc lần 1 "Count the wings to find the fly!": kính lia về Fizz, Fizz vỗ hai cánh ở "wings" (số 1, 2), nhún chào ở "fly"; Blink ngoài kính chỉ sang Fizz** (Happy Kids, 128 BPM): Cao trào của bí mật: ska nhanh 128 BPM, kèn chặn mọi phách lẻ, trumpet chơi giai điệu điệp khúc dưới câu (leo từng bậc như đang đếm), vỗ tay; timpani nhấn phách đầu. *Vào cảnh:* riser + chũm chọe ngược.
6. **15,4–16,4 s · Kính "chụp" Fizz đang xoè cánh, máy lao xuyên kính, sticker Blink "Beetle!" hiện trên trang sổ** (Nhạc hiệu kênh, 120 BPM): Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **16,4–18,8 s · Sticker "Beetle! wing cases" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng "go!"** (Playful Cartoon, 116 BPM): Shuffle ukulele 116 BPM, accordion đáp sau câu cửa miệng; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
8. **18,8–20,4 s · Trang sổ lật về chiếc lá: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì" (FIZZ!)** (Funny Comedy, 116 BPM): Đi bộ hài 116 BPM ở giọng trưởng (thay rình rập Si thứ 100 BPM của bản cũ): piano stride theo cú gồng, kazoo của Fizz nhại chủ đề của tập, tuba "bwomp" khi "xì" (viết tay). *Vào cảnh:* trống dồn.
9. **20,4–22,8 s · Điệp khúc lần 2 "Count the wings to find the fly!": Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), nhún chào; Blink vỗ tay theo** (Happy Kids, 128 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4. *Vào cảnh:* nốt mồi của nhạc cụ mới.
10. **22,8–25,0 s · "How many wings on a fly?" (đọc vào phách) – Fizz vỗ hai cánh, cất cánh bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu** (Bouncy Rhythm, 128 (cảm giác 256) BPM): Phi ngựa 128 BPM theo vòng bay của Fizz, sáo vút như tiếng vo ve; kết trên hợp âm La nên vòng lặp về Rê của khung đầu. *Vào cảnh:* trống dồn.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,9 | móc · ai là ruồi? → "Nope!" · "Let's zoom in!" | viết tay (stinger, khựng, nhạc hiệu) | 120 → 126 |
| 6,3 | "Nope!" · "Let's zoom in!" → đếm cánh ruồi · 1, 2 | vuốt đàn hạc | 126 → 112 |
| 8,7 | đếm cánh ruồi · 1, 2 → tấm cánh của Blink · 1–4 | trống dồn | 112 → 116 |
| 13,2 | tấm cánh của Blink · 1–4 → điệp khúc 1 · count the wings! | riser + chũm chọe ngược | 116 → 128 |
| 15,4 | điệp khúc 1 · count the wings! → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 128 → 120 |
| 16,4 | chụp → sổ → sổ · Albie đếm chân | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 18,8 | sổ · Albie đếm chân → gag · Fizz bắt chước | trống dồn | 116 |
| 20,4 | gag · Fizz bắt chước → điệp khúc 2 · Fizz vỗ hai cánh | nốt mồi của nhạc cụ mới | 116 → 128 |
| 22,8 | điệp khúc 2 · Fizz vỗ hai cánh → câu hỏi · Fizz bay một vòng | trống dồn | 128 |

## Chống trùng lặp

- 10 cảnh nhạc (9 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 5 phong cách nhạc: Happy Kids ×3, Funny Comedy ×2, Bouncy Rhythm ×2, Magical Adventure ×1, Playful Cartoon ×1.
- 7 nhạc cụ hát chính: kazoo ×2, trumpet ×2, xylophone ×1, vibraphone ×1, đàn hạc ×1, accordion ×1, sáo ×1.
- 12 họ nhạc cụ: bass, bộ gõ, chuông, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele, xylophone, đàn hạc.
- BPM: 112, 116, 120, 126, 128 (5 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×3, trống dồn ×3, vuốt đàn hạc ×1, riser + chũm chọe ngược ×1, nốt mồi của nhạc cụ mới ×1.
- Câu đáp của nhạc giữa các câu thoại: 6.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,9 s | Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ hai chân trước; Blink bắt chước: "Which one is a fly?" (đọc vào phách) – Blink giành nhận "Me, me! I'm a firefly!" | Funny Comedy: ska phách lẻ, D, 120 BPM, giai điệu kazoo · theo bài hát | L01 loupe: nói<br>L02 blink: nói | boing + pop từng chữ ×2, rub ×2, pop chữ móc, đáp xuống, buzzout, +3 tiếng khác |
| 3,9–6,3 s | Miss Loupe bật vào: "Nope!" – Blink xìu; "Let's zoom in!" (câu cửa miệng, vào phách) | Happy Kids: pop nảy, D, 126 BPM, giai điệu xylophone · theo bài hát | L02 blink: nói<br>L03 loupe: nói<br>L04 loupe: nói | zip vút, landL, deflate, whoosh, whoosh lao vào kính |
| 6,3–8,7 s | Kính lớn soi Fizz xoè cánh, số "1", "2" bật đúng chữ "two", "wings": "A fly has two wings." (đọc vào phách) | Bouncy Rhythm: nảy lệch phách, D, 112 BPM, giai điệu vibraphone · theo bài hát | L05 loupe: nói | đếm "1 2 3" ×2, buzz, whoosh |
| 8,7–13,2 s | Kính lia sang Blink: tấm cánh bật lên "1, 2", hai cánh mỏng mở ra "3, 4": "Blink has wing cases on top!" – Blink vỡ lẽ: "So I'm a beetle!" | Magical Adventure: phiêu lưu nước kiệu, D, 116 BPM, giai điệu đàn hạc · theo bài hát | L06 loupe: nói<br>L07 blink: nói<br>L11 loupe: nói | đếm "1 2 3" ×4, tách tách (cánh), unfold, lấp lánh, textpop, +2 tiếng khác |
| 13,2–15,4 s | Điệp khúc lần 1 "Count the wings to find the fly!": kính lia về Fizz, Fizz vỗ hai cánh ở "wings" (số 1, 2), nhún chào ở "fly"; Blink ngoài kính chỉ sang Fizz | Happy Kids: ska phách lẻ, D, 128 BPM, giai điệu trumpet · theo bài hát | L11 loupe: nói | flap ×2, nhảy (boing + whoosh) |
| 15,4–16,4 s | Kính "chụp" Fizz đang xoè cánh, máy lao xuyên kính, sticker Blink "Beetle!" hiện trên trang sổ | Nhạc hiệu kênh | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 16,4–18,8 s | Sticker "Beetle! wing cases" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng "go!" | Playful Cartoon: shuffle nhảy chân sáo, G, 116 BPM, giai điệu accordion | L08 albie: nói | countA ×3, dán sticker, ding, zip vút, nhảy (boing + whoosh), +2 tiếng khác |
| 18,8–20,4 s | Trang sổ lật về chiếc lá: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì" (FIZZ!) | Funny Comedy: ragtime piano, D, 116 BPM, giai điệu kazoo · theo bài hát | L12 loupe: nói | lật trang, buzz, strain, fizzle, textpop, +2 tiếng khác |
| 20,4–22,8 s | Điệp khúc lần 2 "Count the wings to find the fly!": Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), nhún chào; Blink vỗ tay theo | Happy Kids: ska phách lẻ, D, 128 BPM, giai điệu trumpet · theo bài hát | L12 loupe: nói | flap ×2, nhảy (boing + whoosh), whoosh đẩy vào |
| 22,8–25,0 s | "How many wings on a fly?" (đọc vào phách) – Fizz vỗ hai cánh, cất cánh bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu | Bouncy Rhythm: phi ngựa (nhịp kép), D, 128 (cảm giác 256) BPM, giai điệu sáo · theo bài hát | L10 loupe: nói | buzzloop, chữ móc trở lại, hopout |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | Which one is a fly? | nói | — |  | fly |
| L02 (2,4 s) | blink | Me, me! I'm a firefly! | nói | — |  | me, firefly |
| L03 (4,4 s) | loupe | Nope! | nói | — |  |  |
| L04 (5,2 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L05 (6,7 s) | loupe | A fly has two wings. | nói | — |  | two, wings |
| L06 (8,9 s) | loupe | Blink has wing cases on top! | nói | — |  | wing, cases, top |
| L07 (11,5 s) | blink | So I'm a beetle! | nói | — |  | beetle |
| L11 (13,1 s) | loupe | Count the wings to find the fly! | nói | — |  | count, wings, fly |
| L08 (16,4 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L12 (20,3 s) | loupe | Count the wings to find the fly! | nói | — |  | count, wings, fly |
| L10 (22,9 s) | loupe | How many wings on a fly? | nói | — |  | wings, fly |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/54); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,1 | đáp xuống |  |
| 0,1 | buzzout |  |
| 0,1 | boing + pop từng chữ |  |
| 0,6 | rub |  |
| 0,8 | rub |  |
| 2,0 | nhảy (boing + whoosh) |  |
| 2,0 | thu nhỏ |  |
| 2,4 | tadasmall |  |
| 4,0 | zip vút |  |
| 4,4 | landL |  |
| 5,1 | deflate |  |
| 5,2 | whoosh |  |
| 6,2 | whoosh lao vào kính |  |
| 6,8 | buzz |  |
| 7,6 | đếm "1 2 3" | count |
| 7,9 | đếm "1 2 3" | count |
| 8,5 | whoosh |  |
| 9,4 | tách tách (cánh) |  |
| 9,4 | đếm "1 2 3" | count |
| 9,7 | đếm "1 2 3" | count |
| 10,2 | unfold |  |
| 10,3 | đếm "1 2 3" | count |
| 10,6 | đếm "1 2 3" | count |
| 11,4 | lấp lánh |  |
| 11,4 | textpop |  |
| 13,1 | widen |  |
| 13,2 | lấp lánh vào điệp khúc |  |
| 13,7 | flap | flaps1 |
| 14,0 | flap | flaps1 |
| 14,8 | nhảy (boing + whoosh) |  |
| 15,4 | chụp sticker |  |
| 15,6 | whoosh xuyên kính |  |
| 15,8 | whoosh lùi ra sổ |  |
| 16,1 | whoosh mỏng |  |
| 16,2 | lật trang |  |
| 16,4 | dán sticker |  |
| 16,4 | ding |  |
| 16,4 | zip vút |  |
| 16,5 | countA | albiecount |
| 16,8 | countA | albiecount |
| 17,1 | countA | albiecount |
| 17,8 | nhảy (boing + whoosh) |  |
| 18,2 | ực |  |
| 18,4 | chuỗi pop |  |
| 18,8 | lật trang |  |
| 19,3 | buzz |  |
| 19,6 | strain |  |
| 20,1 | fizzle |  |
| 20,1 | textpop |  |
| 20,3 | tiếng cười |  |
| 20,4 | lấp lánh vào điệp khúc |  |
| 20,9 | flap | flaps2 |
| 21,1 | flap | flaps2 |
| 21,9 | nhảy (boing + whoosh) |  |
| 22,7 | whoosh đẩy vào |  |
| 23,4 | buzzloop |  |
| 24,1 | chữ móc trở lại |  |
| 24,6 | hopout |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,9 s · Hoàng hôn: Fizz vừa đáp xuống chiếc lá cạnh Blink, cọ hai chân trước; Blink bắt chước: "Which one is a fly?" (đọc vào phách) – Blink giành nhận "Me, me! I'm a firefly!"**

```
Genre: Funny Comedy kids' music, ska. Mood: cheerful, medium energy, major key (D). BPM: 120.
Instruments: kazoo, piano, plucked bass, ska drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Which one is a fly?"; Blink (high giggly kid voice, British) spoken: "Me, me! I'm a firefly!".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, D G. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 3.9 s.
```

**3,9–6,3 s · Miss Loupe bật vào: "Nope!" – Blink xìu; "Let's zoom in!" (câu cửa miệng, vào phách)**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (D). BPM: 126.
Instruments: xylophone, harp, plucked bass, kick, claps and hi-hat. Vocal style: Blink (high giggly kid voice, British) spoken: "Me, me! I'm a firefly!"; Miss Loupe (cheerful woman, clear) spoken: "Nope!"; Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, G Em. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 2.4 s.
```

**6,3–8,7 s · Kính lớn soi Fizz xoè cánh, số "1", "2" bật đúng chữ "two", "wings": "A fly has two wings." (đọc vào phách)**

```
Genre: Bouncy Rhythm kids' music, hopping off-beat groove. Mood: cheerful, medium energy, major key (D). BPM: 112.
Instruments: vibraphone, ukulele, plucked bass, bongos and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "A fly has two wings.".
Melody: lead vibraphone answers in the gaps between lines; backing follows the vocal melody's chords, D A. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.4 s.
```

**8,7–13,2 s · Kính lia sang Blink: tấm cánh bật lên "1, 2", hai cánh mỏng mở ra "3, 4": "Blink has wing cases on top!" – Blink vỡ lẽ: "So I'm a beetle!"**

```
Genre: Magical Adventure kids' music, adventure quest. Mood: cheerful, medium energy, major key (D). BPM: 116.
Instruments: harp, pizzicato strings, celesta, upright bass, soft toms. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Blink has wing cases on top!"; Blink (high giggly kid voice, British) spoken: "So I'm a beetle!"; Miss Loupe (cheerful woman, clear) spoken: "Count the wings to find the fly!".
Melody: lead harp answers in the gaps between lines; backing follows the vocal melody's chords, D G A D. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 4.5 s.
```

**13,2–15,4 s · Điệp khúc lần 1 "Count the wings to find the fly!": kính lia về Fizz, Fizz vỗ hai cánh ở "wings" (số 1, 2), nhún chào ở "fly"; Blink ngoài kính chỉ sang Fizz**

```
Genre: Happy Kids kids' music, ska. Mood: cheerful, high energy, major key (D). BPM: 128.
Instruments: trumpet, toy horn, plucked bass, ska drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Count the wings to find the fly!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, D G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 2.2 s.
```

**16,4–18,8 s · Sticker "Beetle! wing cases" dán vào sổ; Albie đếm chân: "Six legs? In you go!", Blink lao vào trang đúng "go!"**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (G). BPM: 116.
Instruments: accordion, ukulele, plucked bass, hand claps, shaker and wood blocks. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead accordion answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.4 s.
```

**18,8–20,4 s · Trang sổ lật về chiếc lá: Fizz nhấc cánh như tấm cánh, gồng đuôi cho sáng… chỉ ra một tia "xì" (FIZZ!)**

```
Genre: Funny Comedy kids' music, stride piano. Mood: cheerful, medium energy, major key (D). BPM: 116.
Instruments: kazoo, piano, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Count the wings to find the fly!".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, D G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 1.6 s.
```

**20,4–22,8 s · Điệp khúc lần 2 "Count the wings to find the fly!": Miss Loupe chỉ Fizz, Fizz vỗ đúng hai cánh (số 1, 2), nhún chào; Blink vỗ tay theo**

```
Genre: Happy Kids kids' music, ska. Mood: cheerful, high energy, major key (D). BPM: 128.
Instruments: trumpet, toy horn, plucked bass, ska drums. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Count the wings to find the fly!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, D G A D. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.4 s.
```

**22,8–25,0 s · "How many wings on a fly?" (đọc vào phách) – Fizz vỗ hai cánh, cất cánh bay một vòng; chữ móc trở lại; Fizz đáp về đúng khung đầu**

```
Genre: Bouncy Rhythm kids' music, gallop. Mood: cheerful, medium energy, major key (D). BPM: 128 (cảm giác 256).
Instruments: flute, marimba, plucked bass, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "How many wings on a fly?".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, G A D D. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.2 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 003, 004, 005, 006, 007, 008, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** ska phách lẻ, chiếm 34 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** pop nảy + xylophone (001, 003); ragtime piano + kazoo (001).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,9 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 blink · excited · speak | móc · ai là ruồi? | buzzout, hop, land, rub, shrink, tadasmall, titlepop, wordpop | bãi cỏ: gió nhẹ, chim líu lo |
| 3,9–6,3 s · nope | thường | L03 loupe · playful · speak<br>L04 loupe · excited · half-sing | "Nope!" · "Let's zoom in!" | deflate, landL, swish, zip, zoom | bãi cỏ: gió nhẹ, chim líu lo |
| 6,3–8,7 s · count | êm | L05 loupe · happy · sing-talk | đếm cánh ruồi · 1, 2 | buzz, count, swish | bãi cỏ: gió nhẹ, chim líu lo |
| 8,7–13,2 s · cases | thường | L06 loupe · surprised · sing-talk<br>L07 blink · proud · speak | tấm cánh của Blink · 1–4 | chorus, clack, count, sparkle, textpop, unfold, widen | bãi cỏ: gió nhẹ, chim líu lo |
| 13,2–15,6 s · chorus1 | cao trào | L11 loupe · happy · sing | điệp khúc 1 · count the wings!<br>chụp → sổ | flap, hop, snap | bãi cỏ: gió nhẹ, chim líu lo |
| 15,6–19,2 s · album | thường | L08 albie · proud · speak | chụp → sổ<br>sổ · Albie đếm chân<br>gag · Fizz bắt chước | countA, ding, flip, gulp, jump, page, pops, stamp, swipe, zip, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 19,2–20,4 s · gag | mạnh | — | gag · Fizz bắt chước | buzz, chorus, fizzle, giggle, strain, textpop | bãi cỏ: gió nhẹ, chim líu lo |
| 20,4–22,8 s · chorus2 | cao trào | L12 loupe · happy · sing | điệp khúc 2 · Fizz vỗ hai cánh | flap, hop, push | bãi cỏ: gió nhẹ, chim líu lo |
| 22,8–25,0 s · cta | thường | L10 loupe · happy · half-sing | câu hỏi · Fizz bay một vòng | buzzloop, hopout, recall | bãi cỏ: gió nhẹ, chim líu lo |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 20 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-009` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
