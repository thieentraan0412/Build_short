# SHORT-017 · Bảng cue âm thanh (hình ↔ tiếng)

Mọi tiếng động đặt theo sự kiện trong `timeline.js` (`EV`) → `events.json` → `mix.py` (bảng `SFX`). Tiếng nằm dưới lời thì ở dải cao và nhỏ, hoặc ở dải trầm; tiếng động nhường giọng bằng `toon.duck`. Mỗi chuyển cảnh một tiếng riêng. Chuỗi nhịp có chủ đích ghi `run` (không tính là lặp máy móc).

**Tiếng riêng của nhân vật không lời và đạo cụ** (dựng trong `mix.py`, không dùng mẫu):
- **Waggle:** rùng mình vì lạnh ở cửa tổ (`brrr`: mõ lập cập + rung thấp). Trong quả bóng, ong **run** để tạo nhiệt không phát ra tiếng bay (FACTS.md §3), nên mỗi nhịp run là một tiếng "thrum" ấm (`thrum`: sóng sin trầm 66–78 Hz tắt nhanh + lấp lánh cao), chuỗi `pulse` theo đúng chữ "shiver". Tiếng vo ve (`flybuzz`) chỉ có khi cả đàn **bay** vào khăn (`swarm`) và bay về tổ (`home`).
- **Tổ ong:** rì rầm trầm khi hơi ấm phả ra cửa (`hum`).
- **Kính của Miss Loupe:** bật lên (riser + còi trượt lên), băng phủ "lách tách" (`crackle`), lau "kít kít" (`squeak`, chuỗi `wipe`), kính ấm bật (`warmup`), thu về (whoosh + còi trượt xuống).
- **Chiếc khăn:** tháo khăn, Waggle nắm khăn "sột" (`cloth`), cuộn khăn rơi "phịch" (`plop`), khăn phồng "phù" (`puff`, chuỗi theo hai chữ "shiver" của điệp khúc 2).
- **Gió tuyết:** cơn gió dải cao + "vù" trầm (`wind`); Spindle thả tơ (`thread`: còi trượt mảnh + "tink").

| Giây | Hình | Tiếng | Hàm |
|---|---|---|---|
| 0,0 | chữ móc nảy (2 dòng) | pop + ting, boing | `titlepop`, `wordpop` |
| 0,1 | Waggle ló ra cửa tổ | pop + bong bóng + boing | `peek` |
| 0,46 | bông tuyết đậu mũi Waggle | "tink" + giọt | `flake` |
| 0,56–1,3 | Waggle rùng mình | lập cập "brrr" | `brrr` |
| 0,62 | Miss Loupe giật mình nhảy | boing + "ồ" | `startle` |
| 1,36 | Waggle chui tọt vào | "zíp" đi xuống | `zipin` |
| 1,62 | cửa tổ phụt tuyết | "phụp" | `snowpuff` |
| 1,85 | hơi ấm phả ra, tổ rì rầm | rì rầm trầm | `hum` |
| 2,1 | dấu "?" | "huh?" | `huh` |
| 3,0 | Miss Loupe nhảy lại gần | boing + bước tuyết | `hop` |
| 4,25 | kính lớn bật lên | riser + còi trượt lên | `zoom` |
| 4,78 | băng phủ mặt kính | lách tách | `frost` |
| 4,92 / 5,18 | lau băng | "kít" ×2 | `wipe` (run) |
| 5,3 | kính ấm bật | "vù" ấm + lách tách | `warmup` |
| ≈ 5,9 | ong ở rìa trượt vào ("huddle") | chạy lon ton nhỏ | `huddle` |
| ≈ 6,9 / 7,9 / 8,8 | nhịp run ("shiver") | "thrum" ấm | `pulse` (run) |
| 7,55 | lao vào tâm quả bóng | whoosh + riser | `dive` |
| 7,93 / 19,93 | điệp khúc | lấp lánh | `chorus` |
| ≈ 9,8 / 21,8 | "heat!": tâm bừng sáng / khăn ấm | dâng lấp lánh + thrum | `heat` |
| 10,12 | cận cánh | whoosh nhẹ | `tilt` |
| 11,27 / 11,3 | cánh đứng hình, chữ WINGS STILL! | tink + ding; textpop | `still`, `textpop` |
| 12,35 | kính thu về | whoosh + còi trượt xuống | `lensback` |
| 12,8 | gió tuyết | gió | `gust` |
| 12,85 | Miss Loupe rùng mình | lập cập nhỏ | `brrrL` |
| 12,9 | Spindle thả tơ | còi mảnh + tink | `thread` |
| 13,45 | tháo khăn | vải sột soạt | `unwrap` |
| 15,25 | Waggle ló ra | pop + boing | `peek` |
| 15,55 | Waggle nắm đầu khăn | boing + vải | `grab` |
| 15,7–16,7 | cả đàn ùa vào khăn | vo ve bay (dải cao) | `swarm` |
| 15,82–16,52 | từng con chui vào | bong bóng ×6 | `beepop` (run) |
| 16,75 | cuộn khăn rơi lên hiên | "phịch" + boing | `plop` |
| 16,85 | Miss Loupe cười | khúc khích | `giggle` |
| ≈ 19,9 / 20,8 | khăn phồng theo "shiver" | "phù" | `puff` (run) |
| 22,3 | Miss Loupe quay ra người xem | whoosh nhẹ + blip | `turn` |
| 24,3 | chữ móc trở lại | bong bóng + boing | `recall` |
| 24,25–24,9 | cả đàn bay về tổ, khăn về cổ | vo ve + zíp + vải | `home` |

Mốc có dấu ≈ đi theo mốc từ thật của giọng (`voice/words.js`, `wordAt` trong `timeline.js`); bảng đầy đủ có giây chính xác ở mục "SFX Timeline" của [`SOUND-PLAN.md`](SOUND-PLAN.md).
