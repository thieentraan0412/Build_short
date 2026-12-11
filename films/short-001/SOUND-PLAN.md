# SHORT-001 · Sound Design Plan

> Sinh tự động bằng `python _shared/tools/soundplan.py films/short-001` từ `out/music.json` (bảng cảnh nhạc khai báo trong `mix.py` bằng `G.sec` / `G.mark`) và `events.json`.
> Đừng sửa tay: sửa `what=`, `emo=`, `why=`, `mood=`, `arc=`, `bpm=`, `sfx=` trong `mix.py`, dựng lại rồi chạy lại công cụ. Quy tắc: [`QUALITY.md` §4](../../_shared/QUALITY.md#4-âm-thanh-và-nhạc-nền).

**Màu nhạc của tập:** "Garden Jig" (Đô trưởng, jig 12/8 — bodhrán, accordion, sáo thiếc; điệp khúc "Tasting feet and hearing legs!" ở xylophone). Chi tiết nhạc cụ, giọng và điểm nhấn viết tay: [`MUSIC.md`](MUSIC.md); bảng cue hình ↔ tiếng: [`SOUND.md`](SOUND.md).

## Cung bậc

- **Mở đầu** 0,0–46,0 s: Happy Kids; 120 BPM; xylophone
- **Diễn biến** 4,8–28,4 s: Magical Adventure, Bouncy Rhythm, Playful Cartoon, Cute & Sweet, Funny Comedy; 108–126 BPM; marimba, glockenspiel, vibraphone, sáo, xylophone, kazoo
- **Cao trào** 28,4–32,5 s: Epic Cartoon; 132 BPM; kèn đồ chơi
- **Kết** 32,5–45,5 s: Happy Kids, Funny Comedy, Playful Cartoon; 120–126 BPM; accordion, trumpet bịt, xylophone, celesta

## Bảng thiết kế âm thanh

| Thời gian | Nội dung cảnh | Cảm xúc | Phong cách nhạc | Nhạc cụ | BPM | SFX |
|---|---|---|---|---|---|---|
| 0,0–4,0 s<br>*Mở đầu* | Bàn chân The Giant lơ lửng, chạm thử rồi giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp: "Can you taste with your feet?" — "Butterflies can!" | bất ngờ, buồn cười · nhịp vừa | Happy Kids<br>pop nảy, C | **xylophone** (giai điệu) · dây pizzicato · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 120 | giọt nước ×3, boing + pop từng chữ ×2, cánh bướm vỗ ×2, tink kính ×2, pop chữ móc, +10 tiếng khác |
| 4,0–4,8 s<br>*Mở đầu* | Máy lao vào mặt kính, logo bật lên | háo hức · nhịp bừng lên | Nhạc hiệu kênh | **marimba** (giai điệu) · kèn đồ chơi · chuông | 120 | whoosh lao vào kính, logo lấp lánh, logopop, stingout |
| 4,8–8,7 s<br>*Diễn biến* | "Let's zoom in!" — kính lớn phóng vào bàn chân Flutter; từng bước dậm, điểm nếm sáng lên: "Tiny taste spots on its feet!" | tò mò, kỳ diệu · nhịp vừa | Magical Adventure<br>phiêu lưu nước kiệu, C | **marimba** (giai điệu) · celesta · contrabass · triangle + shaker | 108 | taste ×4, cartoon hit, lấp lánh |
| 8,7–12,1 s<br>*Diễn biến* | "Sweet! Time to eat!" — vòi duỗi ra liếm kem; chụp, sticker 1 bay lên ô; kính lớn dần sang đêm | vui sướng · nhịp nhanh | Bouncy Rhythm<br>nảy lệch phách, C | **glockenspiel** (giai điệu) · ukulele · bass gảy · vỗ tay + lục lạc | 108 | textpop, uncurl, hút sột, chụp sticker, whoosh mỏng, +2 tiếng khác |
| 12,1–16,5 s<br>*Diễn biến* | Đêm: Chirp gáy trong cỏ; Miss Loupe trượt vào: "Where are its ears?" — kính lên đầu: "On its head?" — "Nope!" (dấu X) | tò mò, tinh nghịch · nhịp vừa | Playful Cartoon<br>shuffle nhảy chân sáo, C | **vibraphone** (giai điệu) · dây pizzicato · pizzicato trầm · gỗ (mõ, shaker) | 116 | whoosh mỏng, whoosh, còi sai, textpop |
| 16,5–17,1 s<br>*Diễn biến* | Miss Loupe nghĩ, kính trượt xuống chân trước: tích… tắc | buồn cười, chờ · nhịp khựng | Khựng · Funny Comedy | **block** (giai điệu) · trombone | — | mõ ×2, whoosh, punchin |
| 17,1–20,1 s<br>*Diễn biến* | Tai sáng lên, vòng âm hút vào tai: "A cricket's ears are on its front legs!"; Chirp nhấc chân trước "nghe" | ngạc nhiên, thích thú · nhịp vừa | Cute & Sweet<br>hộp nhạc lấp lánh, C | **sáo** (giai điệu) · đàn hạc · bass gảy · triangle + shaker | 116 | lộ ra (bất ngờ), textpop, kính trượt |
| 20,1–24,0 s<br>*Diễn biến* | Điệp khúc lần 1 "Tasting feet and hearing legs!" (đọc vào phách): Chirp nhấc chân "nghe" theo phách; chụp, sticker 2; kính lớn dần sang tổ ong | vui, đọc theo · nhịp nhanh | Playful Cartoon<br>jig 12/8, C | **xylophone** (giai điệu) · accordion · bass gảy · trống bodhrán + shaker | 126 | earpulse ×5, lấp lánh vào điệp khúc, chụp sticker, whoosh mỏng, sticker vào ô, +1 tiếng khác |
| 24,0–26,2 s<br>*Diễn biến* | Tổ ong: Waggle há miệng mà chỉ ra ba chấm: "Honeybees can't talk," | buồn cười · nhịp vừa | Funny Comedy<br>ragtime piano, C | **kazoo** (giai điệu) · dây pizzicato · tuba · mõ hai cao độ | 112 | blip "…" ×6, pop |
| 26,2–28,4 s<br>*Diễn biến* | "so they dance!" — Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong | vui nhộn · nhịp nhanh | Playful Cartoon<br>jig 12/8, C | **sáo** (giai điệu) · accordion · bass vo ve · trống bodhrán + shaker | 112 | dán sticker, textpop, waggle |
| 28,4–32,5 s<br>*Cao trào* | Kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn qua: "The dance shows the way!" | phiêu lưu, vỡ oà · nhịp cao trào | Epic Cartoon<br>jig 12/8, C | **kèn đồ chơi** (giai điệu) · dây pizzicato · chuông · bass gảy · timpani + snare | 132 | whoosh kéo xa, ong bay vụt, hoa nở, textpop, Rollo lăn, +1 tiếng khác |
| 32,5–33,5 s<br>*Kết* | Kính của Miss Loupe chụp bông hoa, máy xuyên mặt kính, sticker 3 dán vào sổ | háo hức · nhịp khựng | Khựng · Happy Kids | **đàn hạc** (giai điệu) · marimba | — | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 33,5–36,3 s<br>*Kết* | Đủ ba sticker; Albie đếm chân con ong: "Six legs? In you go!", đớp một Waggle tí hon | tự hào, vui · nhịp vừa | Happy Kids<br>jig 12/8, C | **accordion** (giai điệu) · marimba · bass gảy · trống bodhrán + shaker | 120 | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, buzzshort, +2 tiếng khác |
| 36,3–40,6 s<br>*Kết* | Lật trang về cây kem; Flutter đậu lên mặt kính, dậm chân nếm thử: "Hey... is it tasting me?"; vòi liếm kính "slurp" | bất ngờ, buồn cười · nhịp vừa | Funny Comedy<br>polka, C | **trumpet bịt** (giai điệu) · dây pizzicato · tuba · đồ chơi (vỗ tay, shaker, phách gỗ) | 124 | tink kính ×5, lật trang, cánh bướm vỗ, gõ nhẹ, hút sột, +1 tiếng khác |
| 40,6–43,7 s<br>*Kết* | Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên theo lời; "Tasting feet and hearing legs!" | vui, đọc theo · nhịp nhanh | Playful Cartoon<br>jig 12/8, C | **xylophone** (giai điệu) · accordion · bass gảy · trống bodhrán + shaker | 126 | tink kính ×5, badgepop ×2 |
| 43,7–45,5 s<br>*Kết* | "Can YOUR feet taste ice cream?" (trẻ đáp "No!"); Flutter bay về chỗ cũ, bàn chân The Giant hạ xuống, chữ móc trở lại | tinh nghịch, mời gọi · nhịp nhanh | Happy Kids<br>ukulele nắng, C | **celesta** (giai điệu) · đàn hạc · bass gảy · triangle + shaker | 126 | cánh bướm vỗ, giọt rơi, chữ móc trở lại |
| 45,5–46,0 s<br>*Mở đầu* | Bàn chân lơ lửng trên cây kem mới, Flutter lơ lửng bên trái (đúng khung đầu) | tò mò · nhịp vừa | Happy Kids<br>pop nảy, C | **xylophone** (giai điệu) · dây pizzicato · bass gảy · đồ chơi (vỗ tay, shaker, phách gỗ) | 120 | whoosh |

## Vì sao chọn nhạc này

1. **0,0–4,0 s · Bàn chân The Giant lơ lửng, chạm thử rồi giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp: "Can you taste with your feet?" — "Butterflies can!"** (Happy Kids, 120 BPM): Pop nảy 120 BPM (phách của phim, để vòng lặp khớp): xylophone hát câu hỏi, pizzicato đệm như bàn chân rón rén, trống đồ chơi; cú giẫm là một nhát tuba + pizzicato của cả dàn (viết tay).
2. **4,0–4,8 s · Máy lao vào mặt kính, logo bật lên** (Nhạc hiệu kênh, 120 BPM): Nhạc hiệu 0,8 s của kênh (band.sting) ở Đô, khớp đúng cú lao vào kính (bản cũ: nhạc hiệu 2 s). *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
3. **4,8–8,7 s · "Let's zoom in!" — kính lớn phóng vào bàn chân Flutter; từng bước dậm, điểm nếm sáng lên: "Tiny taste spots on its feet!"** (Magical Adventure, 108 BPM): Phiêu lưu nước kiệu 108 BPM, marimba hát, celesta đệm như những đốm sáng nhỏ dưới chân; đàn hạc vuốt lên đúng lúc kính phóng to (viết tay). (float + celesta đã quen ở 001 cũ, 002, 003.) *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
4. **8,7–12,1 s · "Sweet! Time to eat!" — vòi duỗi ra liếm kem; chụp, sticker 1 bay lên ô; kính lớn dần sang đêm** (Bouncy Rhythm, 108 BPM): Nảy lệch phách, glockenspiel hát ngọt như cây kem, vỗ tay: đáp án bừng lên. Marimba chạy lên lúc chụp (tiếng "chụp" của kênh). *Vào cảnh:* trống dồn.
5. **12,1–16,5 s · Đêm: Chirp gáy trong cỏ; Miss Loupe trượt vào: "Where are its ears?" — kính lên đầu: "On its head?" — "Nope!" (dấu X)** (Playful Cartoon, 116 BPM): Nhảy chân sáo 116 BPM ở giọng trưởng (bản cũ: rón rén La thứ), vibraphone hát như đêm có trăng, pizzicato chặn, mõ gõ theo tiếng dế. *Vào cảnh:* nhấn "ta!" ở dải cao (đổi cảnh dưới lời).
6. **16,5–17,1 s · Miss Loupe nghĩ, kính trượt xuống chân trước: tích… tắc** (Khựng · Funny Comedy, — BPM): Khựng hài ≤ 1,2 s ở giọng trưởng: trombone "wah-wah" sau "Nope!", hai tiếng mõ tích tắc, riser hút vào tai (viết tay). *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
7. **17,1–20,1 s · Tai sáng lên, vòng âm hút vào tai: "A cricket's ears are on its front legs!"; Chirp nhấc chân trước "nghe"** (Cute & Sweet, 116 BPM): Hộp nhạc lấp lánh 116 BPM, sáo hát, đàn hạc rải: bí mật mở ra nhẹ như một chiếc hộp nhạc. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
8. **20,1–24,0 s · Điệp khúc lần 1 "Tasting feet and hearing legs!" (đọc vào phách): Chirp nhấc chân "nghe" theo phách; chụp, sticker 2; kính lớn dần sang tổ ong** (Playful Cartoon, 126 BPM): Điệu riêng của tập vào lần đầu: jig 126 BPM (bodhrán, accordion "oom-cha-cha"); xylophone chơi giai điệu điệp khúc dưới câu để trẻ nhớ; vỗ tay phách 2 và 4. *Vào cảnh:* nhấn "ta!" ở dải cao (đổi cảnh dưới lời).
9. **24,0–26,2 s · Tổ ong: Waggle há miệng mà chỉ ra ba chấm: "Honeybees can't talk,"** (Funny Comedy, 112 BPM): Ragtime hài 112 BPM ở Fa, kazoo "ú ớ" như con ong không nói được, tuba và mõ; ba chấm của bóng thoại là ba nốt blip. *Vào cảnh:* trống dồn.
10. **26,2–28,4 s · "so they dance!" — Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong** (Playful Cartoon, 112 BPM): Jig của tập ở 112 BPM với bass vo ve của ong, sáo thiếc hát, accordion: điệu nhảy thật trên đúng phách của hình. *Vào cảnh:* dâng lấp lánh.
11. **28,4–32,5 s · Kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn qua: "The dance shows the way!"** (Epic Cartoon, 132 BPM): Cao trào của tập: jig phiêu lưu 132 BPM, kèn hát, chuông rải, timpani; mô-típ bí mật dãn dài trên kèn khi hoa nở (viết tay, ngay sau câu). *Vào cảnh:* riser + chũm chọe ngược.
12. **32,5–33,5 s · Kính của Miss Loupe chụp bông hoa, máy xuyên mặt kính, sticker 3 dán vào sổ** (Khựng · Happy Kids, — BPM): Marimba chạy lên (tiếng "chụp" của ban nhạc kênh), đàn hạc vuốt qua mặt kính. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
13. **33,5–36,3 s · Đủ ba sticker; Albie đếm chân con ong: "Six legs? In you go!", đớp một Waggle tí hon** (Happy Kids, 120 BPM): Jig của tập trở lại ở sổ, 120 BPM, accordion hát, marimba chặn; dưới giọng trầm của Albie lớp nhịp tự bỏ bass. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).
14. **36,3–40,6 s · Lật trang về cây kem; Flutter đậu lên mặt kính, dậm chân nếm thử: "Hey... is it tasting me?"; vòi liếm kính "slurp"** (Funny Comedy, 124 BPM): Polka 124 BPM, kèn bóp tiếng (mute) hát như một tiếng cười khúc khích, tuba "oom-pah"; mỗi bước nếm trên kính là một tiếng "tinh". *Vào cảnh:* trống dồn.
15. **40,6–43,7 s · Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên theo lời; "Tasting feet and hearing legs!"** (Playful Cartoon, 126 BPM): Nhắc lại đúng nhạc của điệp khúc 1 (reprise): xylophone chơi lại giai điệu điệp khúc để trẻ nhận ra và đọc theo. *Vào cảnh:* nốt mồi của nhạc cụ mới.
16. **43,7–45,5 s · "Can YOUR feet taste ice cream?" (trẻ đáp "No!"); Flutter bay về chỗ cũ, bàn chân The Giant hạ xuống, chữ móc trở lại** (Happy Kids, 126 BPM): Ukulele nắng 126 BPM, celesta hát: câu hỏi gọn, vui; chữ móc trở lại với hợp âm Đô. *Vào cảnh:* chuỗi nốt đi xuống.
17. **45,5–46,0 s · Bàn chân lơ lửng trên cây kem mới, Flutter lơ lửng bên trái (đúng khung đầu)** (Happy Kids, 120 BPM): Mở đầu của vòng sau: nhạc của móc bắt đầu lại ngay trước điểm lặp, cùng 120 BPM, nên vòng lặp nghe liền một mạch. Phần kết của tập là ukulele nắng ở cảnh trước. *Vào cảnh:* viết tay (stinger, khựng, nhạc hiệu).

