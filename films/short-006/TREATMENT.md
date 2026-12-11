# SHORT-006 · Ants Run a Tiny Cow Farm?! 🐄 — Treatment (chuẩn 11/2026b)

> Dựng lại theo chuẩn của SHORT-016 ([`Task.md`](../../Task.md) 23/11/2026: "update từ short 1 đến short 10 theo short 16"), như SHORT-011…013 và SHORT-001…005. Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md); quy tắc: [`_shared/QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Giữ câu chuyện, cảnh đặc trưng (trong kính lớn: râu Crumb gõ lên chú rệp, giọt ngọt phồng rồi "POP!"), phép so sánh "tiny cows" (đốm bò và chuông chỉ hiện trong lúc nói), gag (giọt ngọt nảy tưng tưng như quả bóng, trúng kính Miss Loupe) và vòng lặp (giọt ngọt nảy về phía máy, phình thành vòng tròn mật mở ra khung đầu) của bản 22 s. Bản treatment cũ (06/11/2026) nằm trong lịch sử git.

**Tựa đăng YouTube:** *Ants Run a Tiny Cow Farm?! 🐄 | Big Secrets of Tiny Bugs* · **Loại:** bản B (25,0 s) · **Ngày đăng:** Thứ Sáu 27/11/2026 (bản B tuần 2, SERIES-001 *Secret Senses*)
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-006), dữ kiện và nguồn [`FACTS.md`](FACTS.md) (không thêm dữ kiện mới), SHORT-004 (bí mật 3 cũng là kiến và rệp: không lặp kính nhỏ trên lá thấp, câu "Some ants keep tiny cows!", nhạc diễu hành).
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học** (đúng phạm vi nguồn): *một số* loài kiến gõ râu lên rệp, rệp tiết ra giọt ngọt (mật rệp), *như* vắt sữa những con bò tí hon (FACTS.md §1–§2; "Some ants", "like" là phép so sánh theo đúng chữ "milk" của nguồn).
- **Vì sao trẻ 4–8 tuổi tò mò:** câu móc hỏi chính trẻ ("What if your pet made you sweets?"); một giọt kẹo vàng mật bật ra từ một con bọ ngay khung 0 đọc được bằng mắt.
- **Khoảnh khắc wow:** trong kính r ≈ 310 px, hai cú gõ râu đúng hai chữ "Tap, tap!" của điệp khúc làm giọt ngọt phồng lần cuối rồi "POP!", giọt bay vòng qua lưng rệp vào tay Crumb; kính lùi ra cả chú rệp: đốm bò và chuông bật lên, "CLONK!".
- **Không trùng:** SHORT-004 kể chuyện kiến và rệp bằng kính nhỏ trên lá thấp, nhạc diễu hành; ở đây là lá cao, trời xanh, kính lớn, nhạc đồng quê (điệu riêng `country` của tập). Gag giọt ngọt nảy không có ở tập nào khác.
- **Ba cấu trúc đã cân nhắc (lượt dựng lại):**

| | Cấu trúc | Ưu | Nhược |
|---|---|---|---|
| A | Giữ nguyên bản 22 s, chỉ thêm `tune` và đổi cảnh rón rén ở giọng thứ sang giọng trưởng | Ít rủi ro | Không có điệp khúc ×2; bí mật chỉ nói một lần; câu hỏi kết không có từ khoá của bí mật |
| B | Thêm một câu điệp khúc mới sau "Like milking tiny cows!" | Giữ đủ lời cũ | Quá 25 s; hai câu cùng ý liền nhau; giọt ngọt "pop!" vẫn tách khỏi bài |
| C | **"Like milking tiny cows!" thành điệp khúc 6 từ "Tap, tap! Like milking tiny cows!"**: hai chữ "Tap, tap!" là hai cú gõ râu làm giọt ngọt "POP!" ngay trong điệp khúc; lần 2 trên chiếc lá khi Crumb gõ chú rệp lần nữa sau gag, ngay trước câu hỏi kết | Điệp khúc gói đủ bí mật (hành động gõ + phép so sánh), bí mật thành nhịp của bài; lần 2 có hành động thật; giữ đủ gag và vòng lặp | Phải dời "POP!" vào giữa điệp khúc và sắp lại kính (lùi ra thấy cả râu lẫn đuôi rệp) |

  **Chọn C.** 22 → 25 s.
- **Rủi ro và cách xử lý:** "Tap, tap!" lặp từ ngắn dễ bị Whisper nghe dính ("Tap-tap") → kiểm cả hai mô hình (cả hai nghe đúng). "POP!" rơi giữa câu điệp khúc → đặt đúng vào chỗ nghỉ của lời sau "tap!" (0,28 s), tiếng ở dải cao, ngắn. Kính ở cảnh gõ quá gần thì không thấy đuôi rệp → điệp khúc 1 kính lùi ×0,92 (thấy cả râu Crumb lẫn giọt ngọt ở đuôi). Câu hỏi kết ở .765 dài 1,93 s, sát mức 2 s → giữ lời 6 từ.

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | máy lao vào; giọt ngọt vàng mật vừa bật lên từ đuôi chú rệp (cú gõ ở cuối phim, vòng lặp), bay vòng qua lưng rệp | chữ SWEET / PET?! ở giữa phía trên (`hookStack('mid')`, y ≈ 476–924), mặt Crumb ở y ≈ 1040 | nhạc đồng quê từ giây 0, chữ nảy "boing · pop", giọt bật "boing" |
| 1–2 s nhân vật phản ứng | Crumb nhảy lên chụp giọt ngọt, ôm vào ngực, lắc lư; máy đẩy nhanh | câu móc "What if your pet made you sweets?" đọc vào phách (tune half-sing, nảy lên Mi cao ở "SWEETS") | "plip", "squish", xylophone "ta-da" |
| 2–3 s bí ẩn chưa giải | Crumb ôm giọt ngọt quay ra máy, nhún: "My pet does!"; chữ móc thu lại | Crumb: *My pet does!* | "whoosh" quay, chữ thu "vút" |

Không phụ đề khi chữ móc trên hình (`cardsOf` hide 0–2,8 s).

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,9 s | Giọt ngọt bật lên, bay vào tay Crumb; Crumb ôm, quay ra | Miss Loupe (ngoài hình, lời dẫn của móc): *What if your pet made you sweets?* · Crumb: *My pet does!* |
| Setup | 2,9–5,3 s | Crumb nuốt chửng giọt ngọt; Miss Loupe nhảy vào từ bên trái, kính lớn bật lên | Miss Loupe: *Let's zoom in!* |
| Discovery | 5,3–12,85 s | Râu Crumb gõ trán rệp đúng chữ "tap", rệp khúc khích, giọt ngọt phồng dần ở đuôi · **điệp khúc 1**: hai cú gõ "Tap, tap!" → POP!, giọt bay vào tay Crumb; đốm bò và chuông "CLONK!"; nhịp "ồ" | Miss Loupe: *Some ants tap aphids for sweet drops!* · *Tap, tap! Like milking tiny cows!* |
| Surprise | 12,85–19,1 s | Chụp sticker; Albie đếm chân; Crumb chạy vào, nhảy ùm vào trang; **gag**: giọt ngọt trượt khỏi đầu Crumb, nảy tưng tưng "BOING!", trúng kính Miss Loupe, nảy về lưng rệp | Albie: *Six legs? In you go!* · Crumb: *Wait! Come back!* |
| Payoff | 19,1–22,4 s | **Điệp khúc 2**: Crumb gõ chú rệp lần nữa đúng "Tap, tap!", rệp khúc khích, đốm bò và chuông hiện lại; Miss Loupe vỗ tay theo | Miss Loupe: *Tap, tap! Like milking tiny cows!* |
| CTA | 22,4–25 s | Máy lia trái, đẩy vào Miss Loupe quay ra hỏi; chữ móc trở lại; giọt ngọt nảy về phía máy, vòng tròn mật mở ra khung đầu | Miss Loupe: *What sweets would YOUR pet make?* |

Khai báo trong `BEATS` của [`timeline.js`](timeline.js). **Thông điệp:** một bài học thấy được bằng mắt: một số loài kiến và rệp giúp nhau (kiến gõ râu, rệp cho giọt ngọt). Không nói rệp là thú cưng thật; "tiny cows" là phép so sánh, đốm bò tắt ngay sau câu.

## 4. Storyboard chi tiết theo timeline

Mỗi 2–4 s một thay đổi có mục đích; khớp `SHOTS` trong `timeline.js` (20 cú).

| # | Thời gian | Khung hình | Máy quay | Chuyện xảy ra | Vì sao |
|---|---|---|---|---|---|
| 1 | 0:00 | Trung, ngang chiếc lá | lao vào | giọt ngọt bật lên, chữ móc nảy | hành động ở khung 0 |
| 2 | 0:01,05 | Trung | đẩy nhanh vào Crumb | Crumb nhảy lên chụp giọt ngọt | phản ứng bằng hành động |
| 3 | 0:02,15 | Trung | lùi nhẹ, rồi đẩy vào Crumb | Crumb quay ra: "My pet does!" | bí ẩn |
| 4 | 0:03,0 | Toàn | lùi về toàn cảnh | Miss Loupe nhảy vào từ bên trái | người dẫn vào |
| 5 | 0:04,85 | Kính lớn r 310 | kính bật về phía máy | "Let's zoom in!" | vào bí mật |
| 6 | 0:05,7 | Trong kính ×1,32 | phóng vào râu và trán rệp | gõ, rệp khúc khích | bí mật 1 |
| 7 | 0:07,2 | Trong kính ×1,8 | lia sang đuôi rệp | giọt ngọt phồng dần | "sweet drops" |
| 8 | 0:09,1 | Trong kính ×0,92 | lùi ra thấy cả râu lẫn đuôi | hai cú gõ "Tap, tap!" | điệp khúc 1 |
| 9 | 0:10,0 | Trong kính | lia theo giọt | POP!, giọt bay vào tay Crumb | khoảnh khắc wow |
| 10 | 0:10,45 | Trong kính ×0,98 | lùi ra cả chú rệp | đốm bò và chuông, CLONK! | phép so sánh |
| 11 | 0:12,2 | Trong kính ×1,4 | phóng vào Crumb | Crumb ôm giọt ngọt, rệp nháy mắt | nhịp "ồ" |
| 12 | 0:12,85 | — | xuyên mặt kính → sticker → sổ | "chụp" | chuyển cảnh có chuyển động nối |
| 13 | 0:14,3 | Sổ | đẩy vào Albie đếm chân, lùi ra | Crumb chạy vào | câu cửa miệng có hành động |
| 14 | 0:15,6 | Sổ | nảy | Crumb nhảy ùm vào trang đúng "go!" | "In you go!" |
| 15 | 0:16,45 | — | lật trang | về chiếc lá | mở gag |
| 16 | 0:17,55 | Trung | rung | BOING!: giọt trượt khỏi đầu Crumb | gag |
| 17 | 0:18,7 | Trung | rung | giọt trúng kính, nảy về lưng rệp | bất ngờ |
| 18 | 0:19,2 | Trung | đẩy vào giữa Crumb và rệp ×1,3 | gõ lần nữa, đốm bò | điệp khúc 2 |
| 19 | 0:22,4 | Trung | lia trái, đẩy vào Miss Loupe ×1,4 | Miss Loupe hỏi | câu hỏi kết |
| 20 | 0:24,3 | Trung → khung đầu | vòng tròn mật | chữ móc trở lại, khung đầu mở ra | vòng lặp liền |

**Không làm** (lỗi đã gặp): cảnh rón rén / hồi hộp ở giọng thứ (bản cũ 4,85–8,5 s); "pop!" tách khỏi lời rồi giải thích lại bằng một câu khác; câu hỏi kết không chứa từ khoá của bí mật.

## 5. Chuyển động và góc quay

- **Máy:** `stemCam()` của chiếc lá (lao vào, đẩy nhanh khi Crumb chụp giọt ngọt, đẩy vào Crumb khi trả lời, lùi về toàn cảnh khi Miss Loupe vào, trôi nhẹ trong cảnh kính); máy của sổ (đẩy vào Albie lúc đếm chân, nảy khi Crumb nhảy ùm); `gagCam()` (rung ở mỗi cú nảy, đẩy vào giữa Crumb và chú rệp ở điệp khúc 2, lia trái đẩy vào Miss Loupe ở câu hỏi kết).
- **Kính:** r 310 px, ghi `mag` / `pan` (`loupe(…, { mag, pan })`): ×1,32 ở râu → ×1,8 ở đuôi → ×0,92 thấy cả râu lẫn đuôi cho hai cú gõ của điệp khúc → theo giọt ngọt bay → ×0,98 cả chú rệp có đốm bò → ×1,4 Crumb ôm giọt ngọt.
- **Nhân vật:** `LOOK.v = 2` (bản cũ v1), `LOOK.cheer = true`: Crumb nghiêng người gõ râu (lean + reach theo từng cú gõ), giật mình vẫn cười; chú rệp nhún khi bị gõ, mắt cười, nháy mắt. Biểu cảm của Miss Loupe theo màu câu (`tune.mode`): điệp khúc phấn khích, câu móc / câu hỏi vui, giải thích giảng giải; điệp khúc 2 cô vỗ tay theo phách.
- **Chuyển cảnh:** "chụp" → xuyên mặt kính → sticker → trang sổ (`stickerMatchCut`); lật trang về chiếc lá; giọt ngọt phình thành vòng tròn mật mở ra khung đầu. Mỗi chuyển cảnh một tiếng riêng.

## 6. Text và phụ đề

- Chữ trên hình: SWEET / PET?! (móc và trở lại cuối), POP!, CLONK!, BOING!, nhãn sticker "Tap / for sweet drops". Chữ giữ yên theo khung, giữ ≥ 2 s (readcheck).
- Phụ đề: ≤ 7 từ mỗi tấm (`cardsOf`), mỗi tấm một câu, chữ hiện theo mốc từ thật (`voice/words.js`); từ nhấn (`em`) bằng màu và cỡ; từ khoá của bí mật (`SECRET.kw`): **tap, aphids, sweet, drops, cows** (câu hỏi kết có "sweets").
- Vùng an toàn Shorts: phụ đề ở `SAFE.subY`, tâm x 500 (tấm hai dòng rộng nhất của câu hỏi kết dừng trước cột nút phải x 940); sổ nâng lên 100 px để chân Albie và Crumb không nằm dưới tấm phụ đề.

## 7. Voiceover (lời đọc theo phách, Sing-along)

Giọng ([`voices.js`](../../_shared/voices.js)): Miss Loupe `af_heart` như SHORT-015 (lời dẫn .765, câu cửa miệng .9, không uốn ngữ điệu, không vang); Crumb `af_jessica` +5 nửa cung, .85 (không chậm hơn được: dưới .85 Kokoro thêm tiếng "uh"); Albie `bm_lewis` .8. **Không ai hát.** 76 % số từ đọc vào phách (6/9 câu).

| Câu | Ai | Lời | Màu | Phách (`tune`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Miss Loupe | What if your pet made you sweets? | half-sing | 0,25 s · `5 5 6 5 3 5 1'` | | pet, sweets | giữ file cũ |
| L02 | Crumb | My pet does! | nói | — | | pet | giữ file cũ, uốn ngữ điệu proud |
| L03 | Miss Loupe | Let's zoom in! | half-sing (`CATCH_TUNE.zoom`) | 3,88 s | | zoom | câu cửa miệng .9, giữ file cũ |
| L04 | Miss Loupe | Some ants tap aphids for sweet drops! | sing-talk | 5,4 s · `5 5 6 5 3 2 3 1` | | tap, aphids, sweet | giữ file cũ |
| L05 | Miss Loupe | Tap, tap! Like milking tiny cows! | sing | 9,25 s · `5 5 · 3 5 6 5 3 1` | **cows** ×2 | tap, milking, cows | mới (thay "Like milking tiny cows!") |
| L06 | Albie | Six legs? In you go! | nói | — | | legs | câu cửa miệng, uốn ngữ điệu proud |
| L07 | Crumb | Wait! Come back! | nói | — | | back | giữ file cũ, uốn ngữ điệu excited |
| L09 | Miss Loupe | Tap, tap! Like milking tiny cows! | sing | 19,25 s | **cows** | tap, milking, cows | điệp khúc lần 2, trong 6 s cuối |
| L08 | Miss Loupe | What sweets would YOUR pet make? | half-sing | 22,5 s · `3 5 5 6 5 5` | | sweets, your | CTA, `say` chữ thường, .765 |

Tốc độ: câu nói ≤ 3,5 âm tiết/s. Câu theo phách bắt đầu sớm hơn phách 0,12 s, độ dài là độ dài thật của bản nói.

## 8. SFX và nhạc nền

- Hook: chữ nảy, "whoosh" lao vào, giọt bật "boing", "plip" vào tay Crumb, "squish" ôm, quay "whoosh", chữ thu "vút".
- Miss Loupe nhảy vào / đáp, "blip", "ực" khi Crumb nuốt chửng, kính lớn bật lên.
- Kính: gõ "tách" (chuỗi, dải cao dưới lời), rệp khúc khích (xylophone), giọt phồng (dâng), hai cú gõ của điệp khúc (chuỗi), POP! + chữ bật, "plip" vào tay Crumb, đốm bò "pop-pop", chuông "CLONK!", lấp lánh "ồ", nháy mắt, "phù" đốm tắt.
- Chuyển cảnh: "tách" chụp, xuyên kính, giấy, dán sticker, "ding".
- Sổ: Albie đếm (chuỗi), bước chân kiến (chuỗi), nhảy, "ùm" + gợn sóng, sticker tí hon, lật trang.
- Gag: bước chân (chuỗi), BOING! (chuỗi nảy), trúng kính "tink" (ban nhạc chặn một phát, pizzicato "hả?"), "plip" về lưng rệp; điệp khúc 2: hai cú gõ (chuỗi), khúc khích, đốm bò, CLONK!, "phù"; chữ móc trở lại, "boing", vòng tròn mật dâng tới điểm lặp.
- Nhạc từng cảnh: mục A và [`SOUND-PLAN.md`](SOUND-PLAN.md).

## 9. CTA

*"What sweets would YOUR pet make?"* (22,4 s, ≤ 2 s, trong 4 s cuối): câu hỏi cho trẻ trả lời to (tưởng tượng), nối về câu móc, có từ khoá của bí mật ("sweets"). Không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [x] `sh films/short-006/build.sh` chạy trọn; `qa.py` 93 đạt · 0 cảnh báo · 0 chưa đạt (báo cáo cuối file)
- [x] Checklist thủ công cuối `QUALITY.md` và §8.5 (phần đo được; phần nghe / xem bằng tai mắt: chủ kênh duyệt)
- [ ] Final Audio Checklist (mục F): chủ kênh nghe
- [x] Dữ kiện đúng `FACTS.md`; điệp khúc giữ "like" (so sánh), lời bí mật giữ "Some ants"; giọt ngọt nảy như quả bóng là cường điệu hoạt hình (FACTS.md §4)

## A. Music Direction

- **Phong cách tổng thể:** Funny Educational Song kiểu hoedown đồng quê cho trẻ: banjo, tuba "oom-pah", phách gỗ như vó ngựa, kazoo hài; vui, nảy, để trẻ vỗ tay theo.
- **Giọng:** Mi trưởng (bỏ cảnh Đô thăng thứ của bản cũ) · **BPM** theo phần: 120 (móc) · 126 ("Let's zoom in!") · 112 (gõ râu) · 120 (điệp khúc 1) · 116 (sổ, gag nói thường; cảnh nhạc riêng 112 / 136) · 120 (điệp khúc 2, câu hỏi) · **Điệu riêng của tập:** `country` ("Barnyard Hoedown").
- **Nhạc cụ chính:** banjo, tuba, xylophone, kazoo, phách gỗ / mõ; thêm trumpet bịt, pizzicato, đàn hạc, celesta, ukulele, accordion, trombone, clarinet, marimba theo cảnh.
- **Cảm xúc âm nhạc:** mở đầu tò mò, vui · diễn biến kỳ diệu (rải lơ lửng, vẫn tươi) · cao trào "POP! · tiny cows" (đồng quê đầy + kazoo + mõ) · kết vui, mời gọi.
- **Bài hát của tập** (`SONG`): 6 phần (bảng trên), **motif** `5 5 · 3 5 6` ("TAP, TAP! like MILK-ing"), **điệp khúc** "Tap, tap! Like milking tiny cows!" `5 5 · 3 5 6 5 3 1` (kazoo chơi giai điệu dưới câu), 2 lần (9,1 s và 19,1 s), cùng chỗ trong ô nhịp ("-ing" rơi đúng phách 3 trên hợp âm La).

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem [`SOUND-PLAN.md`](SOUND-PLAN.md) (Music Timeline có cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối *(sinh tự động)* trong `SOUND-PLAN.md`. Nhịp và cách nhấn: "TAP, TAP! | like MILK-ing TI-ny COWS!", nghỉ nửa phách sau "tap!" (đúng chỗ giọt ngọt "POP!" ở lần 1); trẻ gõ hai ngón tay theo hai chữ "Tap, tap!".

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

- **Trước khi dựng:** từ khó: "aphids" (/ˈeɪfɪdz/, giữ chữ, không đổi để dễ đọc), "Tap, tap!" lặp từ ngắn (dễ dính thành "Tap-tap"), "drops", "cows" có phụ âm cuối; câu hỏi kết "YOUR" viết hoa trên phụ đề → `say` chữ thường. Crumb không chậm hơn .85 được.
- **Sau khi dựng:** [`VOCAL-QC.md`](VOCAL-QC.md); kết quả ở báo cáo cuối file.

## H. Thiết kế âm thanh theo cảnh, 4 lớp

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX | Ambient |
|---|---|---|---|---|---|
| hook 0–3,4 | high | L01 curious, L02 proud | đồng quê 120 (xylophone, banjo, tuba) | lao vào, chữ nảy, giọt bật, plip, squish | đồng cỏ (gió lá, chim xa) |
| zoom 3,4–5,4 | normal | L03 excited | phi ngựa 126 (trumpet bịt) | nhảy vào, đáp, ực, kính | đồng cỏ |
| tap 5,4–8,5 | calm | L04 surprised | rải lơ lửng 112 (celesta, pizzicato, đàn hạc) | gõ, khúc khích, giọt phồng | đồng cỏ |
| chorus1 8,5–12,95 | peak | L05 excited (điệp khúc) | đồng quê đầy (kazoo chơi điệp khúc, mõ) | hai cú gõ, POP!, đốm bò, CLONK!, ồ, chụp | đồng cỏ |
| album 12,95–16,9 | normal | L06 proud | shuffle 112 (banjo) | dán, ding, đếm, bước, ùm, lật trang | phòng giấy |
| gag 16,9–19,0 | high | L07 excited | polka 136 (trombone), ban nhạc chặn một phát khi giọt trúng kính | bước, BOING!, nảy, tink, plip | đồng cỏ |
| chorus2 19,0–22,4 | high | L09 happy (điệp khúc) | đồng quê reprise (kazoo) | hai cú gõ, khúc khích, đốm bò, CLONK! | đồng cỏ |
| cta 22,4–25 | normal | L08 happy | pop nảy 120 (clarinet) | chữ móc, boing, vòng tròn mật | đồng cỏ |

"Sợ hãi" không có trong tập; giọt ngọt trúng kính là giật mình vui (Miss Loupe vẫn cười).

## Ghi chú sản xuất · Báo cáo giao

**Kết quả (23/11/2026):** [short-006.mp4](short-006.mp4) (1080×1920, 30 fps, 25,0 s, −13,8 LUFS, đỉnh −2,8 dBTP), phụ đề [short-006.srt](short-006.srt), ảnh bìa [poster-shorts-9x16.jpg](poster-shorts-9x16.jpg) và [thumbnail-16x9.jpg](thumbnail-16x9.jpg), [storyboard.jpg](storyboard.jpg), [modelsheet.jpg](modelsheet.jpg) (vẽ lại bằng mã mới, nhân vật v2), [SOUND-PLAN.md](SOUND-PLAN.md), [VOCAL-QC.md](VOCAL-QC.md). Dựng lại bằng `sh films/short-006/build.sh`.

**Ghi chú sản xuất (lượt 11/2026b):**
- `voice_regen.py --adopt` một lần trên bộ giọng cũ: L01, L03, L04 (Miss Loupe, đã ở .765 / .9 như SHORT-015) giữ file cũ; L02, L06, L07 giữ bản nói cũ và được `emote.py` uốn ngữ điệu (proud, proud, excited); tạo mới L05 / L09 (điệp khúc, 3,01 s) và L08 (câu hỏi kết ở .765, 1,93 s). Cả hai Whisper nghe đúng mọi câu ("Tap, tap!" base.en nghe "Tap-tap", vẫn đúng từ).
- Bỏ cảnh rón rén ở Đô thăng thứ 100 BPM (`tiptoe`, hồi hộp) của bản cũ: cảnh gõ râu thành "rải lơ lửng" 112 BPM ở Mi trưởng.
- "POP!" dời vào chỗ nghỉ 0,28 s sau chữ "tap!" của điệp khúc 1; kính lùi ra ×0,92 ngay khi hết câu giải thích để thấy cả râu Crumb lẫn giọt ngọt ở đuôi rệp (bản đầu: các khoá máy kính chồng thứ tự, kính đang theo giọt ngọt đúng lúc đốm bò hiện ra).
- Lần dựng 1: 86 đạt · 6 cảnh báo · 1 chưa đạt. Đã sửa:
  - **chưa đạt:** câu "My pet does!" mất phụ đề (chữ móc ẩn phụ đề tới 2,8 s, câu hết 3,2 s) → chữ móc rời đi 2,3–2,65 s, câu của Crumb vào 2,35 s (cũng sửa khoảng nghỉ L01 → L02 0,186 → 0,236 s);
  - `SHOTS` cắt vụn (40 % khoảng < 1 s) → 17 cú, 12 % khoảng < 1 s;
  - từ nhấn của "Wait! Come back!" chưa nổi (−0,8 nửa cung ở "back") → nhấn "Wait";
  - hiệu ứng lệch hình: kính lia sang đuôi rệp và kính lùi ra (thêm tiếng `lenspan`), máy đẩy vào Miss Loupe ở câu hỏi kết (tiếng `push`);
  - nhạc lùi dưới câu nói 5,9 dB và nhạc đệm dưới lời 8,3 dB (hai ngưỡng kéo ngược nhau): lượt 2–4.
- Lần dựng 2: 91 đạt · 2 cảnh báo. Nhạc lùi dưới giọng 6,7 dB (câu nói) / 5,7 dB (câu theo phách). Đo từng câu: L09 chỉ 1,1 dB vì chỗ khựng hài lúc giọt trúng kính (18,68–19,02 s) nằm ngay trước điệp khúc 2 làm khoảng trống kề bên rất êm; xylophone "ta-da", banjo chạy lên và riser rơi giữa các câu L01, L02, L03. → bỏ chỗ khựng (giọt trúng kính thành một cú ban nhạc chặn + pizzicato "hả?" trước điệp khúc 2), dời ba điểm nhấn vào khoảng trống sau câu.
- Lượt 3–4 (chỉ dựng lại tiếng): nhạc đệm dưới lời 8,4 → 7,8 dB khi câu nói của Crumb / Albie lùi .55 (vẫn 9–14 dB) và nhạc dưới câu giải thích L04 trong cảnh êm nâng lên 1,5 (vẫn lùi 13 dB); duck 11,2 / 6,7 dB. Lần chạy `build.sh` cuối dựng trọn từ đầu.
- Khung tĩnh / vùng che: phụ đề đặt tâm x 500 (ở tâm 510, tấm hai dòng của câu hỏi kết chạm cột nút phải 22,75–24,75 s); sổ nâng 100 px. `safezone.mjs`: 0 đoạn trong vùng che. Khung cuối khớp khung đầu (chênh 1,7/255).

### Bảng `qa.py` (`out/qa.json`, lần chạy `build.sh` cuối)

**93 đạt · 0 cảnh báo · 0 chưa đạt.**

| Nhóm | Số mục | Kết quả | Số đo chính |
|---|---|---|---|
| 1 Hook | 7 | đạt hết | lời đầu 0,13 s; chuyển động giây đầu 5,11, 1–2,5 s 5,47; 9 cue trong 0–3 s |
| 2 Giữ chân | 7 | đạt hết | tốc độ lời 1,84 từ/s; câu cửa miệng có hành động 5,23 |
| 3 Nội dung | 1 | đạt | người nói có trên hình mọi câu sau 3 s |
| 4 Âm thanh | 17 | đạt hết | −13,8 LUFS, −2,8 dBTP; lời rõ thấp nhất 12,1 dB; nhạc đệm dưới lời 7,8 dB, 5,0 nốt / giây lời; đổi cảnh nghe ra 8/8; chủ đề của tập 1 lần |
| Sound Design Plan | 12 | đạt hết | 5 phong cách, 7 nhạc cụ hát chính, 10 họ; BPM 112–136; đồng quê 44 %; không trùng 15 Short khác |
| 5 Hình ảnh | 7 | đạt hết | không chạm vùng giao diện; mặt vui mọi khung; độ rực 0,53 |
| 6 Xem lại | 4 | đạt hết | khung cuối nối khung đầu 1,7/255; chữ móc trở lại |
| 7 Giọng | 3 | đạt hết | Miss Loupe 205 Hz, Crumb 326 Hz, Albie 101 Hz; gần nhất 8,0 nửa cung |
| 8a–8d Chuẩn mới | 18 | đạt hết | 25,0 s; 6 nhịp; 17 cú, nhịp đổi hình dài nhất 1,6 s, 16/17 cú đo thấy; chữ móc y 466–932; 76 % số từ vào phách; điệp khúc ×2 (9,1 và 19,1 s); motif 2 lần; Miss Loupe 203 Hz (+0,1 nửa cung so với SHORT-015), dải ngữ điệu 7,4; duck 11,2 / 6,7 dB; 41 loại tiếng, 7 chuỗi |
| 9 Vocal QC | 12 | đạt hết | 0 LỖI · 0 CẦN NGHE |
| 10 Âm thanh theo cảnh | 5 | đạt hết | LRA 5,3 LU; cao trào – cảnh êm +4,5 LU; nền 100 % số giây; 100 % điểm chuyển động mạnh có tiếng |

Không còn mục CẢNH BÁO nào để ghi lý do.

### VOCAL-QC.md (mục A và G)

- **A. Bảng phân tích lỗi:** không phát hiện lỗi đo được (0 LỖI, 0 CẦN NGHE trên 9 câu).
- **G. Final Quality Checklist:** 12/12 tiêu chí đo được ĐẠT (phát âm, không sai từ, không nuốt âm, không lặp từ, giai điệu, không méo, tốc độ, nhịp, cảm xúc / nhấn nhá, nhất quán giọng, không bị nhạc che, phụ đề khớp). Phần chỉ nghe / xem được: **chủ kênh cần nghe** (người dựng không nghe được bằng tai; mọi kết luận ở trên là số đo).

### Thiết kế âm thanh theo cảnh (4 lớp) · LRA

Bảng đầy đủ trong [`SOUND-PLAN.md`](SOUND-PLAN.md) mục "Thiết kế âm thanh theo cảnh (4 lớp)" (khớp mục H ở trên). LRA 5,3 LU (4–9); cao trào (điệp khúc 1, −12,4 LUFS ngắn hạn) to hơn cảnh êm (gõ râu, −16,9) +4,5 LU.

### Checklist thủ công (`_shared/QUALITY.md` cuối file, §8.5, §9.5, §10)

Phần đo được đã kiểm (khung tĩnh 0 / 2,6 / 4,2 / 6–12 / 13–16 / 17–25 s, vùng che, vòng lặp). Phần nghe / xem bằng tai mắt để chủ kênh duyệt:
- [x] 0–1 s gây chú ý (giọt ngọt bật lên, chữ móc) · 1–2 s Crumb chụp giọt ngọt · 2–3 s "My pet does!"
- [x] Mỗi 3–5 s có chuyện mới (bảng mục 4); có gag (giọt ngọt nảy, trúng kính) và bất ngờ (POP!)
- [x] Nội dung đúng `FACTS.md` ("Some ants", "like"); phù hợp 4–8 tuổi; thông điệp thấy được (kiến và rệp giúp nhau)
- [x] Mặt nhân vật vui ở mọi khung (`qa.py`); nhạc giọng trưởng, không cảnh hồi hộp
- [x] Chuyển cảnh kính → sổ có chuyển động nối; cảnh cuối gợi lại câu móc; vòng lặp liền
- [x] Không kêu gọi bình luận / đăng ký; câu hỏi kết cho trẻ trả lời to
- [ ] Nghe lại cả phim: nhạc sinh động, đổi theo cảnh; lời vào phách; điệp khúc dễ nhớ; lời rõ (chủ kênh nghe)
- [ ] Giọng từng nhân vật như các tập trước (Miss Loupe như SHORT-015, số đo đạt); Crumb và Albie nay có uốn ngữ điệu theo cảm xúc (chủ kênh nghe)
- [ ] Xem ở cỡ điện thoại: chữ móc to, giữa phía trên; mỗi 2–4 s có thay đổi có mục đích (chủ kênh xem)
- [ ] Bản đã đăng dùng nhân vật v1; bản này là v2 (chủ kênh quyết định có thay bản đã đăng không)
