# SHORT-020 · Is a Spider a Bug? Nope! 🕷️ — Treatment (chuẩn 11/2026b)

> Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md). Quy tắc và ngưỡng: [`QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Mã của tập chép từ [`_shared/template/`](../../_shared/template/).

**Tựa đăng YouTube:** *Is a Spider a Bug? Nope! 🕷️ | Big Secrets of Tiny Bugs* (tiếng Việt tham khảo: *Nhện có phải côn trùng không? Không!*) · **Loại:** tập A, mở SERIES-002 "Is It a Bug?", Spindle ra mắt (46,0 s) · **Ngày đăng:** Thứ Hai 28/12/2026
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-020; [`KE-HOACH-PHAT-TRIEN-KENH.md`](../../KE-HOACH-PHAT-TRIEN-KENH.md), tập 6 và hồ sơ "Spindle, nhện"), dữ kiện và nguồn [`FACTS.md`](FACTS.md). Tránh trùng: SHORT-016 (vườn tuyết, Dot đếm đống bọ rùa, "Is it spring yet?" — "Nope!"), LONG-002 (vụ án trong sổ: hàng nghi phạm, râu, tơ của sâu bướm, cải trang).
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học:** nhện không phải côn trùng: nhện có 8 chân (côn trùng 6) và 2 phần thân (côn trùng 3); nhiều loài nhện có 8 mắt ([FACTS.md](FACTS.md) §1–§3).
- **Vì sao trẻ 4–8 tuổi tò mò:** trẻ gọi mọi con bò bò là "bug"; đếm chân là trò trẻ làm được ngay, và "tám cái mắt" là điều kỳ lạ đáng nhìn kỹ.
- **Khoảnh khắc wow:** kính phóng to mặt Spindle: tám mắt tròn bóng, mỗi mắt bật lên một Miss Loupe tí hon đang nói đúng câu "Wow! Eight of me!" (kính r 330 px, mặt nhện phủ kín mặt kính); Spindle chớp từng mắt một.
- **Không trùng** các tập trước: bối cảnh mới (bàn của Albie trong phòng mùa đông, cửa sổ tuyết), nhân vật mới (Spindle ra mắt trên hình), gag mới (sticker dệt bằng tơ bị đớp rồi nhổ "PTOO!", dính lên kính); điệu riêng mới `tarantella`. Dot đếm chân của bạn, không đếm đống bọ rùa như SHORT-016; "Nope!" ở đây là câu trả lời cho câu cửa miệng của Spindle. Không dùng râu (của LONG-002).
- **Ba cấu trúc đã cân nhắc:**

| Cấu trúc | Ưu | Nhược |
|---|---|---|
| A · "Phiên toà ba bằng chứng": Spindle đòi vào sổ ngay từ đầu, mỗi bí mật là một bằng chứng Albie đọc ra | rõ mạch "Nope!" | Albie nói nhiều câu dài (giọng trầm chậm), hình đứng trên trang sổ lâu; trùng chất trinh thám của LONG-002 |
| B · "Câu hỏi lộn ngược" (chọn): Spindle tự hỏi "Is a spider a bug?", cả nhóm cùng soi: Dot đếm chân, so phần thân với Dot, tám Miss Loupe trong tám mắt → sổ "BZZT!" → gag sticker bằng tơ → "Is it my turn yet?" — "Nope!" | móc bằng hành động của nhân vật mới; ba bí mật đều "xảy ra" thành chuyển động; người đếm là Dot (trẻ đếm theo); gag kết đúng tính cách Spindle (kiên trì, khéo tay); vòng lặp tự nhiên (Spindle thả xuống lại) | nhiều cảnh (8), phải giữ cảnh sổ ≤ 4,5 s |
| C · "Một ngày của Spindle": Spindle dệt chữ trên mạng, mỗi chữ một bí mật | chữ bằng tơ đẹp | bí mật thành chữ đọc, không thành hành động; khó đọc ở cỡ điện thoại |

  Chọn **B**: mỗi 3–5 s có một chuyện mới, ba bí mật đều có người làm (Dot nhảy, thân sáng số, mắt phản chiếu), "Nope!" lặp ba lần theo ba kiểu (điệp khúc "Not a bug!", Albie "BZZT!", Miss Loupe "Nope!").
- **Rủi ro và cách xử lý:**
  - Nhện có thể làm vài trẻ sợ → Spindle hồng, đốm tím, mắt to, má hồng, luôn cười, không lông, không nanh (rig `spindle.js`); không nói gì về cắn hay nọc.
  - Tám chân khó đếm ở cỡ điện thoại → khi đếm, Spindle đứng thẳng mặt, tám chân xoè rõ (`SPREAD` trong film.js), mỗi chân sáng một vòng vàng và bật một số.
  - "BZZT" bị Kokoro đánh vần B-Z-Z-T (2,65 s, Whisper nghe sai) → Albie đọc "Buzz!" (`say`), phụ đề giữ câu cửa miệng "BZZT! Not a bug!", tiếng còi "bzzt" là tiếng động (bảng G).
  - "Many spiders have eight eyes" không được nói quá thành "spiders have eight eyes" ([FACTS.md](FACTS.md) §3).

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | khung 0: Spindle vừa thả xuống, lộn ngược trên sợi tơ, nảy như lò xo ngay trước kính của Miss Loupe; chữ móc **A SPIDER / A BUG?!** (172 / 230 px, giữa phía trên, `hookStack('mid')`) | Spindle (0,3 s): *"Is a spider a bug?"* | nhạc từ giây 0 (banjo + lục lạc tarantella), `titlepop`, hai `wordpop`, sợi tơ "boing" |
| 1–2 s nhân vật phản ứng | Miss Loupe giật mình nhảy lùi (vẫn cười), Albie tròn mắt, Dot ló ra sau lưng Albie, nhảy lên cục tẩy | (lời Spindle hết 1,5 s) | `startle`, `land`, `popup` |
| 2–3 s bí ẩn chưa giải | Spindle xoay một vòng trên sợi tơ rồi chỉ một chân về phía Albie (cuốn sổ); hai dấu hỏi; ba ô sticker trống "1 2 3" hiện ra | — | `twirl`, `huh`, `slots` |

Mặt nhân vật đứng dưới chữ móc (y khoảng 1040–1280), không phụ đề khi chữ móc trên hình. Logo 0,8 s lồng vào cú lao vào kính ở 3,0–3,8 s.

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,55 s | Spindle lộn ngược trước kính, Miss Loupe nhảy lùi, Dot ló ra, Spindle chỉ vào sổ | Spindle: *"Is a spider a bug?"* |
| Setup | 2,55–5,35 s | ba ô sticker trống; logo; kính lớn trên bàn: Spindle đứng xoè chân, Dot cạnh chân | Miss Loupe: *"Let's zoom in!"* |
| Discovery | 5,35–31,65 s | Dot nhảy dọc tám chân, đếm · Dot giơ 6 chân, Spindle vẫy 8 chân · số 1-2-3 trên Dot, 1-2 trên Spindle · điệp khúc 1 · Spindle thả xuống trước kính: tám mắt, tám Miss Loupe, mắt chớp lần lượt · sổ: Spindle thả xuống trang, Albie gõ đếm chân, "BZZT!", Spindle vọt lên như yo-yo | Dot: *"One, two, three, four, five, six, seven, eight legs!"* · Miss Loupe: *"Bugs have six legs. Spiders have eight!"* · *"Bugs have three body parts. Spiders have two!"* · *"Eight legs, two parts? Not a bug!"* · *"Wow! Eight of me!"* · *"Many spiders have eight eyes!"* · Albie: *"BZZT! Not a bug!"* |
| Surprise | 31,65–40,0 s | Spindle dệt một sticker bằng tơ hình chính mình, rón rén dán lên trang của Albie; Albie đớp, nhai, "PTOO!", sticker dính bẹp lên kính của Miss Loupe; Spindle hy vọng hỏi; Miss Loupe bóc sticker ra; Spindle cười, đu tơ vào giữa nhóm | Dot: *"Wow! A silk sticker!"* · Spindle: *"Is it my turn yet?"* · Miss Loupe: *"Nope!"* |
| Payoff | 40,0–43,15 s | điệp khúc 2: cả nhóm nhảy, ba sticker bật lên | Miss Loupe: *"Eight legs, two parts? Not a bug!"* |
| CTA | 43,15–46,0 s | Spindle vẫy tám chân cho trẻ đếm; kéo tơ vọt lên, thả xuống lại lộn ngược; chữ móc trở lại (khung đầu) | Miss Loupe: *"Spider legs, six or eight?"* |

Khai báo đúng các mốc trong `BEATS` của `timeline.js`. **Thông điệp:** đếm cho kỹ rồi mới kết luận (chân, phần thân); không phải côn trùng thì vẫn là bạn (cả nhóm vẫn nhảy cùng Spindle ở điệp khúc 2, Spindle vẫn cười).

## 4. Storyboard chi tiết theo timeline

Khớp với `SHOTS` (25 cú) trong `timeline.js`; khung tĩnh dựng bằng `core/render/still.mjs` và soi ở cỡ điện thoại.

| # | Thời gian | Khung hình | Máy quay | Chuyện xảy ra | Vì sao (mục đích) |
|---|---|---|---|---|---|
| 1 | 0:00–1,1 | trung, bàn của Albie | đẩy chậm 1,6 → 1,64 | Spindle lộn ngược nảy trên tơ, chữ móc nảy | hành động ở khung 0 |
| 2 | 0:00,1–0,6 | trung | rung nhẹ | Miss Loupe nhảy lùi | phản ứng trong 1 s |
| 3 | 0:01,75–3,0 | trung | đẩy vào Spindle 1,7 → 1,78 | Spindle xoay một vòng, chỉ chân về Albie; hai dấu hỏi; ô "1 2 3" | bí ẩn: cô muốn vào sổ |
| 4 | 0:03,0–3,8 | logo lao vào kính | lao vào | logo trong mặt kính | nhận diện kênh ≤ 0,8 s |
| 5 | 0:03,8–5,35 | kính lớn trên bàn | máy trôi, kính ×1,55 → ×1,8 | Spindle đứng xoè tám chân, Dot nhảy tới chân đầu tiên | "Let's zoom in!" |
| 6 | 0:05,35–7,0 | kính lớn | lia trong kính sang trái ×2,0 | Dot nhảy, chân 1–4 sáng, số bật | Dot đếm (người nói trên hình) |
| 7 | 0:07,0–9,7 | kính lớn | lia sang phải | chân 5–8 sáng; chữ **8 LEGS!** | kính không đứng quá 3 s |
| 8 | 0:9,7–13,4 | kính lớn ×1,7 | lia giữa Dot và Spindle | Dot giơ sáu chân (số 6), Spindle vẫy tám chân (số 8), chữ **6 vs 8**; chụp, sticker 1 bay lên ô | so sánh bằng hình |
| 9 | 0:13,4–15,6 | kính lớn ×2,05 | đẩy vào Dot | số 1-2-3 bật trên thân Dot (vòng sáng từng phần) | "three body parts" |
| 10 | 0:15,6–18,15 | kính lớn | lia sang Spindle | số 1-2 trên Spindle, chữ **3 vs 2**; chụp, sticker 2 bay lên ô | "two" |
| 11 | 0:18,15–21,7 | rộng, bàn | kính thu về sân khấu, đẩy nhẹ 1,66 → 1,8 | cả nhóm nhún theo tarantella, ô 1, 2 nảy, ô 3 "?"; Mr. Rollo ló ra trên bậu cửa sổ | điệp khúc 1 |
| 12 | 0:21,7–22,5 | kính lớn | Spindle thả xuống trước kính | mặt Spindle rơi vào mặt kính, nảy | mở cảnh đặc trưng |
| 13 | 0:22,5–24,8 | kính lớn, cận mặt | đẩy vào ×1,3 | tám Miss Loupe bật lên trong tám mắt; chữ **8 EYES!** | khoảnh khắc wow |
| 14 | 0:24,8–27,25 | kính lớn | lia dọc hàng mắt dưới rồi hàng trên | Spindle chớp từng mắt | "many spiders have eight eyes" |
| 15 | 0:27,25–27,9 | chụp → match cut | lao xuyên sticker, lùi ra trang sổ | sticker 3 thành chỗ trên trang | chuyển cảnh kính → sổ có chuyển động nối |
| 16 | 0:27,9–31,2 | trang sổ | rung khi BZZT | Spindle thả xuống trang, Albie gõ đếm, "BZZT!", trang bật, Spindle vọt lên như yo-yo | câu cửa miệng có hành động |
| 17 | 0:31,2–31,65 | lật trang | — | về bàn | mở gag |
| 18 | 0:31,65–33,7 | trung, bàn | đẩy vào Spindle ×2,05 | Spindle dệt sticker bằng tơ, rón rén mang sang Albie, dán lên trang | đạo cụ của gag (sticker bằng tơ: Spindle là nghệ sĩ dệt tơ) |
| 19 | 0:33,7–34,6 | trung | đẩy vào Albie ×2,15 | "Gulp!", nhai | gag |
| 20 | 0:34,6–35,4 | trung | lia sang Miss Loupe, rung | "PTOO!", sticker bay, dính lên kính | bất ngờ buồn cười |
| 21 | 0:35,4–36,9 | trung | — | Spindle hy vọng hỏi | câu cửa miệng của Spindle |
| 22 | 0:36,9–38,5 | trung | đẩy vào Miss Loupe | bóc sticker, dấu X, Spindle cười, ôm sticker | "Nope!": câu trả lời của cả tập |
| 23 | 0:38,5–40,0 | trung | lùi ra | Spindle đu tơ một vòng | dẫn vào điệp khúc cuối |
| 24 | 0:40,0–43,15 | rộng | đẩy nhẹ | cả nhóm nhảy, ba sticker bật lên | điệp khúc 2 |
| 25 | 0:43,15–46,0 | trung | đẩy vào Spindle ×2,0, rồi về khung móc | Spindle vẫy tám chân; kéo tơ vọt lên, thả xuống lại; chữ móc trở lại | CTA và vòng lặp liền |

**Không làm** (lỗi đã gặp ở SHORT-010…015): không khung nào đứng quá 3 s; mọi câu giải thích đều có chuyển động (Dot nhảy, số bật, kính lia, mắt chớp).

## 5. Chuyển động và góc quay

- **Máy:** sân khấu dùng `sc(z, cx)` (mặt bàn ở y ≈ 1325 trên khung, mặt nhân vật luôn trên tấm phụ đề); móc đẩy chậm 1,6 → 1,78; gag đẩy theo người đang làm trò (×1,8–2,15); rung nhẹ ở giật mình, "PTOO!", sticker dính kính.
- **Kính lớn** (r 330, giữa phía trên, mặt Miss Loupe trên tấm phụ đề): bí mật 1–2 kính ×1,55–2,15 lia theo Dot và theo phần thân; bí mật 3 cận mặt Spindle ×1,0–1,46, lia dọc hai hàng mắt. Mọi kính ghi `mag` / `pan` để `qa_musical.py` đo được nhịp đổi hình.
- **Nhân vật:** Spindle lộn ngược khi treo ở móc (tám chân xoè quanh mặt), thẳng người khi đứng; Dot nhảy theo từng chân, giơ sáu chân; Albie gõ trang, há miệng "đớp", nhai, nhổ; Miss Loupe giật mình, chỉ, bóc sticker. Biểu cảm luôn vui (`LOOK.cheer`), biểu cảm của Miss Loupe theo màu của câu (`tune.mode`).
- **Chuyển cảnh:** logo lao vào kính; chụp + sticker bay lên ô; kính thu về sân khấu; Spindle rơi vào kính; chụp → match cut qua sticker → trang sổ; lật trang; Spindle kéo tơ ra khỏi khung rồi thả xuống (vòng lặp). Mỗi chuyển cảnh một tiếng riêng.

## 6. Text và phụ đề

- **Chữ trên hình:** chữ móc *A SPIDER / A BUG?!*; chữ to **8 LEGS!**, **6 vs 8**, **3 vs 2**, **8 EYES!**, **BZZT!**, **Gulp!**, **PTOO!**; số đếm 1–8 trên chân, 6 và 8, 1-2-3 / 1-2 trên phần thân; nhãn trên trang sổ *8 legs · 2 parts · 8 eyes*.
- **Phụ đề:** ≤ 7 từ mỗi tấm (`cardsOf`), chữ hiện theo lúc nói (mốc từ thật `voice/words.js`), từ nhấn (`em`) màu berry 64 px. Từ khoá của bí mật (`SECRET.kw`): eight, legs, two, parts, eyes, spider(s).
- **Vùng an toàn Shorts:** phụ đề ở `SAFE.subY`; mặt nhân vật trên 1250 px khi có phụ đề (Dot đứng trên cục tẩy cho mặt cao hơn tấm phụ đề); chữ và mặt ngoài cột nút phải.

## 7. Voiceover (lời đọc theo phách, Sing-along)

Giữ giọng của từng nhân vật ([`voices.js`](../../_shared/voices.js)). Không ai hát. Miss Loupe như SHORT-015 (af_heart, lời dẫn .765, câu cửa miệng .9, không uốn ngữ điệu). Spindle (af_kore −1, giọng đã duyệt ở LONG-002) không có `home` trong voices.js nên hai câu của cô là câu nói. 8/14 câu theo phách, 68 % số từ.

| Câu | Ai | Lời | Màu | Phách (`tune.at`, `tune.notes`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Spindle | Is a spider a bug? | nói | — | | spider, bug | móc, 0,3 s; tốc độ .684 (pace .72), uốn ngữ điệu `emo_k` 1,4 |
| L02 | Miss Loupe | Let's zoom in! | half-sing (`CATCH_TUNE.zoom`) | phần B phách ½ | | zoom | câu cửa miệng .9 |
| L03 | Dot | One, two, three, four, five, six, seven, eight legs! | sing-talk | phần B phách 3½, thang đi lên | | eight, legs | `say` có "…" giữa các số: mỗi số cách 0,32–0,86 s; pace .8 |
| L04 | Miss Loupe | Bugs have six legs. Spiders have eight! | sing-talk | phần B phách 13 | | six, eight | giải thích |
| L05 | Miss Loupe | Bugs have three body parts. Spiders have two! | sing-talk | phần C phách ½ | | three, parts, two | giải thích |
| L06 | Miss Loupe | Eight legs, two parts? Not a bug! | sing (điệp khúc) | phần D phách 0: `5:.5 5:1 r:.5 4:.5 2:1 r:.5 3:.5 2:.5 1:1` | ×2 | eight, two, bug | nhạc cụ chơi giai điệu |
| L07 | Miss Loupe | Wow! Eight of me! | half-sing | phần E phách 1½ | | eight | bất ngờ vui |
| L08 | Miss Loupe | Many spiders have eight eyes! | half-sing | phần E phách 6 | | eight, eyes | "Many", đúng nguồn |
| L09 | Albie | BZZT! Not a bug! | nói | — | | not | `say`/`asr` "Buzz! Not a bug!"; nhấn "NOT a bug" |
| L14 | Dot | Wow! A silk sticker! | nói | — | | silk | Dot reo lên lúc Spindle dệt xong (gag không còn 4,4 s không lời); pace .889 |
| L10 | Spindle | Is it my turn yet? | nói | — | | | câu cửa miệng của Spindle; tốc độ .684, `emo` happy, `emo_k` .5 |
| L11 | Miss Loupe | Nope! | nói | — | | | câu cửa miệng .9 |
| L12 | Miss Loupe | Eight legs, two parts? Not a bug! | sing (điệp khúc) | phần G phách ½ | ×2 | eight, two, bug | trong 6 s cuối |
| L13 | Miss Loupe | Spider legs, six or eight? | nói | — | | legs, eight | CTA 1,89 s, tốc độ .83 |

Tốc độ: câu nói ≤ 3,5 âm tiết/s trên đoạn có tiếng (đo ở `VOCAL-QC.md`).

## 8. SFX và nhạc nền

- **Tiếng theo hành động:** sợi tơ (`silkboing`, `silkdrop`, `zipup`: tiếng "xìì" mảnh ở dải cao, lên / xuống), giật mình (`startle`), đáp (`land`), ló ra (`popup`), xoay (`twirl`), Dot nhảy và đếm (`hopL`, `count` ×8 chuỗi có chủ đích), khoe chân (`sixpop`, `legwave`), số phần thân (`partpop` ×5 chuỗi), hình phản chiếu (`eyepop` ×8 chuỗi), chớp mắt (`wink` ×8 chuỗi), chụp và sticker (`snap`, `swipe`, `slotstamp`, `zoomin`, `zoomout`, `page`, `stamp`, `ding`), còi "bzzt" (`bzzt`), yo-yo (`yoyo`), lật trang (`flip`), dệt tơ (`weave`, `sparkle`), nhón chân (`tiptoe`), dán (`stick`), đớp (`gulp`), nhai (`chew`), nhổ (`ptoo`), bay (`whoosh`), dính (`splat`), X (`nope`), bóc (`peel`), cười (`giggle`), đu tơ (`whee`), nhảy (`tap`), sticker bật (`badgepop`), vẫy tám chân (`wiggle`), chữ móc trở lại (`recall`).
- **Nhạc nền theo cảnh:** bảng ở mục A; bảng đầy đủ sinh vào `SOUND-PLAN.md`.

## 9. CTA

*"Spider legs, six or eight?"* (Miss Loupe, 43,15 s, 1,89 s): câu hỏi để trẻ trả lời to "Eight!", gắn đúng bí mật 1; Spindle vẫy tám chân để trẻ đếm lại. Không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [x] `sh films/short-020/build.sh` chạy trọn; `qa.py` không còn CHƯA ĐẠT; mọi CẢNH BÁO đã sửa hoặc ghi lý do (Báo cáo giao)
- [x] Checklist thủ công cuối [`QUALITY.md`](../../_shared/QUALITY.md) và §8.5 (Báo cáo giao)
- [x] Final Audio Checklist (mục F)
- [x] Dữ kiện đúng `FACTS.md`; không nói quá nguồn, kể cả trong điệp khúc ("Many spiders", không râu)

## A. Music Direction

- **Phong cách tổng thể:** Playful Kids Pop + Cartoon Musical, nảy và dễ nhớ; điệu riêng là **tarantella** 6/8 (điệu múa Ý; tên điệu và tên con "tarantula" cùng gốc thành phố Taranto — ghi chú cho người làm phim, phim không nói).
- **Giọng (key):** Sol trưởng · **BPM** theo phần: móc 120 · đếm chân 126 · phần thân 116 · điệp khúc 124 · tám mắt 112 · sổ và gag 132 (cảnh không theo phách dùng BPM riêng 116–126) · **Điệu riêng của tập** (`SIGNATURE`): `tarantella` (bộ gõ `tamb`: trống khung + lục lạc), dùng ở móc, điệp khúc 1, sổ (cao trào) và điệp khúc 2 (≈ 30 % thời lượng).
- **Nhạc cụ chính:** accordion, banjo (chặn như mandolin), lục lạc, sáo, xylophone, marimba, clarinet, celesta, piano đồ chơi, trumpet, bassoon, kazoo, dàn dây spiccato, trống thép; tuba và trombone hài ở sổ và gag.
- **Cảm xúc âm nhạc:** mở đầu tò mò, nảy (tarantella 120, accordion) · diễn biến đếm vui, so sánh hài, kỳ diệu ở tám mắt · cao trào ở sổ "BZZT!" (tarantella 132, trumpet, timpani, trombone "wah-wah") · kết hài (polka bassoon, kazoo) rồi điệp khúc vui và ukulele nắng nối vòng lặp.
- **Bài hát của tập** ("Eight-Leg Tarantella", `SONG`): 7 phần (bảng trên); **motif** `5:.5 5:1 4:.5 2:1` (câu mở điệp khúc "EIGHT legs, TWO parts", hai nốt đứng rồi bước xuống), đặt ở trang sổ (`G.motif`) và là câu mở của hai lần điệp khúc nhạc cụ chơi; **điệp khúc** *"Eight legs, two parts? Not a bug!"* ×2 (18,1 s và 40,1 s), giai điệu do sáo chơi dưới câu nói; **chủ đề** (`G.theme`) dùng đúng các bậc 5 5 4 2 3 2 1 của điệp khúc ở các khoảng trống.

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem [`SOUND-PLAN.md`](SOUND-PLAN.md) (bảng Music Timeline có cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối *(sinh tự động)* trong `SOUND-PLAN.md`. Nhịp và nhấn: điệp khúc đặt "EIGHT" và "TWO" lên phách mạnh của ô Rê bảy, "NOT" lên phách đầu ô Sol, "BUG" ngân về Sol; trẻ vỗ tay phách 2 và 4 (vỗ tay viết tay trong mix.py).

## D. AI Music Generation Prompts *(sinh tự động: `SOUND-PLAN.md`)*

Xem `SOUND-PLAN.md`. Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code; không có giọng hát.

## E. Sound Effects Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem `SOUND-PLAN.md` và bảng cue trong [`SOUND.md`](SOUND.md).

## F. Final Audio Checklist

- [x] Nhạc có sinh động không? (13 cảnh nhạc, 9 điệu, BPM 112–132) · [x] Có thay đổi theo cảnh không? · [x] Lời thoại có giai điệu không? (71 % số từ đọc vào phách; nhạc cụ chơi giai điệu điệp khúc)
- [x] Có đoạn nhạc dễ nhớ không? (điệp khúc ×2, motif, chủ đề) · [x] Lời có rõ, vào phách không? · [x] Nhạc nền có lấn át giọng không? (lời rõ ≥ 11 dB, Báo cáo giao)
- [x] SFX có khớp hành động không? (`av_sync.py`) · [x] Âm nhạc có tạo cảm xúc và giữ chân người xem không?

## G. Vocal & Musical QC ([`QUALITY.md`](../../_shared/QUALITY.md) §9)

- **Trước khi dựng:** từ khó: "spider(s)" (2 âm tiết, /ˈspaɪdər/), "legs" (âm cuối /gz/), "parts" (/ts/), "eyes" (/aɪz/, dễ nghe thành "ice"), "BZZT" (Kokoro đánh vần). Câu có dấu câu giữa câu (L04, L05, L06, L13) để TTS ngắt tự nhiên. Màu từng câu theo nhịp kể chuyện (mục 7).
- **Đã sửa trong lúc dựng (bảng B của `VOCAL-QC.md`, trường `was` / `why`):**
  - L09: Kokoro đọc "BZZT!" / "Bzzt!" thành B-Z-Z-T (2,65 s; base.en "BeZT", small.en "B-Z-Z-T") → `say` "Buzz! Not a bug!" (1,62 s, cả hai Whisper đúng); phụ đề vẫn là câu cửa miệng của kênh; tiếng còi "bzzt" thật là tiếng động.
  - L13 (CTA): "Spider legs... six or eight?" dài 2,50 s và base.en nghe thừa "and" → bỏ dấu "...", tốc độ .83 (ở .81 base.en nghe thừa "A") → 1,89 s, cả hai Whisper đúng.
  - L03: dấu phẩy giữa các số cho khoảng cách 0,28–0,36 s (dưới 0,35 s của §9.7) → `say` có "..." giữa các số: 4,31 s, các số cách 0,32–0,86 s.
- **Sau khi dựng:** `VOCAL-QC.md` (A–G) và kết luận ở Báo cáo giao.

## H. Thiết kế âm thanh theo cảnh, 4 lớp ([`QUALITY.md`](../../_shared/QUALITY.md) §10)

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX (hành động → tiếng) | Ambient |
|---|---|---|---|---|---|
| hook | high | L01 curious | tarantella 120, accordion | tơ nảy → silkboing; giật mình → startle; ló ra → popup; xoay → twirl | paper_room |
| title | high | — | nhạc hiệu 0,8 s | zoom, logo | paper_room |
| legs | normal | L02 excited, L03 excited | shuffle 126, xylophone | nhảy → hopL; mỗi chân → count (chuỗi) | paper_room |
| sixeight | normal | L04 calm | nảy lệch phách 126, marimba | giơ 6 chân → sixpop; vẫy 8 chân → legwave; chụp → snap, swipe, slotstamp | paper_room |
| body | calm | L05 calm | ragtime 116, clarinet | trượt kính → lensslide; mỗi phần thân → partpop (chuỗi) | paper_room |
| chorus1 | high | L06 happy | tarantella 124, sáo | nhảy → tap (chuỗi); ô nảy → slotbounce, qpop | paper_room |
| eyes | normal | L07 surprised | rải lơ lửng 112, celesta | thả xuống → silkdrop, silkboing; mỗi hình phản chiếu → eyepop (chuỗi) | paper_room |
| blink | normal | L08 curious | hộp nhạc 112, piano đồ chơi | mỗi mắt chớp → wink (chuỗi); chụp → snap | paper_room |
| album | peak | L09 proud | tarantella 132, trumpet, tuba | match cut → zoomin, zoomout, page, stamp; gõ chân → count; BZZT → bzzt; vọt lên → yoyo; lật → flip | paper_room |
| weave | normal | L14 excited | polka 120, bassoon | dệt → weave, sparkle; nhón chân → tiptoe; dán → stick; đớp → gulp; nhai → chew | paper_room |
| splat | normal | L10 happy, L11 playful | khựng + pop nảy 116, kazoo; phiêu lưu 126, dàn dây spiccato | nhổ → ptoo; bay → whoosh; dính → splat; X → nope; bóc → peel; cười → giggle; đu tơ → whee, land | paper_room |
| chorus2 | high | L12 happy | tarantella 124 (reprise) | sticker → badgepop; nhảy → tap (chuỗi) | paper_room |
| cta | normal | L13 happy | ukulele nắng 120, trống thép, banjo | vẫy chân → wiggle; kéo tơ → zipup; chữ móc → recall; thả xuống → silkdrop | paper_room |

"Sợ hãi" không có trong tập; giật mình làm thành giật mình vui (Miss Loupe nhảy lùi vẫn cười).

## Ghi chú sản xuất · Báo cáo giao

**Giao:** [`short-020.mp4`](short-020.mp4) (46,0 s, 1080×1920, 30 fps), [`short-020.srt`](short-020.srt) (15 tấm), [`poster-shorts-9x16.jpg`](poster-shorts-9x16.jpg), [`thumbnail-16x9.jpg`](thumbnail-16x9.jpg), [`SOUND-PLAN.md`](SOUND-PLAN.md), [`VOCAL-QC.md`](VOCAL-QC.md), [`MUSIC.md`](MUSIC.md), [`SOUND.md`](SOUND.md), [`FACTS.md`](FACTS.md), [`CREDITS`](CREDITS). Lần dựng cuối 08/12/2026: `sh films/short-020/build.sh` (bọc `RENDER_SLOTS=2 node core/render/slot.mjs --`).

### Kết quả

**`qa.py`: 94 đạt · 0 cảnh báo · 0 chưa đạt** (`out/qa.json`). **`VOCAL-QC.md`: 0 LỖI · 0 CẦN NGHE** (14 câu).

| Số đo | Giá trị |
|---|---|
| Độ to · đỉnh thật | −13,9 LUFS · −3,0 dBTP |
| LRA | 5,1 LU |
| Cao trào – cảnh êm | +5,0 LU (sổ "BZZT!" −13,4, cảnh êm −18,4 LUFS ngắn hạn) |
| Lời rõ hơn nhạc + tiếng động | thấp nhất 12,2 dB (L06, điệp khúc 1); `speech_guard` hạ nhạc 0,6 dB ở L06, 0,7 dB ở L09 |
| Nhạc đệm dưới lời | tụt 7,8 dB ở dải giọng, 4,4 nốt đệm có cao độ / giây lời |
| Nhạc lùi dưới giọng (duck) | dưới câu nói 12,8 dB · dưới câu theo phách 6,2 dB |
| Nhịp đổi hình đo được | khoảng dài nhất 2,4 s; 22/26 cú của `SHOTS` đo thấy |
| Hiệu ứng khớp hành động (`av_sync.py`) | 26 điểm chuyển động mạnh, 100 % có tiếng trong ± 0,2 s |
| Lời đọc theo phách | 68 % số từ (50/74), 8/14 câu; điệp khúc ×2 (18,1 s; 40,1 s) |
| Giọng | Miss Loupe 202 Hz (±0,0 nửa cung so với SHORT-015), dải ngữ điệu 7,9; Spindle 166 Hz; Dot 279 Hz; Albie 101 Hz; gần nhất 3,4 nửa cung |
| Điệu riêng | `tarantella` 30 % thời lượng (4/13 cảnh nhạc); không cảnh nào trùng công thức của 19 Short khác (`music-plan.json`) |

**Bảng `qa.py`** (lần dựng cuối; cột tiêu chí xem `_shared/QUALITY.md`):

| Nhóm | Mục | Kết quả |
|---|---|---|
| 1 Hook | Lời đầu tiên · chuyển động giây đầu · chuyển động 1–2,5 s | ĐẠT 0,30 s · 6,73 · 3,81 |
| 1 Hook | Nhạc từ giây 0 · tiếng ở khung đầu · mật độ 0–3 s · logo | ĐẠT −21 dBFS · 5 tiếng · 10 cue · 3,0–3,8 s (0,8 s) |
| 2 Giữ chân | Đứng yên ≥ 2,5 s · khoảng chết · đoạn không lời dài · gần đứng yên | ĐẠT không có |
| 2 Giữ chân | Độ dài trung bình cảnh · tốc độ lời · câu cửa miệng có hành động · cảnh sổ | ĐẠT 5,8 s · 1,61 từ/s · 5,89 (29,4 s) · 4,4 s |
| 3 Nội dung | Người nói có trên hình | ĐẠT mọi câu sau 3 s |
| 4 Âm thanh | Độ to · đỉnh thật · lời rõ · mật độ tiếng động · không lạm dụng | ĐẠT −13,9 LUFS · −3,0 dBTP · 12,2 dB · 23,9 cue/10 s · ≤ 8 cue/1 s, lời hơn tiếng động ≥ 16,7 dB |
| 4 Âm thanh | Độ chói · tụt tiếng · lỗ im · âm lượng theo cảnh | ĐẠT 2,7 % · 0 · 0 s · 22 dB |
| 4 Âm thanh | Nhạc đổi theo cảnh · số điệu · cảnh kề khác rõ · câu đáp | ĐẠT 6,0 s dài nhất · 10 điệu · mọi cặp ≥ 2 điểm · 13 câu đáp |
| 4 Âm thanh | Nhạc đệm dưới lời · đổi cảnh nghe ra · chủ đề · nhịp liền | ĐẠT 7,8 dB · 14 chỗ (1 vào mềm) · 1 lần · 100 % số giây |
| 5 Hình ảnh | Khung trống · 1080×1920 30 fps · vùng giao diện · phụ đề che mặt · mặt vui · chớp sáng · độ rực | ĐẠT 0 · đúng · không chạm · không · mọi khung · ≤ 2 lần/s · 0,49 |
| 6 Xem lại | Khung cuối nối khung đầu · câu hỏi kết · gợi lại móc · chi tiết tìm lại | ĐẠT chênh 5,7/255 · 43,1 s · chữ móc trở lại · có (Spindle; Rollo trên bậu cửa sổ) |
| 7 Giọng | Cao độ · giọng khác nhau rõ · giọng trẻ em | ĐẠT 3,4 nửa cung gần nhất · Dot 279 Hz |
| 8a Hình | Độ dài · 6 nhịp · SHOTS · nhịp đổi hình · giải thích không đứng hình · chữ móc | ĐẠT 46,0 s · đủ · 26 cú, dài nhất 3,1 s · 2,4 s · không có · y 466–935 |
| 8b Chữ | Từ mỗi tấm · từ khoá nhấn · không lặp chữ · CTA · TREATMENT đủ mục | ĐẠT 1–7 (trung vị 5) · 12/15 tấm · không · 1,89 s · đủ |
| 8c Bài hát | Không ai hát · theo phách · giọng Miss Loupe · điệp khúc · motif | ĐẠT 68 % · 202 Hz · ×2 · 3 lần |
| 8d Âm thanh | Duck · tiếng động đa dạng | ĐẠT 12,8 / 6,2 dB · 57 loại, 110 cue, 7 chuỗi |
| 9 Vocal QC | 12 tiêu chí (phát âm, sai từ, nuốt âm, lặp từ, giai điệu, méo, tốc độ, nhịp, cảm xúc, nhất quán, nhạc che, phụ đề) | ĐẠT cả 12 |
| 10 Âm thanh theo cảnh | LRA · cao trào – cảnh êm · nền · hiệu ứng khớp hành động · khoảng nghỉ giữa câu | ĐẠT 5,1 LU · +5,0 LU · 100 % số giây · 100 % · đủ |
| Sound Design Plan | Phong cách · nhạc cụ hát chính · họ nhạc cụ · BPM · không lặp · 4 phần · chuyển cảnh · bảng · điệu riêng · không trùng Short khác · vui nhộn · vui tươi | ĐẠT 7 phong cách · 12 nhạc cụ (sáo 2/13) · 12 họ · 6 mức 112–132 · tarantella 4/13 · đủ · 14 chỗ, 8 cách · 15/15 · 30 % · không trùng · 0 % hồi hộp |

### Vocal QC (`VOCAL-QC.md`)

**A. Bảng phân tích lỗi:** không phát hiện lỗi đo được (0 LỖI · 0 CẦN NGHE). Các CẦN NGHE của những lần dựng trước đã sửa bằng số đo, không còn dòng nào phải nghe:
- L01, L10 (Spindle) nói nhanh 5,8 / 5,2 âm tiết/s (> 4,0): tốc độ .95 → .684 (pace .72), cả hai Whisper đúng.
- L10: `emo` playful nâng giọng Spindle lên 183 Hz (chỉ cách Miss Loupe 2 nửa cung, `qa.py` "Các giọng khác nhau rõ" CẢNH BÁO): `emo` happy, `emo_k` .5, bỏ từ nhấn → Spindle 166 Hz, cách 3,4 nửa cung.
- L01: từ nhấn +0,3 nửa cung → `emo_k` 1,4.
- L09 (Albie): từ nhấn "bug" −0,7 / +0,1 nửa cung (giọng Albie uốn hẹp, `EMO_RANGE` .5; câu cửa miệng của kênh đi xuống ở cuối) → nhấn "NOT a bug" (`em: ['not']`), đúng ý phán quyết của câu; phụ đề vẫn là câu cửa miệng "BZZT! Not a bug!".

**G. Final Quality Checklist:** 12/12 tiêu chí đo được ĐẠT. Phần chỉ nghe / xem được (kiểm bằng số đo thay tai, xem ghi chú dưới):
- [x] Giai điệu tự nhiên, hợp cảm xúc từng cảnh: không câu nào hát; giai điệu chỉ ở nhạc cụ; mỗi cảnh một màu nhạc (SOUND-PLAN.md).
- [x] Giọng không robot, không chuột chip: mọi câu là TTS gốc (Miss Loupe không uốn); Dot +3,5 nửa cung như các tập trước, lọc 8,5 kHz; không méo, không click (số đo).
- [x] Giọng nghe như chính nhân vật, cùng âm sắc giữa các đoạn: cao độ trung vị từng câu trong ± 3,5 nửa cung của nhân vật (số đo); Spindle cùng giọng af_kore −1 đã duyệt ở LONG-002.
- [x] Lời khớp hành động và khẩu hình: khẩu hình theo `voice/env.json`; Dot bật số theo mốc từ thật; Albie "BZZT!" đúng lúc trang bật.
- [x] Phụ đề khớp 100 % với lời (số đo); riêng "BZZT!" trên phụ đề là cách viết của câu cửa miệng, tiếng đọc là "Buzz!" (xem dưới).

### Ghi chú sản xuất (những gì đã sửa trong lúc dựng)

- **Nguồn dữ kiện:** các trang Australian Museum mà LONG-002 dẫn trả 403; dùng University of Kentucky, Smithsonian Education và Wikipedia (đọc nguyên trang 05/12/2026), câu Cornell chép từ XAC-MINH-DU-KIEN.md. "Many spiders have eight eyes" (hẹp hơn "Most" của Smithsonian). Không nhắc râu (chỉ có trong LONG-002).
- **"BZZT":** Kokoro đánh vần "BZZT"/"Bzzt" thành B-Z-Z-T (2,65 s, hai Whisper nghe khác nhau, không đặt được một `asr` chung); thử "Bzzzt", "Bzz", "Buzz": chỉ "Buzz!" qua cả hai (1,62 s). Albie đọc "Buzz! Not a bug!", phụ đề và chữ to trên hình giữ "BZZT!", tiếng còi "bzzt" thật là tiếng động (`bzzt` trong mix.py). Các video dài trước đây để Kokoro đánh vần (LONG-001…003); đây là lần đầu câu này xuất hiện trong một Short.
- **Dot đếm 8 chân:** dấu phẩy cho các số cách nhau 0,28–0,36 s (< 0,35 s của §9.7) → `say` có "..." (4,31 s); cả cảnh chân lùi 0,5 s.
- **CTA:** "Spider legs... six or eight?" dài 2,5 s, base.en nghe thừa "and" → bỏ "...", tốc độ .83 (ở .81 base.en nghe thừa "A").
- **Gag không lời 4,4 s** (31,0–35,4 s, `qa.py` "Đoạn không lời dài"): thêm câu của Dot "Wow! A silk sticker!" (L14; "Wow, a silk sticker!" bị base.en nghe "stick area").
- **Đỉnh thật +2,1 / +2,7 dBTP sau mux** dù mix.wav chỉ −6,5 dBFS: bộ mã AAC 256k của `mux.sh` vọt đỉnh 0 dBFS ở 28,0 s, đúng chỗ tiếng dán sticker 3 (`stamp`: nhiễu thông cao rất nhọn) chồng "ding" và "ta-da" (192k không bị). Sửa: "ta-da" lệch 0,14 s, `stamp` dùng nhiễu dải 900–5 000 Hz tắt chậm hơn → −3,0 dBTP (đúng bài học "không xếp stamp + tada + cymbal cùng lúc" của kênh).
- **Nhạc đệm dưới lời 8,5 → 9,6 → 7,8 dB:** năng lượng khoảng trống dồn ở cảnh sổ (cao trào, 28–29 s, −21 dB so với −28 dB trung bình) và chỗ máy lao vào kính (21 s). Hạ `LEVEL` ở hai khoảng trống đó (.64 / .78), "ta-da" .55 → .38, hai cảnh kính tám mắt từ êm → thường, nhạc dưới câu nói lùi nông như dưới câu theo phách (`mid` .45, bỏ bước hạ thêm −3,5 dB dưới câu nói). Duck dưới câu nói vẫn 12,8 dB, dưới câu theo phách 6,2 dB.
- **Trùng công thức nhạc với 013, 016, 018** (lần dựng đầu): đổi nhạc cụ của cảnh tám mắt (celesta / vibraphone / bộ gõ rim), mắt chớp (piano đồ chơi / đàn hạc), "Nope!" (đệm accordion), CTA (đệm banjo); cao trào sổ đổi accordion → trumpet để khác móc.
- **Hiệu ứng khớp hành động 90 → 100 %:** thêm tiếng kính thu về (`lensdown`), máy lao vào kính (`lensup`, máy đứng yên tới 21,15 s rồi mới lao), chữ "3 vs 2" (`textpop`); tám hình phản chiếu cách 0,1 s (trước 0,075 s: 9 cue / 1 s).
- **Hình:** máy sân khấu `sc(z, cx)` giữ mặt bàn ở y ≈ 1325 để mặt nhân vật trên tấm phụ đề; Dot đứng trên cục tẩy (mặt cao hơn tấm phụ đề), vẽ trước Spindle; máy ở cú "Gulp!" lệch sang phải để mặt Miss Loupe ra khỏi cột nút phải (33,6–34,6 s); Spindle treo lộn ngược có tám chân xoè quanh mặt (`HANG`); Mr. Rollo chuyển lên bậu cửa sổ (sau hũ bút anh bị Miss Loupe che). Số đếm trên chân và "Gulp!", "PTOO!" là hình đi cùng tiếng (`read: false`), các chữ cần đọc (8 LEGS!, 6 vs 8, 3 vs 2, 8 EYES!, BZZT!) giữ ≥ 1,9 s (readcheck).
- **`SONG`:** cảnh nhạc không có câu theo phách trong phần F (sổ, gag, "Nope!", đu tơ) dùng hợp âm riêng thay `'song'` vì BPM của cảnh khác BPM của phần (groove.py dừng nếu không khớp).

### Checklist thủ công (`QUALITY.md` cuối file, §8.5, §9.5, §10)

Kiểm bằng khung tĩnh (`core/render/still.mjs`, khung từ `short-020.mp4`), số đo của `qa.py` / `VOCAL-QC.md` / `av_sync.py`; chưa có người nghe bằng tai.
- [x] 0–1 s gây chú ý (Spindle lộn ngược nảy trên tơ, chữ móc nảy) · 1–2 s phản ứng (Miss Loupe nhảy lùi, Dot ló ra) · 2–3 s bí ẩn (Spindle chỉ vào sổ, hai dấu hỏi, ô "1 2 3")
- [x] Mỗi 3–5 s có chuyện mới (bảng mục 4; nhịp đổi hình đo được ≤ 2,4 s)
- [x] Có gag và bất ngờ đúng tính cách (Spindle kiên trì dệt sticker; Albie giữ luật "BZZT!"; "PTOO!" dính kính)
- [x] Nội dung đúng `FACTS.md`, không đáng sợ (Spindle hồng, mắt to, cười, không nanh, không lông)
- [x] Thông điệp thấy được: đếm cho kỹ rồi mới kết luận; không phải côn trùng vẫn là bạn
- [x] Biểu cảm đọc được ở cỡ điện thoại; không che, không cắt mép, không lơ lửng (khung tĩnh 240×426)
- [x] Mọi mặt vui (`qa.py` mọi khung), nhạc giọng trưởng, không hồi hộp
- [x] Nhạc đổi theo cảnh, khớp hành động; màu nhạc khác các tập trước (tarantella mới; không trùng 19 Short)
- [x] Dưới lời vẫn có hợp âm đệm và bè phụ (4,4 nốt/giây lời); đổi cảnh nghe ra (14 chỗ); chủ đề của tập quay lại
- [x] `SOUND-PLAN.md`: phong cách, nhạc cụ, BPM hợp từng cảnh; mở đầu / diễn biến / cao trào / kết khác nhau
- [x] Kết có điểm nhấn và nối về đầu (Spindle thả xuống lại, chữ móc trở lại; chênh khung 5,7/255)
- [x] Không kêu gọi bình luận / đăng ký; câu hỏi kết trẻ trả lời to ("Eight!")
- [x] Tựa móc nảy ở khung đầu có tiếng; nhân vật phản ứng trong 1 s
- [x] Chuyển cảnh kính → sổ có chuyển động nối (chụp → match cut qua sticker)
- [x] Mỗi nhân vật có lời một giọng riêng; giọng trẻ em cho Dot
- [x] Khoảnh khắc bí mật to (kính r 330, mặt nhện phủ kín kính) và "xảy ra" thành chuyển động; kính không đứng quá 3 s
- [x] "BZZT! Not a bug!" nói trong lúc có hành động (5,89); cảnh sổ 4,4 s; vòng mở "1 2 3"
- [x] Người nói có trên hình; đạo cụ của gag (tơ, sticker) đã gài: Spindle "dệt" chân dung tơ ngay trước mặt khán giả, sợi tơ có từ khung đầu
- [x] Phụ đề, chữ, mặt ngoài vùng giao diện Shorts; phụ đề không che mặt; chữ có viền / nền đặc; nền xanh tương phản với Spindle hồng
- [x] §8.5: nhạc sinh động, lời vào phách, điệp khúc dễ nhớ, lời rõ; giọng từng nhân vật như các tập trước (Miss Loupe 202 Hz như SHORT-015); chữ móc to giữa phía trên; CTA tự nhiên; không kiến thức nào đổi sai để vào nhịp
- [x] §9.5: mọi dòng CẦN NGHE đã xử lý bằng tạo lại câu (không còn dòng nào); phụ đề khớp lời
- [x] §10: mỗi câu có `emo` (Miss Loupe giữ ngữ điệu gốc); cao trào (sổ) và cảnh êm khác rõ (+5,0 LU); mỗi hành động có tiếng (100 %); nền phòng ở mọi cảnh

**Chờ chủ kênh nghe:** câu cửa miệng của Albie trong Short đọc "Buzz!" (phụ đề "BZZT!"), khác cách Kokoro đánh vần ở ba video dài; giọng Spindle chậm .684 (hai câu) có vừa tai không.

### Bảng 4 lớp (từ `SOUND-PLAN.md`)

| Cảnh | Năng lượng | Voice | Music | SFX | Ambient |
|---|---|---|---|---|---|
| 0,0–3,0 hook | mạnh | L01 Spindle curious | tarantella 120 · accordion | silkboing, startle, land, popup, twirl, huh, slots, titlepop, wordpop | phòng yên tĩnh (paper_room) |
| 3,0–3,8 title | mạnh | — | nhạc hiệu 0,8 s | zoom, logo, logopop, stingout | paper_room |
| 3,8–9,8 legs | thường | L02 Loupe excited · L03 Dot excited | shuffle 126 · xylophone | hopL, count ×8, textpop | paper_room |
| 9,8–13,4 sixeight | thường | L04 Loupe calm | nảy lệch phách 126 · marimba | sixpop, legwave, lensslide | paper_room |
| 13,4–18,1 body | êm | L05 Loupe calm | ragtime 116 · clarinet | partpop ×5, snap, swipe, slotstamp, textpop | paper_room |
| 18,1–21,7 chorus1 | mạnh | L06 Loupe happy (điệp khúc) | tarantella 124 · sáo | chorus, tap ×5, slotbounce, qpop, lensdown, lensup | paper_room |
| 21,7–24,7 eyes | thường | L07 Loupe surprised | rải lơ lửng 112 · celesta | silkdrop, silkboing, eyepop ×8, textpop | paper_room |
| 24,7–27,2 blink | thường | L08 Loupe curious | hộp nhạc 112 · piano đồ chơi | wink ×8, snap | paper_room |
| 27,2–31,6 album | cao trào | L09 Albie proud | tarantella 132 · trumpet | zoomin, zoomout, page, stamp, ding, silkdrop, land, count ×3, bzzt, yoyo, flip | paper_room |
| 31,6–34,5 weave | thường | L14 Dot excited | polka 120 · bassoon | weave, sparkle, tiptoe, stick, gulp, chew | paper_room |
| 34,5–40,1 splat | thường | L10 Spindle happy · L11 Loupe playful | khựng → pop nảy 116 · kazoo → phiêu lưu 126 · dây spiccato | ptoo, whoosh, splat, nope, peel, giggle, whee, land | paper_room |
| 40,1–43,1 chorus2 | mạnh | L12 Loupe happy (điệp khúc) | tarantella 124 · sáo (reprise) | chorus, badgepop ×3, tap ×5 | paper_room |
| 43,1–46,0 cta | thường | L13 Loupe happy | ukulele nắng 120 · trống thép | wiggle, zipup, recall, silkdrop | paper_room |