## Chuyển cảnh âm thanh

| Giây | Từ → sang | Cách chuyển | BPM |
|---|---|---|---|
| 4,0 | móc · cây kem bị giẫm → logo · nhạc hiệu 0,8 s | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 4,8 | logo · nhạc hiệu 0,8 s → bí mật 1 · điểm nếm ở bàn chân | viết tay (stinger, khựng, nhạc hiệu) | 120 → 108 |
| 8,7 | bí mật 1 · điểm nếm ở bàn chân → SWEET! · vòi liếm kem | trống dồn | 108 |
| 12,1 | SWEET! · vòi liếm kem → bí mật 2 · tai ở đâu? | nhấn "ta!" ở dải cao (đổi cảnh dưới lời) | 108 → 116 |
| 16,5 | bí mật 2 · tai ở đâu? → khựng · tích… tắc | viết tay (stinger, khựng, nhạc hiệu) | 116 → 120 |
| 17,1 | khựng · tích… tắc → tai ở chân trước! | viết tay (stinger, khựng, nhạc hiệu) | 120 → 116 |
| 20,1 | tai ở chân trước! → điệp khúc 1 · Chirp nhấc chân | nhấn "ta!" ở dải cao (đổi cảnh dưới lời) | 116 → 126 |
| 24,0 | điệp khúc 1 · Chirp nhấc chân → bí mật 3 · ong không nói được | trống dồn | 126 → 112 |
| 26,2 | bí mật 3 · ong không nói được → ong nhảy · jig | dâng lấp lánh | 112 |
| 28,4 | ong nhảy · jig → bản đồ điệu nhảy · cao trào | riser + chũm chọe ngược | 112 → 132 |
| 32,5 | bản đồ điệu nhảy · cao trào → chụp → sổ | viết tay (stinger, khựng, nhạc hiệu) | 132 → 120 |
| 33,5 | chụp → sổ → sổ · jig | viết tay (stinger, khựng, nhạc hiệu) | 120 |
| 36,3 | sổ · jig → gag · Flutter nếm... Miss Loupe | trống dồn | 120 → 124 |
| 40,6 | gag · Flutter nếm... Miss Loupe → điệp khúc 2 | nốt mồi của nhạc cụ mới | 124 → 126 |
| 43,7 | điệp khúc 2 → câu hỏi kết · bàn chân trở lại | chuỗi nốt đi xuống | 126 |
| 45,5 | câu hỏi kết · bàn chân trở lại → nối vòng lặp | viết tay (stinger, khựng, nhạc hiệu) | 126 → 120 |

