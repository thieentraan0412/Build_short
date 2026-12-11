# SHORT-018 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-018` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Snowflake Two-Step" (Son trưởng, zydeco two-step: accordion + ván giặt; điệp khúc "Six icy arms, not six legs!" ở trumpet). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–2,8 s: Bouncy Rhythm; 120 BPM; accordion
- **Diễn biến** 2,8–10,0 s: Bouncy Rhythm, Funny Comedy, Magical Adventure; 112–128 BPM; marimba, kèn đồ chơi, piano (cao)
- **Cao trào** 10,0–13,0 s: Happy Kids; 120 BPM; trumpet
- **Kết** 13,0–24,0 s: Funny Comedy, Happy Kids, Playful Cartoon; 110–120 BPM; trombone, trumpet, vibraphone

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–2,8 s<br>*Mở đầu* | Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?" (đọc vào phách); cô giật mình nảy lùi; Dot ló lên ở vành kính | tò mò, bất ngờ · nhịp vừa | Bouncy Rhythm<br>zydeco two-step, G | **accordion** (giai điệu) · ukulele · bass gảy · zydeco (ván giặt cạo, snare, mõ) | 120 | boing + pop từng chữ ×2, pop chữ móc, đáp xuống, giật mình, dotpop |
| 2,8–5,5 s<br>*Diễn biến* | Máy đẩy vào kính; Dot giơ chân chỉ từng cánh: "One, two, three, four, five, six!", mỗi số một cánh sáng vàng, số 1…6 bật quanh vành kính | háo hức, đếm · nhịp nhanh | Bouncy Rhythm<br>nảy lệch phách, G | **marimba** (giai điệu) · dây pizzicato · contrabass · đồ chơi (vỗ tay, shaker, phách gỗ) | 128 | đếm "1 2 3" ×6, whoosh đẩy vào, allglow, pull, nhảy (boing + whoosh) |
| 5,5–7,8 s<br>*Diễn biến* | Máy lùi ra: Albie nhảy hai bước vào, trang giấy bấm "chuông" BZZT!: "BZZT! Not a bug!"; dấu X cạnh kính | buồn cười, dứt khoát · nhịp vừa | Funny Comedy<br>polka, G | **kèn đồ chơi** (giai điệu) · piano · tuba · mõ hai cao độ | 116 | nhảy (boing + whoosh), còi sai, xmark, whoosh đẩy vào |
| 7,8–10,0 s<br>*Diễn biến* | Đẩy vào kính, mặt kính tối lại; độ phóng 1 → 1,5: lưới lục giác của băng lấp lánh ở tâm, chữ ICE!; "It's a tiny ice crystal!" (đọc vào phách) | kỳ diệu, vỡ lẽ · nhịp vừa | Magical Adventure<br>hộp nhạc lấp lánh, G | **piano (cao)** (giai điệu) · celesta · contrabass · triangle + shaker | 112 | magnify, hex, textpop, pull |
| 10,0–13,0 s<br>*Cao trào* | Lùi ra hai người: sáu cánh băng nháy nối nhau ở "Six icy arms", Dot nhảy lên giơ sáu chân ở "not six legs"; điệp khúc lần 1 | vui, đọc theo · nhịp cao trào | Happy Kids<br>zydeco two-step, G | **trumpet** (giai điệu) · accordion · bass gảy · zydeco (ván giặt cạo, snare, mõ) | 120 | lấp lánh vào điệp khúc, legs |
| 13,0–18,0 s<br>*Kết* | Ngẩng lên trời: mây trôi, nắng bừng (Spindle ló xuống ở mạng nhện); sáu cánh co lại từng cánh, giọt nước trượt xuống, "tách" lên má Miss Loupe; Dot: "Now... zero arms!" | bất ngờ, buồn cười · nhịp vừa | Funny Comedy<br>ukulele nắng, G | **trombone** (giai điệu) · ukulele · tuba · vỗ tay + lục lạc | 110 | melt ×6, tilt ×2, spindle, cloud, sun, +4 tiếng khác |
| 18,0–21,2 s<br>*Kết* | Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie, Dot nhảy lên Albie giơ sáu chân; điệp khúc lần 2 | vui, đọc theo · nhịp nhanh | Happy Kids<br>zydeco two-step, G | **trumpet** (giai điệu) · accordion · bass gảy · zydeco (ván giặt cạo, snare, mõ) | 120 | cover ×3, dotjump, nhảy (boing + whoosh), lấp lánh vào điệp khúc, legs, +1 tiếng khác |
| 21,2–24,0 s<br>*Kết* | "Can YOU count its arms?" (đọc vào phách): Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu | háo hức, mời gọi · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, G | **vibraphone** (giai điệu) · marimba · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 120 | rơi, chữ móc trở lại |

