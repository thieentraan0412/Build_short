# SHORT-019 · Bảng cue âm thanh (hình ↔ tiếng)

Mọi tiếng động đặt theo sự kiện trong `timeline.js` (`EV`) → `events.json` → `mix.py` (bảng `SFX`). Tiếng nằm dưới lời thì ở dải cao và nhỏ, hoặc ở dải trầm; tiếng động nhường giọng bằng `toon.duck`. Mỗi chuyển cảnh một tiếng riêng. Chuỗi nhịp có chủ đích ghi `run` (không tính là lặp máy móc): `tumble` (hai bạn lăn lên đỉnh), `count` / `count2` (Dot đếm), `snore` (ngáy), `glows` (vòng sáng mời đếm). Lắc lư của đống, ba chữ "z" và nhịp thở của cả đống là một cue mỗi loại (một cue chứa nhiều nhịp), để chuỗi ≤ 40 % số cue.

**Tiếng riêng của nhân vật và đạo cụ** (dựng trong `mix.py`, không dùng mẫu):
- **Dot:** ngả xuống đống như xuống nệm (`flop`: vút xuống + "boing" trầm + "bịch" mềm), ngáp (`yawnfx`: còi trượt lên rồi xuống ở dải cao), gục đầu (`nod`: bonk mềm), ngáy (`snore`: hít vào rè trầm dưới 400 Hz rung 31 Hz, thở ra huýt nhẹ ở dải cao), giật mình (`wake`: surprise + boing + vút), mỗi con số một tiếng "blip" + mõ cao dần và một nốt xylophone.
- **Đống bọ rùa:** nảy (`bounce`: wobble + bụi tuyết "xì"), lắc lư (`jiggle`: pop ba nốt), hai bạn lăn lên đỉnh (`tumble`: "plip" + boing), thở theo nhịp ở điệp khúc 2 (`breath`: "xì" trên 5 kHz + "bum" 70 Hz, không chạm dải giọng), vòng sáng mời đếm (`glow`: tink + lấp lánh).
- **Miss Loupe:** giật mình (`startle`), dấu hỏi (`puzzle`: boing + hai blip), bước trên tuyết (`steps`: `snowstep` ×4), đắp chăn lá (`leaf`: giấy lá khô + vút; `tuck`: "phụp").
- **Spindle (trứng phục sinh):** tơ "tưng" (`silk`: còi trượt cao + tink).
- **Gió tuyết:** cơn gió thổi ngang cửa khe (`gust`, lọc trên 1,5 kHz để không che câu giải thích), nền gió và tuyết lách tách của `ambience.leaf_snow` / `snow_garden`.

| Giây | Hình | Tiếng | Hàm |
|---|---|---|---|
| 0,0 | chữ móc nảy (2 dòng) | bubble + ting, boing + pop | `titlepop`, `wordpop` |
| 0,8–1,3 | Dot ngả lưng xuống đống | vút + boing + bịch | `flop` |
| 0,95 | Miss Loupe giật mình | boing + surprise | `startle` |
| 1,28 | cả đống nảy | wobble + tuyết "xì" | `bounce` |
| 1,55 | bọ rùa lắc lư | hai cụm pop ba nốt (một cue) | `jiggle` |
| 2,12 | dấu hỏi (hiện rõ sau 0,12 s) | boing + blip blip | `puzzle` |
| 3,05–3,75 | Miss Loupe bước tới cửa khe | bước trên tuyết | `steps` |
| 4,15 | kính lớn bật lên | riser + còi trượt lên | `zoom` |
| 4,9 | kính lia sâu vào khe | vút mềm | `glide` |
| 7,45 | chữ HUNDREDS! | textpop | `textpop` |
| 8,2 | kính lùi ra | vút đi xuống | `pull` |
| 8,75 / 9,55 | gió tuyết thổi ngang | gust (dải cao) | `gust` |
| 10,58 | điệp khúc 1 | lấp lánh + tink | `chorus` |
| 10,62 / 10,92 | hai bạn lăn lên đỉnh ("Pile up!") | plip + boing (chuỗi) | `tumble` |
| 11,3–12,0 | chữ "z" bay lên | celesta ba nốt (một cue) | `zees` |
| 12,55 | kính hạ xuống | vút đi xuống | `lensdown` |
| 13,35 / 13,75 / 14,15 / 15,55 | Dot đếm 39, 40, 41, 42 (41, 42 theo mốc từ thật) | blip + mõ cao dần (chuỗi) | `count` |
| 16,2 | Dot ngáp | còi lên – xuống | `yawn` |
| 16,6 | gục đầu | bonk mềm | `nod` |
| 16,7 / 17,35 | ngáy | hít rè + thở huýt (chuỗi) | `snore` |
| 16,75 | Spindle thả mình xuống | tơ "tưng" | `silk` |
| 17,35–17,9 | Miss Loupe đắp chiếc lá | lá khô + vút, "phụp" | `leaf`, `tuck` |
| 18,18 | điệp khúc 2 | lấp lánh + tink | `chorus` |
| 18,2–19,7 | cả đống thở theo nhịp | "xì" cao + "bum" trầm (bốn nhịp, một cue) | `breaths` |
| 20,42 / 20,87 / 21,32 | vòng sáng trên ba bạn (sáng hẳn sau 0,12 s) | tink + lấp lánh (chuỗi) | `glow` |
| 22,15 | chữ móc trở lại | bubble + ting + boing | `recall` |
| 22,3 | Dot giật mình, hất chăn lá | surprise + boing + vút | `wake` |
| 22,43 / 22,85 / 23,17 | "One, two, three..." | blip + mõ (chuỗi) | `count` |

Điểm nhấn nhạc viết tay (`mix.py`): hợp âm Sol (piano + vibraphone) ở giây 0; tuba "bừm" + vibraphone rơi xuống ở cú ngả; xylophone đi lên ở dấu hỏi; đàn hạc vuốt lên khi kính bật; marimba chạy lên ở HUNDREDS!; riser → chũm chọe + timpani mở điệp khúc 1; vỗ tay + búng tay phách 2 và 4 ở hai điệp khúc; bassoon hát chủ đề của tập ngay sau điệp khúc 1 (khoảng trống 12,7–14,1 s, lớp nhịp tự đặt); mỗi con số một nốt xylophone cao dần; bassoon trượt xuống khi Dot gục; đàn hạc vuốt xuống khi đắp lá; hợp âm Sol nhỏ khi chữ móc trở lại; nốt Rê dẫn về Sol ở điểm lặp.