## Chống trùng lặp

- 17 cảnh nhạc (14 cảnh có điệu, còn lại là khựng / nhạc hiệu viết tay).
- 7 phong cách nhạc: Happy Kids ×4, Playful Cartoon ×4, Funny Comedy ×2, Magical Adventure ×1, Bouncy Rhythm ×1, Cute & Sweet ×1, Epic Cartoon ×1.
- 10 nhạc cụ hát chính: xylophone ×4, sáo ×2, marimba ×1, glockenspiel ×1, vibraphone ×1, kazoo ×1, kèn đồ chơi ×1, accordion ×1, trumpet bịt ×1, celesta ×1.
- 11 họ nhạc cụ: bass, bộ gõ, chuông, dây pizzicato, kèn gỗ, kèn đồng, marimba, nhạc cụ hoạt hình, ukulele, xylophone, đàn hạc.
- BPM: 108, 112, 116, 120, 124, 126, 132 (7 mức).
- Chuyển cảnh: viết tay (stinger, khựng, nhạc hiệu) ×7, trống dồn ×3, nhấn "ta!" ở dải cao (đổi cảnh dưới lời) ×2, dâng lấp lánh ×1, riser + chũm chọe ngược ×1, nốt mồi của nhạc cụ mới ×1, chuỗi nốt đi xuống ×1.
- Câu đáp của nhạc giữa các câu thoại: 13.