## Vì sao chọn nhạc này

1. **0,0–2,8 s · Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?" (đọc vào phách); cô giật mình nảy lùi; Dot ló lên ở vành kính** (Bouncy Rhythm, 120 BPM): Điệu riêng của tập: zydeco two-step (accordion nảy phách lẻ, ván giặt cạo móc kép, bass gốc – năm): một điệu mùa đông vui, "lạo xạo" như tuyết; accordion là giọng của bài, ukulele chặn hợp âm.
2. **2,8–5,5 s · Máy đẩy vào kính; Dot giơ chân chỉ từng cánh: "One, two, three, four, five, six!", mỗi số một cánh sáng vàng, số 1…6 bật quanh vành kính** (Bouncy Rhythm, 128 BPM): Nảy lệch phách 128 BPM (phần B của bài): pizzicato nảy theo từng số, marimba đáp; mỗi số Dot đọc là một phách, nốt đi lên như bậc thang. *Vào cảnh:* trống dồn.
3. **5,5–7,8 s · Máy lùi ra: Albie nhảy hai bước vào, trang giấy bấm "chuông" BZZT!: "BZZT! Not a bug!"; dấu X cạnh kính** (Funny Comedy, 116 BPM): Polka hài 116 BPM: tuba "um-pa", piano chặn; kèn đồ chơi "toe toe" như chuông của Albie hoá nhạc, kazoo "vè vè" đáp sau câu cửa miệng (viết tay); dưới giọng trầm của Albie lớp nhịp tự bỏ bass. (polka + kazoo đã có ở 3 tập khác.) *Vào cảnh:* còi trượt xuống "bwomp".
4. **7,8–10,0 s · Đẩy vào kính, mặt kính tối lại; độ phóng 1 → 1,5: lưới lục giác của băng lấp lánh ở tâm, chữ ICE!; "It's a tiny ice crystal!" (đọc vào phách)** (Magical Adventure, 112 BPM): Hộp nhạc lấp lánh 112 BPM (vẫn tươi): celesta rải như tinh thể, piano ở dải cao hát như những mảnh băng, triangle ở phách đầu; cảnh êm nhất của phim. (hộp nhạc + glockenspiel đã có ở 3 tập khác.) *Vào cảnh:* vuốt đàn hạc.
5. **10,0–13,0 s · Lùi ra hai người: sáu cánh băng nháy nối nhau ở "Six icy arms", Dot nhảy lên giơ sáu chân ở "not six legs"; điệp khúc lần 1** (Happy Kids, 120 BPM): Cao trào: zydeco 120 BPM với accordion đệm đầy, trumpet chơi giai điệu điệp khúc dưới câu (leo lên Son cao ở "ARMS", xuống Rê ở "LEGS"); vỗ tay phách 2 và 4. *Vào cảnh:* riser + chũm chọe ngược.
6. **13,0–18,0 s · Ngẩng lên trời: mây trôi, nắng bừng (Spindle ló xuống ở mạng nhện); sáu cánh co lại từng cánh, giọt nước trượt xuống, "tách" lên má Miss Loupe; Dot: "Now... zero arms!"** (Funny Comedy, 110 BPM): Ukulele nắng 110 BPM khi mặt trời ló ra; trombone trượt "wah" xuống theo từng cánh tan (nhạc cũng "chảy"); tuba nảy nhẹ dưới câu của Dot. *Vào cảnh:* còi trượt xuống "bwomp".
7. **18,0–21,2 s · Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie, Dot nhảy lên Albie giơ sáu chân; điệp khúc lần 2** (Happy Kids, 120 BPM): Nhắc lại đúng nhạc của điệp khúc lần 1 (reprise): trumpet chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo. *Vào cảnh:* nốt mồi của nhạc cụ mới.
8. **21,2–24,0 s · "Can YOU count its arms?" (đọc vào phách): Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu** (Playful Cartoon, 120 BPM): Shuffle nhảy chân sáo 120 BPM, vibraphone nhẹ như bông tuyết rơi; nốt Rê cuối dẫn về hợp âm Son của khung đầu nên vòng lặp liền. *Vào cảnh:* trống dồn.

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 2,8 | móc · bông tuyết trên kính → Dot đếm sáu cánh | trống dồn | 120 → 128 |
| 5,5 | Dot đếm sáu cánh → BZZT! Albie | còi trượt xuống "bwomp" | 128 → 116 |
| 7,8 | BZZT! Albie → kính · ICE! | vuốt đàn hạc | 116 → 112 |
| 10,0 | kính · ICE! → điệp khúc 1 | riser + chũm chọe ngược | 112 → 120 |
| 13,0 | điệp khúc 1 → nắng · tan chảy | còi trượt xuống "bwomp" | 120 → 110 |
| 18,0 | nắng · tan chảy → điệp khúc 2 | nốt mồi của nhạc cụ mới | 110 → 120 |
| 21,2 | điệp khúc 2 → câu hỏi · vòng lặp | trống dồn | 120 |

