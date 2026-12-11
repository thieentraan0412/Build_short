# SHORT-003 · Crickets Have Ears on Their Legs?! 🦗 — Treatment (chuẩn 11/2026b)

> Dựng lại theo chuẩn của SHORT-016 ([`Task.md`](../../Task.md) 23/11/2026: "update từ short 1 đến short 10 theo short 16"), như SHORT-011…013 và SHORT-002. Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md); quy tắc: [`_shared/QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Giữ câu chuyện, cảnh đặc trưng (sóng âm nhìn thấy được làm rung mặt tai như mặt trống), gag ("NOPE!" to quá, Chirp bịt… đầu gối) và vòng lặp (vòng sóng âm từ cái tai mở ra khung đầu) của bản 24 s. Bản treatment cũ (06/11/2026) nằm trong lịch sử git.

**Tựa đăng YouTube:** *Crickets Have Ears on Their Legs?! 🦗 | Big Secrets of Tiny Bugs* · **Loại:** bản B (25,0 s) · **Ngày đăng:** Thứ Sáu 20/11/2026 (bản đã đăng là bản 24 s; bản này là bản dựng lại)
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-003), dữ kiện và nguồn [`FACTS.md`](FACTS.md) (không thêm dữ kiện mới), SHORT-001 (tập A cùng tuần có cảnh dế: không lặp chuỗi "kính dò trên đầu → Nope → xuống chân").
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học** (đúng phạm vi nguồn): dế có tai ở ống chân trước; mỗi tai là một màng mỏng rung khi tiếng tới, *như* một mặt trống nhỏ (FACTS.md §1–§2; "like" là phép so sánh).
- **Vì sao trẻ 4–8 tuổi tò mò:** câu móc hỏi chính cơ thể trẻ ("What if your ears were on your knees?"); hình một con dế "giơ đầu gối lên nghe" đọc được ngay bằng mắt.
- **Khoảnh khắc wow:** trong kính r ≈ 280 px, sóng âm từ con dế xa bay tới thành vòng chanh và làm mặt tai lõm vào / nảy ra "bum" đúng ba chữ nhấn của điệp khúc ("LEGS", "TI-ny", "DRUM"); chữ TINY DRUM! nảy theo cú cuối.
- **Không trùng:** SHORT-001 có cảnh dế nhưng theo chuỗi đoán sai trên đầu; ở đây "Nope!" là gag cuối. Nhạc là swing ban nhạc đêm (điệu riêng `swing` của tập), khác calypso của SHORT-002.
- **Ba cấu trúc đã cân nhắc (lượt dựng lại):**

| | Cấu trúc | Ưu | Nhược |
|---|---|---|---|
| A | Giữ nguyên bản 24 s, chỉ thêm `tune` và đổi nhạc sang giọng trưởng | Ít rủi ro | Không có điệp khúc ×2; "NOPE!" và câu hỏi kết do Miss Loupe nói ngoài hình (§3 "người nói có trên hình"); cảnh sổ đứng một khung 10 s |
| B | Thêm một câu điệp khúc mới sau "Each one is like a tiny drum!" | Giữ đủ lời cũ | Quá 25 s (Miss Loupe đọc .765); hai câu cùng ý liền nhau |
| C | **"Each one is like a tiny drum!" thành điệp khúc 8 từ "Ears on the legs, like a tiny drum!"**, nhắc lại ở sân sổ khi Miss Loupe soi kính vào chân Chirp; Miss Loupe đi vào sân sổ trước "NOPE!" | Điệp khúc gói đủ bí mật (vị trí + mặt trống), lần 2 ngay trước câu hỏi kết; mọi người nói có trên hình; sân sổ có máy riêng | Phải sắp lại bố cục sân sổ (ba nhân vật) |

  **Chọn C.** 24 → 25 s.
- **Rủi ro và cách xử lý:** chữ đầu câu "Ears" dễ bị Whisper nghe dính ("Years"); câu có phẩy sau "Ears" dài 3,14 s, quá ô giai điệu → bỏ phẩy (2,92 s, cả hai Whisper nghe đúng). Ba nhân vật trên sân sổ dễ che mặt nhau và lọt cột nút phải → Chirp quay phắt về phía Miss Loupe ở "NOPE!", máy lia phải; trang sổ trượt lên trước điệp khúc 2 để chữ không lọt vùng trên.

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | máy lao vào Chirp đang vểnh chân nghe trên mũ nấm dưới trăng (vệt tốc độ); vòng sóng chạm tai ở 0,5 s, cái đầu gối giật lên trước, Chirp ngó xuống đầu gối | chữ EARS ON / KNEES?! ở giữa phía trên (`hookStack('mid')`, y ≈ 490–915), mặt Chirp ở y ≈ 1080 | swing chạy từ giây 0, chữ nảy "boing · pop", "ping" khi sóng chạm tai |
| 1–2 s nhân vật phản ứng | Chirp gáy đáp lại, nốt nhạc bật lên, máy đẩy nhẹ | câu móc "What if your ears were on your knees?" đọc vào phách (tune half-sing, nảy lên Fa cao ở "EARS") | tiếng gáy (chuỗi), phím điện hỏi – đáp |
| 2–3 s bí ẩn chưa giải | lại vểnh chân nghe; máy kéo xa, chữ móc thu lại | — | contrabass chạy lên, "whoosh" kéo xa |

Không phụ đề khi chữ móc trên hình (`cardsOf` hide 0–2,9 s).

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,85 s | Máy lao vào Chirp; sóng chạm tai, đầu gối giật; gáy đáp; vểnh chân | Miss Loupe (ngoài hình, lời dẫn của móc): *What if your ears were on your knees?* |
| Setup | 2,85–4,2 s | Máy kéo xa, Miss Loupe trồi lên với kính, kính phóng vào ống chân | Miss Loupe: *Let's zoom in!* |
| Discovery | 4,2–9,6 s | Cái tai sáng, kính lia dọc ống chân; **điệp khúc 1**: sóng âm bay tới, mặt tai rung "bum", TINY DRUM! | Miss Loupe: *Its ears are on its front legs!* · *Ears on the legs, like a tiny drum!* |
| Surprise | 9,6–19,6 s | "Hello" với cái tai, Chirp khúc khích; chụp sticker; Albie đếm chân; Chirp nhảy tới; Miss Loupe đi vào; **gag**: "NOPE!" to quá, Chirp quay phắt lại và bịt… đầu gối | Miss Loupe: *Hello, little ears!* · Albie: *Six legs? In you go!* · *Ears on its head?* · Miss Loupe: *NOPE!* · *Oops! Sorry!* |
| Payoff | 19,6–22,9 s | Miss Loupe soi kính vào chân Chirp: sóng âm từ con dế trên trăng, mặt tai rung "bum" trong kính; **điệp khúc 2** | Miss Loupe: *Ears on the legs, like a tiny drum!* |
| CTA | 22,9–25 s | Chirp khoe cái tai ở chân (ta-da); chữ móc trở lại; Chirp lại vểnh chân về tiếng gáy xa; vòng sóng mở ra khung đầu | Miss Loupe: *Where are YOUR ears?* |

Khai báo trong `BEATS` của [`timeline.js`](timeline.js). **Thông điệp:** tai không nhất thiết ở trên đầu: có con vật nghe bằng chân. Trẻ chỉ vào tai mình khi trả lời.

## 4. Storyboard chi tiết theo timeline

Mỗi 2–4 s một thay đổi có mục đích; khớp `SHOTS` trong `timeline.js` (17 cú).

| # | Thời gian | Khung hình | Máy quay | Chuyện xảy ra | Vì sao |
|---|---|---|---|---|---|
| 1 | 0:00 | Cận, góc thấp | lao vào | Chirp vểnh chân, chữ móc nảy | hành động ở khung 0 |
| 2 | 0:00,8 | Cận | đẩy nhẹ | Chirp gáy đáp, nốt bật | phản ứng bằng hành động |
| 3 | 0:02,45 | Toàn | kéo xa | sân khấu nấm, Miss Loupe trồi lên | đặt không gian |
| 4 | 0:03,6 | Trong kính ×3,6 | phóng | ống chân trước | "Let's zoom in!" |
| 5 | 0:04,4 | Trong kính | lia dọc chân (tai → bàn chân → đầu gối → tai) | cái tai sáng | bí mật 1, không đứng hình khi giải thích |
| 6 | 0:06,6 | Trong kính ×3,6 → ×2,5 | lùi theo sóng | sóng âm từ con dế xa bay tới | điệp khúc 1 |
| 7 | 0:08,5 | Trong kính | rung nhẹ | mặt tai "bum", TINY DRUM! | bí mật 2 (so sánh mặt trống) |
| 8 | 0:09,6 | Trung | đẩy vào | Miss Loupe nhảy lên mép mũ nấm | nhịp "ồ" |
| 9 | 0:12,15 | — | xuyên mặt kính → sticker → sổ | "chụp" | chuyển cảnh có chuyển động nối |
| 10 | 0:13,6 | Sân sổ | đẩy vào Albie | đầu trang đếm chân, nảy ở "go!" | câu cửa miệng có hành động |
| 11 | 0:15,35 | Sân sổ | lia theo | Chirp nhảy vào | mở gag |
| 12 | 0:16,15 | Sân sổ | lia phải | Miss Loupe đi vào | người nói có trên hình |
| 13 | 0:17,43 | Sân sổ | rung, đẩy | NOPE!, Chirp quay phắt, bịt đầu gối | gag |
| 14 | 0:18,45 | Sân sổ | đẩy vào Miss Loupe | "Oops! Sorry!", Chirp hé mắt | nhịp ngượng |
| 15 | 0:19,3 | Sân sổ, cận chân | nâng, đẩy ×1,3 | trang sổ trượt lên; kính soi cái tai | điệp khúc 2 |
| 16 | 0:22,9 | Sân sổ | lùi nhẹ | Chirp khoe tai, Miss Loupe hỏi | câu hỏi kết |
| 17 | 0:24,2 | Sân sổ → đêm | vòng sóng | chữ móc trở lại, khung đầu mở ra | vòng lặp liền |

**Không làm** (lỗi đã gặp): cảnh sổ đứng một khung (bản 24 s, 14–24 s); hét "NOPE!" và hỏi câu kết khi Miss Loupe không có trên hình; cảnh hồi hộp / rình rập ở giọng thứ.

## 5. Chuyển động và góc quay

- **Máy:** `cam()` của cảnh đêm (lao vào, đẩy, kéo xa, đẩy ở nhịp "ồ"); `acam()` riêng của sân sổ (đẩy vào Albie, lia theo Chirp, lia phải khi Miss Loupe vào, rung ở "NOPE!", nâng và đẩy ×1,3 ở điệp khúc 2, lùi ở câu hỏi). Ba lớp chiều sâu ở cảnh đêm (nền trôi chậm, cỏ tiền cảnh trôi nhanh, bụi trăng).
- **Kính:** r ≈ 280 px ở cảnh đêm, ghi `mag` / `pan` (`loupe(…, { mag, pan })`); kính lia dọc ống chân trong lúc giải thích; lùi ×2,5 cho điệp khúc 1. Sân sổ: kính đưa tới cái tai (r 125 → 150, ×2,4).
- **Nhân vật:** `LOOK.v = 2`, `LOOK.cheer = true`: bịt đầu gối vẫn cười (mắt nhắm cười, vạch run run); Miss Loupe ngượng (shy) ở "Oops!". Biểu cảm của Miss Loupe theo màu câu (`tune.mode`): điệp khúc phấn khích, câu móc / khám phá vui, giải thích giảng giải.
- **Chuyển cảnh:** "chụp" → xuyên mặt kính → sticker → trang sổ (`stickerMatchCut`); vòng sóng âm từ cái tai mở ra khung đầu. Mỗi chuyển cảnh một tiếng riêng.

## 6. Text và phụ đề

- Chữ trên hình: EARS ON / KNEES?! (móc và trở lại cuối), TINY DRUM!, NOPE!, nhãn sticker "Hear / with legs". Chữ giữ yên theo khung (không trôi theo máy).
- Phụ đề: ≤ 7 từ mỗi tấm (`cardsOf`), mỗi tấm một câu, chữ hiện theo mốc từ thật (`voice/words.js`); từ nhấn (`em`) bằng màu và cỡ; từ khoá của bí mật (`SECRET.kw`): **ears, legs, drum**.
- Vùng an toàn Shorts: phụ đề ở `SAFE.subY`; Miss Loupe trồi lên từ mép dưới (không lọt cột nút phải); trang sổ trượt lên trước khi máy nâng (chữ không lọt vùng trên).

## 7. Voiceover (lời đọc theo phách, Sing-along)

Giọng ([`voices.js`](../../_shared/voices.js)): Miss Loupe `af_heart` như SHORT-015 (lời dẫn .765, câu cửa miệng / câu hét .9, không uốn ngữ điệu, không vang); Albie `bm_lewis` .8. **Không ai hát.** 77 % số từ đọc vào phách (7/11 câu).

| Câu | Ai | Lời | Màu | Phách (`tune`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Miss Loupe | What if your ears were on your knees? | half-sing | 0,25 s · `3 5 5 1' 6 5 3 5` | | ears, knees | giữ file cũ |
| L02 | Miss Loupe | Let's zoom in! | half-sing (`CATCH_TUNE.zoom`) | 3,0 s | | zoom | câu cửa miệng .9, giữ file cũ |
| L03 | Miss Loupe | Its ears are on its front legs! | sing-talk | 4,3 s · `5 5 3 5 5 6 3` | | ears, legs | giữ file cũ |
| L04 | Miss Loupe | Ears on the legs, like a tiny drum! | sing | 6,75 s · `5 5 3 6 · 5 3 3 2 1` | **drum** ×2 | ears, legs, drum | mới (thay "Each one is like a tiny drum!") |
| L05 | Miss Loupe | Hello, little ears! | half-sing | 10,28 s · `5 3 5 6 5` | | ears | giữ file cũ |
| L06 | Albie | Six legs? In you go! | nói | — | | legs | câu cửa miệng, uốn ngữ điệu proud |
| L07 | Albie | Ears on its head? | nói | — | | head | `emote: false` (uốn ngữ điệu thì small.en nghe "Eos") |
| L08 | Miss Loupe | NOPE! | nói | — | | | câu hét, .9 |
| L09 | Miss Loupe | Oops! Sorry! | nói | — | | | .9 (ở .765 "Oops" bị nghe "It oops") |
| L11 | Miss Loupe | Ears on the legs, like a tiny drum! | sing | 19,75 s | **drum** | ears, legs, drum | điệp khúc lần 2, trong 6 s cuối |
| L10 | Miss Loupe | Where are YOUR ears? | half-sing | 23,0 s · `3 5 5 5` | | your, ears | CTA, `say` chữ thường, .765 |

Tốc độ: câu nói ≤ 3,5 âm tiết/s. Câu theo phách bắt đầu sớm hơn phách 0,12 s, độ dài là độ dài thật của bản nói.

## 8. SFX và nhạc nền

- Hook: chữ nảy, "whoosh" lao vào, tiếng gáy xa, "ping" sóng chạm tai, đầu gối "boing", tiếng gáy đáp (chuỗi), nốt bật (chuỗi), vểnh chân.
- Kính: "tích" lia dọc chân (`scan`), lấp lánh khi tai sáng, sóng âm (tiếng gáy xa, chuỗi) + "bum" mặt tai (chuỗi, dải trầm dưới lời), TINY DRUM! bật.
- Chuyển cảnh: "tách" chụp, xuyên kính, giấy, dán sticker, "ding".
- Sân sổ: Albie đếm (chuỗi), "go!" nảy, Chirp nhảy / đáp, bước chân Miss Loupe, NOPE! bay vào + trang Albie phần phật, "chụt" bịt tai, hé mắt, trang sổ trượt lên, kính đưa tới tai, sóng + "bum" của điệp khúc 2 (chuỗi), ta-da, chữ móc trở lại, tiếng gáy xa cuối (chuỗi), vòng sóng dâng tới điểm lặp.
- Nhạc từng cảnh: mục A và [`SOUND-PLAN.md`](SOUND-PLAN.md).

## 9. CTA

*"Where are YOUR ears?"* (22,9 s, ≤ 2 s, trong 4 s cuối): câu hỏi cho trẻ trả lời to và chỉ vào tai mình, đúng từ khoá của bí mật. Không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [x] `sh films/short-003/build.sh` chạy trọn; `qa.py` không còn CHƯA ĐẠT; mọi CẢNH BÁO đã sửa hoặc ghi lý do (báo cáo cuối file)
- [x] Checklist thủ công cuối `QUALITY.md` và §8.5 (phần đo được; phần nghe / xem bằng tai mắt: chủ kênh duyệt)
- [ ] Final Audio Checklist (mục F): chủ kênh nghe
- [x] Dữ kiện đúng `FACTS.md`; điệp khúc giữ "like" (so sánh), không nói tai "trên đầu gối"

## A. Music Direction

- **Phong cách tổng thể:** Funny Educational Song kiểu ban nhạc jazz đêm cho trẻ: swing nảy, vui, bập bênh, có tiếng búng tay để trẻ vỗ theo.
- **Giọng:** Fa trưởng (bản cũ Rê thứ → Fa trưởng) · **BPM** theo phần: 120 (móc) · 132 ("Let's zoom in!") · 112 (soi tai) · 120 (điệp khúc 1) · 108 ("Hello") · 120 (điệp khúc 2, câu hỏi) · **Điệu riêng của tập:** `swing` (Night Band).
- **Nhạc cụ chính:** contrabass gảy đi bộ, phím điện, vibraphone, búng tay, chổi trống, trumpet; thêm banjo, xylophone, đàn hạc, pizzicato, sáo, piano đồ chơi, kazoo, tuba, bassoon, marimba theo cảnh.
- **Cảm xúc âm nhạc:** mở đầu tò mò, tinh nghịch · diễn biến kỳ diệu · cao trào "mặt trống" (swing đầy + tom) · kết vui, mời gọi.
- **Bài hát của tập** (`SONG`): 6 phần (bảng trên), **motif** `5 5 3 6` ("EARS on the LEGS"), **điệp khúc** "Ears on the legs, like a tiny drum!" `5 5 3 6 · 5 3 3 2 1` (trumpet chơi giai điệu dưới câu), 2 lần (6,6 s và 19,6 s).

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem [`SOUND-PLAN.md`](SOUND-PLAN.md) (Music Timeline có cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối *(sinh tự động)* trong `SOUND-PLAN.md`. Nhịp và cách nhấn: "EARS on the LEGS, | like a TI-ny DRUM!", nghỉ nửa phách sau "legs"; "DRUM" rơi đúng phách mạnh trên hợp âm Fa ở cả hai lần.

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

- **Trước khi dựng:** từ khó: "Ears" ở đầu câu (dễ nghe thành "Years") → kiểm cả hai Whisper; "legs", "drum" có phụ âm cuối → nốt ≥ ½ phách; "Oops" ở .765 bị nghe "It oops" → giữ .9. Câu "Ears on its head?" của Albie: uốn ngữ điệu làm small.en nghe "Eos" (cả ở `emo_k .3`) → `emote: false`.
- **Sau khi dựng:** [`VOCAL-QC.md`](VOCAL-QC.md); kết quả ở báo cáo cuối file.

## H. Thiết kế âm thanh theo cảnh, 4 lớp

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX | Ambient |
|---|---|---|---|---|---|
| hook 0–2,75 | high | L01 curious | swing đêm (vibraphone, phím điện) | lao vào, chữ nảy, ping, đầu gối, gáy đáp | đêm (gió nhẹ, dế xa) |
| zoom 2,75–4,3 | normal | L02 excited | pop nảy 132 (xylophone, banjo) | kéo xa, trồi lên, kính | đêm |
| ears 4,3–6,5 | calm | L03 surprised | rải lơ lửng 112 (sáo, đàn hạc) | lấp lánh, tích lia kính | đêm |
| chorus1 6,5–10 | peak | L04 excited (điệp khúc) | swing đầy + tom (trumpet chơi điệp khúc) | sóng âm + bum, TINY DRUM! | đêm |
| hello 10–12,25 | calm | L05 happy | hộp nhạc 108 (piano đồ chơi) | khúc khích, chụp | đêm |
| album 12,25–15,35 | normal | L06 proud | shuffle 116 (kazoo) | dán, ding, đếm, go! | đêm |
| gag 15,35–18,45 | high | L07 curious, L08 startled | stride 124 (bassoon) → khựng hài | nhảy, bước, NOPE!, chụt | đêm |
| chorus2 18,45–22,75 | high | L09 playful, L11 happy (điệp khúc) | swing reprise (trumpet) | trang trượt, kính, sóng + bum | đêm |
| cta 22,75–25 | normal | L10 happy | phi ngựa 120 (marimba) | ta-da, chữ móc, gáy xa, vòng sóng | đêm |

"Sợ hãi" không có trong tập; giật mình (NOPE!) là giật mình vui (`startled`).

## Ghi chú sản xuất · Báo cáo giao

**Kết quả (23/11/2026):** [short-003.mp4](short-003.mp4) (1080×1920, 30 fps, 25,0 s, −13,8 LUFS, đỉnh −2,9 dBTP), phụ đề [short-003.srt](short-003.srt), ảnh bìa [poster-shorts-9x16.jpg](poster-shorts-9x16.jpg) và [thumbnail-16x9.jpg](thumbnail-16x9.jpg), [storyboard.jpg](storyboard.jpg), [modelsheet.jpg](modelsheet.jpg) (vẽ lại bằng mã mới, nhân vật v2), [SOUND-PLAN.md](SOUND-PLAN.md), [VOCAL-QC.md](VOCAL-QC.md). Dựng lại bằng `sh films/short-003/build.sh`.

**Ghi chú sản xuất (lượt 11/2026b):**
- `voice_regen.py --adopt` một lần trên bộ giọng cũ: L01, L02, L03, L05, L06, L07, L08 giữ file cũ; tạo mới L04 / L11 (điệp khúc), L10 (CTA ở .765) và L09.
- Điệp khúc có phẩy sau "Ears" dài 3,14 s (quá ô giai điệu 2,75 s, đè "Hello"): bỏ phẩy → 2,92 s, cả hai Whisper nghe đúng. Điệp khúc 1 dời lên 6,75 s (phần D của bài bắt đầu 6,5 s), L03 vào ở 4,3 s.
- Albie "Ears on its head?": `emote.py` uốn ngữ điệu (curious, cả `emo_k .3`) làm small.en nghe "Eos on its head" → `emote: false`, giữ bản nói gốc.
- Lần dựng 1: 84 đạt · 8 cảnh báo. Đã sửa: chuyển động 1–2,5 s 1,34 → 6,00 (máy đẩy dần ×1,22 → ×1,42 trong lúc Chirp gáy đáp, Chirp nảy ở mỗi tiếng gáy); chủ đề của tập 0 → 1 lần (bỏ vùng tránh sau câu hỏi kết, marimba hát giai điệu điệp khúc khi chữ móc trở lại); tấm "Oops! Sorry!" 2 từ và "oops" xác suất thấp → "Oops! I'm sorry!"; nhạc lùi dưới câu nói 5,1 → 9,5 dB (LEVEL .5 dưới L06–L09, ban nhạc chặn trước tiếng hét, vibraphone run run to hơn trong chỗ khựng); cao trào – cảnh êm +2,6 → +3,4 LU (EDB êm −10 / cao trào +4 dB, giọng −3 / +2 dB); máy đẩy vào Albie bắt đầu đúng cú dán sticker (tiếng countA lệch 0,16 s); khoảng nghỉ L07 → L08 0,197 → 0,22 s.
- Lần dựng 2: còn 1 cảnh báo (lời rõ "NOPE!" 11,9 dB, CẦN NGHE): tiếng "vút" của chữ NOPE! dời lên trước tiếng hét 0,14 s, trang Albie phần phật sau tiếng hét → hết.
- Khung tĩnh / vùng che: Miss Loupe trồi lên từ mép dưới (bản đầu trượt từ phải, mặt lọt cột nút phải 3,0–3,5 s); trang sổ trượt lên trước điệp khúc 2 (máy nâng ×1,3 làm chữ "Hear / with legs" lọt vùng trên 19,5–23,3 s). `safezone.mjs`: 0 đoạn trong vùng che.
- Khung cuối khớp khung đầu (vòng sóng âm mở ra cảnh đêm; chữ móc trở lại đúng chỗ, đúng cỡ).

### Bảng `qa.py` (`out/qa.json`, lần chạy `build.sh` cuối)

**92 đạt · 0 cảnh báo · 0 chưa đạt.**

| Nhóm | Số mục | Kết quả | Số đo chính |
|---|---|---|---|
| 1 Hook | 7 | đạt hết | chuyển động 1–2,5 s 6,00; lời đầu 0,13 s |
| 2 Giữ chân | 7 | đạt hết | tốc độ lời 2,16 từ/s |
| 3 Nội dung | 1 | đạt | người nói có trên hình ở mọi câu sau 3 s |
| 4 Âm thanh | 17 | đạt hết | −13,8 LUFS, −2,9 dBTP; lời rõ thấp nhất 12,2 dB (L01); nhạc đệm dưới lời tụt 6,6 dB, 2,7 nốt / giây lời; chủ đề 1 lần |
| Sound Design Plan | 12 | đạt hết | điệu riêng swing 43 %; không trùng cảnh nhạc của 15 Short khác; mọi cảnh vui tươi |
| 5 Hình ảnh | 7 | đạt hết | vùng giao diện không chạm; mặt luôn vui |
| 6 Xem lại | 4 | đạt hết | CTA 22,9 s; chữ móc trở lại; vòng lặp |
| 7 Giọng | 2 | đạt hết | |
| 8a Chuẩn mới · Hình | 6 | đạt hết | chữ móc y 476–925 (tâm 700); nhịp đổi hình dài nhất 1,2 s, 17/17 cú của `SHOTS` đo thấy |
| 8b Chuẩn mới · Chữ và lời | 5 | đạt hết | 12 tấm, 1–7 từ (trung vị 4); 11/12 tấm có từ nhấn; từ khoá ears, legs, drum |
| 8c Chuẩn mới · Bài hát | 5 | đạt hết | 76 % số từ theo phách; điệp khúc 'drum' ×2 (6,6 s, 19,6 s); motif đặt 2 lần; Miss Loupe 213 Hz (+0,9 nửa cung so với SHORT-015), dải ngữ điệu 7,9 |
| 8d Chuẩn mới · Âm thanh | 2 | đạt hết | duck 9,5 dB dưới câu nói, 6,4 dB dưới câu theo phách; 44 loại tiếng, 71 cue, 8 chuỗi |
| 9 Vocal QC | 12 | đạt hết | |
| 10 Âm thanh theo cảnh | 5 | đạt hết | LRA 5,9 LU; cao trào – cảnh êm +3,4 LU; nền 100 % số giây; 100 % điểm chuyển động mạnh có tiếng |

**Lý do của từng mục CẢNH BÁO:** không còn mục nào.

### Vocal & Musical QC (`VOCAL-QC.md`)

**Kết quả:** 11 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

**Mục A. Bảng phân tích lỗi:** không phát hiện lỗi đo được (lần dựng 1 có 1 dòng CẦN NGHE: "oops" xác suất < 0,5 ở cả hai Whisper; lần dựng 2 có 1 dòng: lời rõ "NOPE!" 11,9 dB; đã sửa như ghi chú trên).

**Mục G. Checklist:** 12/12 tiêu chí đo được ĐẠT (phát âm, không sai từ, không nuốt âm, không lặp từ, giai điệu, không méo, tốc độ, nhịp, cảm xúc / nhấn nhá, nhất quán giọng, không bị nhạc che, phụ đề khớp). Phần chỉ nghe / xem được: chủ kênh duyệt.

### Thiết kế âm thanh theo cảnh (4 lớp)

Bảng đầy đủ sinh tự động trong [`SOUND-PLAN.md`](SOUND-PLAN.md) (mục "Thiết kế âm thanh theo cảnh (4 lớp)"); bản phác ở mục H. LRA 5,9 LU; cao trào (điệp khúc 1) −12,5 so với cảnh êm −15,9 LUFS ngắn hạn: +3,4 LU; lớp nền đêm ở 100 % số giây.

### Checklist thủ công (`QUALITY.md`, cuối file, §8.5, §9.5, §10)

- [x] 0–1 s gây chú ý (máy lao vào, đầu gối giật) · 1–2 s Chirp gáy đáp · 2–3 s câu hỏi chưa giải
- [x] Mỗi 3–5 s có chuyện mới (17 cú, khoảng dài nhất 1,2 s đo được)
- [x] Gag hợp tính cách (Chirp tai thính, bịt… đầu gối); đạo cụ của gag (cái tai ở chân) đã thấy từ móc
- [x] Đúng `FACTS.md` (tai ở ống chân trước; "like a tiny drum" là so sánh; không nói tai "trên đầu gối")
- [x] Thông điệp thấy được: tai ở chân; câu hỏi kết trẻ chỉ vào tai mình
- [x] Mặt luôn vui (đo); bịt tai vẫn cười, vạch run run
- [x] Người nói có trên hình; chữ móc giữa phía trên; phụ đề ngoài vùng che, không che mặt (đo)
- [x] Chuyển cảnh kính → sổ có chuyển động nối; khung cuối nối khung đầu
- [x] Không kêu gọi bình luận / đăng ký (Made for Kids)
- [ ] Nghe lại cả phim (Final Audio Checklist, §8.5, §9.5, §10): chủ kênh

**Chủ kênh cần nghe / xem khi duyệt:**
- Không còn mục CẦN NGHE; các điểm trên chỉ duyệt được bằng tai mắt (tôi không nghe được bằng tai, chỉ có số đo).
- Albie ("Six legs? In you go!") nay có uốn ngữ điệu theo cảm xúc (proud); "Ears on its head?" giữ giọng gốc.
- Bản đã đăng (24 s) dùng nhân vật v1; bản này là v2 (mặt luôn vui). Cần quyết định có thay bản đã đăng không.
- Lời đổi: "Each one is like a tiny drum!" → điệp khúc "Ears on the legs, like a tiny drum!" ×2; "Oops! Sorry!" → "Oops! I'm sorry!"; CTA đọc .765 thay .9.