## Music Timeline

> Task.md mục 8B. Cột Vocal Style lấy từ kiểu hát của từng câu (`sing.mode` trong `timeline.js`); SFX từ `events.json`.

| Thời gian | Cảnh | Background Music | Vocal Style | SFX |
|---|---|---|---|---|
| 0,0–4,0 s | Bàn chân The Giant lơ lửng, chạm thử rồi giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp: "Can you taste with your feet?" — "Butterflies can!" | Happy Kids: pop nảy, C, 120 BPM, giai điệu xylophone · theo bài hát | L01 loupe: nói<br>L02 loupe: nói | giọt nước ×3, boing + pop từng chữ ×2, cánh bướm vỗ ×2, tink kính ×2, pop chữ móc, +10 tiếng khác |
| 4,0–4,8 s | Máy lao vào mặt kính, logo bật lên | Nhạc hiệu kênh | không lời | whoosh lao vào kính, logo lấp lánh, logopop, stingout |
| 4,8–8,7 s | "Let's zoom in!" — kính lớn phóng vào bàn chân Flutter; từng bước dậm, điểm nếm sáng lên: "Tiny taste spots on its feet!" | Magical Adventure: phiêu lưu nước kiệu, C, 108 BPM, giai điệu marimba · theo bài hát | L05 loupe: nói<br>L06 loupe: nói | taste ×4, cartoon hit, lấp lánh |
| 8,7–12,1 s | "Sweet! Time to eat!" — vòi duỗi ra liếm kem; chụp, sticker 1 bay lên ô; kính lớn dần sang đêm | Bouncy Rhythm: nảy lệch phách, C, 108 BPM, giai điệu glockenspiel · theo bài hát | L07 loupe: nói | textpop, uncurl, hút sột, chụp sticker, whoosh mỏng, +2 tiếng khác |
| 12,1–16,5 s | Đêm: Chirp gáy trong cỏ; Miss Loupe trượt vào: "Where are its ears?" — kính lên đầu: "On its head?" — "Nope!" (dấu X) | Playful Cartoon: shuffle nhảy chân sáo, C, 116 BPM, giai điệu vibraphone · theo bài hát | L09 loupe: nói<br>L10 loupe: nói<br>L11 loupe: nói | whoosh mỏng, whoosh, còi sai, textpop |
| 16,5–17,1 s | Miss Loupe nghĩ, kính trượt xuống chân trước: tích… tắc | Khựng · Funny Comedy | không lời | mõ ×2, whoosh, punchin |
| 17,1–20,1 s | Tai sáng lên, vòng âm hút vào tai: "A cricket's ears are on its front legs!"; Chirp nhấc chân trước "nghe" | Cute & Sweet: hộp nhạc lấp lánh, C, 116 BPM, giai điệu sáo · theo bài hát | L12 loupe: nói<br>L08 loupe: nói | lộ ra (bất ngờ), textpop, kính trượt |
| 20,1–24,0 s | Điệp khúc lần 1 "Tasting feet and hearing legs!" (đọc vào phách): Chirp nhấc chân "nghe" theo phách; chụp, sticker 2; kính lớn dần sang tổ ong | Playful Cartoon: jig 12/8, C, 126 BPM, giai điệu xylophone · theo bài hát | L08 loupe: nói | earpulse ×5, lấp lánh vào điệp khúc, chụp sticker, whoosh mỏng, sticker vào ô, +1 tiếng khác |
| 24,0–26,2 s | Tổ ong: Waggle há miệng mà chỉ ra ba chấm: "Honeybees can't talk," | Funny Comedy: ragtime piano, C, 112 BPM, giai điệu kazoo · theo bài hát | L13 loupe: nói | blip "…" ×6, pop |
| 26,2–28,4 s | "so they dance!" — Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong | Playful Cartoon: jig 12/8, C, 112 BPM, giai điệu sáo · theo bài hát | L14 loupe: nói | dán sticker, textpop, waggle |
| 28,4–32,5 s | Kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn qua: "The dance shows the way!" | Epic Cartoon: jig 12/8, C, 132 BPM, giai điệu kèn đồ chơi · theo bài hát | L15 loupe: nói | whoosh kéo xa, ong bay vụt, hoa nở, textpop, Rollo lăn, +1 tiếng khác |
| 32,5–33,5 s | Kính của Miss Loupe chụp bông hoa, máy xuyên mặt kính, sticker 3 dán vào sổ | Khựng · Happy Kids | không lời | chụp sticker, whoosh xuyên kính, whoosh lùi ra sổ, lật trang, whoosh mỏng |
| 33,5–36,3 s | Đủ ba sticker; Albie đếm chân con ong: "Six legs? In you go!", đớp một Waggle tí hon | Happy Kids: jig 12/8, C, 120 BPM, giai điệu accordion | L16 albie: nói | đếm "1 2 3" ×3, dán sticker, ding, sticker vào ô, buzzshort, +2 tiếng khác |
| 36,3–40,6 s | Lật trang về cây kem; Flutter đậu lên mặt kính, dậm chân nếm thử: "Hey... is it tasting me?"; vòi liếm kính "slurp" | Funny Comedy: polka, C, 124 BPM, giai điệu trumpet bịt · theo bài hát | L18 loupe: nói<br>L19 loupe: nói | tink kính ×5, lật trang, cánh bướm vỗ, gõ nhẹ, hút sột, +1 tiếng khác |
| 40,6–43,7 s | Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên theo lời; "Tasting feet and hearing legs!" | Playful Cartoon: jig 12/8, C, 126 BPM, giai điệu xylophone · theo bài hát | L19 loupe: nói | tink kính ×5, badgepop ×2 |
| 43,7–45,5 s | "Can YOUR feet taste ice cream?" (trẻ đáp "No!"); Flutter bay về chỗ cũ, bàn chân The Giant hạ xuống, chữ móc trở lại | Happy Kids: ukulele nắng, C, 126 BPM, giai điệu celesta · theo bài hát | L20 loupe: nói | cánh bướm vỗ, giọt rơi, chữ móc trở lại |
| 45,5–46,0 s | Bàn chân lơ lửng trên cây kem mới, Flutter lơ lửng bên trái (đúng khung đầu) | Happy Kids: pop nảy, C, 120 BPM, giai điệu xylophone | không lời | whoosh |

