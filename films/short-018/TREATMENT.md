# SHORT-018 · Six Arms... Is a Snowflake a Bug? ❄️ — Treatment (chuẩn 11/2026b)

> Khung: [`_shared/TREATMENT-TEMPLATE.md`](../../_shared/TREATMENT-TEMPLATE.md). Quy tắc và ngưỡng: [`QUALITY.md`](../../_shared/QUALITY.md) §1–§10. Mã của tập chép từ [`_shared/template/`](../../_shared/template/).
> Dựng ngày 05/12/2026 ([`Task.md`](../../Task.md): "build short 17 đến 20"). Viết trước khi dựng; số đo cuối ở mục "Ghi chú sản xuất · Báo cáo giao".

**Tựa đăng YouTube:** *Six Arms... Is a Snowflake a Bug? ❄️ | Big Secrets of Tiny Bugs* (tiếng Việt tham khảo: *Sáu cánh... bông tuyết là côn trùng?*) · **Loại:** bản B, MR (24,0 s) · **Ngày đăng:** Thứ Bảy 26/12/2026
**Căn cứ:** đề cương ([`DE-CUONG-CAC-BO.md`](../../DE-CUONG-CAC-BO.md), SHORT-018: "viết lại phần mở đầu của LONG-001 với câu móc và kết riêng; cầu nối sang luật '6 chân' của SERIES-002"), [`QUY-HOACH-NOI-DUNG.md`](../../QUY-HOACH-NOI-DUNG.md) (Short MR), dữ kiện và nguồn [`FACTS.md`](FACTS.md), LONG-001 (câu móc bông tuyết trên ô cửa kính: chỉ học kỹ thuật vẽ bông tuyết `snowflake(…, { arms })`, không lặp dàn cảnh), SHORT-016 (vườn tuyết 21/12: không lặp cảnh tổ ong, đống lá, bản đồ, gag "Is it spring yet?").
**Made for Kids:** không kêu gọi bình luận, đăng ký, like, share trong phim.

## 1. Đánh giá ý tưởng

- **Bí mật khoa học** (FACTS.md §1–§3): bông tuyết là một tinh thể băng có sáu cánh đối xứng; sáu cánh băng không phải sáu chân, nên bông tuyết không phải côn trùng (côn trùng trưởng thành mới có sáu chân).
- **Vì sao trẻ 4–8 tuổi tò mò:** trẻ vừa học "đếm chân để biết có phải côn trùng không"; một vật có đúng **sáu** cái "tay" làm luật đó lung lay. Trẻ thấy tuyết thật vào đúng tuần đăng (26/12) và đếm được ngay.
- **Khoảnh khắc wow:** bông tuyết nằm ngay trên mặt kính của Miss Loupe, kính phóng to r ≈ 260–330 px: Dot đếm, mỗi số một cánh sáng vàng và số 1…6 bật ở đầu cánh; rồi kính phóng sát vào tâm: lưới lục giác của băng lấp lánh, chữ ICE!. Gag: nắng ló ra, sáu cánh co lại từng cánh, bông tuyết thành một giọt nước trượt xuống mặt kính.
- **Không trùng** các tập trước: LONG-001 mở bằng bông tuyết trên ô cửa sổ trong nhà The Giant, Albie run và băng phủ trang sổ; ở đây bông tuyết đậu **trên chính mặt kính** của Miss Loupe ngoài vườn, Dot đếm cánh (LONG-001: cánh tự sáng), có gag tan chảy và câu kết "zero arms" mới. SHORT-016 có vườn tuyết, tổ ong, đống lá, bản đồ: tập này chỉ có một hàng rào gỗ, cành khô có mạng nhện, cụm mây và mặt trời. Nhạc: điệu riêng mới `zydeco` (two-step, accordion, ván giặt), bài hát ở Son trưởng, motif mới.
- **Ba cấu trúc đã cân nhắc:**

| Cấu trúc | Ưu | Nhược |
|---|---|---|
| A. Chép móc của LONG-001: ô cửa sổ, Albie run, "BZZT!" rồi bảng so sánh cánh / chân | Có sẵn, đúng đề cương | MR phải có móc và kết riêng; bảng so sánh là đoạn đứng hình |
| B. Thi đếm: Dot đếm chân các bạn rồi đếm cánh tuyết | Dạy đếm tốt | Chậm, cần nhiều nhân vật, móc yếu |
| C. "Trên mặt kính": bông tuyết đậu lên kính của Miss Loupe ở khung 0, Dot đếm trên kính, Albie "BZZT!", kính phóng vào băng, điệp khúc, nắng làm tan, "Now... zero arms!", điệp khúc 2 với tuyết mới, câu hỏi, bông tuyết mới rơi về khung đầu | Móc bằng hình ở khung 0; mọi bí mật xảy ra trên một đạo cụ to; gag nối thẳng vào vòng lặp | Một bố cục kính dễ đứng hình: cần máy đẩy / lùi, kính đổi độ phóng, Dot di chuyển |

  **Chọn C.** Câu của Albie trong đề cương *"Six arms are not six legs."* thành điệp khúc *"Six icy arms, not six legs!"* (Miss Loupe, ×2) để có thêm chữ "icy" (bí mật: đó là băng) và để trẻ đọc theo; Albie giữ câu cửa miệng *"BZZT! Not a bug!"*.
- **Rủi ro và cách xử lý:**
  - Kokoro đánh vần "BZZT" thành "B-Z-Z-T" (small.en nghe từng chữ cái, Whisper gạch nối → "từ dính nhau"). Thử 6 cách viết: chỉ *"Buzz! Not a bug!"* qua cả hai Whisper → `say` / `asr` là "Buzz!", phụ đề và `text` giữ đúng `CATCH.bzzt`; tiếng chuông "bzzt" điện tử đặt ngay trước câu.
  - *"Um... zero arms!"* bị nghe "and zero arms", *"Oops! Zero arms!"* base.en nghe "Loops", *"Zero arms."* chỉ 2 từ (tấm phụ đề quá ngắn) → *"Now... zero arms!"* (cả hai Whisper đúng, 1,78 s).
  - Đếm: *"One, two, three, four, five, six!"* (2,35 s, mỗi số ≈ 0,39 s ≥ 0,35 s); cánh sáng theo mốc từ thật (`voice/words.js`), không theo bản nhạc.
  - Chữ móc 'mid' (y ≈ 500–940): máy đặt kính ở y ≈ 1060 trong 3 s đầu, Dot ló ra ở vành kính bên phải (không ló lên phía trên chữ).
  - Bông tuyết trắng trên mặt kính xanh nhạt khó đọc: kính tối lại (mặt kính xanh đậm) khi bông tuyết nằm trên đó, bông tuyết có viền xanh.

