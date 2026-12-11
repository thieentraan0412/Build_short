# SHORT-002 · Soundtrack Timeline

> **Cập nhật 23/11/2026 (dựng lại theo chuẩn 11/2026b, như SHORT-016):** phần dưới đây mô tả bản 22 s. "Calypso Picnic" giờ là một bài hát (Sol trưởng, 5 phần 108–128 BPM): 6/9 câu đọc vào phách, điệp khúc "Sweet on the feet? Out comes the straw!" ×2 (sáo chơi giai điệu), chủ đề của tập là giai điệu điệp khúc; không còn cảnh "rình rập" (`sneak`) và cảnh khựng hồi hộp, mọi cảnh giọng trưởng ≥ 108 BPM; thêm cảnh nhạc "điệp khúc 2" và lớp nền / năng lượng theo cảnh. Phim dài 25 s. Bảng hiện hành: [`SOUND-PLAN.md`](SOUND-PLAN.md) (sinh từ `out/music.json`, `events.json`, `out/scenes.json`), [`TREATMENT.md`](TREATMENT.md) mục 7, 8, A và H.

> **Bản hiện hành:** lượt Sound Design Plan (11/2026), ngay bên dưới; bảng đầy đủ ở [`SOUND-PLAN.md`](SOUND-PLAN.md). Lượt nhạc nền sinh động (11/2026, [mục cuối](#lượt-nhạc-nền-sinh-động-112026--bản-trước-sound-design-plan)) và các bảng cũ hơn giữ lại để so sánh; các điểm nhấn viết tay vẫn dùng.

Lượt nhạc nền theo `Task.md` (*Điều chỉnh nhạc nền sinh động*). Hình, lời, thời lượng 22,0 s, tiếng động và vòng lặp giữ nguyên. Chỉ phần nhạc trong [mix.py](mix.py) được viết lại.
Bản trước: `out/short-002-v3.mp4`, `out/mix-v3.py`.

## Lượt Sound Design Plan (11/2026) · bản hiện hành

Nhạc của tập được dựng lại theo Sound Design Plan ([`QUALITY.md`](../../_shared/QUALITY.md) §4, các mục *(SDP)*): mỗi cảnh một phong cách nhạc, một BPM, một nhạc cụ hát chính, một cách chuyển cảnh. **Bảng đầy đủ 7 cột, lý do chọn nhạc từng cảnh và các chỗ chuyển cảnh: [`SOUND-PLAN.md`](SOUND-PLAN.md)** (sinh từ `mix.py` bằng `_shared/tools/soundplan.py`).

- **Phong cách nhạc (6):** Happy Kids ×3, Bouncy Rhythm ×2, Playful Cartoon ×1, Magical Adventure ×1, Cute & Sweet ×1, Funny Comedy ×1.
- **BPM (7 mức):** 104, 108, 116, 120, 126, 128, 132. Trước lượt này cả tập chạy 120 BPM. Giữ 120 BPM ở: dậm chân · calypso, câu hỏi · về khung đầu (hình nhún theo phách, nốt viết tay theo lưới phim, hoặc nối vòng lặp).
- **Nhạc cụ hát chính (8):** xylophone, piano (cao), celesta, sáo, vibraphone, piano đồ chơi, bassoon, marimba. Hai cảnh kề nhau không cùng nhạc cụ.
- **Nhạc cụ và bộ gõ mới của lượt này:** bassoon, bongo, mõ hai cao độ, piano (cao), piano đồ chơi, triangle, vỗ tay + lục lạc.
- **Giữ nguyên:** màu nhạc và giọng của tập, mô-típ bí mật, nhạc hiệu, các điểm nhấn viết tay, cường độ theo cảnh (`LEVEL`), tiếng động và giọng.

Các bảng cảnh nhạc bên dưới là của các lượt trước, giữ lại để so sánh.

## Màu nhạc của tập: "Calypso picnic"

SHORT-001 là tổ khúc nhiều giọng (C, F, La thứ, F swing). Bản B này chọn một màu khác hẳn để hai tập trong tuần không nghe như một khuôn:

| | SHORT-001 | SHORT-002 |
|---|---|---|
| Giọng chủ | C, đổi giọng theo từng bí mật | **G**, một giọng xuyên suốt vì chỉ có một bí mật |
| Điệu | Rón rén, polka, lơi 3+3+2, swing, chạy móc đơn | **Calypso**: bass tresillo 3+3+2, đệm phách lệch, son clave 3-2 |
| Nhạc cụ đặc trưng | Pizzicato, sáo, celesta, tuba, kèn | **Trống thép (steel pan)**, phách gỗ, xylophone, sáo |
| Mô-típ bí mật | C–E–G, F–A–C… | **G–B–D** trên celesta khi điểm nếm sáng |

Nhận diện của kênh vẫn giữ: marimba (chuỗi chạy lên khi kính nở) và ukulele (dưới câu của Albie) là nhạc cụ của ban nhạc kênh; mô-típ đô–mi–sol xuất hiện ở khoảnh khắc phát hiện; bảng tiếng động giống SHORT-001.

## Timeline

| Thời gian | Cảnh | Phong cách | Nhạc | SFX đi kèm | Chuyển nhạc |
|---|---|---|---|---|---|
| 0,0 | Flutter dang cánh lao xuống, mắt to phấn khích (nối từ cuối phim); chữ móc bật ra | Hook | Nốt D: bass, steel pan, phím glock, kick nhẹ (hợp âm át, chờ giải) | chữ bật (bong bóng + glock), cánh, còi rơi | Nối vòng lặp |
| 0,5 | Dậm lên miếng dưa | Cartoon impact | Hợp âm G trên steel pan, bass G, kick, xylophone, chũm chọe mỏng | bẹp, nước bắn | Giải về G |
| 0,6–2,45 | Máy đẩy cận, vòi bật ra, Flutter giật mình | Hook vui, có nhịp | Nhịp calypso chạy liền (bass tresillo, son clave, kick; không đệm dưới câu hỏi); xylophone vút lên đúng lúc vòi bung | swish, sproing | Nhịp chạy ngay sau cú dậm |
| 1,0–1,2 | Mắt Flutter phồng to | Stop-time | Khựng một móc đơn rồi nhịp chạy tiếp | | Khựng ngắn |
| 1,45–2,3 | Cúi nhìn cái vòi, vòi cuộn lại | Funny | Pizzicato "hm?" (hai nốt), rồi ba nốt đi xuống theo vòi cuộn | còi trượt xuống, tink | |
| 2,5–4,0 | Kéo xa, "Let's zoom in!" | Exploration | Nhịp calypso vào: bass tresillo, steel pan đệm phách lệch, son clave | whoosh, swipe, tink, zoom | Vào nhịp |
| 4,0–7,0 | Trong kính: "Its feet have tiny taste spots." | Exploration | Calypso G → C → Em; câu dẫn steel pan trước lời | tap, sparkle, bong bóng | |
| 4,5 | Điểm nếm sáng | Scientific reveal | Mô-típ bí mật G–B–D trên celesta | sparkle | |
| 7,0 | "It's sweet!" | Scientific reveal | Hợp âm C (IV) nhỏ: kick, bass, hai nốt xylophone; nhịp vào lại sau chữ "sweet" | chime | Stinger nhỏ để chữ rõ |
| 8,0–8,9 | Tia "ngọt" chạy lên đầu | Build | Hợp âm D7 chờ, bass móc kép dồn lên | chuỗi chuông đi lên | |
| 9,2 | Vòi duỗi ra | Reveal | Đàn hạc rải G đi lên theo cái vòi | trượt | Giải về G |
| 10,3–12,0 | Kính rời đi, máy đẩy vào Miss Loupe | Emotional, ấm | Bỏ nhịp; pad Em → C, sáo giữ nốt dài | swish, gió | Crossfade |
| 12,0–13,5 | "Wow!", nhìn đôi giày, gõ giày | Brief pause | Chỉ còn pad mỏng, để tiếng giày nổi | lấp lánh, kít ×2 | Gần như ngắt nhạc |
| 13,0 | Nhún vai | Funny | Xylophone "hử?" (B → G) | boing | |
| 13,5–14,0 | Kính nở thành sổ | Transition | Marimba chạy lên | xoáy, glock | Riser |
| 14,0–14,5 | Trang sổ, sticker | Funny stinger | Kick, chũm chọe, hợp âm G trên steel pan; dán sticker: hợp âm cao + xylophone | lật trang, dán, ding | |
| 15,0–17,3 | Albie: "Six legs? In you go!" | Ấm, thưa | Ukulele G · C · D, không bè trầm dưới giọng trầm của Albie | | |
| 17,2–18,0 | Flutter bay vào | Action | Sáo vút lên rồi láy, steel pan đệm D | cánh | Dồn |
| 18,0–18,2 | Flutter đậu lên trang | Brief pause | Ngắt nhạc | đậu, giấy, boing | Ngắt nhạc |
| 18,2 | "NOT my pages!" | Funny | Hợp âm Em pizzicato ngắn + tuba trượt xuống ("ối!") | | |
| 18,9–20,6 | Hút góc trang, "Mmm!" | Funny | Để tiếng slurp và "Mmm!" đứng một mình | slurp, Mmm | |
| 20,6–21,25 | Vui trở lại | Ending | Calypso G | | |
| 21,0 · 21,5 → 0,0 | Flutter bay vào ống kính, đốm mắt mở ra khung đầu | Loop | Hai nốt steel pan B → C, bass D, rồi nốt D ở 0,0 và G ở 0,5 | flyby, xoáy, chũm chọe ngược, còi rơi | Vòng lặp liền |

## Cường độ theo cảnh

Nhạc được nhân một đường cường độ (chuyển mềm 0,3 s), rồi mới nhường giọng (`toon.duck`):

| Mở | Kéo xa | Trong kính | Sweet | Tia ngọt | Ấm | "Ồ" | Kính nở | Sổ | Bay vào | Gag | Lặp |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0,85 | 0,95 | 0,85 | 0,8 | 0,9 | 0,75 | 0,6 | 0,9 | 0,85 | 1,0 | 0,8 | 0,95 |

## Kiểm tra bản cuối

- **Âm lượng:** −13,9 LUFS, đỉnh −1,5 dBFS, 22,0 s.
- **Mép file:** khung đầu là phách nối vòng lặp nên mẫu đầu không bằng 0. Bộ mã AAC vọt đỉnh lên −0,4 dBTP ở 13 ms đầu, nên `mix.py` thêm fade-in 20 ms ở mép file. Trong `out/mix.wav`, mẫu cuối và mẫu đầu vẫn liền (chênh 0,003).
- **Whisper:**
  - `small.en` có VAD: 34/34 từ.
  - `base.en`: 32/34; hai chỗ lệch vẫn là "its" ↔ "it's" (đồng âm).
  - `small.en` không VAD dừng sau chữ "Wow" như ở lượt trước. Nghe riêng đoạn 13–22 s thì đủ 8/8 từ.
- **Giọng so với mọi thứ còn lại** (dải 300–4000 Hz, trung vị theo câu):
  - Rõ hơn bản trước ở năm câu: "It's sweet!" 11,8 dB (trước 5,7), "Six legs? In you go!" 19,2 (12,7), "NOT my pages!" 25,3 (13,2), "Its feet have tiny taste spots." 8,8 (5,9), câu mở 10,8 (10,2).
  - Kém hơn tối đa 2,6 dB ở ba câu: "Let's zoom in!" 12,4 (13,4), "So out comes its curly straw!" 4,0 (5,5; câu này bị tiếng động lấn chứ không phải nhạc, nhạc thấp hơn giọng 17 dB), "Wow!" 18,5 (21,1).
- **Chỗ hụt tiếng:** không có chỗ tụt quá 24 dB trong 50 ms.
- **Phổ:** phần trên 6 kHz chiếm 1,9% năng lượng, như bản trước (không chói hơn).

## Lượt QA ([`_shared/QUALITY.md`](../../_shared/QUALITY.md))

`_shared/qa.py` báo **CHƯA ĐẠT** ở "So out comes its curly straw!" (L05): giọng chỉ hơn nhạc + tiếng động 4,0 dB. Soi từng khung thì thấy hai thứ nằm giữa dải giọng ngay dưới chữ: còi trượt của cái vòi (500–1400 Hz) và nốt sáo B4 giữ dài. Chỉ hạ các lớp nhạc thì gần như không đổi, vì `mix.py` chuẩn hoá nhạc về một mức RMS chung. Phải dời tiếng ra khỏi dải giọng:

- Còi trượt của vòi lên dải cao: `glide(2400, 5200, …)` thay cho dải giữa. Slurp ×.14 / ×.08. Swish rời kính lên 1,5–5 kHz.
- Chuông tia ngọt ×.6, lấp lánh ×.6, bong bóng ×.45, swish đẩy máy .18.
- Sáo dời sang 11,15 s, sau câu L05 (`flute(71, .8)`). Pad D7 .6, pad Em .5, đàn hạc .2. Nhịp calypso ô 4 g .6, ô 5 g .55.
- LEVEL ở đoạn móc .72 (để câu mở vẫn ≥ 10 dB sau khi các lớp kia nhỏ đi).

| Câu | Trước | Sau |
|---|---|---|
| L01 "What if your socks could taste your snack?" | 10,8 | 10,1 |
| L02 "Let's zoom in!" | 12,4 | 12,6 |
| L03 "Its feet have tiny taste spots." | 8,8 | 11,7 |
| L04 "It's sweet!" | 11,8 | 10,8 |
| L05 "So out comes its curly straw!" | **4,0** | **11,2** |
| L06 "Wow!" | 18,5 | 15,4 |
| L07 "Six legs? In you go!" | 19,2 | 20,3 |
| L08 "NOT my pages!" | 25,3 | 34,6 |

(dB, giọng so với nhạc + tiếng động trong dải 300–4000 Hz, trung vị theo câu.)

Bản cuối: −13,9 LUFS, đỉnh thật −1,4 dBTP, 22,0 s. `qa.py`: 23/23 đạt. Giọng không đổi, nên kết quả Whisper ở trên vẫn đúng.

## Lượt nhạc nền sinh động (11/2026) · bản trước Sound Design Plan

Theo `Task.md`: *"Cần thêm nhiều nhạc nền sinh động, trong 1 short nhạc nền đang không có sự thay đổi."* Hình, lời, tiếng động và các điểm nhấn nhạc viết tay (mô-típ bí mật, stinger, khựng, nhạc hiệu, nối vòng lặp) giữ nguyên. Lớp đệm đứng yên được thay bằng **lớp nhịp theo cảnh** ([`_shared/audio/groove.py`](../../_shared/audio/groove.py)):
- **Mỗi cảnh một điệu.** Mỗi cảnh có điệu, vòng hoà âm, bộ nhạc cụ, bộ trống và mức năng lượng riêng. Hai cảnh kề nhau khác nhau ở ít nhất hai trong năm thứ đó.
- **Dưới lời nhạc vẫn chạy.** Dưới lời còn bass, kick, hat/shaker và tiếng đệm ngắn ở dải cao. Dưới giọng trầm của Albie thì bỏ bass.
- **Nhạc đáp lời.** Khoảng không lời giữa hai câu có một câu đáp ngắn của nhạc cụ hát chính.
- **Đổi cảnh có dấu.** Trước cảnh mạnh hơn có trống dồn, trước cảnh nhẹ hơn có chuỗi nốt đi xuống. Phách đầu cảnh mới có kick và chũm chọe mềm.

**Bản trước:** v5 (`out/short-002-v5.mp4`, `out/mix-v5.py`, `out/MUSIC-v5.md`, `out/stem_mus-v5.wav`).

**Vì sao nghe như không đổi.** Calypso G chạy từ cú dậm chân tới hết cảnh soi (0,5–10,3 s), rồi pad, rồi calypso lại. Một bộ nhạc cụ (bass tresillo, trống thép, phách gỗ) cho cả phim. Dưới lời lớp đệm còn bass và phách gỗ, nên nghe như một vòng lặp.

**Bản mới.** Mười một cảnh nhạc, sáu điệu:
- **Đầu phim:** calypso khi dậm chân, pop nảy (kick, clap, ukulele) khi kéo xa.
- **Trong kính:** trống thép rải lơ lửng khi soi (kể cả chữ "sweet"), calypso đầy khi tia ngọt chạy lên và cái vòi duỗi ra.
- **"Wow":** nửa nhịp ấm.
- **Sổ:** shuffle ukulele dưới câu của Albie, calypso D khi Flutter bay vào.
- **Cuối phim:** rón rén ở gag, calypso về khung đầu.

### Bảng cảnh nhạc

Sinh từ `out/music.json`. Cột *Nguồn*: "lớp nhịp" là phần `groove.py` dựng; "viết tay" là đoạn có sẵn trong `mix.py` (điểm nhấn, tổ khúc, nhạc hiệu). Các điểm nhấn viết tay ở bảng Timeline phía trên vẫn nằm trên lớp nhịp.

| Thời gian | Cảnh nhạc | Điệu | Hoà âm | Nhạc cụ | Trống | Năng lượng | Nguồn |
|---|---|---|---|---|---|---|---|
| 0–0,5 | nối vòng lặp | khựng / điểm nhấn viết tay | — | — | — | — | viết tay |
| 0,5–2,45 | dậm chân · calypso | calypso | G | bass gảy, trống thép, xylophone | kick, shaker, phách gỗ | vừa | lớp nhịp |
| 2,45–4,5 | kéo xa · pop nảy | pop nảy | G | bass gảy, ukulele, xylophone | kick, clap, shaker | đầy | lớp nhịp |
| 4,5–8 | soi · trống thép rải | rải lơ lửng | G→C · Em→C | bass gảy, trống thép, hộp nhạc | shaker | vừa | lớp nhịp |
| 8–10,3 | tia ngọt · calypso đầy | calypso | D · G | bass gảy, trống thép, sáo | kick, shaker, phách gỗ | đầy | lớp nhịp |
| 10,3–12,4 | Wow · nửa nhịp ấm | nửa nhịp đung đưa | G · Em | bass gảy, ukulele, sáo | kick, chổi trống, hat | nhẹ | lớp nhịp |
| 12,4–14,3 | giày · chụp sticker | khựng / điểm nhấn viết tay | — | — | — | — | viết tay |
| 14,3–16,8 | sổ · shuffle ukulele | shuffle nhún nhảy | G · C | bass gảy, ukulele, trống thép | kick, clap, shaker | vừa | lớp nhịp |
| 16,8–17,6 | Flutter bay vào | calypso | D | bass gảy, trống thép, sáo | kick, shaker, phách gỗ | đầy | lớp nhịp |
| 17,6–20,4 | gag · rón rén | rón rén | Em · C | pizzicato trầm, pizzicato, xylophone | mõ gỗ, shaker | nhẹ | lớp nhịp |
| 20,4–22 | câu hỏi · về khung đầu | calypso | G | bass gảy, trống thép | kick, shaker, phách gỗ | vừa | lớp nhịp |

### Số đo trước / sau

| | Bản trước | Bản mới |
|---|---|---|
| Số điệu trong phim | 1 (calypso) + pad | 6, 11 cảnh nhạc |
| Đoạn dài nhất cùng một kiểu | ≈ 9,8 s (calypso 0,5–10,3 s) | 3,5 s |
| Nốt nhạc mỗi giây (trung vị) dưới lời / khoảng trống | 6 / 9 | 15 / 9 |
| Câu đáp giữa các câu thoại | — | 8 (viết tay; khoảng trống của tập này đã có điểm nhấn) |
| Lời rõ hơn nhạc + tiếng động, câu thấp nhất | 10,5 dB (câu mở) | 11,3 dB ("It's sweet!") |

Nốt mỗi giây được đếm từ các lệnh đặt nốt của `mix.py`; một hợp âm tính mỗi nốt một lần. Độ rõ lời đo theo `qa.py` (dải 300–4000 Hz, trung vị theo câu), trên cùng một stem giọng và tiếng động.

**`_shared/qa.py`: 33/33 đạt**, không còn cảnh báo. Độ to −13,9 LUFS, đỉnh thật −1,8 dBTP (`T.master(mix, 11.6)`).