## Sing-along Dialogue

> Task.md mục 8C. Nốt do `_shared/song.js` giải từ `sing.notes`; giọng hát do `_shared/sing.py` làm từ chính giọng TTS của nhân vật.

| Câu | Ai | Lời | Kiểu | Giai điệu (nốt · giây) | Điệp khúc | Nhấn |
|---|---|---|---|---|---|---|
| L01 (0,4 s) | loupe | Can you taste with your feet? | nói | — |  | taste, feet |
| L02 (2,4 s) | loupe | Butterflies can! | nói | — |  | butterflies |
| L05 (4,9 s) | loupe | Let's zoom in! | nói | — |  | zoom |
| L06 (6,3 s) | loupe | Tiny taste spots on its feet! | nói | — |  | taste, feet |
| L07 (8,8 s) | loupe | Sweet! Time to eat! | nói | — |  | sweet, eat |
| L09 (12,2 s) | loupe | Where are its ears? | nói | — |  | ears |
| L10 (14,0 s) | loupe | On its head? | nói | — |  | head |
| L11 (15,9 s) | loupe | Nope! | nói | — |  |  |
| L12 (17,2 s) | loupe | A cricket's ears are on its front legs! | nói | — |  | ears, front, legs |
| L08 (19,9 s) | loupe | Tasting feet and hearing legs! | nói | — |  | tasting, feet, hearing, legs |
| L13 (24,1 s) | loupe | Honeybees can't talk, | nói | — |  | talk |
| L14 (26,3 s) | loupe | so they dance! | nói | — |  | dance |
| L15 (29,2 s) | loupe | The dance shows the way! | nói | — |  | dance, way |
| L16 (33,8 s) | albie | Six legs? In you go! | nói | — |  | legs |
| L18 (38,2 s) | loupe | Hey... is it tasting me? | nói | — |  | tasting, me |
| L19 (40,5 s) | loupe | Tasting feet and hearing legs! | nói | — |  | tasting, feet, hearing, legs |
| L20 (43,8 s) | loupe | Can YOUR feet taste ice cream? | nói | — |  | your, feet, taste |

Lời có nhịp hoặc giai điệu: **0%** số từ (0/74); nói tự nhiên 100%.

## Sound Effects Timeline

> Task.md mục 8E. Chuỗi nhịp có chủ đích ghi `run` trong `events.json` (qa: không tính là lặp máy móc).