## Chống trùng lặp

- 8 cảnh nhạc (8 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 5 phong cách nhạc: Bouncy Rhythm ×2, Funny Comedy ×2, Happy Kids ×2, Magical Adventure ×1, Playful Cartoon ×1.
- 7 nhạc cụ hát chính: trumpet ×2, accordion ×1, marimba ×1, kèn đồ chơi ×1, piano (cao) ×1, trombone ×1, vibraphone ×1.
- 9 họ nhạc cụ: bass, bộ gõ, chuông, dây pizzicato, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele.
- BPM: 110, 112, 116, 120, 128 (5 mức).
- Chuyển cảnh: trống dồn ×2, còi trượt xuống "bwomp" ×2, vuốt đàn hạc ×1, riser + chũm chọe ngược ×1, nốt mồi của nhạc cụ mới ×1.
- Câu đáp của nhạc giữa các câu thoại: 6.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–2,8 s | Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?" (đọc vào phách); cô giật mình nảy lùi; Dot ló lên ở vành kính | Bouncy Rhythm: zydeco two-step, G, 120 BPM, giai điệu accordion · theo bài hát | L01 loupe: nói | boing + pop từng chữ ×2, pop chữ móc, đáp xuống, giật mình, dotpop |
| 2,8–5,5 s | Máy đẩy vào kính; Dot giơ chân chỉ từng cánh: "One, two, three, four, five, six!", mỗi số một cánh sáng vàng, số 1…6 bật quanh vành kính | Bouncy Rhythm: nảy lệch phách, G, 128 BPM, giai điệu marimba · theo bài hát | L02 dot: nói | đếm "1 2 3" ×6, whoosh đẩy vào, allglow, pull, nhảy (boing + whoosh) |
| 5,5–7,8 s | Máy lùi ra: Albie nhảy hai bước vào, trang giấy bấm "chuông" BZZT!: "BZZT! Not a bug!"; dấu X cạnh kính | Funny Comedy: polka, G, 116 BPM, giai điệu kèn đồ chơi | L03 albie: nói | nhảy (boing + whoosh), còi sai, xmark, whoosh đẩy vào |
| 7,8–10,0 s | Đẩy vào kính, mặt kính tối lại; độ phóng 1 → 1,5: lưới lục giác của băng lấp lánh ở tâm, chữ ICE!; "It's a tiny ice crystal!" (đọc vào phách) | Magical Adventure: hộp nhạc lấp lánh, G, 112 BPM, giai điệu piano (cao) · theo bài hát | L04 loupe: nói | magnify, hex, textpop, pull |
| 10,0–13,0 s | Lùi ra hai người: sáu cánh băng nháy nối nhau ở "Six icy arms", Dot nhảy lên giơ sáu chân ở "not six legs"; điệp khúc lần 1 | Happy Kids: zydeco two-step, G, 120 BPM, giai điệu trumpet · theo bài hát | L05 loupe: nói | lấp lánh vào điệp khúc, legs |
| 13,0–18,0 s | Ngẩng lên trời: mây trôi, nắng bừng (Spindle ló xuống ở mạng nhện); sáu cánh co lại từng cánh, giọt nước trượt xuống, "tách" lên má Miss Loupe; Dot: "Now... zero arms!" | Funny Comedy: ukulele nắng, G, 110 BPM, giai điệu trombone | L06 dot: nói | melt ×6, tilt ×2, spindle, cloud, sun, +4 tiếng khác |
| 18,0–21,2 s | Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie, Dot nhảy lên Albie giơ sáu chân; điệp khúc lần 2 | Happy Kids: zydeco two-step, G, 120 BPM, giai điệu trumpet · theo bài hát | L07 loupe: nói | cover ×3, dotjump, nhảy (boing + whoosh), lấp lánh vào điệp khúc, legs, +1 tiếng khác |
| 21,2–24,0 s | "Can YOU count its arms?" (đọc vào phách): Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu | Playful Cartoon: shuffle nhảy chân sáo, G, 120 BPM, giai điệu vibraphone · theo bài hát | L08 loupe: nói | rơi, chữ móc trở lại |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,4 s) | loupe | Six arms... is it a bug? | nói | — |  | arms, bug |
| L02 (3,1 s) | dot | One, two, three, four, five, six! | nói | — |  | six |
| L03 (6,0 s) | albie | BZZT! Not a bug! | nói | — |  | not, bug |
| L04 (7,9 s) | loupe | It's a tiny ice crystal! | nói | — |  | ice, crystal |
| L05 (10,1 s) | loupe | Six icy arms, not six legs! | nói | — |  | six, icy, arms, legs |
| L06 (16,1 s) | dot | Now... zero arms! | nói | — |  | zero |
| L07 (18,1 s) | loupe | Six icy arms, not six legs! | nói | — |  | six, icy, arms, legs |
| L08 (21,4 s) | loupe | Can YOU count its arms? | nói | — |  | you, count, arms |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/41); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | đáp xuống |  |
| 0,1 | boing + pop từng chữ |  |
| 1,0 | giật mình |  |
| 2,4 | dotpop |  |
| 2,9 | whoosh đẩy vào |  |
| 3,2 | đếm "1 2 3" | count |
| 3,5 | đếm "1 2 3" | count |
| 3,8 | đếm "1 2 3" | count |
| 4,2 | đếm "1 2 3" | count |
| 4,5 | đếm "1 2 3" | count |
| 4,9 | đếm "1 2 3" | count |
| 5,3 | nhảy (boing + whoosh) |  |
| 5,4 | pull |  |
| 5,5 | allglow |  |
| 5,5 | nhảy (boing + whoosh) |  |
| 5,6 | còi sai |  |
| 6,7 | xmark |  |
| 7,5 | whoosh đẩy vào |  |
| 8,0 | magnify |  |
| 8,4 | hex |  |
| 8,5 | textpop |  |
| 9,8 | pull |  |
| 10,2 | lấp lánh vào điệp khúc |  |
| 11,9 | legs |  |
| 13,0 | tilt |  |
| 13,1 | spindle |  |
| 13,2 | cloud |  |
| 13,6 | sun |  |
| 13,8 | tilt |  |
| 14,3 | melt | melt |
| 14,5 | melt | melt |
| 14,7 | melt | melt |
| 14,8 | melt | melt |
| 15,0 | melt | melt |
| 15,2 | melt | melt |
| 15,2 | kính trượt |  |
| 15,9 | giọt nước |  |
| 17,6 | snow |  |
| 17,8 | tiếng cười |  |
| 18,2 | lấp lánh vào điệp khúc |  |
| 18,4 | cover | covers |
| 18,9 | cover | covers |
| 19,4 | cover | covers |
| 19,6 | dotjump |  |
| 19,9 | nhảy (boing + whoosh) |  |
| 19,9 | legs |  |
| 20,9 | whoosh đẩy vào |  |
| 22,4 | rơi |  |
| 22,9 | chữ móc trở lại |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–2,8 s · Bông tuyết đậu lên kính của Miss Loupe; "Six arms... is it a bug?" (đọc vào phách); cô giật mình nảy lùi; Dot ló lên ở vành kính**

