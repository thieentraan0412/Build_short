# SHORT-009 · Soundtrack Timeline

> **Cập nhật 26/11/2026 (dựng lại theo chuẩn 11/2026b, như SHORT-016):** phần dưới đây mô tả bản 24 s. "Sunset Counting Song" giờ là một bài hát "Sunset Counting Ska" (Rê trưởng, 7 phần 112–128 BPM): 7/11 câu đọc vào phách (72 % số từ), điệp khúc "Count the wings to find the fly!" ×2 (trumpet chơi giai điệu leo từng bậc như đếm), chủ đề của tập là giai điệu điệp khúc (kazoo của Fizz nhại lại ở gag); không còn cảnh đếm ska 104 BPM, khoảng khựng hồi hộp trước "Nope!" và gag rình rập Si thứ 100 BPM: mọi cảnh giọng trưởng ≥ 108 BPM; cao trào là điệp khúc 1 (ska 128); gag là đi bộ hài 116 BPM; thêm cảnh nhạc "điệp khúc 2" và lớp nền / năng lượng theo cảnh. Ska chiếm khoảng 44 % thời lượng. Phim dài 25 s. Bảng hiện hành: [`SOUND-PLAN.md`](SOUND-PLAN.md) (sinh từ `out/music.json`, `events.json`, `out/scenes.json`), [`TREATMENT.md`](TREATMENT.md) mục 7, 8, A và H.

## Lượt chống trùng giữa các tập (11/2026, lượt 2) · bản hiện hành

Điệu riêng của tập: **ska** (đếm theo phách lẻ), chiếm 23 % thời lượng.

- **"Me! I'm a firefly!":** ragtime + trumpet bịt (trùng SHORT-004) → ska 112 BPM, piano chặn, trumpet bịt "wah".
- **Đếm cánh ruồi:** ukulele nắng → ska chậm 104 BPM, ukulele chặn "chk – chk"; nốt marimba đếm viết tay giữ nguyên.
- **Tấm cánh của Blink:** celesta hát (trùng SHORT-008) → đàn hạc hát, celesta rải.
- **"So I'm a beetle!":** cao trào anh hùng + trumpet → ska 132 BPM, kèn đồ chơi chặn, trumpet hát.
- **Sổ:** piano đồ chơi → accordion đáp.
- **Gag:** rình rập + bassoon (trùng công thức với SHORT-002) → kazoo của Fizz bắt chước.

Kết quả: không cảnh nào trùng công thức (điệu + nhạc cụ hát chính + đệm + bộ gõ) với một Short khác. Số liệu ở mục "Chống trùng lặp giữa các tập" của [SOUND-PLAN.md](SOUND-PLAN.md); lý do và đề xuất cho cả kênh: [`PHAN-TICH-SHORTS/NHAC-NEN-KENH.md`](../../PHAN-TICH-SHORTS/NHAC-NEN-KENH.md). Hình không đổi: mp4 giữ nguyên luồng hình đã giao, chỉ thay tiếng. Các mục bên dưới mô tả các lượt trước; chỗ nào khác mục này thì theo mục này.

## Màu nhạc của tập: "Sunset Counting Song"

Tập này là một trò **đếm cánh** lúc hoàng hôn, nên nhạc là một bài đếm số:
- **Giọng Rê trưởng**, lần đầu kênh dùng làm giọng chính. Gag ở **Si thứ** (giọng thứ cùng hoá biểu) cho cú "xì" buồn cười; hợp âm La ở cuối dẫn về Rê của khung đầu nên vòng lặp liền.
- **Mỗi số đếm là một nốt marimba cao dần**: cánh ruồi "1, 2" là Rê–Mi; tấm cánh và cánh mỏng của Blink "1, 2, 3, 4" đi tiếp Fa♯–La–Si–Rê. Bốn nốt của Blink nối tiếp và cao hơn hai nốt của ruồi, nên "4 nhiều hơn 2" nghe ra được. Các nốt ở dải cao (trên 1 kHz), nằm trên dải giọng.
- **Fizz có kazoo "vè vè"** (nhạc cụ hoạt hình), Blink có glockenspiel; cú vỡ lẽ "So I'm a beetle!" là kèn trumpet ba nốt đi lên.
- Dựng theo **Sound Design Plan** (`Groove(..., plan=True)`): 11 cảnh nhạc, mỗi cảnh một phong cách, một BPM (100–132), một nhạc cụ hát chính. Bảng đầy đủ 7 cột, lý do từng cảnh và các chỗ chuyển: **[SOUND-PLAN.md](SOUND-PLAN.md)**.

| | 007 | 008 | **009** |
|---|---|---|---|
| Giọng | Si giáng trưởng | La giáng trưởng | **Rê trưởng (gag Si thứ)** |
| Điểm riêng | Mật mã ánh sáng là câu nhạc | Mỗi cú pha trộn là một nốt glockenspiel | **Mỗi số đếm là một nốt marimba cao dần** |
| Nhạc cụ của nhân vật | Glockenspiel = ánh sáng | Bassoon = cái lạnh | **Kazoo = Fizz** |

## Điểm nhấn viết tay (`mix.py`)

| Giây | Điểm nhấn |
|---|---|
| 0,0 | Hợp âm Rê (bass gảy + ukulele) đúng khung 0; nối với nốt La ở 23,75 s (vòng lặp) |
| 1,7 | Kazoo "vè vè" của Fizz trong khoảng trống sau câu hỏi |
| 4,41 | Trombone "wah-wah" đi xuống khi Blink xìu (ngay sau "Nope!") |
| 5,75 · 6,45 | Kính bật về phía máy: đàn hạc vuốt lên; Fizz xoè cánh: glockenspiel rung |
| 7,0 · 7,35 | Đếm cánh ruồi "1, 2": marimba Rê, Mi |
| 9,75–10,9 | Đếm cánh Blink "1–4": marimba Fa♯, La, Si, Rê; cánh mỏng mở: đàn hạc vuốt lên |
| 11,6 | Trumpet Rê–Fa♯–La đi lên ngay trước "So I'm a beetle!" |
| 13,4 | "Chụp": marimba chạy lên; đàn hạc vuốt qua mặt kính; sticker: đàn hạc rải + hộp nhạc |
| 16,85 | Blink lao vào trang: xylophone trượt xuống |
| 18,25 | Fizz nhấc cánh: kazoo vút lên |
| 19,1 | "Xì": còi trượt xuống + tuba "bwomp" |
| 23,0 | Chữ móc trở lại: hợp âm Rê nhỏ |

## Cường độ theo cảnh (`LEVEL`)

Dâng ở "Nope!", cú bật kính, cú tấm cánh bật, ngay sau câu giải thích, cú "chụp", cú Blink lao vào trang và cú "xì". Hạ ở chỗ khựng trước "Nope!" (0,5), dưới lời giải thích trong kính, dưới "Nice try, Fizz!" và dưới câu hỏi kết. Nhạc còn nhường giọng bằng `toon.duck` (dải chữ −15 dB).