| Giây | Tiếng | Chuỗi |
|---|---|---|
| 0,0 | pop chữ móc |  |
| 0,0 | boing + pop từng chữ |  |
| 0,0 | cánh bướm vỗ |  |
| 0,1 | boing + pop từng chữ |  |
| 0,6 | boop |  |
| 0,9 | lên dây cót |  |
| 1,3 | giọt rơi |  |
| 1,5 | giẫm |  |
| 1,5 | bẹp! |  |
| 1,5 | lò xo rung |  |
| 1,6 | whoosh mỏng |  |
| 1,6 | giọt nước | drops |
| 1,8 | giọt nước | drops |
| 1,9 | giọt nước | drops |
| 2,0 | zip vút |  |
| 2,0 | cánh bướm vỗ |  |
| 2,6 | đáp xuống |  |
| 2,6 | ô sticker hiện |  |
| 2,9 | tink kính | hooktaps |
| 3,1 | tink kính | hooktaps |
| 4,0 | whoosh lao vào kính |  |
| 4,0 | logo lấp lánh |  |
| 4,2 | logopop |  |
| 4,5 | stingout |  |
| 5,2 | cartoon hit |  |
| 6,8 | lấp lánh |  |
| 7,0 | taste | tastesteps |
| 7,3 | taste | tastesteps |
| 7,7 | taste | tastesteps |
| 8,0 | taste | tastesteps |
| 8,9 | textpop |  |
| 8,9 | uncurl |  |
| 9,7 | hút sột |  |
| 10,7 | chụp sticker |  |
| 10,8 | whoosh mỏng |  |
| 11,3 | sticker vào ô |  |
| 11,3 | ngày → đêm |  |
| 12,1 | whoosh mỏng |  |
| 14,0 | whoosh |  |
| 15,9 | còi sai |  |
| 16,0 | textpop |  |
| 16,5 | mõ | think |
| 16,6 | whoosh |  |
| 16,9 | mõ | think |
| 17,1 | punchin |  |
| 17,1 | lộ ra (bất ngờ) |  |
| 17,2 | textpop |  |
| 18,6 | kính trượt |  |
| 20,1 | lấp lánh vào điệp khúc |  |
| 20,5 | earpulse | ch1ears |
| 21,0 | earpulse | ch1ears |
| 21,5 | earpulse | ch1ears |
| 22,0 | earpulse | ch1ears |
| 22,4 | earpulse | ch1ears |
| 22,5 | chụp sticker |  |
| 22,6 | whoosh mỏng |  |
| 23,1 | sticker vào ô |  |
| 23,2 | ong vo ve |  |
| 24,1 | pop |  |
| 24,5 | blip "…" | dots |
| 24,7 | blip "…" | dots |
| 24,9 | blip "…" | dots |
| 25,1 | blip "…" | dots |
| 25,3 | blip "…" | dots |
| 25,5 | blip "…" | dots |
| 27,1 | dán sticker |  |
| 27,1 | textpop |  |
| 27,4 | waggle |  |
| 28,4 | whoosh kéo xa |  |
| 29,4 | ong bay vụt |  |
| 29,5 | Rollo lăn |  |
| 30,6 | hoa nở |  |
| 31,0 | textpop |  |
| 31,8 | whoosh mỏng |  |
| 32,5 | chụp sticker |  |
| 32,6 | whoosh xuyên kính |  |
| 33,0 | whoosh lùi ra sổ |  |
| 33,3 | lật trang |  |
| 33,3 | whoosh mỏng |  |
| 33,5 | dán sticker |  |
| 33,5 | ding |  |
| 33,7 | sticker vào ô |  |
| 33,9 | đếm "1 2 3" | albiecount |
| 34,1 | đếm "1 2 3" | albiecount |
| 34,4 | đếm "1 2 3" | albiecount |
| 35,0 | buzzshort |  |
| 35,5 | ực |  |
| 35,6 | chuỗi pop |  |
| 36,3 | lật trang |  |
| 36,8 | cánh bướm vỗ |  |
| 38,1 | gõ nhẹ |  |
| 38,1 | tink kính |  |
| 38,4 | tink kính | lenstaste |
| 38,7 | tink kính | lenstaste |
| 39,0 | tink kính | lenstaste |
| 39,3 | tink kính | lenstaste |
| 40,3 | hút sột |  |
| 40,5 | lấp lánh vào điệp khúc |  |
| 41,0 | badgepop |  |
| 41,1 | tink kính | ch2hops |
| 41,6 | tink kính | ch2hops |
| 42,0 | tink kính | ch2hops |
| 42,1 | badgepop |  |
| 42,5 | tink kính | ch2hops |
| 43,0 | tink kính | ch2hops |
| 43,9 | cánh bướm vỗ |  |
| 44,5 | giọt rơi |  |
| 45,1 | chữ móc trở lại |  |
| 45,7 | whoosh |  |

## AI Music Generation Prompts

> Task.md mục 8D. Prompt tiếng Anh cho từng đoạn nhạc, sinh từ đúng thông số của cảnh (phong cách, BPM, giọng, nhạc cụ, năng lượng, cách chuyển).
> Chỉ để tham khảo hoặc làm bản nháp ngoài: nhạc trong phim vẫn tổng hợp bằng code (`groove.py`), giọng hát vẫn là giọng nhân vật.

