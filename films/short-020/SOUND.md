# SHORT-020 · Bảng cue âm thanh (hình ↔ tiếng)

Mọi tiếng động đặt theo sự kiện trong `timeline.js` (`EV`) → `events.json` → `mix.py` (bảng `SFX`). Tiếng nằm dưới lời thì ở dải cao và nhỏ, hoặc ở dải trầm; tiếng động nhường giọng bằng `toon.duck`. Mỗi chuyển cảnh một tiếng riêng. Chuỗi nhịp có chủ đích ghi `run` (không tính là lặp máy móc).

**Tiếng riêng của nhân vật và đạo cụ** (dựng trong `mix.py`, không dùng mẫu):
- **Sợi tơ của Spindle:** "xììì" mảnh ở dải cao (`silkzip`: sine trượt 2,4–4,4 kHz + nhiễu dải 3–8 kHz), đi xuống khi thả mình (`silkdrop`), đi lên khi kéo tơ (`zipup`); sợi tơ nảy như lò xo (`silkboing`: boing cao + "tink").
- **Spindle dệt sticker:** các nhịp "tích" nhanh ở dải cao + lấp lánh dâng lên (`weave`), nhón chân rón rén (`tiptoe`), dán (`stick`), đu tơ "whee" (`whee`).
- **Albie:** đọc câu cửa miệng "Buzz! Not a bug!" (Kokoro đánh vần "BZZT"), còi "bzzt" hai nhát (`bzzt`: sóng vuông 180 / 150 Hz lọc dưới 3,2 kHz), đớp (`gulp`), nhai giấy nhóp nhép (`chew`), "PTOO!" (`ptoo`: bật môi + phụt hơi + boing).
- **Sticker bay và dính kính:** whoosh + còi trượt (`whoosh`), "splat" + rung (`splat`), bóc ra "rẹt" (`peel`).
- **Tám mắt:** mỗi hình phản chiếu một "tink" cao dần (`eyepop`), mỗi cái chớp mắt một "blip" (`wink`).
- **Nền:** phòng yên tĩnh trong nhà mùa đông (`ambience.paper_room`) cả phim.

| Giây | Hình | Tiếng | Hàm |
|---|---|---|---|
| 0,0 | chữ móc nảy (2 dòng) | pop + ting, boing | `titlepop`, `wordpop` |
| 0,02 | Spindle nảy trên sợi tơ | boing cao | `silkboing` |
| 0,12–0,57 | Miss Loupe giật mình nhảy lùi, đáp | ngạc nhiên + boing, cộp nhẹ | `startle`, `land` |
| 1,0 | Dot ló ra | boing + bong bóng | `popup` |
| 1,75–2,3 | Spindle xoay trên tơ | swirl | `twirl` |
| 2,2 | hai dấu hỏi | "huh?" | `huh` |
| 2,75 | ba ô "1 2 3" | ba pop | `slots` |
| 3,0–3,8 | logo lao vào kính | riser + còi + lấp lánh, swish ra | `zoom`, `logo`, `logopop`, `stingout` |
| 5,1 | Dot nhảy tới chân đầu tiên | boing + swish | `hopL` |
| 5,35–8,75 | Dot đếm tám chân | blip + mõ mỗi số (chuỗi `dotcount`), xylophone leo thang (nhạc) | `count` |
| 9,15 | chữ 8 LEGS! | text pop | `textpop` |
| 10,55 / 12,79 | Dot giơ 6 chân / Spindle vẫy 8 chân | sáu pop / tám pop + lấp lánh | `sixpop`, `legwave` |
| 13,45–14,0 | chụp, sticker 1 bay lên ô | click + lấp lánh, swipe, cộp + ding | `snap`, `swipe`, `slotstamp` |
| 14,26–17,12 | số phần thân bật trên Dot và Spindle | bong bóng + tink (chuỗi `parts`), marimba (nhạc) | `partpop` |
| 15,98 | chữ 3 vs 2 | text pop | `textpop` |
| 17,6–18,15 | chụp, sticker 2 | như trên | `snap`, `swipe`, `slotstamp` |
| 18,15–18,55 | kính thu về sân khấu | swish xuống | `lensdown` |
| 18,2–21,1 | điệp khúc 1: cả nhóm nhún | lấp lánh, bước nhảy (chuỗi `dance1`), ô nảy | `chorus`, `tap`, `slotbounce`, `qpop` |
| 21,15–21,7 | máy lao vào kính của Miss Loupe | swish lên + riser | `lensup` |
| 21,7–22,25 | Spindle thả xuống trước kính | "xììì" xuống, boing | `silkdrop`, `silkboing` |
| 23,2–23,9 | tám hình phản chiếu | tink cao dần (chuỗi `eyes`, cách 0,1 s) | `eyepop` |
| 24,35 | chữ 8 EYES! | text pop | `textpop` |
| 25,04–26,86 | tám mắt chớp | blip (chuỗi `blinks`) | `wink` |
| 27,15–28,0 | chụp → match cut → trang sổ | click, swish + riser, giấy, cộp mềm + ding ("ta-da" của nhạc lệch 0,14 s) | `snap`, `zoomin`, `zoomout`, `page`, `stamp`, `ding` |
| 28,15–28,65 | Spindle thả xuống trang | "xììì", cộp | `silkdrop`, `land` |
| 28,75–29,2 | Albie gõ đếm chân | blip + mõ (chuỗi `albiecount`) | `count` |
| 29,33 | "BZZT!" | còi bzzt | `bzzt` |
| 29,4–30,5 | Spindle vọt lên như yo-yo | "xììì" lên, boing, "xììì" xuống | `yoyo` |
| 31,2–31,65 | lật trang về bàn | giấy + swish | `flip` |
| 31,8–33,2 | Spindle dệt sticker (Dot: "Wow! A silk sticker!" 32,25 s) | tích tích + lấp lánh | `weave`, `sparkle` |
| 33,2–33,7 | rón rén sang Albie, dán | bước nhón chân, dán | `tiptoe`, `stick` |
| 33,9–34,5 | Albie đớp, nhai | giấy + boing + bong bóng, nhóp nhép | `gulp`, `chew` |
| 34,55–35,05 | "PTOO!", sticker bay, dính kính | phụt, whoosh, splat | `ptoo`, `whoosh`, `splat` |
| 37,4 | "Nope!" | bonk + pop, trombone (nhạc) | `nope` |
| 37,45–37,85 | bóc sticker | "rẹt" | `peel` |
| 38,2 | Spindle cười | khúc khích | `giggle` |
| 38,65–39,8 | Spindle đu tơ, đáp | whee, cộp | `whee`, `land` |
| 40,0–43,0 | điệp khúc 2 | lấp lánh, bước nhảy (chuỗi `dance2`), ba sticker bật | `chorus`, `tap`, `badgepop` |
| 43,15–45,24 | Spindle vẫy tám chân | lạch bạch nhỏ | `wiggle` |
| 45,15–45,5 | kéo tơ vọt lên | "xììì" lên | `zipup` |
| 45,4 | chữ móc trở lại | pop + boing | `recall` |
| 45,5–46,0 | thả xuống lại (vòng lặp) | "xììì" xuống | `silkdrop` |