## 2. Hook tối ưu (0–3 s)

| Nhịp | Hình | Lời / chữ | Tiếng |
|---|---|---|---|
| 0–1 s gây chú ý | Khung 0: bông tuyết vừa chạm mặt kính của Miss Loupe (cận kính, vòng sáng loé ra); chữ SIX ARMS? / A BUG?! giữa phía trên; mặt Miss Loupe dưới kính, mắt đảo lên nhìn bông tuyết | chữ móc · *"Six arms... is it a bug?"* (đọc vào phách từ 0,38 s) | zydeco từ giây 0 (accordion + ván giặt), "tinh" pha lê khi chạm, hai tiếng bật chữ |
| 1–2 s nhân vật phản ứng | Miss Loupe giật mình nảy lùi ra sau, kính lắc, máy rung | (câu hỏi tiếp) | boing + "ơ!" hoạt hình |
| 2–3 s bí ẩn chưa giải | Dot ló lên ở vành kính bên phải, nghiêng đầu nhìn sáu cánh (dấu hỏi nhỏ) | | "pốp" của Dot |

Không mở bằng giới thiệu; không phụ đề khi chữ móc trên hình (chữ rời đi 2,65–3,0 s).

## 3. Kịch bản hoàn chỉnh (6 nhịp)

| Nhịp | Thời gian | Chuyện xảy ra | Lời (ai nói) |
|---|---|---|---|
| Hook | 0–2,9 s | Bông tuyết đậu lên kính; Miss Loupe giật mình; Dot ló ra | Miss Loupe: ♪ *"Six arms... is it a bug?"* |
| Setup | 2,9–5,45 s | Máy đẩy vào kính; Dot giơ chân chỉ từng cánh, cánh sáng vàng, số 1…6 bật ra | Dot: ♪ *"One, two, three, four, five, six!"* |
| Discovery | 5,45–13,0 s | Lùi ra: Albie nhảy vào, trang giấy bấm "chuông" BZZT!, dấu X · đẩy sát vào tâm bông tuyết: lưới lục giác, ICE! · lùi ra hai người: sáu cánh nháy, Dot giơ sáu chân (điệp khúc 1) | Albie: *"BZZT! Not a bug!"* · Miss Loupe: ♪ *"It's a tiny ice crystal!"* · ♪ *"Six icy arms, not six legs!"* |
| Surprise | 13,0–18,0 s | Máy ngẩng lên trời: mây trôi khỏi mặt trời, nắng bừng (Spindle ló xuống ở mạng nhện góc trái một nhịp) · nắng chiếu kính: sáu cánh co lại từng cánh, thành giọt nước trượt xuống, "tách" lên má Miss Loupe · Dot nhìn mặt kính trống | Dot: *"Now... zero arms!"* |
| Payoff | 18,0–21,25 s | Tuyết lại rơi; ba bông tuyết đậu lên bìa sổ tím của Albie (nền tối, sáu cánh rõ); Dot nhảy lên Albie giơ sáu chân | Miss Loupe: ♪ *"Six icy arms, not six legs!"* |
| CTA | 21,25–24 s | Miss Loupe chỉ ra người xem; một bông tuyết mới rơi xuống kính; chữ móc trở lại; khung cuối nối khung đầu | Miss Loupe: ♪ *"Can YOU count its arms?"* (trẻ đáp "Six!") |

Thông điệp: muốn biết có phải côn trùng không thì đếm **chân**, không đếm thứ gì trông giống tay; bông tuyết là băng, sáu cánh đẹp mà không phải chân.

## 4. Storyboard chi tiết theo timeline

Khớp với `SHOTS` trong `timeline.js`. Mỗi 1–2,5 s một thay đổi có mục đích.