**0,0–4,0 s · Bàn chân The Giant lơ lửng, chạm thử rồi giẫm bẹp cây kem; Miss Loupe bật lên; Flutter sà xuống chỗ kem bẹp: "Can you taste with your feet?" — "Butterflies can!"**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (C). BPM: 120.
Instruments: xylophone, pizzicato strings, plucked bass, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Can you taste with your feet?"; Miss Loupe (cheerful woman, clear) spoken: "Butterflies can!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, C F. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 4.0 s.
```

**4,8–8,7 s · "Let's zoom in!" — kính lớn phóng vào bàn chân Flutter; từng bước dậm, điểm nếm sáng lên: "Tiny taste spots on its feet!"**

```
Genre: Magical Adventure kids' music, adventure quest. Mood: cheerful, medium energy, major key (C). BPM: 108.
Instruments: marimba, celesta, upright bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Let's zoom in!"; Miss Loupe (cheerful woman, clear) spoken: "Tiny taste spots on its feet!".
Melody: lead marimba answers in the gaps between lines; backing follows the vocal melody's chords, F C G7 C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.9 s.
```

**8,7–12,1 s · "Sweet! Time to eat!" — vòi duỗi ra liếm kem; chụp, sticker 1 bay lên ô; kính lớn dần sang đêm**

```
Genre: Bouncy Rhythm kids' music, hopping off-beat groove. Mood: cheerful, high energy, major key (C). BPM: 108.
Instruments: glockenspiel, ukulele, plucked bass, hand claps and tambourine. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Sweet! Time to eat!".
Melody: lead glockenspiel answers in the gaps between lines; backing follows the vocal melody's chords, C G7 C F. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with bump. Length: 3.4 s.
```

**12,1–16,5 s · Đêm: Chirp gáy trong cỏ; Miss Loupe trượt vào: "Where are its ears?" — kính lên đầu: "On its head?" — "Nope!" (dấu X)**

```
Genre: Playful Cartoon kids' music, skipping shuffle. Mood: cheerful, medium energy, major key (C). BPM: 116.
Instruments: vibraphone, pizzicato strings, low pizzicato, wood blocks and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Where are its ears?"; Miss Loupe (cheerful woman, clear) spoken: "On its head?"; Miss Loupe (cheerful woman, clear) spoken: "Nope!".
Melody: lead vibraphone answers in the gaps between lines; backing follows the vocal melody's chords, C Am F G. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 4.4 s.
```

**16,5–17,1 s · Miss Loupe nghĩ, kính trượt xuống chân trước: tích… tắc**

```
Genre: comic stop. Mood: cheerful, low energy, major key (C). BPM: —.
Instruments: block, trombone. Vocal style: instrumental only (no vocals).
Melody: lead block answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.6 s.
```

**17,1–20,1 s · Tai sáng lên, vòng âm hút vào tai: "A cricket's ears are on its front legs!"; Chirp nhấc chân trước "nghe"**

```
Genre: Cute & Sweet kids' music, twinkling music-box. Mood: cheerful, medium energy, major key (C). BPM: 116.
Instruments: flute, harp, plucked bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "A cricket's ears are on its front legs!"; Miss Loupe (cheerful woman, clear) spoken: "Tasting feet and hearing legs!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, F G C Am. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with bump. Length: 2.9 s.
```

**20,1–24,0 s · Điệp khúc lần 1 "Tasting feet and hearing legs!" (đọc vào phách): Chirp nhấc chân "nghe" theo phách; chụp, sticker 2; kính lớn dần sang tổ ong**

```
Genre: Playful Cartoon kids' music, 12/8 jig. Mood: cheerful, high energy, major key (C). BPM: 126.
Instruments: xylophone, accordion, plucked bass, bodhrán. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Tasting feet and hearing legs!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, C,G7 C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 3.9 s.
```

**24,0–26,2 s · Tổ ong: Waggle há miệng mà chỉ ra ba chấm: "Honeybees can't talk,"**

```
Genre: Funny Comedy kids' music, stride piano. Mood: cheerful, medium energy, major key (C). BPM: 112.
Instruments: kazoo, pizzicato strings, tuba, two-tone wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Honeybees can't talk,".
Melody: lead kazoo answers in the gaps between lines; backing follows the vocal melody's chords, F C Bb C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a sparkle swell. Length: 2.2 s.
```

**26,2–28,4 s · "so they dance!" — Waggle nhảy điệu lắc, kính của Miss Loupe bám theo con ong**

```
Genre: Playful Cartoon kids' music, 12/8 jig. Mood: cheerful, high energy, major key (C). BPM: 112.
Instruments: flute, accordion, buzzy bass, bodhrán. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "so they dance!".
Melody: lead flute answers in the gaps between lines; backing follows the vocal melody's chords, C Bb C F. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a riser with reverse cymbal. Length: 2.2 s.
```

**28,4–32,5 s · Kéo xa từ tổ ra cả khu vườn: đường bay lệch 12° theo mặt trời, đàn ong bay, bông hoa đích nở; Rollo lăn qua: "The dance shows the way!"**

```
Genre: Epic Cartoon kids' music, 12/8 jig. Mood: cheerful, high energy, major key (C). BPM: 132.
Instruments: toy horn, pizzicato strings, bells, plucked bass, timpani and snare. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "The dance shows the way!".
Melody: lead toy horn answers in the gaps between lines; backing follows the vocal melody's chords, C F G C. Voice stays on top: music ducks under every word.
Energy changes: builds; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 4.1 s.
```

**32,5–33,5 s · Kính của Miss Loupe chụp bông hoa, máy xuyên mặt kính, sticker 3 dán vào sổ**

```
Genre: comic stop. Mood: cheerful, medium energy, major key (C). BPM: —.
Instruments: harp, marimba. Vocal style: instrumental only (no vocals).
Melody: lead harp answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hold a thin vibraphone shimmer, then resume. Length: 0.9 s.
```

**33,5–36,3 s · Đủ ba sticker; Albie đếm chân con ong: "Six legs? In you go!", đớp một Waggle tí hon**

```
Genre: Happy Kids kids' music, 12/8 jig. Mood: cheerful, medium energy, major key (C). BPM: 120.
Instruments: accordion, marimba, plucked bass, bodhrán. Vocal style: Albie (warm low man) spoken: "Six legs? In you go!".
Melody: lead accordion answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a drum fill. Length: 2.8 s.
```

**36,3–40,6 s · Lật trang về cây kem; Flutter đậu lên mặt kính, dậm chân nếm thử: "Hey... is it tasting me?"; vòi liếm kính "slurp"**

```
Genre: Funny Comedy kids' music, polka. Mood: cheerful, medium energy, major key (C). BPM: 124.
Instruments: muted trumpet, pizzicato strings, tuba, hand claps, shaker and wood blocks. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Hey... is it tasting me?"; Miss Loupe (cheerful woman, clear) spoken: "Tasting feet and hearing legs!".
Melody: lead muted trumpet answers in the gaps between lines; backing follows the vocal melody's chords, F G7 C C. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with pickup notes of the next instrument. Length: 4.3 s.
```

**40,6–43,7 s · Điệp khúc lần 2: Flutter nhảy theo phách trên mặt kính, sticker bàn chân và tai bật lên theo lời; "Tasting feet and hearing legs!"**

```
Genre: Playful Cartoon kids' music, 12/8 jig. Mood: cheerful, high energy, major key (C). BPM: 126.
Instruments: xylophone, accordion, plucked bass, bodhrán. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Tasting feet and hearing legs!".
Melody: lead xylophone answers in the gaps between lines; backing follows the vocal melody's chords, C,G7 C. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a descending run. Length: 3.1 s.
```

**43,7–45,5 s · "Can YOUR feet taste ice cream?" (trẻ đáp "No!"); Flutter bay về chỗ cũ, bàn chân The Giant hạ xuống, chữ móc trở lại**

```
Genre: Happy Kids kids' music, sunny ukulele pop. Mood: cheerful, medium energy, major key (C). BPM: 126.
Instruments: celesta, harp, plucked bass, triangle and shaker. Vocal style: Miss Loupe (cheerful woman, clear) spoken: "Can YOUR feet taste ice cream?".
Melody: lead celesta answers in the gaps between lines; backing follows the vocal melody's chords, C C,G7. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: hand over to the next scene with a hand-written stinger. Length: 1.9 s.
```

**45,5–46,0 s · Bàn chân lơ lửng trên cây kem mới, Flutter lơ lửng bên trái (đúng khung đầu)**

```
Genre: Happy Kids kids' music, bouncy two-step. Mood: cheerful, medium energy, major key (C). BPM: 120.
Instruments: xylophone, pizzicato strings, plucked bass, hand claps, shaker and wood blocks. Vocal style: instrumental only (no vocals).
Melody: lead xylophone answers in the gaps between lines. Voice stays on top: music ducks under every word.
Energy changes: steady; accent the first beat. Ending: end on the tonic chord so the loop returns to the first frame. Length: 0.5 s.
```

## Final Audio Checklist

> Task.md mục 8F: điền tay khi nghe lại cả phim.

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ (điệp khúc, motif) không? · [ ] Giọng hát có rõ không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## Chống trùng lặp giữa các tập

So với 15 Short khác (002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016), từ `music-plan.json` của từng tập.

- **Điệu riêng của tập:** jig 12/8, chiếm 35 % thời lượng.
- **Công thức trùng với Short khác:** không có.
- **Cặp điệu + nhạc cụ hát chính đã có ở Short khác:** pop nảy + xylophone (009); ukulele nắng + celesta (013).
- **Vui nhộn:** hồi hộp + khựng 0 %, cảnh nền giọng thứ 0 % thời lượng (mỗi mục ≤ 20 %).

## Thiết kế âm thanh theo cảnh (4 lớp)

> Task.md 18/11/2026 mục 5: mỗi cảnh 4 lớp Voice · Background Music · Sound Effects · Ambient. Sinh từ `out/scenes.json` (mức năng lượng và lớp nền khai báo ở `SCENES` trong `mix.py`), cảm xúc của câu (`emo` trong `timeline.js`) và `events.json`.

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–4,0 s · hook | mạnh | L01 loupe · curious · half-sing<br>L02 loupe · excited · half-sing | móc · cây kem bị giẫm | boop, drop, flutter, land, plip, slots, splat, stomp, swipe, tink, titlepop, windup, wobble, wordpop, zip | bãi cỏ: gió nhẹ, chim líu lo |
| 4,0–4,8 s · title | mạnh | — | logo · nhạc hiệu 0,8 s | logo, logopop, stingout, zoom | bãi cỏ: gió nhẹ, chim líu lo |
| 4,8–8,7 s · taste | thường | L05 loupe · excited · half-sing<br>L06 loupe · surprised · sing-talk | bí mật 1 · điểm nếm ở bàn chân | punch, sparkle, taste | bãi cỏ: gió nhẹ, chim líu lo |
| 8,7–12,1 s · sweet | mạnh | L07 loupe · excited · half-sing | SWEET! · vòi liếm kem | nightfall, slotstamp, slurp, snap, swipe, textpop, uncurl | bãi cỏ: gió nhẹ, chim líu lo |
| 12,1–16,5 s · night | thường | L09 loupe · curious · half-sing<br>L10 loupe · curious · half-sing<br>L11 loupe · playful · sing-talk | bí mật 2 · tai ở đâu? | buzzer, swipe, swish, textpop | vườn đêm: gió nhẹ, dế xa |
| 16,5–17,1 s · think | êm | — | khựng · tích… tắc | block, punchin, swish | vườn đêm: gió nhẹ, dế xa |
| 17,1–20,1 s · ear | thường | L12 loupe · surprised · sing-talk | tai ở chân trước! | reveal, slide, textpop | vườn đêm: gió nhẹ, dế xa |
| 20,1–24,0 s · chorus1 | mạnh | L08 loupe · happy · sing | điệp khúc 1 · Chirp nhấc chân | buzzin, chorus, earpulse, slotstamp, snap, swipe | vườn đêm: gió nhẹ, dế xa |
| 24,0–26,2 s · hive | êm | L13 loupe · calm · sing-talk | bí mật 3 · ong không nói được | blip, pop | trong tổ ong: rì rầm ấm qua vách |
| 26,2–28,4 s · dance | mạnh | L14 loupe · excited · half-sing | ong nhảy · jig | stamp, textpop, waggle | trong tổ ong: rì rầm ấm qua vách |
| 28,4–32,6 s · map | cao trào | L15 loupe · proud · sing-talk | bản đồ điệu nhảy · cao trào<br>chụp → sổ | bloom, buzzby, pullback, roll, snap, swipe, textpop | bãi cỏ: gió nhẹ, chim líu lo |
| 32,6–36,8 s · album | thường | L16 albie · proud · speak | chụp → sổ<br>sổ · jig<br>gag · Flutter nếm... Miss Loupe | buzzshort, count, ding, flip, gulp, page, pops, slotstamp, stamp, swipe, zoomin, zoomout | trang sổ / bản đồ: phòng yên tĩnh, giấy sột soạt |
| 36,8–40,6 s · gag | thường | L18 loupe · playful · speak | gag · Flutter nếm... Miss Loupe | chorus, flutter, slurp, tap, tink | bãi cỏ: gió nhẹ, chim líu lo |
| 40,6–43,7 s · chorus2 | mạnh | L19 loupe · happy · sing | điệp khúc 2 | badgepop, tink | bãi cỏ: gió nhẹ, chim líu lo |
| 43,7–46,0 s · cta | thường | L20 loupe · happy · half-sing | câu hỏi kết · bàn chân trở lại<br>nối vòng lặp | drop, flutter, recall, swish | bãi cỏ: gió nhẹ, chim líu lo |

## Đồng bộ hình – tiếng

`_shared/tools/av_sync.py` đo trên video: 17 điểm chuyển động mạnh, 100 % có tiếng động hoặc lời trong ± 0.2 s.

Các ngưỡng và kết quả kiểm: `python _shared/qa.py films/short-001` (nhóm "4 Âm thanh", "Sound Design Plan" và "10 Âm thanh theo cảnh").
