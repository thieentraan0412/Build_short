# SHORT-005 · How Ants Say Hello: Tap, Tap! 🐜 — Treatment (chuẩn 11/2026b)

> Dựng lại theo chuẩn của SHORT-016 ([`Task.md`](../../Task.md) 23/11/2026: "update từ short 1 đến short 10 theo short 16"), như SHORT-011…013 và SHORT-002, 003. Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md); quy tắc: [`_shared/QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Giữ câu chuyện, cảnh đặc trưng (mây mùi chỉ kính mới thấy: cùng mùi bạc hà thì "ding-dong", mùi cam thì "Nope!"), gag (Crumb chạm râu vào mặt kính "squeak", râu xoăn tít: *"You don't smell like home!"*) và vòng lặp (mây mùi bạc hà phồng ra, mở về khung đầu) của bản 24 s. Bản treatment cũ (06/11/2026) nằm trong lịch sử git.

**Tựa đăng YouTube:** *How Ants Say Hello: Tap, Tap! 🐜 | Big Secrets of Tiny Bugs* · **Loại:** bản B (25,0 s) · **Ngày đăng:** Thứ Tư 25/11/2026 (bản 24 s đã lên lịch; bản này là bản dựng lại)
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-005), dữ kiện và nguồn [`FACTS.md`](FACTS.md) (không thêm dữ kiện mới), SHORT-004 (tập A cùng tuần có nhịp phụ "Tap, tap, hello!": không lặp vụn bánh, mặt đất vườn, nhạc diễu hành).
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học** (đúng phạm vi nguồn): kiến chạm râu để *ngửi* (râu là cơ quan ngửi chính, "like noses" là phép so sánh); mỗi nhà kiến có một mùi chung, cùng mùi là cùng nhà, kiến lạ khác mùi thì bị từ chối (FACTS.md §1–§4).
- **Vì sao trẻ 4–8 tuổi tò mò:** câu móc hỏi chính trẻ ("What if you said hello with a sniff?"); chào nhau là việc trẻ làm mỗi ngày; mùi "nhìn thấy được" trong kính là thứ chỉ phim mới cho xem.
- **Khoảnh khắc wow:** kính r 300 px bay lên trùm hai cái đầu; trong kính nền tối lại, mây mùi bạc hà hiện quanh mỗi chú kiến, kính phóng ×1,65 vào hai đầu râu đúng chữ "antennae", làn mùi bay vào đầu râu, "ding-dong", hai mây mùi hoà làm một ở điệp khúc 1.
- **Không trùng:** SHORT-004 chỉ có một nhịp phụ chạm râu với vụn bánh; tập này là cành cây làm cầu, mây mùi, chú kiến lạ trông y hệt. Nhạc là valse 3/4 (điệu riêng `waltz` / `waltzfloat` của tập), khác diễu hành của SHORT-004.
- **Ba cấu trúc đã cân nhắc (lượt dựng lại):**

| | Cấu trúc | Ưu | Nhược |
|---|---|---|---|
| A | Giữ nguyên bản 24 s, chỉ thêm `tune` và đổi hai cảnh hồi hộp sang giọng trưởng | Ít rủi ro | Không có điệp khúc ×2; trời hồng làm Miss Loupe chìm vào nền (QUALITY.md §5); chữ móc ở mép trên; kính r 250 |
| B | Thêm điệp khúc mới "Tap, tap! Same smell? Same home!" | Có tiếng "tap" cho trẻ gõ theo | Mỗi lần dài thêm ~0,9 s: quá 25 s |
| C | **"Same smell? Same home!" là điệp khúc** (câu vần sẵn có của bí mật), lần 2 khi Miss Loupe lại soi kính lên Crumb và chị kiến chạm râu; bỏ câu "Hello, lens!" (Crumb vẫy cái kính, không lời) để có chỗ | Điệp khúc chính là bí mật; lần 2 thấy lại mây mùi ngay trước câu hỏi kết; bỏ được tấm phụ đề 2 từ "Hello, lens!" | Mất một câu thoại của Crumb (thay bằng hành động vẫy) |

  **Chọn C.** 24 → 25 s.
- **Rủi ro và cách xử lý:** câu hỏi kết ở .765 thì dài hơn → để vào ô Mi7 cuối cùng của bài, vẫn ≤ 2 s (1,46 s). Miss Loupe dưới kính lớn dễ có mặt thấp hơn tấm phụ đề → máy nghiêng xuống khi soi (đầu râu ở y ≈ 760), mặt cô ở y ≈ 1160–1230. Chú kiến lạ và chị kiến **cố ý trông y hệt** (FACTS.md §3: cùng loài chỉ khác tỉ lệ mùi), khác nhau bằng mây mùi trong kính; Crumb (hổ phách, dáng rig) khác hẳn hai chị kiến nâu.

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | máy lao vào cành cây; Crumb và chị kiến chạm râu "tách" ở 0,5 s và 1,0 s (hai phách "pa-pa"), Crumb tròn mắt, nảy lên | chữ SNIFF / HELLO?! ở giữa phía trên (`hookStack('mid')`, y ≈ 476–928), mặt Crumb ở y ≈ 1076 | valse chạy từ giây 0, chữ nảy "boing · pop", "tách, tách" |
| 1–2 s nhân vật phản ứng | hai chú kiến hít hít, Crumb nảy theo mỗi tiếng hít, chị kiến gật; máy đẩy liền ×1,06 → ×1,24 | câu móc "What if you said hello with a sniff?" đọc vào phách (tune half-sing) | "khịt" ×2 |
| 2–3 s bí ẩn chưa giải | Crumb quay phắt ra người xem, nảy lên, vẫy; chữ móc thu lại | Crumb: *"That's how I say hi!"* (2,9 s, ngay khi chữ móc rời đi) | "vút" quay người, chữ thu nhỏ |

Không phụ đề khi chữ móc trên hình (`cardsOf` hide 0–2,9 s).

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,9 s | Máy lao vào; chạm râu "tách, tách"; hít hít; Crumb quay ra | Miss Loupe (lời dẫn của móc, ngoài hình): *What if you said hello with a sniff?* |
| Setup | 2,9–5,9 s | Crumb trả lời người xem; máy hạ ngang tầm kiến, Miss Loupe trượt vào; kính lớn bật lên trên hai cái đầu | Crumb: *That's how I say hi!* · Miss Loupe: *Let's zoom in!* |
| Discovery | 5,9–10,5 s | Trong kính mây mùi hiện quanh mỗi chú kiến; kính phóng vào hai đầu râu đúng chữ "antennae", chạm lại ở "noses"; làn mùi bay vào đầu râu, "ding-dong"; **điệp khúc 1**: hai mây mùi hoà làm một, chữ SAME SMELL!; dụi đầu, tim | Miss Loupe: *Their antennae are like noses!* · *Same smell? Same home!* |
| Surprise | 10,5–20,6 s | Chú kiến trông y hệt đi tới, mây mùi cam; chạm râu, lóe cam, dấu X; nhún vai đi về; "chụp" → sổ, Albie đếm chân; **gag**: Crumb vẫy cái kính, chạm râu "squeak, squeak", râu xoăn tít, hít hít | Crumb: *Hey, who's that?* · Miss Loupe: *Nope!* · Albie: *Six legs? In you go!* · Crumb: *You don't smell like home!* |
| Payoff | 20,6–23,0 s | Miss Loupe bật lên, kính trùm hai cái đầu (mây mùi bạc hà lại hiện); Crumb và chị kiến chạm râu đúng hai chữ "Same"; **điệp khúc 2**; tim | Miss Loupe: *Same smell? Same home!* |
| CTA | 23,0–25 s | Crumb quay ra vẫy người xem, Miss Loupe chỉ ra; chữ móc trở lại; Miss Loupe bay lên; mây mùi phồng ra, mở về khung đầu | Miss Loupe: *How do YOU say hi?* |

Khai báo trong `BEATS` của [`timeline.js`](timeline.js). **Thông điệp:** kiến "chào" bằng cách ngửi: chạm râu để biết có cùng nhà không. Trẻ trả lời bằng cách mình chào (vẫy tay, nói "Hi!").

## 4. Storyboard chi tiết theo timeline

Mỗi 2–4 s một thay đổi có mục đích; khớp `SHOTS` trong `timeline.js` (17 cú).

| # | Thời gian | Khung hình | Máy quay | Chuyện xảy ra | Vì sao |
|---|---|---|---|---|---|
| 1 | 0:00 | Trung, ngang tầm kiến, máy cao | lao vào | chạm râu "tách", chữ móc nảy | hành động ở khung 0 |
| 2 | 0:01,5 | Trung | đẩy liền | hít hít, Crumb nảy | phản ứng bằng hành động |
| 3 | 0:03,75 | Trung | hạ xuống | Miss Loupe trượt vào từ phải | người dẫn vào |
| 4 | 0:05,7 | Kính r 300 | nghiêng xuống, phóng ×1,15 | mây mùi hiện | "Let's zoom in!" |
| 5 | 0:06,1 | Trong kính ×1,65 | phóng vào đầu râu | đầu râu chạm đúng "antennae" | bí mật 1: râu là mũi |
| 6 | 0:08,2 | Trong kính ×1,08 | lùi ra | "ding-dong", SAME SMELL! | bí mật 2: cùng mùi |
| 7 | 0:09,4 | Trong kính ×1,22 | đẩy | hai mây mùi hoà làm một | điệp khúc 1 "Same home!" |
| 8 | 0:11,4 | Trong kính | trượt sang trái | chú kiến lạ, mây mùi cam | bất ngờ: trông y hệt |
| 9 | 0:12,9 | Trong kính ×1,3 | rung | lóe cam, dấu X | "Nope!" |
| 10 | 0:14,26 | — | xuyên mặt kính → sticker → sổ | "chụp" | chuyển cảnh có chuyển động nối |
| 11 | 0:15,7 | Trang sổ | đẩy vào Albie (giữ tới khi lật trang) | đầu trang đếm chân, nảy ở "go!", Crumb ló vào | câu cửa miệng có hành động |
| 12 | 0:17,65 | — | lật trang | về cành cây | mở gag |
| 13 | 0:18,65 | Trung | đẩy, rung | Crumb chạm râu vào mặt kính, SQUEAK! | gag |
| 14 | 0:20,3 | Trung, kính r 230 | đẩy ×1,25 | Miss Loupe bật lên, kính trùm hai cái đầu | điệp khúc 2 |
| 15 | 0:21,9 | Trong kính | — | chạm râu lần hai, tim | trẻ đọc theo "Same home!" |
| 16 | 0:23,0 | Trung | lùi nhẹ | Crumb vẫy người xem, Miss Loupe chỉ ra | câu hỏi kết |
| 17 | 0:24,15 | Trung → khung đầu | về máy của móc | chữ móc trở lại, mây mùi phồng ra | vòng lặp liền |

**Không làm** (lỗi đã gặp): trời hồng sau Miss Loupe hồng đỏ (bản 24 s); cảnh rình rập ở Pha♯ thứ; kính đứng một bố cục suốt cảnh soi; tấm phụ đề 2 từ không phải thán từ ("Hello, lens!").

## 5. Chuyển động và góc quay

- **Máy:** `twigCam()` của cành cây: lao vào và đẩy liền ở móc (máy cao, cy 905), hạ về khung trung khi Miss Loupe vào, nghiêng xuống ×1,3 khi soi (đầu râu ở y ≈ 760), trượt sang trái theo chú kiến lạ rồi quay lại; `albumCam()` của trang sổ (đẩy vào Albie khi đếm chân, lùi khi Crumb ló vào); `gagCam()` (đẩy và rung ở "squeak", đẩy ×1,25 ở điệp khúc 2, lùi ở câu hỏi, về đúng máy của khung đầu trước khi chữ móc trở lại).
- **Kính:** r 300 px khi soi, ghi `mag` / `pan` (`loupe(…, { mag, pan })`): ×1,15 → ×1,65 (đầu râu) → ×1,08 (hai mây mùi) → ×1,22 (điệp khúc) → ×1,06 (chú kiến lạ) → ×1,3 (dấu X). Điệp khúc 2: kính r 230 (cảnh) trùm hai cái đầu, ×1,1.
- **Nhân vật:** `LOOK.v = 2`, `LOOK.cheer = true` (bản cũ v1). Crumb nảy theo mỗi cú chạm / hít, quay ra vẫy; chị kiến gật theo tiếng hít và cú chạm. Biểu cảm của Miss Loupe theo màu câu (`tune.mode`).
- **Chuyển cảnh:** "chụp" → xuyên mặt kính → sticker → trang sổ (`stickerMatchCut`); lật trang về cành cây; mây mùi bạc hà phồng ra mở về khung đầu. Mỗi chuyển cảnh một tiếng riêng.
- **Nền:** trời xanh da trời có tia sáng nhạt (`SKY` trong `props.js`) thay trời hồng, mặt trời dời ra mép phải (ngoài khối chữ móc).

## 6. Text và phụ đề

- Chữ trên hình: SNIFF / HELLO?! (móc và trở lại cuối), SAME / SMELL!, dấu X, nhãn sticker "Sniff / to say hi", SQUEAK!. Bỏ hai chữ TAP! của bản cũ (chồng lên chữ móc ở vị trí mới).
- Phụ đề: ≤ 7 từ mỗi tấm (`cardsOf`), mỗi tấm một câu, chữ hiện theo mốc từ thật (`voice/words.js`); từ nhấn (`em`) bằng màu và cỡ; từ khoá của bí mật (`SECRET.kw`): **antennae, sniff, smell, home, hi**.
- Vùng an toàn Shorts: phụ đề ở `SAFE.subY`; Crumb ló vào trang sổ cao hơn (mặt y < 1250 khi có phụ đề).

## 7. Voiceover (lời đọc theo phách, Sing-along)

Giọng ([`voices.js`](../../_shared/voices.js)): Miss Loupe `af_heart` như SHORT-015 (lời dẫn .765, câu cửa miệng .9, không uốn ngữ điệu, không vang); Crumb `af_jessica` +5 nửa cung ở tốc độ chuẩn .85 (chậm hơn thì Kokoro thêm "uh" đầu câu); Albie `bm_lewis` .8. **Không ai hát.** 71 % số từ đọc vào phách (7/11 câu).

| Câu | Ai | Lời | Màu | Phách (`tune`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Miss Loupe | What if you said hello with a sniff? | half-sing | 0,25 s · `3 3 3 5 6 5 4 3 2` | | hello, sniff | `pace .76` (tốc độ .684, như L09 của SHORT-016): ở .765 là 4,5 âm tiết/s; nay 4,1 |
| L02 | Crumb | That's how I say hi! | half-sing | 3,0 s · `5 1' 7 6 5` | | how | uốn ngữ điệu proud; từ nhấn "how" (đỉnh cao độ tự nhiên của câu; "hi" rơi xuống cuối câu, thấp hơn cả câu 1 nửa cung) |
| L03 | Miss Loupe | Let's zoom in! | half-sing (`CATCH_TUNE.zoom`) | 4,75 s | | zoom | câu cửa miệng .9, giữ file cũ |
| L04 | Miss Loupe | Their antennae are like noses! | sing-talk | 5,98 s · `5 5 6 5 3 4 3 2` | | antennae, noses | giữ file cũ |
| L05 | Miss Loupe | Same smell? Same home! | sing | 8,41 s · `3:1 5:2 · 6:1 5:1` | **smell** ×2 | smell, home | giữ file cũ (câu bí mật cũ thành điệp khúc) |
| L06 | Crumb | Hey, who's that? | nói | — | | who | uốn ngữ điệu curious |
| L07 | Miss Loupe | Nope! | nói | — | | nope | câu cửa miệng .9 |
| L08 | Albie | Six legs? In you go! | nói | — | | legs | câu cửa miệng, uốn ngữ điệu proud |
| L10 | Crumb | You don't smell like home! | nói | — | | smell, home | uốn ngữ điệu playful |
| L12 | Miss Loupe | Same smell? Same home! | sing | 20,71 s | **smell** | smell, home | điệp khúc lần 2 (mới), trong 6 s cuối |
| L11 | Miss Loupe | How do YOU say hi? | half-sing | 23,1 s · `1' 7 · 5 6 2'` | | you, hi | CTA, `say` chữ thường, .765 (bản cũ .9) |

Bỏ: L09 Crumb *"Hello, lens!"* (thành hành động vẫy cái kính; tấm phụ đề 2 từ không phải thán từ). Tốc độ: câu nói ≤ 3,5 âm tiết/s. Câu theo phách bắt đầu sớm hơn phách 0,12 s, độ dài là độ dài thật của bản nói.

## 8. SFX và nhạc nền

- Hook: chữ nảy, "whoosh" lao vào, "tách, tách" (chuỗi, đúng phách pa-pa), "khịt" ×2 (chuỗi), quay người nảy lên, chữ thu nhỏ.
- Miss Loupe vào: "vút" trượt vào; Crumb quay lại: "blip"; kính lớn: riser + còi trượt; mây mùi hiện: "phù" + lấp lánh.
- Kính: hai cú chạm râu (chuỗi, dải cao dưới lời), làn mùi (còi cao + lấp lánh), "ding-dong" cùng mùi, chữ SAME SMELL! bật, hai mây mùi hoà "bloop", dụi đầu, tim.
- Chú kiến lạ: bước chân "tách" (chuỗi 9 bước), quay người, kính trượt, chạm râu (chuỗi), làn mùi cam, "bonk" dấu X, nhún vai, bước về, kính quay lại, "tink", "chụp".
- Sổ: giấy, dán sticker, "ding", Albie đếm (chuỗi), "go!" nảy, Crumb ló vào.
- Gag: lật trang, bước chân Crumb, "squeak, squeak", "boing" râu xoăn, "khịt", Miss Loupe cười (xylophone), Miss Loupe bật lên với kính, hai cú chạm râu của điệp khúc 2 (chuỗi), tim, Crumb vẫy (ta-da nhỏ), chữ móc trở lại, Miss Loupe bay lên, mây mùi phồng ra tới đúng điểm lặp.
- Nhạc từng cảnh: mục A và [`SOUND-PLAN.md`](SOUND-PLAN.md).

## 9. CTA

*"How do YOU say hi?"* (23,0 s, 1,46 s, trong 4 s cuối): câu hỏi cho trẻ trả lời to và làm thật (vẫy tay, nói "Hi!"), nối với câu móc "What if you said hello with a sniff?" và nhãn sticker "Sniff to say hi" (từ khoá **hi**). Không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [x] `sh films/short-005/build.sh` chạy trọn; `qa.py` không còn CHƯA ĐẠT; mọi CẢNH BÁO đã sửa hoặc ghi lý do (báo cáo cuối file)
- [x] Checklist thủ công cuối `QUALITY.md` và §8.5 (phần đo được; phần nghe / xem bằng tai mắt: chủ kênh duyệt)
- [ ] Final Audio Checklist (mục F): chủ kênh nghe
- [x] Dữ kiện đúng `FACTS.md`; điệp khúc là câu bí mật cũ, không nói thêm điều nguồn không nói

## A. Music Direction

- **Phong cách tổng thể:** Nursery Rhyme + Cute & Sweet: một điệu valse chào nhau ("um-pa-pa"), hộp nhạc và phong cầm, vỗ tay "pa-pa" cho trẻ vỗ theo; xen một đoạn nảy 4/4, stride hài và polka lon ton cho các cảnh hài.
- **Giọng:** La trưởng · **BPM** theo phần: 120 (móc, 3/4, 0–4,3 s) · 132 ("Let's zoom in!", 4/4, 4,3–5,7 s) · 108 (trong kính, 3/4, 5,7–8,41 s) · 126 (điệp khúc 1, 3/4, từ 8,41 s) · 126 (điệp khúc 2 và câu hỏi, 3/4, 20,71–25 s; ba ô kết đúng ở 25 s); cảnh nói thường: 112 (stride), 116 (sổ), 132 (polka) · **Điệu riêng của tập:** `waltz`, `waltzfloat` (Tap-Tap Waltz).
- **Nhạc cụ chính:** pizzicato, đàn hạc, hộp nhạc (celesta), phong cầm, vibraphone, vỗ tay, chổi trống; thêm xylophone, piano, bongo, sáo, tuba, bassoon, mõ, ukulele, piano đồ chơi, kazoo, glockenspiel, marimba theo cảnh.
- **Cảm xúc âm nhạc:** mở đầu tò mò, dễ thương · diễn biến kỳ diệu · cao trào ấm "cùng nhà" (valse phong cầm) · kết vui, mời gọi.
- **Bài hát của tập** (`SONG`): 5 phần (bảng trên), **motif** = điệp khúc `3:1 5:2 6:1 5:1` (mi–sol, la–sol: câu hỏi rồi câu đáp), **điệp khúc** "Same smell? Same home!" (vibraphone chơi giai điệu dưới câu), 2 lần (8,3 s và 20,6 s). Bản cũ có cảnh rình rập Pha♯ thứ 96 BPM và cảnh lắng "hush" 100 BPM: nay mọi cảnh giọng trưởng, ≥ 108 BPM.

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem [`SOUND-PLAN.md`](SOUND-PLAN.md) (Music Timeline có cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối *(sinh tự động)* trong `SOUND-PLAN.md`. Nhịp và cách nhấn: "SAME smell? | SAME home!": hai chữ "Same" rơi đúng phách 1 của hai ô valse (La, Rê); ở lần 2, Crumb và chị kiến chạm râu đúng hai chữ "Same".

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

- **Trước khi dựng:** từ khó: "antennae" (bản cũ: base.en nghe "Antony" khi đứng đầu câu → giữ "Their antennae…"); "who's that" (Whisper thêm "Oh" → "Hey, who's that?"); "nest" (nghe "master" → câu gag "You don't smell like home!"); câu của Crumb giữ tốc độ chuẩn; chữ in hoa "YOU" của CTA đọc bằng `say` chữ thường.
- **Sau khi dựng:** [`VOCAL-QC.md`](VOCAL-QC.md); kết quả ở báo cáo cuối file.

## H. Thiết kế âm thanh theo cảnh, 4 lớp

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX | Ambient |
|---|---|---|---|---|---|
| hook 0–4,3 | high | L01 curious, L02 proud | valse chạm râu 120 (hộp nhạc, đàn hạc) | lao vào, chữ nảy, tách tách, khịt, quay người | bãi cỏ buổi sáng |
| zoom 4,3–5,7 | normal | L03 excited | nảy 132 (xylophone, piano, bongo) | Miss Loupe trượt vào, blip, kính lớn | bãi cỏ |
| nose 5,7–8,41 | calm | L04 surprised | valse lơ lửng 108 (sáo, hộp nhạc rải) | mây mùi hiện, chạm râu, làn mùi, ding-dong | bãi cỏ |
| chorus1 8,41–10,9 | peak | L05 excited (điệp khúc) | valse phong cầm 126 (vibraphone chơi điệp khúc, vỗ tay) | SAME SMELL!, hoà mây mùi, dụi đầu, tim | bãi cỏ |
| stranger 10,9–14,26 | normal | L06 curious, L07 playful | stride hài 112 (bassoon, tuba) → khựng hài | bước chân, kính trượt, chạm râu, bonk, nhún vai, chụp | bãi cỏ |
| album 14,26–18,1 | normal | L08 proud | ukulele nắng 116 (piano đồ chơi) | giấy, dán, ding, đếm, go!, Crumb ló vào, lật trang | phòng giấy |
| gag 18,1–20,6 | high | L10 playful | polka lon ton 132 (kazoo) → khựng hài cho squeak | bước chân, squeak ×2, boing, khịt, cười | bãi cỏ |
| chorus2 20,6–23,0 | high | L12 happy (điệp khúc) | valse phong cầm reprise (vibraphone, vỗ tay) | kính bật lên, chạm râu ×2, tim | bãi cỏ |
| cta 23,0–25 | normal | L11 happy | valse lơ lửng 126 (glockenspiel, đàn hạc) | vẫy ta-da, chữ móc, bay lên, mây mùi phồng | bãi cỏ |

"Sợ hãi" không có trong tập; dấu X khi khác mùi là bất ngờ hài.

## Ghi chú sản xuất · Báo cáo giao

**Kết quả (23/11/2026):** [short-005.mp4](short-005.mp4) (1080×1920, 30 fps, 25,0 s, −13,8 LUFS, đỉnh −2,2 dBTP), phụ đề [short-005.srt](short-005.srt), ảnh bìa [poster-shorts-9x16.jpg](poster-shorts-9x16.jpg) và [thumbnail-16x9.jpg](thumbnail-16x9.jpg), [storyboard.jpg](storyboard.jpg), [modelsheet.jpg](modelsheet.jpg) (mới, vẽ bằng mã mới, nhân vật v2), [SOUND-PLAN.md](SOUND-PLAN.md), [VOCAL-QC.md](VOCAL-QC.md). Dựng lại bằng `sh films/short-005/build.sh` (storyboard / modelsheet: `node core/render/still.mjs films/short-005 0 --q mode=board --size 1856x1620`, `--q mode=model --size 1920x1080`).

**Ghi chú sản xuất (lượt 11/2026b):**
- `voice_regen.py --adopt` một lần trên bộ giọng cũ: L03, L04, L05, L07 giữ nguyên file cũ; L06, L08 giữ bản nói cũ, nay uốn ngữ điệu theo `emo`; tạo mới L12 (điệp khúc 2), L11 (CTA ở .765), L01 (`pace .76`), L02 / L10 (uốn ngữ điệu). Bỏ L09 ("Hello, lens!", đã xoá `voice/L09.wav`). Mọi câu qua cả hai Whisper.
- Lần dựng 1 dừng ở readcheck: chữ SQUEAK! chỉ 1,44 s → giữ 2,05 s.
- Lần dựng 2: 86 đạt · 7 cảnh báo. Đã sửa:
  - nhạc hụt hẳn 0,15 s ở 12,3 s (stride dưới lời chỉ còn nốt ngắn) → phong cầm chặn hợp âm, câu đáp pizzicato sau "Hey, who's that?";
  - nhạc đệm dưới lời 10,3 → 7,9 dB: hạ các cú viết tay trong khoảng trống (marimba "chụp", đàn hạc vuốt, tuba "bwomp", timpani), khoảng trống cạnh câu nói ≈ 0,72, dưới câu nói 1,0;
  - nhạc lùi dưới câu theo phách 4,7 → 7,0 dB: dưới câu theo phách ≈ 0,72, khoảng trống cạnh chúng 1,0;
  - từ nhấn của L02 "hi" thấp hơn cả câu 1 nửa cung → nhấn "how";
  - LRA 3,7 → 5,4 LU, cao trào – cảnh êm +2,8 → +3,3 LU (cảnh êm nhạc −14 / giọng −5 dB, cao trào +6,5 / +3 dB);
  - tiếng khớp hành động 92 → 100 %: máy của trang sổ lùi ở 17,1–17,5 s không có tiếng → giữ máy tới khi lật trang.
- Thử `say` có "…" cho hai câu của Crumb để chậm lại: tốc độ đo được không đổi → bỏ.
- Khung tĩnh: kính lúc đầu canh vào đầu (y 985) nên ×1,65 chỉ thấy mây mùi → canh vào chỗ hai đầu râu chạm nhau (y 880), máy nghiêng cy 1034; bỏ hai chữ TAP! (chồng lên chữ móc ở vị trí mới); máy về đúng máy của khung đầu trước khi chữ móc trở lại (chữ đè lên mặt Crumb); Crumb ló vào trang sổ cao hơn (mặt y 1278 dưới tấm phụ đề). `safezone.mjs`: 0 đoạn trong vùng che.
- Khung cuối khớp khung đầu (mây mùi bạc hà mở ra cành cây; chữ móc trở lại đúng chỗ, đúng cỡ).

### Bảng `qa.py` (`out/qa.json`, lần chạy `build.sh` cuối)

**92 đạt · 1 cảnh báo · 0 chưa đạt.**

| Nhóm | Số mục | Kết quả | Số đo chính |
|---|---|---|---|
| 1 Hook | 7 | đạt hết | chuyển động 1–2,5 s 3,12; lời đầu 0,13 s |
| 2 Giữ chân | 7 | đạt hết | tốc độ lời 1,92 từ/s (48 từ) |
| 3 Nội dung | 1 | đạt | người nói có trên hình ở mọi câu sau 3 s |
| 4 Âm thanh | 17 | đạt hết | −13,8 LUFS, −2,2 dBTP; lời rõ thấp nhất 13,3 dB (L05); nhạc đệm dưới lời tụt 7,9 dB, 3,4 nốt / giây lời; chủ đề 1 lần |
| Sound Design Plan | 12 | đạt hết | điệu riêng valse + valse lơ lửng 55 %; không trùng cảnh nhạc của 15 Short khác; mọi cảnh vui tươi |
| 5 Hình ảnh | 7 | đạt hết | vùng giao diện không chạm; mặt luôn vui |
| 6 Xem lại | 4 | đạt hết | CTA 23,0 s; chữ móc trở lại; vòng lặp |
| 7 Giọng | 3 | đạt hết | |
| 8a Chuẩn mới · Hình | 6 | đạt hết | chữ móc y 476–928 (tâm 702); nhịp đổi hình dài nhất 2,0 s, 15/17 cú của `SHOTS` đo thấy |
| 8b Chuẩn mới · Chữ và lời | 5 | đạt hết | 10 tấm, 1–5 từ (trung vị 4); từ khoá antennae, sniff, smell, home, hi |
| 8c Chuẩn mới · Bài hát | 5 | đạt hết | 71 % số từ theo phách; điệp khúc 'smell' ×2 (8,3 s, 20,6 s); motif đặt 2 lần; Miss Loupe 203 Hz (+0,1 nửa cung so với SHORT-015), dải ngữ điệu 8,4 |
| 8d Chuẩn mới · Âm thanh | 2 | đạt hết | duck 14,6 dB dưới câu nói, 7,0 dB dưới câu theo phách; 42 loại tiếng, 60 cue, 6 chuỗi |
| 9 Vocal QC | 12 | 11 đạt · 1 cảnh báo | xem dưới |
| 10 Âm thanh theo cảnh | 5 | đạt hết | LRA 5,4 LU; cao trào – cảnh êm +3,3 LU; 100 % điểm chuyển động mạnh có tiếng |

**Lý do của mục CẢNH BÁO còn lại** (9 Vocal QC · Tốc độ giọng vừa tai trẻ, CẦN NGHE):
- L02 *"That's how I say hi!"* 4,3 âm tiết/s và L10 *"You don't smell like home!"* 4,2 âm tiết/s (Crumb): Crumb (`af_jessica` +5) không chậm được dưới .85 (Kokoro thêm "uh" đầu câu, như SHORT-011); thử ngắt "…" không đổi tốc độ đo được. Hai câu ngắn, giọng trẻ con nhanh là tính cách của Crumb. **Chủ kênh cần nghe.**
- L01 *"What if you said hello with a sniff?"* 4,1 âm tiết/s (Miss Loupe): đã chậm từ .765 xuống .684 (`pace .76`, 4,5 → 4,1); chậm thêm (.666, sát giới hạn .66) có nguy cơ tiếng đệm đầu câu. **Chủ kênh cần nghe.**

### Vocal & Musical QC (`VOCAL-QC.md`)

**Kết quả:** 11 câu · **0 lỗi đã xác nhận** · 3 chỗ cần nghe.

**Mục A. Bảng phân tích lỗi:** 3 dòng CẦN NGHE, cùng một loại (Rhythm: nói nhanh > 4,0 âm tiết/s): L01 0,13–2,50 s (4,1), L02 2,88–4,12 s (4,3), L10 19,05–20,34 s (4,2). Kết luận như mục CẢNH BÁO trên (chưa nghe bằng tai; chỉ có số đo).

**Mục G. Checklist:** 11/12 tiêu chí đo được ĐẠT (phát âm, không sai từ, không nuốt âm, không lặp từ, giai điệu, không méo, nhịp, cảm xúc / nhấn nhá, nhất quán giọng, không bị nhạc che, phụ đề khớp); "Tốc độ giọng vừa tai trẻ" CẦN NGHE (3 câu trên). Phần chỉ nghe / xem được: chủ kênh duyệt.

### Thiết kế âm thanh theo cảnh (4 lớp)

Bảng đầy đủ sinh tự động trong [`SOUND-PLAN.md`](SOUND-PLAN.md) (mục "Thiết kế âm thanh theo cảnh (4 lớp)"); bản phác ở mục H. LRA 5,4 LU; cao trào (điệp khúc 1) −13,5 so với cảnh êm (trong kính) −16,8 LUFS ngắn hạn: +3,3 LU; lớp nền bãi cỏ buổi sáng / phòng giấy ở mọi cảnh; 100 % điểm chuyển động mạnh có tiếng.

### Checklist thủ công (`QUALITY.md`, cuối file, §8.5, §9.5, §10)

- [x] 0–1 s gây chú ý (máy lao vào, chạm râu "tách") · 1–2 s hít hít, Crumb nảy · 2–3 s câu hỏi chưa giải, Crumb quay ra
- [x] Mỗi 3–5 s có chuyện mới (17 cú, khoảng dài nhất 2,0 s đo được)
- [x] Gag hợp tính cách (Crumb hăng hái ngửi cả cái kính); đạo cụ của gag (cái kính, mùi "home") đã có từ trước
- [x] Đúng `FACTS.md` (râu "like noses" là so sánh; cùng mùi = cùng nhà; từ chối nhẹ nhàng, không đánh nhau)
- [x] Thông điệp thấy được: kiến chạm râu để ngửi; câu hỏi kết trẻ trả lời bằng cách mình chào
- [x] Mặt luôn vui (đo); dấu X khi khác mùi là bất ngờ hài
- [x] Người nói có trên hình; chữ móc giữa phía trên; phụ đề ngoài vùng che, không che mặt (đo); nền trời xanh tương phản với Miss Loupe
- [x] Chuyển cảnh kính → sổ có chuyển động nối; khung cuối nối khung đầu
- [x] Không kêu gọi bình luận / đăng ký (Made for Kids)
- [ ] Nghe lại cả phim (Final Audio Checklist, §8.5, §9.5, §10): chủ kênh

**Chủ kênh cần nghe / xem khi duyệt:**
- Ba câu CẦN NGHE về tốc độ (L01, L02, L10).
- Crumb (L02, L06, L10) và Albie (L08) nay có uốn ngữ điệu theo cảm xúc; Miss Loupe giữ giọng gốc như SHORT-015.
- Bản 24 s dùng nhân vật v1 và trời hồng; bản này là v2, trời xanh. Câu "Hello, lens!" thành hành động vẫy cái kính.
