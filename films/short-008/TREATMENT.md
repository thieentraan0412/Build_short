# SHORT-008 · A Light That Doesn't Get Hot?! 💡 — Treatment (chuẩn 11/2026b)

> Dựng lại theo chuẩn của SHORT-016 ([`Task.md`](../../Task.md) 23/11/2026: "update từ short 1 đến short 10 theo short 16"), như SHORT-011…013 và SHORT-001…007. Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md); quy tắc: [`_shared/QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Giữ câu chuyện "lửa trại Blink" (đêm lạnh, Miss Loupe hơ tay bên đuôi Blink mà tay vẫn đóng băng), cảnh đặc trưng (kính lớn lao vào trong đèn đuôi: giọt vàng, bong bóng xanh, cánh quạt hồng gặp nhau thành tia sáng "pop!", nhiệt kế tí hon chỉ nhích một nấc), gag ("You're so bright, Blink!" — "I'm not glowing!", đúng lúc đuôi bùng chói cả trại) và vòng lặp (ánh sáng đuôi nở thành vòng tròn mở về khung đầu) của bản 22 s. Bản treatment cũ (10/11/2026) nằm trong lịch sử git.

**Tựa đăng YouTube:** *A Light That Doesn't Get Hot?! 💡 | Big Secrets of Tiny Bugs* · **Loại:** bản B (25,0 s) · **Ngày đăng:** Thứ Tư 02/12/2026 (bản B tuần 3, SERIES-001 *Secret Senses*)
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-008), dữ kiện và nguồn [`FACTS.md`](FACTS.md) (không thêm dữ kiện mới), SHORT-007 (ánh sáng lạnh bằng kẹo dẻo, cố ý không soi vào trong đèn đuôi), SHORT-009 (lớp cánh).
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học** (đúng phạm vi nguồn): trong đèn đuôi đom đóm, những thứ tí hon (luciferin, oxy, enzyme luciferase) trộn với nhau và tạo ra ánh sáng *gần như không nóng* (FACTS.md §1–§2: "mix the chemical luciferin with oxygen and the enzyme luciferase", "light with minimal heat"; phim nói "almost no heat", không nói "no heat").
- **Vì sao trẻ 4–8 tuổi tò mò:** câu móc hỏi chính trẻ ("Could you glow without getting hot?"); hình đọc được ngay: một cái "lửa trại" sáng rực mà tay người hơ vẫn đóng băng.
- **Khoảnh khắc wow:** trong kính r ≈ 310 px, kính lao xuyên vào buồng sáng; các tia "pop!" nhanh dần theo câu giải thích; điệp khúc 1 "Mix, pop, glow!": "mix" một tia, "pop" một tia to, "glow" cả buồng sáng bừng lên (chữ GLOW!), rồi nhiệt kế tí hon trượt vào chỉ nhích một nấc ở chữ "heat".
- **Không trùng:** SHORT-007 cho thấy ánh sáng lạnh bằng kẹo dẻo không chín và không soi vào đèn đuôi; tập này trả lời *vì sao* (soi vào trong). Bối cảnh trại đêm (vòng sỏi, que cỏ, lều lá, trăng bên trái) khác vườn đêm mô rêu của 007. Nhạc: disco "tiệc que phát sáng" (điệu riêng `disco` của tập).
- **Ba cấu trúc đã cân nhắc (lượt dựng lại):**

| | Cấu trúc | Ưu | Nhược |
|---|---|---|---|
| A | Giữ nguyên bản 22 s, chỉ thêm `tune`, đổi các cảnh rón rén / dừng nhịp / dưới 108 BPM sang giọng trưởng | Ít rủi ro | Không có điệp khúc ×2; bí mật "gần như không nóng" chỉ nói một lần; "Watch this!" là tấm phụ đề 2 từ |
| B | Thêm một câu điệp khúc mới sau "Light with almost no heat!" | Giữ đủ lời cũ | Quá 25 s; hai câu cùng ý liền nhau; các tia "pop" vẫn tách khỏi bài |
| C | **"Light with almost no heat!" thành điệp khúc 6 từ "Mix, pop, glow! Almost no heat!"**: ba chữ đầu là ba nhịp của bí mật thấy được trong buồng sáng (trộn → tia sáng → bừng sáng), nửa sau giữ đúng chữ "almost no heat"; lần 2 ở trại sau cú bùng chói, Miss Loupe lại hơ tay, đuôi Blink nháy đúng ba chữ mà tay vẫn lấp lánh băng | Điệp khúc gói đủ bí mật (cách tạo ánh sáng + gần như không nóng), bí mật thành nhịp của bài; lần 2 nối lại hình của câu móc (hơ tay) nên phần kết trả lời đúng câu hỏi mở đầu; giữ đủ gag và vòng lặp | Phải đặt các tia sáng, cú bừng sáng và nhiệt kế đúng vào từng chữ của điệp khúc |

  **Chọn C.** 22 → 25 s.
- **Rủi ro và cách xử lý:** "Mix, pop, glow!" là ba từ một âm tiết liền nhau (dễ bị nghe dính) → kiểm cả hai Whisper (cả hai đúng); bản có dấu chấm than giữa câu dài 2,99 s, quá chỗ trước câu hỏi kết → `say` chỉ có dấu phẩy (2,73 s). Mốc từ của Whisper lệch 0,1–0,3 s ở "pop", "glow" → mốc hành động của điệp khúc đo trên chính file giọng (năng lượng và độ hữu thanh). Giọng Blink nâng 8 nửa cung: "Watch me glow!" bị base.en nghe "Watch me go" → "Watch me shine!". Khung đêm tối: nền tím đậm, nhân vật sáng (hồng, xanh bạc hà), chữ có viền tối.

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | đêm lạnh: Miss Loupe quàng khăn run cầm cập, chìa hai tay hơ đuôi Blink như hơ lửa trại, hơi thở phả khói | chữ NOT / HOT?! ở giữa phía trên (`hookStack`, tâm y 640), mặt Miss Loupe và Blink ở dưới chữ (máy đặt thấp) | nhạc nảy hài từ giây 0, chữ nảy "boing · pop", răng va lập cập |
| 1–2 s nhân vật phản ứng | băng mọc trên hai tay, Miss Loupe giật nảy, vẩy tay "BRRR!" (chữ ở góc trên phải); Blink khúc khích | câu móc "Could you glow without getting hot?" đọc vào phách (tune half-sing, nảy lên La giáng cao ở "HOT") | băng lách tách, "brrr", khúc khích |
| 2–3 s bí ẩn chưa giải | chữ móc thu lại, máy về bố cục thường; Blink quay ra máy: "Watch me shine!" | Blink: *Watch me shine!* | chữ thu "vút" |

Không phụ đề khi chữ móc trên hình (`cardsOf` hide 0–2,65 s).

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,9 s | Miss Loupe run, hơ tay, băng mọc, giật nảy; Blink khúc khích, quay ra máy | Miss Loupe: *Could you glow without getting hot?* · Blink: *Watch me shine!* |
| Setup | 2,9–5,6 s | Đuôi Blink bùng sáng rực cả trại, tay Miss Loupe vẫn đóng băng; cô giơ kính, kính lớn lao vào đèn đuôi | Miss Loupe: *Let's zoom in!* |
| Discovery | 5,6–12,65 s | Trong buồng sáng: các tia "pop!" nhanh dần; điệp khúc 1: mix · pop · glow (bừng sáng), nhiệt kế chỉ nhích một nấc; kính lùi ra, Blink nháy mắt | Miss Loupe: *Tiny bits mix together and make light!* · *Mix, pop, glow! Almost no heat!* |
| Surprise | 12,65–19,9 s | Sticker; Albie đếm chân, Blink lao vào trang đúng "go!"; về trại: khen, Blink ngượng che mặt, chối đúng lúc đuôi bùng chói, Miss Loupe nheo mắt (đạo cụ của gag: ánh sáng đuôi, có từ khung 0) | Albie: *Six legs? In you go!* · Miss Loupe: *You're so bright, Blink!* · Blink: *I'm not glowing!* |
| Payoff | 19,9–22,9 s | Điệp khúc 2: Miss Loupe lại hơ tay, đuôi Blink nháy đúng "Mix, pop, glow!", tay vẫn lấp lánh băng ở "almost no heat", cô bật cười | Miss Loupe: *Mix, pop, glow! Almost no heat!* |
| CTA | 22,9–25 s | Miss Loupe quay ra hỏi; chữ móc trở lại; vòng sáng nở từ đuôi Blink mở về khung đầu | Miss Loupe: *What would YOU light up?* |

Khai báo đúng các mốc này trong `BEATS` của `timeline.js`. **Thông điệp:** ánh sáng của đom đóm không đến từ lửa mà từ những thứ tí hon trộn vào nhau, nên gần như không nóng (thấy được bằng mắt: tay vẫn lạnh, nhiệt kế chỉ nhích một nấc). Không làm mẫu việc chạm vào đèn nóng.

## 4. Storyboard chi tiết theo timeline

Khớp với `SHOTS` trong `timeline.js` (19 cú); mỗi 2–4 s một thay đổi có mục đích.

| # | Thời gian | Khung hình | Máy quay | Chuyện xảy ra | Vì sao |
|---|---|---|---|---|---|
| 1 | 0,0 | trung, vòng sỏi | máy thấp (cy 915), z 1,8 | Miss Loupe hơ tay, chữ móc nảy | hành động ở khung 0 |
| 2 | 1,2 | trung | rung, đẩy z 1,93 | băng mọc, giật nảy "BRRR!" | phản ứng bằng hành động |
| 3 | 3,06 | trung | máy về bố cục thường (cy 1070), đẩy z 2,06 | đuôi bùng sáng rực | "Watch me shine!": sáng mà không ấm? |
| 4 | 4,97 | kính lớn bật lên | — | "Let's zoom in!" | vào bí mật |
| 5 | 5,47 | trong kính | phóng 1,5 → 6 vào đèn đuôi, xuyên vào buồng sáng | buồng sáng mở ra | bí mật ở trong đèn |
| 6 | 7,07 | buồng sáng | đẩy sát ×1,16 | các tia "pop!" nhanh dần, chữ POP! | bí mật 1 thành chuyển động |
| 7 | 9,88 | buồng sáng | lùi ra, rung nhẹ | "glow": bừng sáng, chữ GLOW! | điệp khúc 1 |
| 8 | 10,16 | buồng sáng | lia 80 px sang nhiệt kế | nhiệt kế trượt vào, nhích một nấc ở "heat" | bí mật 2 |
| 9 | 11,71 | kính | lùi ra khỏi đèn đuôi | Blink nháy mắt | nhịp "ồ" |
| 10 | 12,75 | chụp → sticker → sổ | match cut | sticker "Mix and make light!" | chuyển cảnh có chuyển động nối |
| 11 | 14,15 | sổ | — | Blink bay vào, Albie đếm chân | câu cửa miệng có hành động |
| 12 | 15,07 | sổ | đẩy nhẹ | Blink lao vào trang đúng "go!" | "In you go!" |
| 13 | 16,15 | lật trang | máy trôi | về trại | mở gag |
| 14 | 17,55 | trung | đẩy vào Blink | Blink ngượng che mặt | gag |
| 15 | 18,81 | trung | rung, BRIGHT! | đuôi bùng chói cả trại | bất ngờ: chối mà lại sáng |
| 16 | 19,98 | trung | lùi ra z 1,78 | Miss Loupe hơ tay, đuôi nháy theo điệp khúc | điệp khúc 2 |
| 17 | 21,61 | trung | đẩy vào đôi tay z 2,1 | băng lấp lánh, cô bật cười | nhắc lại bí mật bằng hình |
| 18 | 22,88 | trung | lia trái, đẩy vào Miss Loupe | câu hỏi kết | trẻ trả lời to |
| 19 | 24,45 | trung → khung đầu | về đúng khung đầu | vòng sáng mở về khung đầu | vòng lặp liền |

**Không làm** (lỗi đã gặp ở SHORT-010…015): cận cảnh đứng một khung lâu; một bố cục kính dài không đổi (ở đây buồng sáng có đẩy sát, lùi ra, lia sang nhiệt kế); đoạn giải thích chỉ có lời.

## 5. Chuyển động và góc quay

- **Máy:** móc đặt thấp để chữ ở trời và mặt dưới chữ, rung ở cú giật nảy, về bố cục thường khi chữ rời đi; gag đẩy vào Blink khi ngượng, rung ở cú bùng chói; điệp khúc 2 lùi ra rồi đẩy vào đôi tay; câu hỏi lia trái vào Miss Loupe; cuối phim về đúng khung đầu.
- **Kính:** r ≈ 310 px; ghi `mag` / `pan` (`loupe(…, { mag, pan })`): độ phóng vào đèn đuôi, đẩy sát trong buồng sáng, lùi ra ở "glow", lia sang nhiệt kế.
- **Nhân vật:** nhân vật v2, mặt luôn vui (`LOOK.cheer`); Miss Loupe đổi biểu cảm theo màu của câu (`tune.mode`: điệp khúc phấn khích, câu móc vui, giải thích giảng giải); Blink khúc khích, ngượng che mặt bằng hai chân trước, "confident" khi chối, cười khi tay Miss Loupe lại lấp lánh băng.
- **Chuyển cảnh:** kính "chụp" → match cut qua sticker → sổ; lật trang về trại; vòng sáng nở từ đuôi mở về khung đầu. Mỗi chuyển cảnh một tiếng riêng.

## 6. Text và phụ đề

- **Chữ trên hình:** NOT / HOT?! (chữ móc, tâm y 640, trở lại ở cuối), BRRR! (góc trên phải, khi giật nảy), POP! (trái, trong lúc các tia sáng), GLOW! (phải, khi bừng sáng), BRIGHT! (giữa trên, khi bùng chói). Mỗi chữ giữ ≥ 2 s (readcheck).
- **Phụ đề:** ≤ 7 từ mỗi tấm (`cardsOf`), mỗi tấm một câu, chữ hiện theo lúc nói; từ nhấn (`em`) bằng màu và cỡ; từ khoá của bí mật (`SECRET.kw`): mix, light, glow, heat.
- **Vùng an toàn:** phụ đề ở `SAFE.subY`, tâm x 500; mặt nhân vật trên 1250 px khi có phụ đề.

## 7. Voiceover (lời đọc theo phách)

Giữ giọng của từng nhân vật ([`voices.js`](../../_shared/voices.js)). **Không nhân vật nào hát.** **Miss Loupe như SHORT-015:** `af_heart`, lời dẫn .765, câu cửa miệng .9, không uốn ngữ điệu.

| Câu | Ai | Lời | Màu | Phách (`tune.at`, `notes`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Miss Loupe | Could you glow without getting hot? | half-sing | .25 · `5 5 6 5 3 5 6 1'` | | glow, hot | câu móc, nảy lên ở "HOT" |
| L02 | Blink | Watch me shine! | nói | | | shine | sửa lời (tấm 2 từ; "glow" bị nghe "go") |
| L03 | Miss Loupe | Let's zoom in! | half-sing (`CATCH_TUNE.zoom`) | P_ZOOM + 1 phách | | zoom | câu cửa miệng .9 |
| L04 | Miss Loupe | Tiny bits mix together and make light! | sing-talk | 5,77 · `5 5 6 5 3 2 3 6 5 3` | | mix, light | giải thích |
| L05 | Miss Loupe | Mix, pop, glow! Almost no heat! | sing | 9,0 · `1:1 3:1 5:1 6 5 5 1` | glow ×1 | mix, pop, glow, heat | sửa lời (điệp khúc) |
| L06 | Albie | Six legs? In you go! | nói | | | legs | câu cửa miệng |
| L07 | Miss Loupe | You're so bright, Blink! | nói | | | bright | lời khen của gag |
| L08 | Blink | I'm not glowing! | nói | | | not | tật chối; tốc độ .8 (4,8 → dưới 4,0 âm tiết/s) |
| L10 | Miss Loupe | Mix, pop, glow! Almost no heat! | sing | 20,0 | glow ×2 | mix, pop, glow, heat | điệp khúc 2 |
| L09 | Miss Loupe | What would YOU light up? | half-sing | 23,0 · `5 5 6 5 1'` | | you, light | CTA, .684 thay .9 (1,56 s) |

Tốc độ: câu nói ≤ 3,5 âm tiết/s; câu hỏi kết ≤ 2 s. 69 % số từ đọc vào phách.

## 8. SFX và nhạc nền

- **Móc:** răng va lập cập, hơi thở, băng mọc lách tách, giật nảy, "brrr", khúc khích, chữ móc thu "vút", bùng sáng (lấp lánh + ting). Dưới câu móc các tiếng này nhỏ lại (lời rõ ≥ 12 dB).
- **Kính:** "vút" giơ kính, kính bật, lao vào (xoáy), bong bóng; mỗi tia sáng một "pop + ting" đi lên (chuỗi `run: 'pops'`); bừng sáng (lấp lánh, ding), chữ GLOW!; nhiệt kế trượt vào (swipe), run lập cập, "tích"; lùi ra, nháy mắt.
- **Sổ:** chụp, lao xuyên kính, giấy, dán, ding; Blink bay vào (zip), Albie đếm (chuỗi), nhảy, "đớp", sticker tí hon, lật trang.
- **Gag và kết:** ngượng (lấp lánh), bùng chói "FWOOM", nheo mắt "hả?", dịu lại; xoa tay hơ, đuôi nháy theo điệp khúc (chuỗi `run: 'flash2'`), băng lấp lánh, máy đẩy vào, chữ móc trở lại, vòng sáng.
- **Nhạc từng cảnh:** bảng mục A và `SOUND-PLAN.md`.

## 9. CTA

*"What would YOU light up?"* (1,30 s, trong 4 s cuối): câu hỏi cho trẻ trả lời to, có từ khoá "light" của bí mật; hợp Made for Kids, không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [x] `sh films/short-008/build.sh` chạy trọn; `qa.py` không còn CHƯA ĐẠT; mọi CẢNH BÁO đã sửa hoặc ghi lý do (báo cáo cuối file)
- [x] Checklist thủ công cuối [`QUALITY.md`](../../_shared/QUALITY.md) và §8.5 (phần đo được; phần nghe để chủ kênh duyệt)
- [ ] Final Audio Checklist (mục F): chủ kênh nghe và điền
- [x] Dữ kiện đúng `FACTS.md`; "almost no heat" giữ đúng "minimal heat" của nguồn, kể cả trong điệp khúc

## A. Music Direction

- **Phong cách tổng thể:** Playful Kids Pop + Funny Educational Song + Bouncy & Catchy; "tiệc disco que phát sáng" trong một đêm lạnh.
- **Giọng:** La giáng trưởng · **BPM** theo phần: móc 120, "Let's zoom in!" 128, buồng sáng 112, điệp khúc 1 120, sổ / gag 116 (cảnh nhạc 112–132), điệp khúc 2 + câu hỏi 120 · **Điệu riêng của tập** (`SIGNATURE`): `disco`.
- **Nhạc cụ chính:** bassoon, marimba, celesta, trumpet (giai điệu điệp khúc), xylophone, sáo, trombone, glockenspiel; dàn dây spiccato, đàn hạc, ukulele, pizzicato; bộ gõ disco, phách gỗ, tom, chổi, vỗ tay.
- **Cảm xúc:** mở đầu buồn cười, tò mò (nảy hài, "run cầm cập") · diễn biến kỳ diệu, khám phá (phiêu lưu trong đèn) · cao trào vỡ lẽ (điệp khúc 1, disco đầy đủ) và cao trào hài (bùng chói, phi nước kiệu 132) · kết vui, đọc theo (điệp khúc 2), mời gọi (câu hỏi).
- **Bài hát của tập** (`SONG`): "Campfire Glow", 6 phần (móc A 120 `Ab Db` · B 128 `Db Ab` · C 112 `Ab Fm Db Eb` · D 120 `Ab Eb Db Eb` · E 116 `Db Ab` · F 120 `Eb Ab Eb Db`). **Motif** = giai điệu điệp khúc `1:1 3:1 5:1 6:.5 5:.5 5:.5 1:1.5` (La giáng – Đô – Mi giáng leo lên mỗi phách một bậc như ánh sáng bừng, rồi hạ về). **Điệp khúc** "Mix, pop, glow! Almost no heat!" ×2 (9,0 s và 20,0 s), trumpet chơi giai điệu dưới câu, vỗ tay phách 2 và 4.

| Cảnh | Thời gian | Phong cách | Điệu · BPM | Nhạc cụ hát chính | Năng lượng |
|---|---|---|---|---|---|
| móc · run cầm cập | 0–3,6 | Funny Comedy | hop · 120 (song) | bassoon (marimba gõ nhanh) | 2 |
| "Let's zoom in!" | 3,6–5,5 | Bouncy Rhythm | disco · 128 (song) | marimba | 3 |
| buồng sáng | 5,5–8,8 | Magical Adventure | quest · 112 (song) | celesta | 2 |
| điệp khúc 1 | 8,8–12,65 | Happy Kids | disco · 120 (song) | trumpet | 3 |
| chụp → sổ | 12,65–13,55 | (viết tay) | jingle | marimba, đàn hạc | 2 |
| sổ | 13,55–16,15 | Happy Kids | bounce · 116 | xylophone | 2 |
| về trại · khen | 16,15–18,7 | Cute & Sweet | sunny · 112 | sáo | 2 |
| bùng chói | 18,7–19,85 | Epic Cartoon | gallop · 132 | trombone | 3 |
| điệp khúc 2 | 19,85–22,75 | Happy Kids | disco · 120 (song, reprise) | trumpet | 3 |
| câu hỏi | 22,75–25 | Playful Cartoon | skip · 120 (song) | glockenspiel | 2 |

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem [`SOUND-PLAN.md`](SOUND-PLAN.md) (Music Timeline có cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối *(sinh tự động)* trong `SOUND-PLAN.md`. Nhịp và cách nhấn: "MIX, | POP, | GLOW! | al-MOST no HEAT!", mỗi chữ của nửa đầu một phách (đúng nhịp đọc của bản nói: 0 · 0,5 · 1,0 s), trẻ giơ ba ngón tay theo ba chữ; nửa sau hạ về La giáng ở "heat".

## D. AI Music Generation Prompts *(sinh tự động: `SOUND-PLAN.md`)*

Xem `SOUND-PLAN.md` (chỉ để tham khảo; nhạc trong phim tổng hợp bằng code, không có giọng hát).

## E. Sound Effects Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Bảng đầy đủ từ `events.json` trong `SOUND-PLAN.md`; phác ở mục 8.

## F. Final Audio Checklist

- [ ] Nhạc có sinh động không? · [ ] Có thay đổi theo cảnh không? · [ ] Lời thoại có giai điệu không?
- [ ] Có đoạn nhạc dễ nhớ không? · [ ] Lời có rõ, vào phách không? · [ ] Nhạc nền có lấn át giọng không?
- [ ] SFX có khớp hành động không? · [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

(Chủ kênh nghe và đánh dấu; số đo liên quan ở báo cáo cuối file.)

## G. Vocal & Musical QC

- **Trước khi dựng:** từ khó: "luciferin / luciferase" không nói trong phim (lời dùng "tiny bits", FACTS.md §1); "Mix, pop, glow!" ba từ một âm tiết liền nhau (dễ dính); "heat", "light", "legs" có phụ âm cuối; Blink +8 nửa cung: "glow" dễ bị nghe "go" (đã đổi câu "Watch me shine!"; "glowing" của gag vẫn đúng với giọng `bf_lily`); câu hỏi kết "YOU" viết hoa trên phụ đề → `say` chữ thường.
- **Sau khi dựng:** [`VOCAL-QC.md`](VOCAL-QC.md); kết quả ở báo cáo cuối file.

## H. Thiết kế âm thanh theo cảnh, 4 lớp

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX | Ambient |
|---|---|---|---|---|---|
| hook 0–3,6 | high | L01 curious, L02 playful | nảy hài 120 (bassoon, marimba) | răng va, băng, giật nảy, brrr, khúc khích, bùng sáng | trại đêm (gió trầm, dế xa) |
| zoom 3,6–5,5 | normal | L03 excited | disco 128 (marimba) | giơ kính, kính bật, lao vào | trại đêm |
| lamp 5,5–8,8 | calm | L04 surprised | phiêu lưu 112 (celesta, đàn hạc) | bong bóng, các tia pop | trại đêm |
| chorus1 8,8–12,75 | peak | L05 excited (điệp khúc) | disco đầy (trumpet chơi điệp khúc) | pop, bừng sáng, GLOW!, nhiệt kế, tích, lùi ra, nháy mắt, chụp | trại đêm |
| album 12,75–16,6 | normal | L06 proud | pop nảy 116 (xylophone) | dán, ding, zip, đếm, nhảy, đớp, lật trang | phòng giấy |
| praise 16,6–18,7 | calm | L07 happy | nắng ấm 112 (sáo, đàn hạc) | ngượng | trại đêm |
| blaze 18,7–19,85 | peak | L08 playful | phi nước kiệu 132 (trombone), "ta-da" | FWOOM, hả?, dịu lại | trại đêm |
| chorus2 19,85–22,75 | high | L10 happy (điệp khúc) | disco reprise (trumpet) | xoa tay, đuôi nháy ×3, băng lấp lánh | trại đêm |
| cta 22,75–25 | normal | L09 happy | shuffle 120 (glockenspiel) | đẩy máy, chữ móc, vòng sáng | trại đêm |

"Sợ hãi" không có trong tập; cái lạnh làm thành buồn cười (run cầm cập, "BRRR!"), cú bùng chói là giật mình vui (Miss Loupe nheo mắt nhưng vẫn cười).

## Ghi chú sản xuất · Báo cáo giao

**Kết quả (26/11/2026):** [short-008.mp4](short-008.mp4) (1080×1920, 30 fps, 25,0 s, −13,8 LUFS, đỉnh −3,0 dBTP), phụ đề [short-008.srt](short-008.srt), ảnh bìa [poster-shorts-9x16.jpg](poster-shorts-9x16.jpg) và [thumbnail-16x9.jpg](thumbnail-16x9.jpg), [storyboard.jpg](storyboard.jpg), [modelsheet.jpg](modelsheet.jpg) (vẽ lại bằng mã mới, nhân vật v2; `build.sh` nay vẽ cả hai), [SOUND-PLAN.md](SOUND-PLAN.md), [VOCAL-QC.md](VOCAL-QC.md). Dựng lại bằng `sh films/short-008/build.sh`.

**Ghi chú sản xuất (lượt 11/2026b):**
- `voice_regen.py --adopt` một lần trên bộ giọng cũ: L01, L03, L04, L07 (Miss Loupe, đã ở .765 / .9 như SHORT-015) giữ file cũ; L06 giữ bản nói cũ và được `emote.py` uốn ngữ điệu (proud); tạo mới L02 ("Watch me shine!"), L05 / L10 (điệp khúc, 2,73 s), L08 (tốc độ .8), L09 (câu hỏi kết, .684, 1,56 s). Cả hai Whisper nghe đúng mọi câu.
- Thử trước khi chốt lời: "Watch me glow!" (Blink +8 nửa cung) bị base.en nghe "Watch me go"; "Watch my tail glow!" → "…tail gun", "Watch this glow!" → "…globe"; "Watch me shine!" và "Hey, watch this!" qua cả hai. Điệp khúc có chấm than giữa câu dài 2,99 s; `say` chỉ dấu phẩy 2,73 s. L08 ở .8 vẫn qua cả hai Whisper (bản .85 có dấu ba chấm bị base.en nghe "I know it's living").
- Mốc từ của Whisper ở điệp khúc lệch ("pop" 0,80–0,85 s, "glow" 0,88 s) → đo lại trên file giọng bằng năng lượng và độ hữu thanh (Mix 0,02 · pop 0,52 · glow 1,00 · almost 1,58 · no 1,97 · heat 2,18 s, `CHW` trong `timeline.js`); giai điệu điệp khúc viết lại theo đúng nhịp đọc (mỗi chữ của "Mix, pop, glow" một phách).
- Bỏ các cảnh dưới chuẩn "luôn vui tươi" của bản cũ: móc rón rén ở Fa thứ, dừng nhịp "Watch this!", nhiệt kế rón rén 100 BPM, nhịp "ồ" 96 BPM, khen đung đưa 104 BPM. Mọi cảnh ở giọng trưởng, ≥ 108 BPM.
- Hình: chữ móc tâm y 640 (nhích lên so với 'mid' để không đè vòng kính), máy đặt thấp trong 3 s đầu (mặt Miss Loupe y ≈ 1300, Blink ≈ 1200), "BRRR!" dời lên góc trên phải; kính ghi `mag` / `pan` (đẩy sát khi các tia sáng nhanh dần, lùi ra ở "glow", lia sang nhiệt kế); điệp khúc 2 mới (hơ tay, đuôi nháy ba nhịp, băng lấp lánh); cuối phim máy về đúng khung đầu (`hookCam(0)`).
- Lần dựng 1: 87 đạt · 6 cảnh báo. Đã sửa:
  - nhạc đệm dưới lời 8,2 dB: 73 % năng lượng nhạc của mọi khoảng trống nằm ở 11,6–13,75 s (cao trào điệp khúc 1 kéo qua cú chụp, marimba, đàn hạc) → cảnh âm thanh "nháy mắt" năng lượng thường, hạ nhạc ở khoảng trống đó, nâng nhạc dưới câu giải thích trong cảnh êm (1,5) → 5,7 dB;
  - chủ đề của tập 0 lần → chủ đề đi nhịp móc kép, vào khoảng trống 1 s sau điệp khúc 1;
  - "pop nảy + xylophone" đã quen ở 3 tập → cảnh sổ đổi sang piano đồ chơi;
  - L08 4,8 âm tiết/s, từ nhấn "glowing" chỉ +0,1 nửa cung (cuối câu cao độ đi xuống) → nhấn "not", tốc độ .85 rồi .8; L09 4,2 âm tiết/s → tốc độ .684;
  - điểm chuyển động 8,43 s không có tiếng (tấm phụ đề của câu giải thích rời đi) → bong bóng xanh lùa vào đúng lúc đó; biểu cảm giảng giải giữ tới khi điệp khúc vào.
- Lần dựng 3: 91 đạt · 2 cảnh báo: nhạc lùi dưới câu theo phách 5,1 dB (sau khi nâng nhạc dưới lời). Bước "lấp lỗ im" của nhạc bù lại khoảng một nửa mức hạ của `LEVEL`, nên chỉnh thẳng độ sâu duck dưới câu theo phách (.46 → .61, gần bằng câu nói vì phim nói gần liền); ba số đo đạt cùng lúc: duck 8,8 / 6,7 dB, nhạc đệm dưới lời 5,7 dB, lời rõ thấp nhất 12,4 dB. Tiếng "run cầm cập" dưới câu móc nhỏ lại (`FXG`).
- Lần dựng 4 (chạy `build.sh` trọn từ đầu): 93 đạt · 0 cảnh báo · 0 chưa đạt. Sau đó chỉ vẽ lại `modelsheet.jpg` / `storyboard.jpg` ở đúng cỡ cũ (1920×1440 / 1920×1620, đã sửa trong `build.sh`).
- Khung tĩnh / vùng che: `safezone.mjs` không còn đoạn nào trong vùng che; khung cuối khớp khung đầu (chênh 2,0/255).

### Bảng `qa.py` (`out/qa.json`, lần chạy `build.sh` cuối)

**93 đạt · 0 cảnh báo · 0 chưa đạt.**

| Nhóm | Số mục | Kết quả | Số đo chính |
|---|---|---|---|
| 1 Hook | 7 | đạt hết | lời đầu 0,13 s; chuyển động giây đầu 4,54, 1–2,5 s 8,40; 11 cue trong 0–3 s |
| 2 Giữ chân | 7 | đạt hết | tốc độ lời 1,92 từ/s; câu cửa miệng có hành động 4,46 |
| 3 Nội dung | 1 | đạt | người nói có trên hình mọi câu sau 3 s |
| 4 Âm thanh | 17 | đạt hết | −13,8 LUFS, −3,0 dBTP; lời rõ thấp nhất 12,4 dB; nhạc đệm dưới lời 5,7 dB, 3,1 nốt / giây lời; đổi cảnh nghe ra 9/9; chủ đề của tập 1 lần |
| Sound Design Plan | 12 | đạt hết | 7 phong cách, 8 nhạc cụ hát chính, 10 họ; BPM 112–132; disco 35 %; không trùng 15 Short khác |
| 5 Hình ảnh | 7 | đạt hết | không chạm vùng giao diện; mặt vui mọi khung; độ rực 0,60; chớp sáng tối đa 2 lần/giây |
| 6 Xem lại | 4 | đạt hết | khung cuối nối khung đầu 2,0/255; chữ móc trở lại |
| 7 Giọng | 3 | đạt hết | Miss Loupe 198 Hz, Blink 327 Hz, Albie 101 Hz; gần nhất 8,6 nửa cung |
| 8a–8d Chuẩn mới | 18 | đạt hết | 25,0 s; 6 nhịp; 19 cú, nhịp đổi hình dài nhất 1,6 s, 18/19 cú đo thấy; chữ móc y 393–890; 69 % số từ vào phách; điệp khúc ×2 (8,9 và 19,9 s); motif 2 lần; Miss Loupe 200 Hz (−0,2 nửa cung so với SHORT-015), dải ngữ điệu 8,5; duck 8,8 / 6,7 dB; 44 loại tiếng, 3 chuỗi |
| 9 Vocal QC | 12 | đạt hết | 0 LỖI · 0 CẦN NGHE |
| 10 Âm thanh theo cảnh | 5 | đạt hết | LRA 4,9 LU; cao trào – cảnh êm +4,1 LU; nền 100 % số giây; 100 % điểm chuyển động mạnh có tiếng |

Không còn mục CẢNH BÁO nào để ghi lý do.

### VOCAL-QC.md (mục A và G)

- **A. Bảng phân tích lỗi:** không phát hiện lỗi đo được (0 LỖI, 0 CẦN NGHE trên 10 câu).
- **G. Final Quality Checklist:** 12/12 tiêu chí đo được ĐẠT (phát âm, không sai từ, không nuốt âm, không lặp từ, giai điệu, không méo, tốc độ, nhịp, cảm xúc / nhấn nhá, nhất quán giọng, không bị nhạc che, phụ đề khớp). Phần chỉ nghe / xem được: **chủ kênh cần nghe** (người dựng không nghe được bằng tai; mọi kết luận ở trên là số đo).

### Thiết kế âm thanh theo cảnh (4 lớp) · LRA

Bảng đầy đủ trong [`SOUND-PLAN.md`](SOUND-PLAN.md) mục "Thiết kế âm thanh theo cảnh (4 lớp)" (khớp mục H ở trên; thêm cảnh âm thanh "wink" năng lượng thường từ hết điệp khúc 1 tới cú chụp). LRA 4,9 LU (4–9); cao trào (−12,0 LUFS ngắn hạn) to hơn cảnh êm (−16,1) +4,1 LU.

### Checklist thủ công (`_shared/QUALITY.md` cuối file, §8.5, §9.5, §10)

Phần đo được đã kiểm (khung tĩnh 0 / 1,5 / 2,7 / 3,4 / 5–12,4 / 13–25 s, vùng che, vòng lặp, storyboard). Phần nghe / xem bằng tai mắt để chủ kênh duyệt:
- [x] 0–1 s gây chú ý (hơ tay, run, chữ móc) · 1–2 s băng mọc, giật nảy "BRRR!" · 2–3 s "Watch me shine!"
- [x] Mỗi 3–5 s có chuyện mới (bảng mục 4); có gag (khen → ngượng → chối, đuôi bùng chói) và bất ngờ (buồng sáng bừng lên)
- [x] Nội dung đúng `FACTS.md` ("tiny bits", "almost no heat"); phù hợp 4–8 tuổi; thông điệp thấy được (tay vẫn lạnh, nhiệt kế chỉ nhích một nấc)
- [x] Mặt nhân vật vui ở mọi khung (`qa.py`); nhạc giọng trưởng, không cảnh hồi hộp
- [x] Chuyển cảnh kính → sổ có chuyển động nối; cảnh cuối gợi lại câu móc; vòng lặp liền
- [x] Không kêu gọi bình luận / đăng ký; câu hỏi kết cho trẻ trả lời to
- [ ] Nghe lại cả phim: nhạc sinh động, đổi theo cảnh; lời vào phách; điệp khúc dễ nhớ; lời rõ (chủ kênh nghe)
- [ ] Giọng từng nhân vật như các tập trước (Miss Loupe như SHORT-015, số đo đạt); Blink và Albie nay có uốn ngữ điệu theo cảm xúc, Blink ở L08 chậm hơn (.8) (chủ kênh nghe)
- [ ] Xem ở cỡ điện thoại: chữ móc to, giữa phía trên; mỗi 2–4 s có thay đổi có mục đích (chủ kênh xem)
- [ ] Bản đã lên lịch dùng nhân vật v1; bản này là v2 (chủ kênh quyết định)