```
Genre: Bouncy Rhythm kids' music, zydeco two-step. Mood: cheerful, medium energy, major key (G). BPM: 120.
Instruments: accordion, ukulele, plucked bass, rubboard scrape, snare and woodblock. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Six arms... is it a bug?".
Melody: lead accordion answers in the gaps between lines; backing follows the vocal melody's chords, G D. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.8 s.
```

**2,8–5,5 s · Máy đẩy vào kính; Dot giơ chân chỉ từng cánh: "One, two, three, four, five, six!", mỗi số một cánh sáng vàng, số 1…6 bật quanh vành kính**

```
Genre: Bouncy Rhythm kids' music, hopping off-beat groove. Mood: cheerful, medium energy, major key (G). BPM: 128.
Instruments: marimba, pizzicato strings, upright bass, hand claps, shaker and wood blocks. Vocal style: Dot (bright kid voice, British) spoken: "One, two, three, four, five, six!".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, G C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a slide-whistle drop. Length: 2.8 s.
```

**5,5–7,8 s · Máy lùi ra: Albie nhảy hai bước vào, trang giấy bấm "chuông" BZZT!: "BZZT! Not a bug!"; dấu X cạnh kính**

```
Genre: Funny Comedy kids' music, polka. Mood: cheerful, medium energy, major key (G). BPM: 116.
Instruments: toy horn, piano, tuba, two-tone wood blocks. Vocal style: Albie (warm low man) spoken: "BZZT! Not a bug!".
Melody: lead toy horn answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a harp glissando. Length: 2.2 s.
```

