# SHORT-006 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-006` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Barnyard Hoedown" (Mi trưởng, đồng quê; điệp khúc "Tap, tap! Like milking tiny cows!" ở kazoo). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–5,4 s: Happy Kids, Bouncy Rhythm; 120–126 BPM; xylophone, trumpet bịt
- **Diễn biến** 5,4–8,5 s: Magical Adventure; 112 BPM; celesta
- **Cao trào** 8,5–12,8 s: Funny Comedy; 120 BPM; kazoo
- **Kết** 12,8–25,0 s: Playful Cartoon, Bouncy Rhythm, Funny Comedy, Happy Kids; 112–136 BPM; banjo, trombone, kazoo, clarinet

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–3,4 s<br>*Mở đầu* | Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb: "What if your pet made you sweets?" (đọc vào phách) – "My pet does!" | tò mò, vui · nhịp vừa | Happy Kids<br>đồng quê, E | **xylophone** (giai điệu) · banjo · tuba · gỗ (mõ, shaker) | 120 | boing + pop từng chữ ×2, pop chữ móc, va chạm hoạt hình, boing, giọt nước, +5 tiếng khác |
| 3,4–5,4 s<br>*Mở đầu* | Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên | háo hức · nhịp nhanh | Bouncy Rhythm<br>phi ngựa (nhịp kép), E | **trumpet bịt** (giai điệu) · ukulele · tuba · đồ chơi (vỗ tay, shaker, phách gỗ) | 126 (cảm giác 252) | đáp xuống, hút sột, whoosh lao vào kính |
| 5,4–8,5 s<br>*Diễn biến* | Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng dần ở đuôi: "Some ants tap aphids for sweet drops!" (đọc vào phách) | kỳ diệu, chờ đợi (vui) · nhịp vừa | Magical Adventure<br>rải lơ lửng, E | **celesta** (giai điệu) · dây pizzicato · đàn hạc · pizzicato trầm · gỗ (mõ, shaker) | 112 | lenspan ×2, gõ nhẹ ×2, tiếng cười, dâng phép thuật |
| 8,5–12,8 s<br>*Cao trào* | Điệp khúc lần 1 "Tap, tap! Like milking tiny cows!": hai cú gõ → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ" | phấn khích, buồn cười, vỡ lẽ · nhịp cao trào | Funny Comedy<br>đồng quê, E | **kazoo** (giai điệu) · banjo · tuba · mõ hai cao độ | 120 | gõ nhẹ ×2, lấp lánh vào điệp khúc, pop, textpop, giọt nước, +6 tiếng khác |
| 12,8–13,8 s<br>*Kết* | Kính "chụp" chú rệp, máy xuyên qua mặt kính, sticker hiện trên trang sổ | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **đàn hạc** (giai điệu) · marimba | 120 | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 13,8–16,4 s<br>*Kết* | Sticker "Tap for sweet drops" dán vào sổ; Albie đếm chân: "Six legs? In you go!" – Crumb chạy vào, nhảy ùm vào trang | vui, tự hào · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, A | **banjo** (giai điệu) · ukulele · bass gảy · vỗ tay + lục lạc | 112 | countA ×2, dán sticker, ding, bước chân, nhảy (boing + whoosh), +2 tiếng khác |
| 16,4–19,0 s<br>*Kết* | Giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!": "Wait! Come back!" – giọt trúng kính Miss Loupe, nảy về lưng rệp | tinh nghịch, náo nhiệt · nhịp nhanh | Bouncy Rhythm<br>polka, E | **trombone** (giai điệu) · accordion · tuba · đồ chơi (vỗ tay, shaker, phách gỗ) | 136 | boing ×3, lật trang, bước chân, textpop, tink kính |
| 19,0–22,2 s<br>*Kết* | Điệp khúc lần 2 "Tap, tap! Like milking tiny cows!": Crumb gõ chú rệp lần nữa, đốm bò và chuông hiện lại, Miss Loupe vỗ tay | vui, đọc theo · nhịp nhanh | Funny Comedy<br>đồng quê, E | **kazoo** (giai điệu) · banjo · tuba · mõ hai cao độ | 120 | gõ nhẹ ×2, giọt nước, lấp lánh vào điệp khúc, tiếng cười, chuỗi pop, +2 tiếng khác |
| 22,2–25,0 s<br>*Kết* | "What sweets would YOUR pet make?" (đọc vào phách); chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu | háo hức, mời gọi · nhịp vừa | Happy Kids<br>pop nảy, E | **clarinet** (giai điệu) · ukulele · bass gảy · pop (kick, vỗ tay, hi-hat) | 120 | poof, chữ móc trở lại, boing, chuyển cảnh giọt |

