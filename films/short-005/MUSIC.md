# SHORT-005 · Soundtrack Timeline

> **Cập nhật 23/11/2026 (chuẩn 11/2026b, dựng lại theo SHORT-016):** nhạc nay theo bài hát của tập "Tap-Tap Waltz" (La trưởng, `SONG` trong `timeline.js`), lớp nhịp `Groove(..., song=, accomp=True)`, điệp khúc "Same smell? Same home!" ×2 do vibraphone chơi giai điệu, mọi cảnh giọng trưởng ≥ 108 BPM (bỏ cảnh rình rập Pha♯ thứ và cảnh lắng "hush"), âm thanh theo cảnh 4 lớp. Bảng hiện hành sinh tự động ở [`SOUND-PLAN.md`](SOUND-PLAN.md); hướng nhạc ở [`TREATMENT.md`](TREATMENT.md) mục A. Các bảng dưới đây là của các lượt trước, giữ lại để so sánh.

> **Lượt trước (bản 24 s):** lượt Sound Design Plan (11/2026), ngay bên dưới; bảng đầy đủ ở [`SOUND-PLAN.md`](SOUND-PLAN.md). Lượt nhạc nền sinh động (11/2026, [mục cuối](#lượt-nhạc-nền-sinh-động-112026--bản-trước-sound-design-plan)) và các bảng cũ hơn giữ lại để so sánh; các điểm nhấn viết tay vẫn dùng.

## Lượt Sound Design Plan (11/2026) · bản hiện hành

Nhạc của tập được dựng lại theo Sound Design Plan ([`QUALITY.md`](../../_shared/QUALITY.md) §4, các mục *(SDP)*): mỗi cảnh một phong cách nhạc, một BPM, một nhạc cụ hát chính, một cách chuyển cảnh. **Bảng đầy đủ 7 cột, lý do chọn nhạc từng cảnh và các chỗ chuyển cảnh: [`SOUND-PLAN.md`](SOUND-PLAN.md)** (sinh từ `mix.py` bằng `_shared/tools/soundplan.py`).

- **Phong cách nhạc (6):** Cute & Sweet ×3, Suspense & Surprise ×2, Bouncy Rhythm ×1, Magical Adventure ×1, Happy Kids ×1, Funny Comedy ×1.
- **BPM (7 mức):** 96, 100, 108, 116, 120, 126, 132. Trước lượt này cả tập chạy 120 BPM. Giữ 120 BPM ở: chạm râu · valse, cười · về khung đầu (hình nhún theo phách, nốt viết tay theo lưới phim, hoặc nối vòng lặp).
- **Nhạc cụ hát chính (7):** celesta, xylophone, sáo, vibraphone, bassoon, piano đồ chơi, glockenspiel. Hai cảnh kề nhau không cùng nhạc cụ.
- **Nhạc cụ và bộ gõ mới của lượt này:** accordion, bassoon, bongo, mõ hai cao độ, piano, piano đồ chơi, triangle, vỗ tay + lục lạc.
- **Giữ nguyên:** màu nhạc và giọng của tập, mô-típ bí mật, nhạc hiệu, các điểm nhấn viết tay, cường độ theo cảnh (`LEVEL`), tiếng động và giọng.

Các bảng cảnh nhạc bên dưới là của các lượt trước, giữ lại để so sánh.

## Màu nhạc của tập: "Tap-Tap Waltz"

Tập này là một cái chào, nên nhạc là một điệu valse (nhịp ba, "um-pa-pa"), như một điệu nhảy chào nhau. Đây là lần đầu kênh dùng nhịp ba. Hai cú chạm râu "tách, tách" rơi đúng hai phách "pa-pa", nên tiếng chào của kiến cũng là một phần của điệu nhạc.

| | SHORT-002 | SHORT-003 | SHORT-004 | SHORT-005 |
|---|---|---|---|---|
| Giọng | Sol | Rê thứ → Fa | Fa | **La trưởng**; Pha♯ thứ khi chú kiến lạ tới |
| Điệu | Calypso | Swing | Diễu hành | **Valse 3/4** (ô nhịp 1,5 s) |
| Nhạc cụ đặc trưng | Steel pan, phách gỗ | Rhodes, vibraphone, contrabass | Tuba, snare, banjo | **Hộp nhạc (celesta), pizzicato "um", đàn hạc "pa-pa", kèn dăm như phong cầm** |
| Bộ gõ đặc biệt | — | Tiếng gáy | Bước chân | **Tiếng chạm râu "tách"** trên phách pa-pa |

Nhận diện của kênh vẫn giữ:
- **Mô-típ bí mật** đô–mi–sol, ở đây là La–Đô♯–Mi trên hộp nhạc, đúng lúc "cùng mùi".
- **Marimba** chạy lên khi kính nở sang sổ.
- Bảng tiếng động chung.

Không thêm nhạc cụ mới vào `band.py`: tập này phối lại `pizz`, `harp`, `celesta`, `reed`, `claves`, `tuba`, `marimba`, `xylo` theo nhịp ba (hàm `waltz()` trong `mix.py`).

## Timeline

| Thời gian | Cảnh | Phong cách | Nhạc | SFX đi kèm | Chuyển nhạc |
|---|---|---|---|---|---|
| 0,0 | Hai đầu râu sắp chạm (nối từ cuối phim) | Hook, có nhịp từ giây 0 | Hợp âm La: pizzicato "um", bass gảy, nốt hộp nhạc | chữ bật | Nối vòng lặp |
| 0,5 · 1,0 | Chạm râu "tách, tách" | Funny, đồng bộ hành động | Valse La · Mi7; "pa-pa" đàn hạc rất nhỏ dưới câu hỏi | tách ×2 (đúng phách pa-pa), hít hít | |
| 2,3 | Crumb quay ra phía người xem | Funny | Hộp nhạc "ta-da" ba nốt (giữa hai câu) | swish nhỏ | |
| 3,0–5,5 | Miss Loupe vào, "Let's zoom in!" | Exploration | Valse Rê; đàn hạc vuốt lên khi cô vào; riser vào cú phóng | swipe, zoom | Riser |
| 5,5–8,3 | Trong kính: mây mùi, chạm râu | "Kính ngửi", mơ màng | Pad La trưởng mỏng; valse thưa La · Rê | phù (mây mùi hiện), tách ×2, làn mùi | |
| 8,35 | Đầu râu sáng bạc hà: cùng mùi | Scientific reveal | **Mô-típ bí mật La–Đô♯–Mi** trên hộp nhạc, pad La | ding-dong (chuông cửa) | |
| 8,9–11,3 | "Same smell? Same home!", dụi đầu | Ấm, nhịp "ồ" | Valse La nhẹ; kèn dăm giữ Đô♯–Mi như phong cầm (sau lời); hộp nhạc "aww" ba nốt đi xuống | tim nhỏ | |
| 10,8–13,4 | Chú kiến lạ tới, "Hey, who's that?", chạm râu | Tò mò, rón rén | Pizzicato rón rén; valse Pha♯ thứ · Si thứ | bước chân, swish, tách ×2, làn mùi cam | Sang giọng thứ |
| 13,4–14,0 | Đầu râu lóe cam, dấu X, "Nope!" | Funny, stop-time | **Nhạc khựng**; tuba "bwomp" ở 13,42; kèn dăm "wah-wah" sau chữ "Nope!" | bonk | Ngắt nhạc |
| 14,05–15,3 | Chú kiến lạ nhún vai, đi về | Funny | Pizzicato "thôi vậy" hai nốt, rồi chạy xuống theo bước chân; marimba chạy lên khi kính nở | blip ×2, bước chân, lensiris | |
| 15,3–18,6 | Sổ: sticker, Albie, Crumb ló vào | Ấm, nhẹ | Valse La · Rê · Mi7 **không bè trầm** dưới giọng trầm của Albie; hộp nhạc ở sticker; xylophone khi Crumb ló vào | trang sổ, dán | |
| 18,6–19,1 | Lật trang sang cành cây | Transition | Đàn hạc vuốt lên | giấy lật | |
| 19,1–20,4 | Crumb lon ton tới, "Hello, lens!" | Funny tiptoe | Valse La nhẹ | bước chân | |
| 20,5 · 21,0 | Râu chạm mặt kính: "squeak, squeak!" | Funny, stop-time | **Nhạc khựng** cho hai tiếng squeak | squeak ×2, boing (râu xoăn) | Ngắt nhạc |
| 21,5–22,8 | Râu xoăn tít, hít hít, "You don't smell like home!" | Funny | Pizzicato "hả?"; valse Si thứ thưa, không "pa-pa" | khịt | |
| 22,9–24,0 | Miss Loupe cười, nhảy khỏi cành; mây mùi mở về khung đầu | Loop, vui | Valse đầy (Mi7) có phách gỗ và hộp nhạc; xylophone láy theo tiếng cười; nốt Mi dẫn về La ở 0,0 | tiếng cười (xylophone), swish, mây mùi phồng | Vòng lặp liền |

## Cường độ theo cảnh

| Mở | Miss Loupe vào | Trong kính | Cùng mùi | "Ồ" | Chú kiến lạ | Kính nở | Sổ | Lật trang | Gag | Kết |
|---|---|---|---|---|---|---|---|---|---|---|
| 0,8 | 0,9 | 0,75 | 0,85 | 0,8 | 0,85 | 0,9 | 0,75 | 0,9 | 0,8 | 0,95 |

## Kiểm tra bản cuối

- **Âm lượng:** −14,0 LUFS, đỉnh thật −2,2 dBTP, 24,0 s. `toon.master(mix, 11.6)` chừa đỉnh cho bộ mã AAC (bài học của SHORT-004).
- **Mép file:** fade-in 20 ms (phim vòng lặp, như SHORT-002).
- **Giọng so với nhạc + tiếng động** (dải 300–4000 Hz, trung vị theo câu): thấp nhất 13,3 dB ("Their antennae are like noses!"), các câu khác 15–35 dB.
- **Phổ:** phần trên 6 kHz chiếm 2,5% năng lượng.
- **`_shared/qa.py`:** 24/24 đạt.

## Lượt nhạc nền sinh động (11/2026) · bản trước Sound Design Plan

Theo `Task.md`: *"Cần thêm nhiều nhạc nền sinh động, trong 1 short nhạc nền đang không có sự thay đổi."* Hình, lời, tiếng động và các điểm nhấn nhạc viết tay (mô-típ bí mật, stinger, khựng, nhạc hiệu, nối vòng lặp) giữ nguyên. Lớp đệm đứng yên được thay bằng **lớp nhịp theo cảnh** ([`_shared/audio/groove.py`](../../_shared/audio/groove.py)):
- **Mỗi cảnh một điệu.** Mỗi cảnh có điệu, vòng hoà âm, bộ nhạc cụ, bộ trống và mức năng lượng riêng. Hai cảnh kề nhau khác nhau ở ít nhất hai trong năm thứ đó.
- **Dưới lời nhạc vẫn chạy.** Dưới lời còn bass, kick, hat/shaker và tiếng đệm ngắn ở dải cao. Dưới giọng trầm của Albie thì bỏ bass.
- **Nhạc đáp lời.** Khoảng không lời giữa hai câu có một câu đáp ngắn của nhạc cụ hát chính.
- **Đổi cảnh có dấu.** Trước cảnh mạnh hơn có trống dồn, trước cảnh nhẹ hơn có chuỗi nốt đi xuống. Phách đầu cảnh mới có kick và chũm chọe mềm.

**Bản trước:** v2 (`out/short-005-v2.mp4`, `out/mix-v2.py`, `out/MUSIC-v2.md`, `out/stem_mus-v2.wav`).

**Vì sao nghe như không đổi.** Valse 3/4 suốt 24 s với một bộ nhạc cụ: pizzicato "um", đàn hạc "pa-pa", hộp nhạc. Dưới lời chỉ còn đàn hạc rất nhỏ. Trong kính là pad ngân dài.

**Bản mới.** Mười cảnh nhạc, năm điệu. Valse vẫn là màu chính, mỗi lần một bộ nhạc cụ:
- **Đầu phim:** valse chạm râu (đàn hạc, phách gỗ), valse đầy khi Miss Loupe vào (ukulele, xylophone).
- **Trong kính:** hộp nhạc rải mơ màng, valse phong cầm (kèn dăm) khi cùng mùi.
- **Chú kiến lạ:** rón rén Pha♯ thứ.
- **Sổ:** valse marimba.
- **Gag:** polka lon ton khi Crumb tới cành, lắng lại cho tiếng "squeak", valse đầy dẫn về khung đầu.

Câu hỏi kết "How do YOU say hi?" phải rõ. Cảnh cuối chỉ giữ "pa-pa" trên phách gỗ, và `LEVEL` dưới câu hỏi hạ còn 0,72–0,75. Nhạc dâng lại sau câu hỏi để dẫn về khung đầu.

### Bảng cảnh nhạc

Sinh từ `out/music.json`. Cột *Nguồn*: "lớp nhịp" là phần `groove.py` dựng; "viết tay" là đoạn có sẵn trong `mix.py` (điểm nhấn, tổ khúc, nhạc hiệu). Các điểm nhấn viết tay ở bảng Timeline phía trên vẫn nằm trên lớp nhịp.

| Thời gian | Cảnh nhạc | Điệu | Hoà âm | Nhạc cụ | Trống | Năng lượng | Nguồn |
|---|---|---|---|---|---|---|---|
| 0–3 | chạm râu · valse | valse "um-pa-pa" | A · E7 | pizzicato trầm, đàn hạc, hộp nhạc | kick, phách gỗ | vừa | lớp nhịp |
| 3–5,55 | Miss Loupe vào · valse đầy | valse "um-pa-pa" | D · E7 | bass gảy, ukulele, xylophone | kick, phách gỗ | đầy | lớp nhịp |
| 5,55–8,35 | kính ngửi · mơ màng | valse rải hộp nhạc | A · A · D | pizzicato trầm, hộp nhạc, sáo | — | nhẹ | lớp nhịp |
| 8,35–10,8 | cùng mùi · phong cầm | valse "um-pa-pa" | A · A · D | pizzicato trầm, kèn dăm, hộp nhạc | kick, chổi trống | vừa | lớp nhịp |
| 10,8–13,4 | chú kiến lạ · rón rén | rón rén | F♯m · Bm | pizzicato trầm, pizzicato, kèn dăm | mõ gỗ, shaker | nhẹ | lớp nhịp |
| 13,4–15,55 | khác mùi · khựng | khựng / điểm nhấn viết tay | — | — | — | — | viết tay |
| 15,55–18,6 | sổ · valse marimba | valse "um-pa-pa" | A · D · E7 | pizzicato trầm, marimba, xylophone | kick, chổi trống | vừa | lớp nhịp |
| 18,6–20,5 | lật trang · polka lon ton | polka | A · E7 | pizzicato trầm, pizzicato, xylophone | kick, clap | vừa | lớp nhịp |
| 20,5–22,85 | squeak · lắng | lắng lại | Bm · E7 | hộp nhạc | — | nhẹ | lớp nhịp |
| 22,85–24 | cười · về khung đầu | valse "um-pa-pa" | E7 | pizzicato trầm, đàn hạc, hộp nhạc | kick, phách gỗ | đầy | lớp nhịp |

### Số đo trước / sau

| | Bản trước | Bản mới |
|---|---|---|
| Số điệu trong phim | 1 (valse) | 5, 10 cảnh nhạc |
| Đoạn dài nhất cùng một kiểu | ≈ 13 s (valse 0–13,4 s; cả phim một điệu) | 3,1 s |
| Nốt nhạc mỗi giây (trung vị) dưới lời / khoảng trống | 5 / 10 | 9 / 12 |
| Câu đáp giữa các câu thoại | — | 9 (5 tự động, 4 viết tay) |
| Lời rõ hơn nhạc + tiếng động, câu thấp nhất | 11,7 dB (câu hỏi kết) | 12,0 dB (câu hỏi kết) |

Nốt mỗi giây được đếm từ các lệnh đặt nốt của `mix.py`; một hợp âm tính mỗi nốt một lần. Độ rõ lời đo theo `qa.py` (dải 300–4000 Hz, trung vị theo câu), trên cùng một stem giọng và tiếng động.

**`_shared/qa.py`: 34/34 đạt**, không còn cảnh báo. Độ to −14,0 LUFS, đỉnh thật −2,1 dBTP.