**7,8–10,0 s · Đẩy vào kính, mặt kính tối lại; độ phóng 1 → 1,5: lưới lục giác của băng lấp lánh ở tâm, chữ ICE!; "It's a tiny ice crystal!" (đọc vào phách)**

```
Genre: Magical Adventure kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (G). BPM: 112.
Instruments: bright piano, celesta, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "It's a tiny ice crystal!".
Melody: lead bright piano answers in the gaps between lines; backing follows the vocal melody's chords, C G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 2.2 s.
```

**10,0–13,0 s · Lùi ra hai người: sáu cánh băng nháy nối nhau ở "Six icy arms", Dot nhảy lên giơ sáu chân ở "not six legs"; điệp khúc lần 1**

```
Genre: Happy Kids kids' music, zydeco two-step. Mood: cheerful, high energy, major key (G). BPM: 120.
Instruments: trumpet, accordion, plucked bass, rubboard scrape, snare and woodblock. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Six icy arms, not six legs!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, G C D G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a slide-whistle drop. Length: 3.0 s.
```

**13,0–18,0 s · Ngẩng lên trời: mây trôi, nắng bừng (Spindle ló xuống ở mạng nhện); sáu cánh co lại từng cánh, giọt nước trượt xuống, "tách" lên má Miss Loupe; Dot: "Now... zero arms!"**

```
Genre: Funny Comedy kids' music, sunny ukulele pop. Mood: cheerful, medium energy, major key (G). BPM: 110.
Instruments: trombone, ukulele, tuba, hand claps and tambourine. Vocal style: Dot (bright kid voice, British) spoken: "Now... zero arms!".
Melody: lead trombone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 5.0 s.
```

**18,0–21,2 s · Tuyết lại rơi: ba bông đậu lên bìa sổ tím của Albie, Dot nhảy lên Albie giơ sáu chân; điệp khúc lần 2**

```
Genre: Happy Kids kids' music, zydeco two-step. Mood: cheerful, high energy, major key (G). BPM: 120.
Instruments: trumpet, accordion, plucked bass, rubboard scrape, snare and woodblock. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Six icy arms, not six legs!".
Melody: lead trumpet answers in the gaps between lines; backing follows the vocal melody's chords, G C D G. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.2 s.
```

**21,2–24,0 s · "Can YOU count its arms?" (đọc vào phách): Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (G). BPM: 120.
Instruments: vibraphone, marimba, plucked bass, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Can YOU count its arms?".
Melody: lead vibraphone answers in the gaps between lines; backing follows the vocal melody's chords, G D. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 2.8 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 19 Short khác (001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017, 019, 020), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** zydeco two-step, chiếm 38 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** nảy lệch phách + marimba (011, 020); shuffle nhảy chân sáo + vibraphone (001).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–2,8 s · hook | mạnh | L01 loupe · curious · half-sing | móc · bông tuyết trên kính | dotpop, land, startle, titlepop, wordpop | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 2,8–5,5 s · count | thường | L02 dot · excited · half-sing | Dot đếm sáu cánh | allglow, count, hop, pull, push | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 5,5–7,8 s · bzzt | mạnh | L03 albie · playful · speak | BZZT! Albie | buzzer, hop, push, xmark | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 7,8–10,0 s · ice | êm | L04 loupe · calm · sing-talk | kính · ICE! | hex, magnify, pull, textpop | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 10,0–13,0 s · chorus1 | cao trào | L05 loupe · happy · sing | điệp khúc 1 | chorus, legs | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 13,0–18,0 s · melt | thường | L06 dot · surprised · speak | nắng · tan chảy | cloud, giggle, melt, plip, slide, snow, spindle, sun, tilt | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 18,0–21,2 s · chorus2 | mạnh | L07 loupe · happy · sing | điệp khúc 2 | chorus, cover, dotjump, hop, legs, push | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 21,2–24,0 s · cta | thường | L08 loupe · happy · half-sing | câu hỏi · vòng lặp | fall, recall | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 12 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-018` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