## Vì sao chọn nhạc này

1. **0,0–3,4 s · Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb: "What if your pet made you sweets?" (đọc vào phách) – "My pet does!"** (Happy Kids, 120 BPM): Điệu riêng của tập: "Barnyard Hoedown" đồng quê từ giây 0 — banjo gảy, tuba "oom-pah", phách gỗ như vó ngựa; xylophone đáp giữa hai câu.
2. **3,4–5,4 s · Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên** (Bouncy Rhythm, 126 (cảm giác 252) BPM): Phi ngựa (nhịp kép) 126 BPM cho cú nhảy vào, banjo chạy lên (viết tay), trumpet bịt "wah" đáp sau "zoom in". *Vào cảnh:* trống dồn.
3. **5,4–8,5 s · Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng dần ở đuôi: "Some ants tap aphids for sweet drops!" (đọc vào phách)** (Magical Adventure, 112 BPM): Rải lơ lửng 112 BPM thay cho cảnh rón rén ở giọng thứ của bản cũ: pizzicato và đàn hạc rải, celesta đáp; pizzicato đi lên từng nốt theo giọt ngọt phồng (viết tay). *Vào cảnh:* vuốt đàn hạc.
4. **8,5–12,8 s · Điệp khúc lần 1 "Tap, tap! Like milking tiny cows!": hai cú gõ → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ"** (Funny Comedy, 120 BPM): Cao trào của bí mật: đồng quê đầy đủ, kazoo chơi giai điệu điệp khúc dưới câu ("vè vè" như tiếng cười), mõ hai cao độ cho tiếng "clonk"; giữ 120 BPM để hai cú gõ rơi đúng phách; mô-típ bí mật Mi–Sol♯–Si ở nhịp "ồ". *Vào cảnh:* riser + chũm chọe ngược.
5. **12,8–13,8 s · Kính "chụp" chú rệp, máy xuyên qua mặt kính, sticker hiện trên trang sổ** (Nhạc hiệu kênh, 120 BPM): Tiếng "chụp" của ban nhạc kênh: marimba chạy lên, đàn hạc vuốt qua mặt kính rồi vuốt xuống khi máy lùi ra. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
6. **13,8–16,4 s · Sticker "Tap for sweet drops" dán vào sổ; Albie đếm chân: "Six legs? In you go!" – Crumb chạy vào, nhảy ùm vào trang** (Playful Cartoon, 112 BPM): Shuffle nhảy chân sáo 112 BPM của sân trại: banjo đáp sau câu cửa miệng, ukulele, vỗ tay; xylophone trượt xuống khi Crumb nhảy ùm (viết tay); dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **16,4–19,0 s · Giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!": "Wait! Come back!" – giọt trúng kính Miss Loupe, nảy về lưng rệp** (Bouncy Rhythm, 136 BPM): Polka 136 BPM, accordion, trombone "oom-pah" đáp; mỗi cú nảy một nốt xylophone cao dần (viết tay); giọt trúng kính: ban nhạc chặn một phát rồi pizzicato "hả?". *Vào cảnh:* chuỗi nốt đi xuống.
8. **19,0–22,2 s · Điệp khúc lần 2 "Tap, tap! Like milking tiny cows!": Crumb gõ chú rệp lần nữa, đốm bò và chuông hiện lại, Miss Loupe vỗ tay** (Funny Comedy, 120 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): kazoo chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo; vỗ tay phách 2 và 4. *Vào cảnh:* nốt mồi của nhạc cụ mới.
9. **22,2–25,0 s · "What sweets would YOUR pet make?" (đọc vào phách); chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu** (Happy Kids, 120 BPM): Pop nảy 120 BPM, ukulele sáng cho câu hỏi, clarinet đáp; kết trên hợp âm Si nên vòng lặp về Mi của khung đầu. *Vào cảnh:* trống dồn.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 3,4 | móc · đồng quê → "Let's zoom in!" · phi ngựa | trống dồn | 120 → 126 |
| 5,4 | "Let's zoom in!" · phi ngựa → kính · gõ râu, giọt ngọt phồng | vuốt đàn hạc | 126 → 112 |
| 8,5 | kính · gõ râu, giọt ngọt phồng → điệp khúc 1 · POP! · tiny cows | riser + chũm chọe ngược | 112 → 120 |
| 12,8 | điệp khúc 1 · POP! · tiny cows → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 13,8 | chụp → sổ → sổ · shuffle banjo | viết tay (stinger, khựng, nhạc hiệu) | 120 → 112 |
| 16,4 | sổ · shuffle banjo → gag · polka | chuỗi nốt đi xuống | 112 → 136 |
| 19,0 | gag · polka → điệp khúc 2 · gõ lần nữa | nốt mồi của nhạc cụ mới | 136 → 120 |
| 22,2 | điệp khúc 2 · gõ lần nữa → câu hỏi · về khung đầu | trống dồn | 120 |