| # | Thời gian | Khung hình | Máy quay / kính | Chuyện xảy ra | Vì sao |
|---|---|---|---|---|---|
| 1 | 0:00 | Cận kính, mặt Miss Loupe dưới kính | máy đứng, rung nhẹ khi chạm | bông tuyết chạm kính, vòng sáng | hành động ở khung 0, chữ móc |
| 2 | 0:01,0 | Cận | rung, lùi nhẹ | Miss Loupe giật mình nảy lùi | phản ứng bằng hành động |
| 3 | 0:02,25 | Cận | lia nhẹ sang phải | Dot ló lên ở vành kính | bí ẩn: ai sẽ đếm? |
| 4 | 0:02,9 | Cận sát kính | đẩy vào ×1,3 | Dot bắt đầu đếm | vào bí mật |
| 5 | 0:04,3 | Cận sát | trôi theo vòng cánh | cánh 3–4 sáng, Dot nhún theo số | không đứng hình khi đếm |
| 6 | 0:05,45 | Trung, hàng rào gỗ, trời có mây che mặt trời | lùi ra | Albie nhảy vào từ trái, "chuông" BZZT! | câu cửa miệng có hành động; gài mặt trời |
| 7 | 0:06,7 | Trung | đẩy nhẹ vào Albie | dấu X cạnh kính, Albie lắc trang | "Not a bug!" |
| 8 | 0:07,45 | Cận kính | đẩy vào ×2,2 | kính tối lại, bông tuyết to hơn | vào tâm băng |
| 9 | 0:08,35 | Cận | độ phóng trong kính 1,0 → 1,5 | lưới lục giác lấp lánh, chữ ICE! | "ice crystal" xảy ra thành hình |
| 10 | 0:09,9 | Hai người: kính + Dot | lùi ra | sáu cánh nháy theo "Six icy arms" | điệp khúc 1 |
| 11 | 0:11,75 | Hai người | lia sang Dot | Dot giơ sáu chân, chân sáng | "not six legs" |
| 12 | 0:13,05 | Trời | ngẩng lên | mây trôi, nắng bừng; Spindle ló xuống ở mạng nhện | bất ngờ (đạo cụ đã gài ở #6) |
| 13 | 0:13,8 | Cận kính | hạ xuống | tia nắng chiếu kính, cánh co lại từng cánh | gag |
| 14 | 0:15,25 | Cận | lia xuống theo giọt nước | giọt nước trượt, "tách" lên má Miss Loupe | gag (tiếp) |
| 15 | 0:16,05 | Cận Dot | đẩy vào Dot | "Now... zero arms!" | kết gag bằng câu đếm |
| 16 | 0:17,6 | Trung rộng | lùi ra | tuyết lại rơi, mọi người cười | chuyển sang điệp khúc 2 |
| 17 | 0:19,5 | Trung | đẩy vào bìa Albie | ba bông tuyết trên bìa tím, Dot giơ chân | điệp khúc 2: trẻ đọc theo |
| 18 | 0:21,1 | Trung cận Miss Loupe | đẩy vào | Miss Loupe chỉ ra người xem | CTA |
| 19 | 0:22,6 | Cận kính | ngẩng theo bông tuyết rơi, về khung đầu | bông tuyết mới rơi, chữ móc trở lại | vòng lặp liền |

**Không làm** (lỗi đã gặp ở SHORT-010…015): không khung nào đứng quá 2,5 s; đoạn giải thích (*"It's a tiny ice crystal!"*) có độ phóng trong kính đổi và lưới lục giác lấp lánh.

## 5. Chuyển động và góc quay

- Máy quay: một sân khấu vườn tuyết (mặt đất y 1400); cận kính bằng máy đẩy vào (z 2,0–3,0), lùi ra trung (z 1,35) cho Albie và điệp khúc 2; ngẩng lên trời ở gag; rung ở chỗ chạm kính, BZZT!, "tách". Mọi cú qua `look()`.
- Kính: bông tuyết vẽ trong mặt kính (`loupe(…, { inside, mag, pan })`): mặt kính tối lại (xanh đậm) để bông tuyết trắng nổi; độ phóng 1,0 (đếm) → 1,5 (ICE!) → 1,0; `pan` theo cánh đang đếm.
- Nhân vật: Miss Loupe quàng khăn (luôn vui, `LOOK.cheer`), mắt đảo lên nhìn bông tuyết; Dot quàng khăn, đứng trên vành kính bên phải, giơ chân chỉ cánh (`legsUp`), nhún mỗi số; Albie quàng khăn, nhảy hai bước vào khung, trang giấy làm "chuông". Biểu cảm theo màu câu: điệp khúc → excited, câu hỏi → happy, giải thích → explaining.
- Chuyển cảnh: không cắt cứng; mọi đổi cảnh bằng máy đẩy / lùi / ngẩng, mỗi lần một tiếng (whoosh, swish, "tinh").

## 6. Text và phụ đề

- Chữ trên hình: chữ móc SIX ARMS? / A BUG?! (`hookStack('mid')`); BZZT! (5,6–7,6 s); ICE! (8,4–10,2 s); số 1…6 ở đầu cánh (đồ hoạ, không tính đọc). Mọi chữ có viền / bóng tối.
- Phụ đề: ≤ 7 từ mỗi tấm, chữ hiện theo lúc nói; từ nhấn (`em`): arms, bug, six, ice, crystal, icy, legs, zero, count; từ khoá của bí mật (`SECRET.kw`): arms, ice, icy, legs, six.
- Vùng an toàn: phụ đề ở `SAFE.subY`; mặt Dot luôn x < 900 (ngoài cột nút phải).

## 7. Voiceover (lời đọc theo phách, Sing-along)

Không ai hát. Miss Loupe như SHORT-015 (`af_heart`, lời dẫn .765, câu cửa miệng .9, không uốn ngữ điệu). Dot `pace .8` (.72). Albie câu cửa miệng .8.

| Câu | Ai | Lời | Màu | Phách (`tune.at`, `notes`) | Điệp khúc | Nhấn | Ghi chú |
|---|---|---|---|---|---|---|---|
| L01 | Miss Loupe | Six arms... is it a bug? | half-sing | 0,5 · `5:1 3:1 r:.5 5:.5 5:.5 6:.5 7:.5` (G, D) | | arms, bug | câu móc, hỏi |
| L02 | Dot | One, two, three, four, five, six! | half-sing | 3,27 (128 BPM) · `5:1 5:1 6:1 6:1 7:1 1':1` | | six | đếm, mỗi số một phách, giai điệu đi lên |
| L03 | Albie | BZZT! Not a bug! | nói (câu cửa miệng) | | | not, bug | `say`: "Buzz! Not a bug!"; bắt đầu 5,95 s, sau chuông bzzt (5,6–5,9 s) |
| L04 | Miss Loupe | It's a tiny ice crystal! | sing-talk | 8,02 (112 BPM) · `5:.5 5:.5 5:.5 6:.5 1':.5 7:.5 5:.5` | | ice, crystal | giải thích |
| L05 | Miss Loupe | Six icy arms, not six legs! | sing | 10,25 · `5:.5 5:.5 3:.5 1':1 r:.5 6:.5 6:.5 5:2` | `icy` | six, icy, arms, legs | điệp khúc 1 |
| L06 | Dot | Now... zero arms! | nói | | | zero | gag |
| L07 | Miss Loupe | Six icy arms, not six legs! | sing | 18,25 · như L05 | `icy` | six, icy, arms, legs | điệp khúc 2 (6 s cuối) |
| L08 | Miss Loupe | Can YOU count its arms? | half-sing | 21,5 · `3:.5 4:.5 5:1 6:1 5:1.5` | | you, count, arms | CTA ≤ 2 s; `say` chữ thường |

Tốc độ: câu nói ≤ 3,5 âm tiết/s trên đoạn có tiếng. Đếm: mỗi số ≥ 0,35 s. Ô của bản nhạc dài hơn bản nói ở mọi câu theo phách.

## 8. SFX và nhạc nền

- Móc: "tinh" pha lê + vòng sáng khi bông tuyết chạm kính; bật chữ ×2; boing khi Miss Loupe giật mình; "pốp" khi Dot ló ra.
- Đếm: mỗi số một tiếng marimba / blip đi lên (chuỗi `run: 'count'`), cánh cuối "ting" lấp lánh.
- BZZT: hai bước nhảy của Albie (boing), chuông điện "bzzt" (sóng vuông rè, 5,6–5,9 s, xong trước câu nói), dấu X "bụp" đúng chữ "Not".
- ICE!: whoosh đẩy vào; lưới lục giác "lấp lánh" (celesta rải); chữ bật.
- Điệp khúc: vỗ tay phách 2 và 4; Dot giơ chân "lắc lắc".
- Gag: ngẩng máy swish; mây trôi "phù"; nắng bừng "ta-da" nhỏ (kèn trumpet ấm); Spindle ló xuống "zíp" rất nhỏ; mỗi cánh co lại một tiếng "tinh" đi xuống (chuỗi `run: 'melt'`); giọt nước trượt "bloop" đi xuống; "tách" lên má; Albie cười khúc khích.
- Điệp khúc 2: tuyết rơi lại (chuông gió nhỏ); mỗi bông đậu lên bìa một "tinh" (chuỗi `run: 'covers'`); Dot nhảy lên Albie (boing).
- CTA: bông tuyết mới rơi (còi trượt xuống rất nhỏ, gió); chữ móc trở lại.
- Nhạc nền từng cảnh: bảng ở mục A và `SOUND-PLAN.md`.

## 9. CTA

*"Can YOU count its arms?"* (Miss Loupe, ≤ 1,7 s, trong 4 s cuối): câu hỏi cho trẻ đếm to cánh của bông tuyết đang rơi xuống kính (đáp án "Six!" hiện ra khi phim lặp về khung đầu). Không comment / subscribe / like / share.

## 10. Checklist trước khi xuất bản

- [ ] `sh films/short-018/build.sh` chạy trọn; `qa.py` không còn CHƯA ĐẠT; mọi CẢNH BÁO đã sửa hoặc ghi lý do
- [ ] Checklist thủ công cuối [`QUALITY.md`](../../_shared/QUALITY.md) và §8.5
- [ ] Final Audio Checklist (mục F) đã nghe và điền
- [ ] Dữ kiện đúng `FACTS.md`; không nói quá nguồn, kể cả trong điệp khúc

## A. Music Direction

- **Phong cách tổng thể:** Playful Kids Pop + Cartoon Musical: two-step zydeco nảy (accordion, ván giặt) cho móc và hai điệp khúc; các cảnh giữa đổi điệu theo việc xảy ra (đếm nảy, polka hài cho BZZT, hộp nhạc lấp lánh cho băng, ukulele nắng + trombone "chảy" cho tan tuyết).
- **Giọng (key):** Son trưởng · **BPM** theo phần: 120 (móc) · 128 (đếm) · 112 (băng) · 120 (hai điệp khúc, CTA); cảnh không có câu theo phách: BZZT 116, gag 110 · **Điệu riêng của tập** (`SIGNATURE`): `zydeco` (bộ gõ `rub`), ba cảnh ≈ 38 % thời lượng.
- **Nhạc cụ chính:** accordion, ukulele, marimba, pizzicato, kèn đồ chơi, kazoo, piano, glockenspiel, celesta, trumpet, trombone, vibraphone; ván giặt, vỗ tay, triangle, mõ.
- **Cảm xúc âm nhạc:** mở đầu tò mò, nảy · diễn biến hài (BZZT) rồi kỳ diệu (băng) · cao trào vui ở điệp khúc 1 · kết: gag ấm áp, điệp khúc 2 (reprise), câu hỏi nhẹ nhàng nối về móc.
- **Bài hát của tập** ("Snowflake Two-Step", `SONG`): phần A 0 s 120 BPM `G D` · B 2,8 s 128 BPM `G C` · C 7,75 s 112 BPM `C G` · D 10,0 s 120 BPM `G C D G` · E 18,0 s 120 BPM `G C D G` · F 21,25 s 120 BPM `G D`. **Motif:** `5:.5 5:.5 3:.5 1':1` (câu mở của điệp khúc, Rê Rê Si Son cao). **Điệp khúc** *"Six icy arms, not six legs!"* ×2 (10,13 s và 18,13 s), trumpet chơi giai điệu dưới câu; `G.theme` dùng đúng các bậc của điệp khúc.

## B. Music Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Xem `SOUND-PLAN.md` (Music Timeline, cột Vocal Style).

## C. Sing-along Dialogue

Bản phác ở mục 7; bản cuối trong `SOUND-PLAN.md`. Nhịp: "SIX i-cy ARMS, | not six LEGS!" (nhấn ở "arms" và "legs", nghỉ nửa phách sau "arms" để trẻ chen vào).

## D. AI Music Generation Prompts *(sinh tự động: `SOUND-PLAN.md`)*

## E. Sound Effects Timeline *(sinh tự động: `SOUND-PLAN.md`)*

Phác ở mục 8; bảng đầy đủ từ `events.json`.

## F. Final Audio Checklist

Đo bằng `qa.py` / `vocal_qc.py` và nghe-soát bằng số đo (máy dựng không có loa: các ô "chỉ nghe được" ghi rõ là chờ chủ kênh nghe).

- [x] Nhạc có sinh động không? — 8 cảnh nhạc, 5 phong cách, 7 nhạc cụ hát chính, BPM 110–128; 100 % số giây có ≥ 3 nốt.
- [x] Có thay đổi theo cảnh không? — 7 chỗ đổi cảnh, mỗi chỗ một cách chuyển (drop, fill, riser, pickup, gliss), không chỗ nào "vào mềm".
- [x] Lời thoại có giai điệu không? — 6/8 câu đọc vào phách (83 % số từ); không ai hát (§8.3).
- [x] Có đoạn nhạc dễ nhớ không? — điệp khúc ×2, trumpet chơi giai điệu dưới câu; motif đặt 3 lần; chủ đề của tập 1 lần.
- [x] Lời có rõ, vào phách không? — Whisper base.en + small.en nghe đúng 8/8 câu; lời rõ thấp nhất ≥ 10 dB (bảng dưới).
- [x] Nhạc nền có lấn át giọng không? — không: duck dưới câu nói / câu theo phách đạt, `speech_guard` không phải hạ câu nào.
- [x] SFX có khớp hành động không? — `av_sync.py`: 100 % điểm chuyển động mạnh có tiếng trong ± 0,2 s, không tiếng nào lệch > 0,15 s.
- [ ] Âm nhạc có tạo cảm xúc và giữ chân người xem không? — chờ chủ kênh nghe (số đo: LRA và cao trào – cảnh êm ở bảng dưới).

## G. Vocal & Musical QC ([`QUALITY.md`](../../_shared/QUALITY.md) §9)

- **Trước khi dựng:** từ khó: "crystal" (/ˈkrɪs.təl/), "icy" (/ˈaɪ.si/), "arms" (âm cuối /mz/), "legs" (/gz/), "BZZT" (Kokoro đánh vần → `say` "Buzz!"). Câu có dấu "..." giữa câu (L01, L06) chừa nghỉ. Màu: móc half-sing, đếm half-sing, giải thích sing-talk, điệp khúc sing, gag nói, CTA half-sing.
- **Thử giọng 05/12/2026** (Kokoro + base.en + small.en, 23 bản): xem mục 1 "Rủi ro".
- **Sau khi dựng:** `VOCAL-QC.md` (A–G), kết luận ở "Báo cáo giao".

## H. Thiết kế âm thanh theo cảnh, 4 lớp ([`QUALITY.md`](../../_shared/QUALITY.md) §10)

| Cảnh | Năng lượng | Voice (câu · `emo`) | Music | SFX (hành động → tiếng) | Ambient |
|---|---|---|---|---|---|
| hook 0–2,8 | high | L01 curious | zydeco 120, accordion | chạm kính → "tinh"; giật mình → boing; Dot ló → pốp | snow_garden |
| count 2,8–5,55 | normal | L02 excited | nảy lệch phách 128, marimba | mỗi số → blip đi lên | snow_garden |
| bzzt 5,55–7,75 | high | L03 playful | polka 116, kèn đồ chơi | Albie nhảy → boing; chuông → bzzt; X → bụp | snow_garden |
| ice 7,75–10,0 | calm | L04 calm | hộp nhạc 112, piano cao | đẩy vào → whoosh; lưới → lấp lánh; ICE! → bật chữ | snow_garden |
| chorus1 10,0–13,0 | peak | L05 happy | zydeco 120, trumpet | vỗ tay; Dot giơ chân → lắc | snow_garden |
| sun/melt 13,0–18,0 | normal | L06 surprised | ukulele nắng 110, trombone | ngẩng → swish; nắng → ta-da; cánh co → tinh ×6; giọt → bloop, tách; cười | snow_garden |
| chorus2 18,0–21,25 | high | L07 happy | zydeco 120 (reprise) | tuyết đậu bìa → tinh ×3; Dot nhảy → boing | snow_garden |
| cta 21,25–24 | normal | L08 happy | shuffle nhảy 120, vibraphone | bông tuyết rơi → còi trượt nhỏ; chữ móc → bật | snow_garden |

## Ghi chú sản xuất · Báo cáo giao

**Bản giao:** `films/short-018/short-018.mp4` (24,0 s, 1080×1920, 30 fps), `short-018.srt`, `poster-shorts-9x16.jpg`, `thumbnail-16x9.jpg`. Dựng bằng `sh films/short-018/build.sh` ngày 05/12/2026 (lần 5).

**`qa.py`: 93 đạt · 0 cảnh báo · 0 chưa đạt.** Độ to -13.8 LUFS; lời rõ thấp nhất 13.4 dB (L01); LRA 5.0 LU; cao trào – cảnh êm +3.6 LU (cao trào -13.3, cảnh êm -16.9 LUFS ngắn hạn); nhạc đệm dưới lời: nhạc ở dải giọng tụt 6.9 dB khi có lời; 4.2 nốt đệm có cao độ / giây lời; duck: dưới câu nói 11.1 dB; dưới câu theo phách 7.9 dB; Miss Loupe: 5 câu, TTS gốc; trung vị 201 Hz (-0.1 nửa cung so với SHORT-015 202 Hz), dải ngữ điệu 8.0 nửa cung (SHORT-015 7.9).

### Những gì đã sửa trong lúc dựng

| Lượt | Phát hiện | Sửa |
|---|---|---|
| thử giọng (23 bản) | Kokoro đánh vần "BZZT" (B-Z-Z-T); "Um... / Oops!" bị nghe "and / Loops"; "Six legs? A bug!" bị nghe "bargain"; "Zero arms." chỉ 2 từ | `say` "Buzz! Not a bug!" (phụ đề giữ `CATCH.bzzt`); "Now... zero arms!"; bỏ câu "A bug!" của Dot (Albie trả lời thẳng câu móc) |
| khung tĩnh | chữ móc đè vành kính; thân cây tím lẫn với Albie tím; số "4" nằm trên mắt Miss Loupe; Albie sát mép trái ở cảnh trung; Miss Loupe và Dot lọt vào cảnh ngẩng lên trời | hạ kính ở khung đầu (tâm y 1130); thân cây màu gỗ; số 1 và 4 dời sang bên; máy cảnh trung / rộng lệch trái 50–60 px; máy ngẩng cao hơn (cy 340) |
| `build.sh` lần 1: 88 · 5 · 0 | mặt Miss Loupe vào cột nút phải 19,7–21,2 s; phụ đề che mặt 12,1–13,2 s; từ nhấn L03 / L06 chưa nổi; polka + kazoo đã có ở 3 tập; tiếng "dotjump" lệch 0,18 s | khung đẩy vào Albie gồm cả ba nhân vật (z 1,8, mặt Miss Loupe x ≈ 900); máy điệp khúc 1 nâng 34 px; L06 `emo_k` 1,2; dời tiếng nhảy của Dot vào lúc bật lên + tiếng đáp; kèn đồ chơi thay kazoo hát chính |
| lần 2–3: 91 · 2 · 0 → 92 · 0 · 1 | đỉnh cao độ của L03 ở "Buzz" (+12,4 nửa cung), "bug" −0,7; nhấn "BZZT" thì Whisper không thấy từ khoá (nghe "Buzz") → LỖI | từ nhấn của Albie là "Not" + "bug" (nhấn tương phản *NOT a bug*, "not" +4,5 nửa cung) |
| lần 4: 92 · 1 · 0 | SHORT-020 dựng song song dùng hộp nhạc + glockenspiel cho cảnh "tám mắt" (cặp này thành ở 3 tập, trùng công thức cảnh ICE!) | cảnh ICE! hát chính bằng piano cao (cặp mới ở kênh) |
| lần 5: **93 · 0 · 0** | ảnh bìa 16:9 có một góc Albie ở mép trái | Albie đứng ngoài khung xa hơn trước khi nhảy vào; bìa lấy khung 5,0 s |

### Bảng `qa.py` (`out/qa.json`, lần chạy `build.sh` cuối)

| Nhóm | Tiêu chí | Kết quả | Số đo |
|---|---|---|---|
| 1 Hook | Lời đầu tiên | ĐẠT | 0.38 s |
| 1 Hook | Chuyển động trong giây đầu | ĐẠT | 4.59 |
| 1 Hook | Chuyển động 1–2,5 s | ĐẠT | 5.12 |
| 1 Hook | Nhạc ngay từ giây 0 | ĐẠT | -15 dBFS (0–0,5 s) |
| 1 Hook | Tiếng động ở khung đầu | ĐẠT | 4 tiếng ≤ 0,3 s |
| 1 Hook | Mật độ tiếng động 0–3 s | ĐẠT | 7 |
| 1 Hook | Cảnh tựa / logo | ĐẠT | không có |
| 2 Giữ chân | Đoạn hình đứng yên ≥ 2,5 s | ĐẠT | không có |
| 2 Giữ chân | Khoảng "chết" (không lời, không tiếng động) ≥ 1,8 s | ĐẠT | không có |
| 2 Giữ chân | Độ dài trung bình mỗi cảnh | ĐẠT | 3.0 s (8 cảnh, 28 chuyển cảnh mạnh) |
| 2 Giữ chân | Tốc độ lời | ĐẠT | 1.71 từ/s (41 từ) |
| 2 Giữ chân | Đoạn không lời dài | ĐẠT | không có |
| 2 Giữ chân | Hình gần đứng yên kéo dài (kể cả khi có lời) | ĐẠT | không có |
| 2 Giữ chân | Câu cửa miệng có hành động | ĐẠT | 6.0 s: 4.32 |
| 4 Âm thanh | Độ to | ĐẠT | -13.8 LUFS |
| 4 Âm thanh | Đỉnh thật | ĐẠT | -3.0 dBTP |
| 4 Âm thanh | Lời rõ hơn nhạc + tiếng động | ĐẠT | thấp nhất 13.4 dB (L01) |
| 4 Âm thanh | Mật độ tiếng động | ĐẠT | 21.2 cue / 10 s (51 cue) |
| 4 Âm thanh | Tiếng động không lạm dụng, không lấn lời | ĐẠT | dày nhất 7 cue / 1 s (sau 3 s); lời hơn tiếng động thấp nhất 23.4 dB (L04) |
| 4 Âm thanh | Độ chói (năng lượng > 6 kHz) | ĐẠT | 2.3 % |
| 4 Âm thanh | Tiếng tụt đột ngột | ĐẠT | 0 |
| 4 Âm thanh | Lỗ im của nhạc nền | ĐẠT | 0 giây dưới −45 dB |
| 4 Âm thanh | Âm lượng nhạc đổi theo cảnh | ĐẠT | 22 dB giữa giây to nhất và nhỏ nhất |
| 4 Âm thanh | Nhạc đổi theo cảnh: đoạn dài nhất cùng một kiểu | ĐẠT | 5.0 s (nắng · tan chảy, 13.0–18.0 s); 8 cảnh nhạc |
| 4 Âm thanh | Số điệu nhạc khác nhau | ĐẠT | 6: hop, polka, skip, sunny, twinkle, zydeco |
| 4 Âm thanh | Hai cảnh nhạc kề nhau khác rõ | ĐẠT | mọi cặp khác nhau ≥ 2 điểm |
| 4 Âm thanh | Câu đáp của nhạc giữa các câu thoại | ĐẠT | 6 câu đáp (1 tự động, 5 viết tay) |
| 4 Âm thanh | Nhạc đệm dưới lời | ĐẠT | nhạc ở dải giọng tụt 6.9 dB khi có lời; 4.2 nốt đệm có cao độ / giây lời |
| 4 Âm thanh | Đổi cảnh nghe ra | ĐẠT | 7 chỗ đổi cảnh; vào mềm / nhẹ dưới lời ×0 |
| 4 Âm thanh | Chủ đề nhạc của tập | ĐẠT | 1 lần |
| Sound Design Plan | Phong cách nhạc theo cảnh | ĐẠT | 5: Bouncy Rhythm, Funny Comedy, Happy Kids, Magical Adventure, Playful Cartoon |
| Sound Design Plan | Nhạc cụ hát chính luân phiên | ĐẠT | 7 nhạc cụ; nhiều nhất trumpet 2/8 cảnh |
| Sound Design Plan | Luân phiên họ nhạc cụ | ĐẠT | 8: bộ gõ, chuông, dây pizzicato, kèn đồng, marimba, nhạc cụ hoạt hình, piano, ukulele |
| Sound Design Plan | BPM đổi theo nội dung | ĐẠT | 5 mức: 110, 112, 116, 120, 128 (chênh 18) |
| Sound Design Plan | Không lặp một bản nhạc | ĐẠT | điệu dùng nhiều nhất: zydeco 3/8 cảnh |
| Sound Design Plan | Mở đầu · diễn biến · cao trào · kết | ĐẠT | open 0.0–2.8 s, build 2.8–10.0 s, peak 10.0–13.0 s, end 13.0–24.0 s |
| Sound Design Plan | Chuyển cảnh âm thanh mềm, đa dạng | ĐẠT | 7 chỗ chuyển: fill ×2, drop ×2, riser ×1, pickup ×1, gliss ×1 |
| Sound Design Plan | Bảng Sound Design Plan | ĐẠT | SOUND-PLAN.md 8/8 cảnh |
| Sound Design Plan | Điệu riêng của tập | ĐẠT | zydeco two-step · 38% thời lượng |
| Sound Design Plan | Không trùng cảnh nhạc của Short khác | ĐẠT | so với 19 Short; không cảnh nào trùng |
| Sound Design Plan | Nhạc vui nhộn (hồi hộp, giọng thứ) | ĐẠT | hồi hộp + khựng 0%, giọng thứ 0% thời lượng |
| Sound Design Plan | Nhạc vui tươi | ĐẠT | mọi cảnh |
| 4 Âm thanh | Nhạc có nhịp liền | ĐẠT | 100% số giây có ≥ 3 nốt (trung vị 7 nốt/s) |
| 5 Hình ảnh | Khung trống / đen | ĐẠT | 0 khung |
| 5 Hình ảnh | Khung hình và tốc độ | ĐẠT | 1080×1920, 30 fps |
| 5 Hình ảnh | Vùng giao diện Shorts | ĐẠT | không chạm |
| 5 Hình ảnh | Phụ đề che mặt nhân vật | ĐẠT | không có |
| 3 Nội dung | Người nói có trên hình | ĐẠT | mọi câu sau 3 s |
| 5 Hình ảnh | Mặt nhân vật vui tươi | ĐẠT | mọi khung |
| 5 Hình ảnh | Chớp sáng mạnh | ĐẠT | tối đa 0 lần/giây |
| 5 Hình ảnh | Độ rực màu | ĐẠT | 0.40 |
| 6 Xem lại | Khung cuối nối khung đầu | ĐẠT | chênh 6.0/255 |
| 6 Xem lại | Câu hỏi kết cho trẻ | ĐẠT | "Can YOU count its arms?" ở 21.4 s |
| 6 Xem lại | Cảnh cuối gợi lại câu móc | ĐẠT | có (chữ móc trở lại) |
| 6 Xem lại | Vòng lặp của bản B | ĐẠT | có |
| 7 Giọng | Cao độ từng nhân vật | ĐẠT | loupe 196 Hz, dot 286 Hz, albie 106 Hz |
| 7 Giọng | Các giọng khác nhau rõ | ĐẠT | gần nhất 6.6 nửa cung |
| 7 Giọng | Giọng trẻ em: dot | ĐẠT | 286 Hz |
| 8a Chuẩn mới · Hình | Độ dài | ĐẠT | 24.0 s (bản B) |
| 8a Chuẩn mới · Hình | 6 nhịp kể chuyện | ĐẠT | hook 0.0–2.9 · setup 2.9–5.4 · discovery 5.4–13.0 · surprise 13.0–18.0 · payoff 18.0–21.4 · cta 21.4–24.0 |
| 8a Chuẩn mới · Hình | Danh sách cú máy (SHOTS) | ĐẠT | 19 cú, khoảng dài nhất 2.0 s (từ 9.8 s) |
| 8a Chuẩn mới · Hình | Nhịp đổi hình đo được | ĐẠT | khoảng dài nhất 1.1 s (từ 10.7 s); 19/19 cú trong SHOTS đo thấy |
| 8a Chuẩn mới · Hình | Đoạn giải thích không đứng hình | ĐẠT | không có |
| 8a Chuẩn mới · Hình | Vị trí chữ móc | ĐẠT | y 478–922 (tâm 700), x tâm 543 |
| 8b Chuẩn mới · Chữ và lời | Số từ mỗi tấm phụ đề | ĐẠT | 3–6 từ (trung vị 5), 7 tấm |
| 8b Chuẩn mới · Chữ và lời | Từ khoá được nhấn | ĐẠT | 7/7 tấm có từ nhấn; từ khoá của bí mật: arms, ice, icy, legs, six |
| 8b Chuẩn mới · Chữ và lời | Không lặp chữ thừa | ĐẠT | không có |
| 8b Chuẩn mới · Chữ và lời | CTA cụ thể | ĐẠT | "Can YOU count its arms?" ở 21.4 s, 1.68 s |
| 8c Chuẩn mới · Bài hát | Không ai bị biến thành giọng hát | ĐẠT | mọi câu là câu nói (giọng TTS gốc) |
| 8c Chuẩn mới · Bài hát | Lời đọc theo phách | ĐẠT | 83% số từ (34/41) ở 6 câu theo phách (tune) |
| 8c Chuẩn mới · Bài hát | Giọng Miss Loupe như SHORT-015 | ĐẠT | 5 câu, TTS gốc; trung vị 201 Hz (-0.1 nửa cung so với SHORT-015 202 Hz), dải ngữ điệu 8.0 nửa cung (SHORT-015 7.9) |
| 8c Chuẩn mới · Bài hát | Điệp khúc nhắc lại, giai điệu ở nhạc nền | ĐẠT | 'icy' ×2 ở 10.1, 18.1 s: "Six icy arms, not six legs!" |
| 8c Chuẩn mới · Bài hát | Giai điệu đặc trưng (motif) | ĐẠT | 4 nốt, đặt 3 lần (15.7 s celesta, 10.1 s nhạc cụ dưới L05, 18.1 s nhạc cụ dưới L07) |
| 8d Chuẩn mới · Âm thanh | Nhạc lùi dưới giọng (duck) | ĐẠT | dưới câu nói 11.1 dB; dưới câu theo phách 7.9 dB |
| 8d Chuẩn mới · Âm thanh | Tiếng động đa dạng, không lặp máy móc | ĐẠT | 30 loại tiếng, 51 cue, 3 chuỗi có chủ đích |
| 8b Chuẩn mới · Chữ và lời | TREATMENT.md đủ các mục | ĐẠT | đủ 10 mục + Music Direction A–F |
| 9 Vocal QC | Phát âm rõ ràng | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Không sai từ | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Không nuốt âm | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Không lặp từ ngoài ý muốn | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Giai điệu tự nhiên | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Không bị méo giọng | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Tốc độ giọng vừa tai trẻ | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Nhịp hát phù hợp hình ảnh | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Giọng có cảm xúc, có nhấn nhá | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Giữ nhất quán giọng nhân vật | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Không bị nhạc nền che lấp | ĐẠT | đạt (số đo) |
| 9 Vocal QC | Phụ đề khớp 100% với lời thoại | ĐẠT | đạt (số đo) |
| 10 Âm thanh theo cảnh | Độ chênh cường độ (LRA) | ĐẠT | 5.0 LU |
| 10 Âm thanh theo cảnh | Cao trào nổi hơn cảnh êm | ĐẠT | +3.6 LU (cao trào -13.3, cảnh êm -16.9 LUFS ngắn hạn) |
| 10 Âm thanh theo cảnh | Âm thanh môi trường | ĐẠT | có nền ở 100% số giây; lớp nền: snow_garden |
| 10 Âm thanh theo cảnh | Hiệu ứng khớp hành động | ĐẠT | 100% điểm chuyển động mạnh có tiếng (±0.20 s) |
| 10 Âm thanh theo cảnh | Khoảng nghỉ giữa các câu | ĐẠT | đủ |

### Vocal & Musical QC (`VOCAL-QC.md`)

#### A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |


#### G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | ĐẠT | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | — |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | ĐẠT | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | — |
| Nhịp hát phù hợp hình ảnh | ĐẠT | âm tiết / giây, nốt ngắn nhất, ngắt ở dấu câu, từ dính nhau · khớp hành động chỉ xem được | — |
| Giọng có cảm xúc, có nhấn nhá | ĐẠT | câu nói: dải cao độ ≥ 4 nửa cung, từ nhấn cao hơn cả câu ≥ 0,5 nửa cung (emote.py uốn theo emo của câu) · cảm xúc có hợp tình huống: chỉ nghe được | — |
| Giữ nhất quán giọng nhân vật | ĐẠT | cao độ trung vị và âm lượng từng câu so với các câu khác của cùng nhân vật | — |
| Không bị nhạc nền che lấp | ĐẠT | lời hơn nhạc + tiếng động ≥ 10 dB ở dải 300–4000 Hz (stem cuối) | — |
| Phụ đề khớp 100% với lời thoại | ĐẠT | chữ trên phụ đề = lời; chữ hiện đúng lúc hát (± 0,3 s); khẩu hình đủ khung | — |

**Chỉ nghe / xem được (điền tay khi duyệt):**

- [ ] Giai điệu tự nhiên, hợp cảm xúc từng cảnh (không chỉ "nghe vui")
- [ ] Giọng không robot, không chuột chip; vibrato vừa phải; không thấy dấu autotune
- [ ] Giọng hát nghe như chính nhân vật, giữ cùng âm sắc giữa các đoạn
- [ ] Lời hát khớp hành động và khẩu hình
- [ ] Nếu một tiêu chí không đạt: chỉ tạo lại đúng câu đó (`sing.py --only <id>`)



**Kết luận các mục chỉ nghe được (máy dựng không có loa; ghi bằng số đo, chờ chủ kênh nghe):** không còn dòng CẦN NGHE. Câu của Miss Loupe là TTS gốc, không uốn (trung vị và dải ngữ điệu như SHORT-015, bảng trên). Dot và Albie qua `emote.py` (L02 excited, L03 playful, L06 surprised `emo_k` 1,2), cả hai Whisper nghe lại đúng sau khi uốn.

### Âm thanh theo cảnh, 4 lớp (`SOUND-PLAN.md`)

| Cảnh | Năng lượng | Lớp 1 · Voice | Lớp 2 · Music | Lớp 3 · SFX | Lớp 4 · Ambient |
|---|---|---|---|---|---|
| 0,0–2,8 s · hook | mạnh | L01 loupe · curious · half-sing | móc · bông tuyết trên kính | dotpop, land, startle, titlepop, wordpop | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 2,8–5,5 s · count | thường | L02 dot · excited · half-sing | Dot đếm sáu cánh | allglow, count, hop, pull, push | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 5,5–7,8 s · bzzt | mạnh | L03 albie · playful · speak | BZZT! Albie | buzzer, hop, push, xmark | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 7,8–10,0 s · ice | êm | L04 loupe · calm · sing-talk | kính · ICE! | hex, magnify, pull, textpop | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 10,0–13,0 s · chorus1 | cao trào | L05 loupe · happy · sing | điệp khúc 1 | chorus, legs | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 13,0–18,0 s · melt | thường | L06 dot · surprised · speak | nắng · tan chảy | cloud, giggle, melt, plip, slide, snow, spindle, sun, tilt | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 18,0–21,2 s · chorus2 | mạnh | L07 loupe · happy · sing | điệp khúc 2 | chorus, cover, dotjump, hop, legs, push | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |
| 21,2–24,0 s · cta | thường | L08 loupe · happy · half-sing | câu hỏi · vòng lặp | fall, recall | vườn tuyết: gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách |

### Checklist thủ công (`QUALITY.md`, cuối file, §8.5, §9.5, §10)

- [x] Hook: khung 0 có bông tuyết vừa chạm kính, chữ móc 3 từ giữa phía trên, mặt Miss Loupe dưới chữ; 1–2 s giật mình nảy lùi; 2–3 s Dot ló ra.
- [x] Mỗi 2–4 s một chuyện mới (19 cú `SHOTS`, nhịp đổi hình đo được dài nhất 1,1 s); không đoạn không lời > 4 s (dài nhất 12,98–16,05 s, có ngẩng trời, nắng, cánh tan, giọt nước).
- [x] Dữ kiện đúng `FACTS.md`: sáu cánh của **bông tuyết này**, "tiny ice crystal", côn trùng trưởng thành sáu chân; không nói quá nguồn, kể cả trong điệp khúc.
- [x] Gag hợp tính cách (Dot đếm cả khi không còn gì để đếm) và đạo cụ đã gài (mặt trời sau mây từ cảnh BZZT 5,5 s).
- [x] Người nói có trên hình ở mọi câu; mặt luôn vui (`LOOK.cheer`); phụ đề không che mặt; mặt và chữ ngoài vùng giao diện Shorts.
- [x] CTA "Can YOU count its arms?" 1,68 s trong 4 s cuối, Made for Kids (không comment / subscribe / like / share).
- [x] Chi tiết để xem lại: Spindle ló xuống ở mạng nhện phủ sương 13,1–13,95 s (gieo cho SHORT-020); vòng lặp: khung cuối = khung đầu (chênh chênh 6.0/255).
- [x] Nền tương phản với nhân vật (Albie tím trước thân cây gỗ; bông tuyết trắng trên mặt kính xanh đậm); chữ có bóng tối.
- [ ] Nghe lại cả phim ở loa điện thoại: nhạc vui, lời vào phách, điệp khúc dễ đọc theo — chờ chủ kênh (§8.5, §9.5 phần "chỉ nghe được").
- [x] Không kiến thức nào bị đổi để vào nhịp (đối chiếu `FACTS.md`).
