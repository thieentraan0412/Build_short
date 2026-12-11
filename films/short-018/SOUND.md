# SHORT-018 · Bảng cue âm thanh (hình ↔ tiếng)

Mọi tiếng động đặt theo sự kiện trong `timeline.js` (`EV`) → `events.json` → `mix.py` (bảng `SFX`). Tiếng nằm dưới lời thì ở dải cao và nhỏ, hoặc ở dải trầm; tiếng động nhường giọng bằng `toon.duck`. Mỗi chuyển cảnh (máy đẩy / lùi / ngẩng) một tiếng riêng. Chuỗi nhịp có chủ đích ghi `run` (không tính là lặp máy móc): `count` (Dot đếm), `melt` (cánh tan), `covers` (bông tuyết đậu bìa Albie). Mọi tiếng có fade vào 1,5 ms (`atk`).

**Tiếng riêng của tập** (dựng trong `mix.py`, không dùng mẫu):
- **Chuông "bzzt" của Albie** (`buzzer`): sóng vuông 118 Hz + quãng tám, rè 32 Hz, dải 180–3 200 Hz, 0,3 s, đặt xong trước câu cửa miệng (5,6–5,9 s; câu bắt đầu 5,95 s).
- **Cánh băng tan** (`crystal`): chuông pha lê ngắn đi xuống (bậc 100 → 91), mỗi cánh một tiếng, kèm trombone trượt xuống trong bus nhạc.
- **Giọt nước:** còi trượt xuống + "bloop" (`slide`), "tách" lên má (`plip` + `splat`).
- **Nền:** `snow_garden` (gió lạnh có cơn, chim mùa đông xa, tuyết lách tách; né lời).

| Giây | Hình | Tiếng | Hàm |
|---|---|---|---|
| 0,0 | chữ móc nảy (2 dòng) | pop + ting, boing | `titlepop`, `wordpop` |
| 0,02 | bông tuyết chạm kính, vòng sáng | "tinh" pha lê + lấp lánh | `land` |
| 1,0 | Miss Loupe giật mình nảy lùi | boing + "ơ!" | `startle` |
| 2,4 | Dot ló lên vành kính | bong bóng + pop | `dotpop` |
| 2,85 | máy đẩy vào kính | whoosh lên | `push` |
| 3,15–4,9 | Dot đếm, mỗi cánh sáng | blip đi lên ×6 (D6 → B6) | `count` (run) |
| 5,4 | đếm xong, sáu cánh nháy | lấp lánh | `allglow` |
| 5,3 / 5,55 | Albie nhảy hai bước vào | boing + bước tuyết | `hop` |
| 5,6 | trang giấy bấm "chuông", chữ BZZT! | bzzt | `buzzer` |
| 6,7 | dấu X cạnh kính ("Not a bug!") | bụp + blip | `xmark` |
| 7,45 | đẩy vào kính, mặt kính tối lại | whoosh + đàn hạc vuốt | `push` |
| 8,0 | độ phóng 1 → 1,5 | dâng lấp lánh | `magnify` |
| 8,4 | lưới lục giác của băng | lấp lánh cao (dưới lời) | `hex` |
| 8,5 | chữ ICE! | bật chữ | `textpop` |
| 9,75 | lùi ra hai người | whoosh xuống | `pull` |
| 10,2 / 18,2 | điệp khúc | lấp lánh + tink | `chorus` |
| 11,8 / 19,9 | Dot giơ sáu chân | lạch bạch | `legs` |
| 13,0 / 13,85 | ngẩng lên trời / hạ về kính | swish | `tilt` |
| 13,1 | Spindle ló xuống rồi rút lên | zíp xuống, zíp lên (rất nhỏ) | `spindle` |
| 13,15 | mây trôi khỏi mặt trời | gió "phù" | `cloud` |
| 13,55 | nắng bừng | dâng ấm + lấp lánh (+ "ta-da" trong bus nhạc) | `sun` |
| 14,35–15,15 | sáu cánh co lại | chuông pha lê đi xuống ×6 | `melt` (run) |
| 15,25 | giọt nước trượt xuống mặt kính | còi trượt + bloop | `slide` |
| 15,95 | giọt nước rơi lên má Miss Loupe | tách | `plip` |
| 17,85 | Albie cười | khúc khích | `giggle` |
| 17,55 | tuyết lại rơi | chuông gió đi xuống | `snow` |
| 18,45 / 18,95 / 19,4 | bông tuyết đậu bìa Albie | tink ×3 | `cover` (run) |
| 19,45 | Dot nhảy sang đầu Albie | boing | `dotjump` |
| 20,95 | đẩy vào Miss Loupe | whoosh nhẹ | `push` |
| 22,4–24,0 | bông tuyết mới rơi xuống kính | còi trượt cao rất nhỏ, tink khi chạm | `fall` |
| 22,9 | chữ móc trở lại | pop + boing | `recall` |