## Chống trùng lặp

- 9 cảnh nhạc (8 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 5 phong cách nhạc: Happy Kids ×2, Bouncy Rhythm ×2, Funny Comedy ×2, Magical Adventure ×1, Playful Cartoon ×1.
- 7 nhạc cụ hát chính: kazoo ×2, xylophone ×1, trumpet bịt ×1, celesta ×1, banjo ×1, trombone ×1, clarinet ×1.
- 11 họ nhạc cụ: bass, bộ gõ, chuông, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, ukulele, xylophone, đàn hạc.
- BPM: 112, 120, 126, 136 (4 mức).
- Chuyển cảnh: trống dồn ×2, viết tay (stinger, khựng, nhạc hiệu) ×2, vuốt đàn hạc ×1, riser + chũm chọe ngược ×1, chuỗi nốt đi xuống ×1, nốt mồi của nhạc cụ mới ×1.
- Câu đáp của nhạc giữa các câu thoại: 6.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–3,4 s | Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb: "What if your pet made you sweets?" (đọc vào phách) – "My pet does!" | Happy Kids: đồng quê, E, 120 BPM, giai điệu xylophone · theo bài hát | L01 loupe: nói<br>L02 crumb: nói | boing + pop từng chữ ×2, pop chữ móc, va chạm hoạt hình, boing, giọt nước, +5 tiếng khác |
| 3,4–5,4 s | Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên | Bouncy Rhythm: phi ngựa (nhịp kép), E, 126 (cảm giác 252) BPM, giai điệu trumpet bịt · theo bài hát | L03 loupe: nói<br>L04 loupe: nói | đáp xuống, hút sột, whoosh lao vào kính |
| 5,4–8,5 s | Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng dần ở đuôi: "Some ants tap aphids for sweet drops!" (đọc vào phách) | Magical Adventure: rải lơ lửng, E, 112 BPM, giai điệu celesta · theo bài hát | L04 loupe: nói | lenspan ×2, gõ nhẹ ×2, tiếng cười, dâng phép thuật |
| 8,5–12,8 s | Điệp khúc lần 1 "Tap, tap! Like milking tiny cows!": hai cú gõ → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ" | Funny Comedy: đồng quê, E, 120 BPM, giai điệu kazoo · theo bài hát | L05 loupe: nói | gõ nhẹ ×2, lấp lánh vào điệp khúc, pop, textpop, giọt nước, +6 tiếng khác |
| 12,8–13,8 s | Kính "chụp" chú rệp, máy xuyên qua mặt kính, sticker hiện trên trang sổ | Nhạc hiệu kênh | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 13,8–16,4 s | Sticker "Tap for sweet drops" dán vào sổ; Albie đếm chân: "Six legs? In you go!" – Crumb chạy vào, nhảy ùm vào trang | Playful Cartoon: shuffle nhảy chân sáo, A, 112 BPM, giai điệu banjo | L06 albie: nói | countA ×2, dán sticker, ding, bước chân, nhảy (boing + whoosh), +2 tiếng khác |
| 16,4–19,0 s | Giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!": "Wait! Come back!" – giọt trúng kính Miss Loupe, nảy về lưng rệp | Bouncy Rhythm: polka, E, 136 BPM, giai điệu trombone | L07 crumb: nói | boing ×3, lật trang, bước chân, textpop, tink kính |
| 19,0–22,2 s | Điệp khúc lần 2 "Tap, tap! Like milking tiny cows!": Crumb gõ chú rệp lần nữa, đốm bò và chuông hiện lại, Miss Loupe vỗ tay | Funny Comedy: đồng quê, E, 120 BPM, giai điệu kazoo · theo bài hát | L09 loupe: nói | gõ nhẹ ×2, giọt nước, lấp lánh vào điệp khúc, tiếng cười, chuỗi pop, +2 tiếng khác |
| 22,2–25,0 s | "What sweets would YOUR pet make?" (đọc vào phách); chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu | Happy Kids: pop nảy, E, 120 BPM, giai điệu clarinet · theo bài hát | L08 loupe: nói | poof, chữ móc trở lại, boing, chuyển cảnh giọt |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,1 s) | loupe | What if your pet made you sweets? | nói | — |  | pet, sweets |
| L02 (2,4 s) | crumb | My pet does! | nói | — |  | pet |
| L03 (3,8 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L04 (5,3 s) | loupe | Some ants tap aphids for sweet drops! | nói | — |  | tap, aphids, sweet |
| L05 (9,1 s) | loupe | Tap, tap! Like milking tiny cows! | nói | — |  | tap, milking, cows |
| L06 (13,9 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L07 (17,8 s) | crumb | Wait! Come back! | nói | — |  | wait |
| L09 (19,1 s) | loupe | Tap, tap! Like milking tiny cows! | nói | — |  | tap, milking, cows |
| L08 (22,4 s) | loupe | What sweets would YOUR pet make? | nói | — |  | sweets, your |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/46); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | va chạm hoạt hình |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | boing |  |
| 0,1 | boing + pop từng chữ |  |
| 1,1 | giọt nước |  |
| 1,3 | bẹp mềm |  |
| 2,1 | quay người |  |
| 2,3 | thu nhỏ |  |
| 3,0 | nhảy (boing + whoosh) |  |
| 3,3 | blip "…" |  |
| 3,4 | đáp xuống |  |
| 3,8 | hút sột |  |
| 4,8 | whoosh lao vào kính |  |
| 5,7 | gõ nhẹ | taps1 |
| 5,9 | tiếng cười |  |
| 6,1 | gõ nhẹ | taps1 |
| 6,6 | lenspan |  |
| 7,0 | dâng phép thuật |  |
| 8,2 | lenspan |  |
| 9,1 | gõ nhẹ | chtaps1 |
| 9,2 | lấp lánh vào điệp khúc |  |
| 9,7 | gõ nhẹ | chtaps1 |
| 10,0 | pop |  |
| 10,0 | textpop |  |
| 10,2 | chuỗi pop |  |
| 10,4 | clonk (va nhẹ) |  |
| 10,5 | giọt nước |  |
| 10,7 | bẹp mềm |  |
| 12,2 | "aww" |  |
| 12,5 | nháy mắt |  |
| 12,6 | poof |  |
| 12,8 | chụp sticker |  |
| 12,9 | whoosh xuyên kính |  |
| 13,2 | whoosh lùi ra sổ |  |
| 13,4 | whoosh mỏng |  |
| 13,6 | lật trang |  |
| 13,8 | dán sticker |  |
| 13,8 | ding |  |
| 13,9 | countA | albiecount |
| 14,3 | countA | albiecount |
| 14,3 | bước chân | run |
| 15,1 | nhảy (boing + whoosh) |  |
| 15,6 | tõm |  |
| 16,0 | chuỗi pop |  |
| 16,4 | lật trang |  |
| 16,9 | bước chân | walk |
| 17,6 | boing | bounce |
| 17,6 | textpop |  |
| 18,0 | boing | bounce |
| 18,4 | boing | bounce |
| 18,7 | tink kính |  |
| 19,1 | giọt nước |  |
| 19,1 | gõ nhẹ | chtaps2 |
| 19,2 | lấp lánh vào điệp khúc |  |
| 19,7 | gõ nhẹ | chtaps2 |
| 20,0 | tiếng cười |  |
| 20,2 | chuỗi pop |  |
| 20,4 | clonk (va nhẹ) |  |
| 22,1 | whoosh đẩy vào |  |
| 22,6 | poof |  |
| 24,3 | chữ móc trở lại |  |
| 24,4 | boing |  |
| 24,5 | chuyển cảnh giọt |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–3,4 s · Giọt ngọt bật lên từ đuôi chú rệp, bay vòng vào tay Crumb: "What if your pet made you sweets?" (đọc vào phách) – "My pet does!"**

```
Genre: Happy Kids kids' music, country hoedown. Mood: cheerful, medium energy, major key (E). BPM: 120.
Instruments: xylophone, banjo, tuba, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "What if your pet made you sweets?"; Crumb (little kid voice) spoken: "My pet does!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, E B. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.4 s.
```

**3,4–5,4 s · Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào: "Let's zoom in!" (câu cửa miệng, vào phách), kính lớn bật lên**

```
Genre: Bouncy Rhythm kids' music, gallop. Mood: cheerful, high energy, major key (E). BPM: 126 (cảm giác 252).
Instruments: muted trumpet, ukulele, tuba, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Miss Loupe (cheerful woman, clear) spoken: "Some ants tap aphids for sweet drops!".
Melody: lead muted trumpet answers in the gaps between lines; backing follows the vocal melody's chords, A E. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 2.0 s.
```

**5,4–8,5 s · Trong kính: râu Crumb gõ lên trán rệp, rệp khúc khích, giọt ngọt phồng dần ở đuôi: "Some ants tap aphids for sweet drops!" (đọc vào phách)**

```
Genre: Magical Adventure kids' music, floating arpeggios. Mood: cheerful, medium energy, major key (E). BPM: 112.
Instruments: celesta, pizzicato strings, harp, low pizzicato, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Some ants tap aphids for sweet drops!".
Melody: lead celesta answers in the gaps between lines; backing follows the vocal melody's chords, E C#m A B. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 3.1 s.
```

**8,5–12,8 s · Điệp khúc lần 1 "Tap, tap! Like milking tiny cows!": hai cú gõ → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ"**

```
Genre: Funny Comedy kids' music, country hoedown. Mood: cheerful, high energy, major key (E). BPM: 120.
Instruments: kazoo, banjo, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Tap, tap! Like milking tiny cows!".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, E A. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 4.3 s.
```

**13,8–16,4 s · Sticker "Tap for sweet drops" dán vào sổ; Albie đếm chân: "Six legs? In you go!" – Crumb chạy vào, nhảy ùm vào trang**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (A). BPM: 112.
Instruments: banjo, ukulele, plucked bass, hand claps and tambourine. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead banjo answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 2.7 s.
```

**16,4–19,0 s · Giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!": "Wait! Come back!" – giọt trúng kính Miss Loupe, nảy về lưng rệp**

```
Genre: Bouncy Rhythm kids' music, polka. Mood: cheerful, high energy, major key (E). BPM: 136.
Instruments: trombone, accordion, tuba, hand claps, shaker and wood blocks. Vocal style: Crumb (little kid voice) spoken: "Wait! Come back!".
Melody: lead trombone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 2.6 s.
```

**19,0–22,2 s · Điệp khúc lần 2 "Tap, tap! Like milking tiny cows!": Crumb gõ chú rệp lần nữa, đốm bò và chuông hiện lại, Miss Loupe vỗ tay**

```
Genre: Funny Comedy kids' music, country hoedown. Mood: cheerful, high energy, major key (E). BPM: 120.
Instruments: kazoo, banjo, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Tap, tap! Like milking tiny cows!".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, E A E B. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.2 s.
```

**22,2–25,0 s · "What sweets would YOUR pet make?" (đọc vào phách); chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (E). BPM: 120.
Instruments: clarinet, ukulele, plucked bass, kick, claps and hi-hat. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "What sweets would YOUR pet make?".
Melody: lead clarinet answers in the gaps between lines; backing follows the vocal melody's chords, E B E A. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.8 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (001, 002, 003, 004, 005, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** đồng quê, chiếm 44 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** rải lơ lửng + celesta (002); shuffle nhảy chân sáo + banjo (013); pop nảy + clarinet (010).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–3,4 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 crumb · proud · speak | móc · đồng quê | blip, boing, crash, hop, plip, shrink, squish, titlepop, turn, wordpop | bãi cỏ: gió nhẹ, chim líu lo |
| 3,4–5,4 s · zoom | thường | L03 loupe · excited · half-sing | "Let's zoom in!" · phi ngựa | land, slurp, zoom | bãi cỏ: gió nhẹ, chim líu lo |
| 5,4–8,5 s · tap | êm | L04 loupe · surprised · sing-talk | kính · gõ râu, giọt ngọt phồng | giggle, lenspan, swell, tap | bãi cỏ: gió nhẹ, chim líu lo |
| 8,5–12,9 s · chorus1 | cao trào | L05 loupe · excited · sing | điệp khúc 1 · POP! · tiny cows<br>chụp → sổ | aww, chorus, clonk, plip, poof, pop, pops, snap, squish, tap, textpop, wink | bãi cỏ: gió nhẹ, chim líu lo |
| 12,9–16,9 s · album | thường | L06 albie · proud · speak | chụp → sổ<br>sổ · shuffle banjo<br>gag · polka | countA, ding, flip, jump, page, pops, splash, stamp, steps, swipe, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 16,9–19,0 s · gag | mạnh | L07 crumb · excited · speak | gag · polka | boing, steps, textpop, tink | bãi cỏ: gió nhẹ, chim líu lo |
| 19,0–22,2 s · chorus2 | mạnh | L09 loupe · happy · sing | điệp khúc 2 · gõ lần nữa | chorus, clonk, giggle, plip, pops, push, tap | bãi cỏ: gió nhẹ, chim líu lo |
| 22,2–25,0 s · cta | thường | L08 loupe · happy · half-sing | câu hỏi · về khung đầu | boing, dropiris, poof, recall | bãi cỏ: gió nhẹ, chim líu lo |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 20 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-006` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
