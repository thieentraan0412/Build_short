# Big Secrets of Tiny Bugs · Bộ tiêu chí chất lượng cho mọi Short và video

Áp dụng cho **mọi** Short (tập A, bản B) và video dài của kênh. Mỗi tiêu chí gồm ba phần:
- quy tắc cụ thể;
- bước trong quy trình phải làm nó;
- cách kiểm: đo tự động bằng [`qa.py`](qa.py) hoặc theo checklist thủ công ở cuối file.

Một video chỉ được giao khi:
- `qa.py` không còn mục **CHƯA ĐẠT**;
- mọi mục **CẢNH BÁO** đã sửa hoặc có lý do ghi trong báo cáo;
- checklist thủ công đã điền.

**Lượt nâng cấp 11/2026.** Các quy tắc ghi *(11/2026)* đến từ [bản phân tích 5 Short đầu](../PHAN-TICH-SHORTS/README.md). Lý do và cách áp dụng ở [kế hoạch nâng cấp](../PHAN-TICH-SHORTS/KE-HOACH-NANG-CAP.md).
- Quy tắc áp dụng từ SHORT-006.
- SHORT-001 đến 005 giữ nguyên làm mốc so sánh, nên `qa.py` vẫn báo CẢNH BÁO ở các tập này. *(23–26/11/2026: SHORT-001 đến 010 đã dựng lại theo chuẩn 11/2026b, xem §8; số đo của bản cũ còn ở bảng hiệu chỉnh cuối file và trong lịch sử git.)*

**Lượt Sound Design Plan 11/2026.** Các quy tắc ghi *(SDP)* ở §4 đến từ yêu cầu phân tích và đề xuất nhạc nền theo từng phân cảnh (`Task.md`, 10/11/2026): mỗi cảnh một phong cách nhạc, một BPM, một nhạc cụ hát chính, một cách chuyển; chống trùng lặp; bảng Sound Design Plan 7 cột.
- Áp dụng cho mọi Short, kể cả SHORT-001 đến 007 (đã dựng lại nhạc theo quy tắc này).
- Video dài chưa áp dụng (LONG-001 giữ lớp nhịp cũ, `plan=False`); `qa.py` chỉ đo nhóm "Sound Design Plan" ở Short.

**Lượt "luôn vui tươi" 14/11/2026.** Các quy tắc ghi *(Vui tươi)* ở §4 và §5 đến từ yêu cầu "hãy luôn làm khuôn mặt của các nhân vật và nhạc vui tươi" (`Task.md`, 14/11/2026).
- Bắt buộc từ SHORT-011: `qa.py` báo **CHƯA ĐẠT** nếu có mặt không vui hoặc cảnh nhạc không vui; các tập trước chỉ CẢNH BÁO.
- Mặt: bật `LOOK.cheer = true` ngay sau `LOOK.v = 2` ở đầu `film.js` (và `poster.js`, `sheets.js` nếu các file này tự đặt `LOOK`). Rig dùng chung tự đổi biểu cảm buồn, lo, cáu, nhăn sang dạng vui (`cheerExpr` trong `characters/stage.js`); đang nói thì miệng cười há.

**Lượt "nhạc đệm dưới lời" 16/11/2026.** Các quy tắc ghi *(Đệm lời)* ở §4 đến từ yêu cầu "nhạc nền đang đồng điệu, cần vui nhộn và đổi nhạc vui tươi khi chuyển cảnh và đệm nhạc khi nhân vật thoại lời" (`Task.md`, 16/11/2026). Chẩn đoán, kỹ thuật và số đo trước/sau: [`PHAN-TICH-SHORTS/NHAC-DEM-LOI.md`](../PHAN-TICH-SHORTS/NHAC-DEM-LOI.md).
- Bắt buộc từ LONG-002 và SHORT-016. `qa.py` có ba mục mới ("Nhạc đệm dưới lời", "Đổi cảnh nghe ra", "Chủ đề nhạc của tập").
- Các tập dựng trước lượt này sẽ là CẢNH BÁO ở các mục đó cho tới khi dựng lại nhạc: thêm `accomp=True` + `G.theme`, `duck(.66, .3)`, `speech_guard`. Hình giữ nguyên.

**Lượt chống trùng giữa các tập 11/2026 (lượt 2).** Các quy tắc ghi *(Kênh)* ở §4 đến từ yêu cầu "kiểm tra nhạc nền, đề xuất nhạc nền vui nhộn, tránh trùng lặp các short" (`Task.md`, 10/11/2026). Kết quả kiểm tra và đề xuất từng tập: [`PHAN-TICH-SHORTS/NHAC-NEN-KENH.md`](../PHAN-TICH-SHORTS/NHAC-NEN-KENH.md).
- Áp dụng cho mọi Short dựng hoặc dựng lại nhạc từ nay. SHORT-001, 004, 006–010 đã dựng lại nhạc theo các quy tắc này.
- SHORT-002, 003, 005 đã đăng nên giữ nguyên; chạy lại `qa.py` ở các tập này thì các mục *(Kênh)* có thể là CẢNH BÁO. *(23/11/2026: ba tập này cũng đã dựng lại theo chuẩn 11/2026b, nhạc theo các quy tắc (Kênh); bản đã đăng trên YouTube không đổi.)*

**Lượt "Chuẩn mới + Musical Storytelling" 11/2026b (17/11/2026).** Các quy tắc ở [§8](#8-chuẩn-112026b-chuẩn-sản-xuất-mới-và-musical-storytelling) đến từ [`Task.md`](../Task.md) ngày 17/11/2026 (hai phần: nâng cấp quy trình sản xuất Shorts; Musical Storytelling).
- Áp dụng cho **Short từ SHORT-016 và video dài từ LONG-002**. Tập theo chuẩn này khai báo `export const STANDARD = '2026-11b'` trong `timeline.js` (chép từ [`template/`](template/)); `qa.py` thấy `standard` trong timeline.json thì chạy thêm nhóm 8 ([`qa_musical.py`](qa_musical.py)).
- SHORT-014, 015 giữ nguyên như đã dựng (mốc so sánh "công thức cũ" với "công thức mới"); `qa.py` không chạy nhóm 8 ở các tập này.
- SHORT-001 đến 010 dựng lại theo chuẩn này ngày 23–26/11/2026 ([`Task.md`](../Task.md): "update từ short 1 đến short 10 theo short 16"), cùng cách với 011–013: giữ câu chuyện, cảnh đặc trưng và gag; một câu bí mật sẵn có thành điệp khúc ×2; nhân vật v1 → v2; bỏ các cảnh hồi hộp / giọng thứ / dưới 108 BPM của bản cũ; tập A dài quá 48 s thì rút (001: 52 → 46 s, 004: 52 → 48 s). Kết quả ở bảng hiệu chỉnh §8.6.
- SHORT-011, 012, 013 dựng lại theo chuẩn này ngày 19/11/2026 ([`Task.md`](../Task.md): "update từ short 11 đến short 13 theo short 16"): giữ câu chuyện, cảnh đặc trưng và gag; thêm bài hát, câu theo phách, điệp khúc ×2, 6 nhịp, `SHOTS`, CTA, chữ móc giữa phía trên, Vocal QC, âm thanh 4 lớp; Miss Loupe đọc .765 như SHORT-015 (bản cũ của 013 đọc .9). Kết quả ở bảng hiệu chỉnh §8.6.
- Ở tập theo chuẩn mới, một số quy tắc cũ được viết lại cho lời hát (đánh dấu *11/2026b* ở §4 và §7); phần còn lại của §1–§7 vẫn giữ nguyên. Từ 19/11/2026 kênh không hát nữa (§8.3): lời đọc vào phách, bài hát ở nhạc nền, giọng Miss Loupe như SHORT-015 (§9.10).

**Lượt "Vocal & Musical QC" 18/11/2026.** Các quy tắc ở [§9](#9-vocal--musical-qc-18112026) đến từ [`Task.md`](../Task.md) ngày 18/11/2026 ("AI Vocal & Musical Quality Control", Short từ SHORT-016 trở đi).
- Áp dụng cho mọi tập có `STANDARD = '2026-11b'` (Short từ SHORT-016, video dài từ LONG-002 khi dựng hoặc dựng lại giọng). `qa.py` có nhóm "9 Vocal QC" (đọc `out/vocal-qc.json`).
- Tập dựng trước lượt này: chạy `_shared/tools/voice_regen.py <tập> --adopt` một lần rồi dùng `build.sh` mới (chép từ [`template/build.sh`](template/build.sh)).

**Lượt "Âm thanh theo cảnh 4 lớp" 18/11/2026 (lượt 2).** Các quy tắc ở [§10](#10-thiết-kế-âm-thanh-theo-cảnh-4-lớp-18112026) đến từ [`Task.md`](../Task.md) (đánh giá âm thanh SHORT-016: giọng đều, nhạc chưa đủ cảm xúc, thiếu hiệu ứng theo hành động, thiếu âm thanh môi trường, LRA 2,7 LU quá phẳng).
- Áp dụng cho tập có `STANDARD = '2026-11b'` (Short từ SHORT-016). `qa.py` có nhóm "10 Âm thanh theo cảnh"; nhóm "9 Vocal QC" thêm tiêu chí "Giọng có cảm xúc, có nhấn nhá".
- Quyết định của chủ kênh: "sợ hãi" trong Task.md làm thành **giật mình vui** (`startled`), vì kênh luôn vui tươi; giọng vẫn là Kokoro, cảm xúc bằng uốn ngữ điệu (Praat).

## Quy trình

| Bước | Việc phải làm theo bộ tiêu chí này |
|---|---|
| 1. Treatment (`TREATMENT.md`) | *(11/2026b)* Chép [`TREATMENT-TEMPLATE.md`](TREATMENT-TEMPLATE.md): đủ 10 đầu ra và Music Direction A–F của Task.md (6 nhịp, storyboard 2–4 s, Sing-along, AI prompts…). Viết rõ: nhịp móc 0–1 / 1–2 / 2–3 s; ba cấu trúc và lựa chọn; mỗi 3–5 s có chuyện gì mới (bảng cảnh); gag hoặc bất ngờ; thông điệp; chi tiết để xem lại (trứng phục sinh, vòng lặp); màu nhạc riêng của tập. *(SDP)* Phác **bảng Sound Design Plan** theo bảng cảnh: phong cách nhạc, BPM, nhạc cụ hát chính của từng cảnh, đâu là mở đầu / diễn biến / cao trào / kết. *(11/2026)* Thêm: **khoảnh khắc wow** (bí mật xảy ra thành chuyển động gì, kính cỡ nào); **người nói của từng câu** có trên hình không; **đạo cụ của gag** được gài ở đâu; tập A theo khung 45 s ([kế hoạch nâng cấp](../PHAN-TICH-SHORTS/KE-HOACH-NANG-CAP.md#3-công-thức-mới-của-tập-a-khoảng-45-s)) |
| 2. Giọng | Mỗi nhân vật có lời phải có trong [`voices.js`](voices.js). Nhân vật mới phải thử A/B. Mọi câu qua Whisper `small.en` và `base.en` (`build.sh` chạy cả hai). *(11/2026b)* Câu hát: bản nói qua Whisper khớp từng chữ, rồi [`sing.py`](sing.py) hát bằng chính giọng đó và [`tools/asr_sung.py`](tools/asr_sung.py) kiểm lời hát. Nhân vật hát lần đầu: chốt duyệt nghe thử với chủ kênh. *(Vocal QC)* Giọng chỉ tạo lại cho câu đã đổi (`tools/voice_regen.py`); sau `mix.py`, `tools/vocal_qc.py` kiểm phát âm, hát, nhịp, độ nhất quán giọng, đồng bộ và ghi `VOCAL-QC.md` (A–G) |
| 3. Hình | Dựng khung tĩnh của mọi cảnh trước khi render; soi lỗi che khuất, chữ đè, nhân vật lơ lửng, cắt mép. *(11/2026)* Soi cả vùng giao diện Shorts: `node _shared/tools/safezone.mjs films/<tập>` (số đo) và `python _shared/tools/safesheet.py films/<tập>` (khung có phủ vùng che) |
| 4. Âm thanh | Bảng Soundtrack Timeline (`MUSIC.md`: màu nhạc, nhạc cụ, điểm nhấn viết tay) và bảng cue (`SOUND.md`) trước khi trộn. *(SDP)* Bảng cảnh nhạc khai báo trong `mix.py`: `Groove(..., plan=True)`, mỗi cảnh một `G.sec` / `G.mark` có `mood`, `arc`, `bpm`, `what`, `emo`, `why` ([`audio/groove.py`](audio/groove.py)); `python _shared/tools/soundplan.py films/<tập>` viết **`SOUND-PLAN.md`** (bảng 7 cột). *(Đệm lời)* `Groove(..., plan=True, accomp=True)` + `G.theme(...)` (chủ đề của tập); trộn bằng `T.duck(mus, ve, .66, .3)` rồi `T.speech_guard(mus, fx, vox, LINES, 11.)`; điểm nhấn viết tay đặt **sau** câu thoại, không đè lên lời |
| 5. Dựng | `build.sh` chạy readcheck, Whisper, `soundplan.py` ngay sau `mix.py`, và **`qa.py`** ở cuối (`qa.py` tự chạy `safezone.mjs` với Short 1080×1920) |
| 6. Giao | Báo cáo gồm bảng `qa.py` (hoặc `out/qa.json`) và checklist thủ công, ghi rõ mục nào chưa đạt và lý do |

## 1. Hook: 3 giây đầu

| Quy tắc | Kiểm |
|---|---|
| Khung đầu đã có hành động hoặc biểu cảm bất ngờ của nhân vật, không có cảnh tĩnh | `qa.py`: chuyển động giây đầu ≥ 1,2 |
| Câu móc có cả hình và lời, bắt đầu ≤ 0,5 s, là câu hỏi về chính trẻ hoặc một bí ẩn đọc được bằng mắt | `qa.py`: lời đầu tiên ≤ 0,5 s |
| Nhạc chạy từ giây 0; chữ móc và nhân vật xuất hiện có tiếng (pop, whoosh, boing, sparkle) | `qa.py`: nhạc 0–0,5 s; tiếng động ≤ 0,3 s; ≥ 5 cue trong 0–3 s |
| Nhịp móc: 0–1 s gây chú ý · 1–2 s nhân vật phản ứng · 2–3 s câu hỏi / bí ẩn chưa giải | Treatment + checklist |
| Không logo, không lời chào. *(11/2026)* Tập A: logo và nhạc hiệu **≤ 0,8 s, lồng vào cú lao vào kính** ngay sau móc, không có khung tựa đứng riêng (khai báo cảnh `title` dài 0,8 s để `qa.py` nhận ra tập A). Bản B không có cảnh tựa. Video dài giữ nhạc hiệu 2 s | `qa.py`: cảnh tựa ≤ 0,85 s, bắt đầu ≥ 2,5 s (nhạc hiệu 2 s của các tập trước 11/2026 là CẢNH BÁO) |
| Chữ móc to, 2–4 từ, đọc được ngay ở khung đầu, không bị nhân vật che | readcheck + khung tĩnh |
| **Tựa móc dùng `hookTitle`** (`_shared/episode.js`): chữ ≥ 180 px, màu tương phản cao với nền, hiện đủ 100% ở khung 0 (để khung cuối của vòng lặp khớp), từng dòng nảy lên 1 → 1,17 → 1 kèm một tiếng `wordpop` | khung tĩnh 0 s và 0,15 s + `events.json` |
| Trong 1 s đầu nhân vật có **một phản ứng bất ngờ gắn với câu hỏi khoa học** (ví dụ: cái đầu gối "nghe" trước, Chirp ngó xuống đầu gối mình), và máy có chuyển động (lao vào, đẩy nhanh) | checklist + `qa.py` chuyển động giây đầu |
| *(11/2026)* **Móc bằng hình, không chỉ bằng chữ**: 1–2,5 s nhân vật phản ứng bằng hành động (giật mình, nhảy, va chạm), không đứng nhìn chữ. Nhân vật chính không bị che trong 3 s đầu | `qa.py`: chuyển động 1–2,5 s ≥ 2,0 + khung tĩnh |

## 2. Giữ chân người xem

| Quy tắc | Kiểm |
|---|---|
| Không có đoạn hình đứng yên ≥ 2,5 s khi không có lời (trang sổ đứng yên chỉ khi đang có lời) | `qa.py` |
| Không có "khoảng chết" ≥ 1,8 s (không lời, không tiếng động). Khoảng lặng có chủ đích (trước đáp án, khựng cho gag) ≤ 1 s | `qa.py` |
| Mỗi cảnh trung bình ≤ 12 s; trong cảnh dài phải có máy quay hoặc kính di chuyển | `qa.py` + bảng cảnh |
| Tốc độ lời 0,8–2,2 từ/s; câu ngắn, mỗi ý một câu | `qa.py` |
| Chuyển cảnh theo ngữ pháp kênh (qua kính, vòng sóng, đốm mắt…), mỗi chuyển cảnh một tiếng riêng | `SOUND.md` + checklist |
| **Kính → sổ phải có chuyển động nối**, không iris trơn sang cảnh không liên quan: kính "chụp" (`snapFlash`) → máy lao xuyên qua mặt kính, hình trong kính hoá thành sticker → máy lùi ra từ chính sticker, lộ trang sổ (`stickerMatchCut`). Cả chuyển cảnh ≤ 0,8 s; câu đầu tiên của cảnh sau bắt đầu ≤ 0,5 s sau khi sticker dán | khung tĩnh + checklist |
| Mỗi 3–5 s có một chuyện mới: hành động, câu hỏi, phát hiện, gag | Treatment (bảng cảnh) + checklist |
| *(11/2026)* **Không có đoạn không lời dài hơn 4 s** (video dài: 8 s). Nhạc và vài tiếng động không đủ giữ trẻ. Nếu cố ý (điệu nhảy, cảnh đặc trưng) thì phải có chữ trên hình hoặc hành động mới mỗi 2 s, và ghi lý do trong báo cáo | `qa.py` |
| *(11/2026)* **Hình không đứng gần yên quá 3 s, kể cả khi đang có lời.** Lời nói không thay được hình: cảnh kính, cảnh sổ phải có hành động hoặc máy trôi | `qa.py`: trung vị chuyển động trong 1,5 s dưới 1,5 không quá 3 s (chỉ Short) |
| *(11/2026)* **Kính soi đứng ≤ 3 s**: trong kính, bí mật phải "xảy ra" (chân bước thì điểm nếm sáng theo bước, tiếng gáy thì màng nhĩ rung, mây mùi hoà vào nhau), mỗi nhịp một tiếng | `qa.py` (mục trên) + khung tĩnh |
| *(11/2026)* **"Six legs? In you go!" nói trong lúc có hành động**: Albie đớp sticker, nhân vật nhảy vào sổ đúng lúc nói. Không đọc trên trang sổ đứng yên | `qa.py`: chuyển động trong câu ≥ 2,0 (chỉ Short) |
| *(11/2026)* **Tập A: cảnh sổ ≤ 4,5 s.** Trang đủ 3 sticker vẫn đứng ≥ 3 s để chụp màn hình, nhưng nhân vật trên trang vẫn chuyển động | `qa.py` (cảnh `album`) |
| *(11/2026)* **Không có cảnh giới thiệu lặp lại** điều móc vừa cho thấy (ví dụ "A butterfly lands on a flower" ngay sau khi móc đã cho thấy bướm) | Treatment + checklist |
| *(11/2026)* **Tập A có vòng mở**: ba ô sticker trống "1 2 3" hiện khi chữ móc rời đi, lấp dần theo từng bí mật. Đây là lý do để xem hết | Treatment + khung tĩnh |

## 3. Nội dung và câu chuyện

| Quy tắc | Kiểm |
|---|---|
| Dữ kiện có nguồn trích nguyên văn (`FACTS.md`); đúng phạm vi ("some ants"…); không nói điều nguồn không nói | `FACTS.md` |
| Có mở (câu hỏi), giữa (phát hiện), kết (gag nối về câu móc) | Treatment |
| Mỗi tập ít nhất một gag hoặc bất ngờ hợp tính cách nhân vật | Treatment + checklist |
| Phù hợp trẻ 4–8 tuổi: không đáng sợ, không làm nhân vật bị đau, không nói sai | checklist |
| Một thông điệp rõ (ví dụ "Go outside with a grown-up, and look closely!") hoặc một bài học nhỏ thấy được bằng mắt | checklist |
| Không trùng nhịp hoặc cảnh của tập khác (kế hoạch §4.3, §12) | Treatment (benchmark) |
| *(11/2026)* **Người nói có trên hình** (kể cả trong kính) từ giây 3 trở đi, nhất là câu phản ứng và gag ("NOPE!", "Oops! Sorry!"). Lời dẫn ngoài hình có chủ đích thì ghi `off: '<lý do>'` vào câu trong `timeline.js` | `qa.py`: mặt người nói hiện ≥ 50 % thời gian câu |
| *(11/2026)* **Gài trước đạo cụ của gag**: thứ làm nên gag kết (cây kem, con ruồi, ánh lóe trên kính) phải xuất hiện ít nhất một lần trước đó | Treatment + checklist |
| *(11/2026)* **Nói rõ nghĩa ẩn dụ** cho trẻ 4–8 tuổi: "tiny cows" phải đi kèm "they tap them for sweet drops, like milk!" | Treatment + `FACTS.md` |
| *(11/2026)* **Nhân vật cần phân biệt phải khác nhau ở hình** (màu, phụ kiện, dáng), không chỉ khác ở hiệu ứng trong kính (bài học từ hai con kiến nâu ở SHORT-005) | khung tĩnh + checklist |

## 4. Âm thanh và nhạc nền

| Quy tắc | Kiểm |
|---|---|
| Mỗi tập một màu nhạc riêng (giọng, điệu, nhạc cụ), đổi theo cảnh; giữ nhạc hiệu và mô-típ bí mật đô–mi–sol | `MUSIC.md` |
| Điểm nhấn nhạc khớp hành động, biểu cảm và phát hiện; khựng nhạc cho gag | `MUSIC.md` + `SOUND.md` |
| Mật độ tiếng động ≥ 4 cue / 10 s | `qa.py` |
| Độ to −14 ± 1 LUFS, đỉnh ≤ −1 dBTP | `qa.py` |
| Lời rõ: mỗi câu hơn nhạc + tiếng động ≥ 10 dB (dải 300–4000 Hz). Dưới lời không đặt nốt dài, hợp âm, còi trượt hay tiếng xì nằm giữa dải giọng. *(11/2026b: tập theo chuẩn mới xem §8)* Dưới câu HÁT: hợp âm của bài được phép, ở dải cao hơn nốt hát ≥ 3 nửa cung | `qa.py` |
| Không chói (năng lượng > 6 kHz ≤ 6 %), không tụt tiếng đột ngột | `qa.py` |
| **Tự động hoá âm lượng theo cảnh** (`LEVEL` trong `mix.py`): dâng ở chỗ khám phá và bất ngờ (phát hiện, chụp sticker, "NOPE!", chữ móc trở lại), hạ dưới lời; chênh giữa giây to nhất và nhỏ nhất ≥ 6 dB | `qa.py` |
| **Không có lỗ im của nhạc**: nhạc không dưới −45 dB quá 1 giây. Chỗ "khựng" cho gag thì vẫn còn một lớp mỏng (vibraphone run run, pad), không im hẳn | `qa.py` |
| **Nhạc nền sinh động, đổi theo cảnh** (lượt 11/2026): không có đoạn nào quá 8 s (video dài: 15 s) mà nhạc giữ nguyên một kiểu. Hai cảnh nhạc kề nhau khác nhau ở ít nhất 2 trong 5 thứ: điệu, vòng hoà âm, bộ nhạc cụ, bộ trống, mức năng lượng. Một Short có ≥ 3 điệu (dưới 20 s: ≥ 2). Dựng bằng lớp nhịp theo cảnh [`audio/groove.py`](audio/groove.py) (`G.sec`); đoạn viết tay (nhạc hiệu, stinger, tổ khúc) ghi bằng `G.mark`; `G.save` ghi `out/music.json` | `qa.py` (`out/music.json`) + bảng cảnh nhạc trong `MUSIC.md` |
| **Nhạc có nhịp liền, kể cả dưới lời**: dưới lời còn bass, kick, hat/shaker và tiếng đệm ngắn ở dải cao (giai điệu im); dưới giọng trầm (Albie) bỏ bass. Không để nhạc đứng thành pad ngân dài: chỗ khám phá dùng điệu rải (`float`), không dùng pad trơn. *(11/2026b: tập theo chuẩn mới xem §8)* Dưới câu hát: hợp âm đủ nhịp (`UNDER_SUNG` của `groove.py`), không arp, không giai điệu phụ; câu `sing` có nhạc cụ hát chính đánh đôi cao một quãng tám | `qa.py`: ≥ 85 % số giây có ≥ 3 nốt |
| **Nhạc đáp lời**: khoảng không lời giữa hai câu có một câu đáp ngắn của nhạc cụ hát chính (lớp nhịp tự chen; câu đáp viết tay ghi bằng `G.answer`), ≥ 1 câu / 10 s. *(11/2026b: tập theo chuẩn mới xem §8)* Câu hát không tính là khoảng trống (đã có giai điệu) | `qa.py` |
| **Đổi cảnh nhạc có dấu**: trước cảnh mạnh hơn có trống dồn, trước cảnh nhẹ hơn có chuỗi nốt đi xuống; phách đầu cảnh mới có kick + chũm chọe mềm (lớp nhịp tự làm); chỗ khựng, stinger viết tay | `MUSIC.md` + nghe lại |
| *(SDP)* **Bảng Sound Design Plan** (`SOUND-PLAN.md`, sinh từ `out/music.json`): mỗi cảnh nhạc một dòng `Thời gian · Nội dung cảnh · Cảm xúc (kèm nhịp độ chậm / vừa / nhanh / cao trào) · Phong cách nhạc · Nhạc cụ · BPM · SFX`, kèm lý do chọn nhạc, các chỗ chuyển cảnh và tóm tắt chống trùng lặp. Không sửa tay: sửa `G.sec` trong `mix.py` rồi chạy lại | `qa.py`: đủ mọi cảnh, mỗi cảnh có `what`, `emo`, `why` |
| *(SDP)* **Mỗi cảnh một phong cách nhạc** trong 8 phong cách: Playful Cartoon, Happy Kids, Funny Comedy, Magical Adventure, Cute & Sweet, Bouncy Rhythm, Suspense & Surprise, Epic Cartoon (`MOODS` trong `groove.py`). Một Short có ≥ 4 phong cách (dưới 25 s: ≥ 3) | `qa.py` |
| *(SDP)* **Luân phiên nhạc cụ**: hai cảnh kề nhau khác nhạc cụ hát chính; không nhạc cụ nào hát chính quá 40 % số cảnh; ≥ 4 nhạc cụ hát chính (dưới 25 s: ≥ 3); ≥ 6 họ nhạc cụ trong cả tập (dưới 25 s: ≥ 5) xoay giữa piano, ukulele, marimba, xylophone, dây pizzicato, kèn gỗ, kèn đồng, bộ gõ và nhạc cụ hoạt hình (kazoo, accordion, trống thép…) | `qa.py` |
| *(SDP)* **BPM đổi theo nội dung** (`bpm=` của `G.sec`): ≥ 3 mức (dưới 25 s: ≥ 2), cảnh chậm nhất và nhanh nhất chênh ≥ 16 BPM. Gợi ý: hồi hộp, rón rén 96–104 · phép thuật, dễ thương 100–112 · vui, tinh nghịch 112–128 · nảy, cao trào 126–138. Giữ BPM của phim (120) ở cảnh mà hình nhún theo phách, cảnh có nốt viết tay theo lưới phim và cảnh nối vòng lặp | `qa.py` |
| *(SDP)* **Không lặp một bản nhạc**: không cảnh nào lặp nguyên điệu + hoà âm + nhạc cụ + bộ gõ của cảnh khác; không cảnh nào nghe như cảnh khác chỉ đổi tốc độ (cùng điệu, cùng nhạc cụ, khác BPM); một điệu ≤ 40 % số cảnh. Chỉ giữ lại nhạc của một cảnh trước khi cùng mạch cảm xúc hoặc để nối vòng lặp, và ghi `reprise=True` | `qa.py` |
| *(SDP)* **Mở đầu · diễn biến · cao trào · kết** khác nhau rõ (`arc=`): có đủ bốn phần; cao trào năng lượng 3 và khác điệu hoặc nhạc cụ của mở đầu; cảnh kết khác cảnh mở đầu ≥ 2 điểm (điệu, nhạc cụ, đệm, bộ gõ, năng lượng, BPM), kể cả khi kết nối vòng lặp về hoà âm của móc | `qa.py` |
| *(SDP)* **Chuyển cảnh âm thanh tự nhiên** (`plan=True` tự làm, ghi vào `music.json`): mỗi chỗ đổi cảnh một cách chuyển (trống dồn, riser, nốt mồi của nhạc cụ mới, chuỗi nốt đi xuống, vuốt đàn hạc, dâng lấp lánh, còi trượt "bwomp", ngân đuôi để cảnh sau vào mềm), không cách nào quá 50 % số chỗ chuyển tự động; khi có lời ở điểm cắt thì chỉ dùng cách không chạm dải giọng; phách đầu cảnh mới được nhấn theo phong cách (timpani cho cao trào, triangle cho dễ thương, mõ cho hài) | `qa.py` + nghe lại |
| *(SDP)* **Nhạc không lời, tích cực**: không có giọng hát trong nhạc nền; hồi hộp chỉ ở mức hoạt hình (rón rén, nhịp tim), không nhạc buồn hay đáng sợ; nhạc đỡ câu chuyện, không giành chú ý với lời. *(11/2026b: tập theo chuẩn mới xem §8)* Nhạc nền vẫn không có ca sĩ hay bè hát. Từ 19/11/2026 nhân vật cũng không hát (§8.3): giai điệu của bài do nhạc cụ chơi | checklist |
| *(Kênh)* **Điệu riêng của tập**: mỗi Short có ≥ 1 điệu chỉ tập đó dùng (`SIGNATURE` trong [`audio/groove.py`](audio/groove.py)), chiếm ≥ 20 % thời lượng, tính cả đoạn viết tay ghi bằng `G.mark`. Không dùng điệu riêng của tập khác. Tập mới thì thêm một điệu mới vào `STYLES` rồi ghi vào `SIGNATURE` | `qa.py` (`music-plan.json`) |
| *(Kênh)* **Không trùng cảnh nhạc của Short khác**: không cảnh nào cùng điệu + nhạc cụ hát chính + đệm + bộ gõ với một cảnh của Short khác. Một cặp điệu + nhạc cụ hát chính đã có ở ≥ 3 Short khác là quá quen. Tập đăng trước được giữ công thức; tập sau đổi nhạc cụ hoặc điệu. Các cảnh lặp lại ở mọi tập (sổ, gag rình rập, cao trào, phép thuật trong kính) phối theo thể loại riêng của tập, không dùng cách phối mặc định. Tiếng "chụp" (marimba chạy lên + đàn hạc vuốt) và nhạc hiệu là tiếng của kênh, cố ý giống nhau. `soundplan.py` ghi `<tập>/music-plan.json` (được commit) để các tập so với nhau | `qa.py` + mục "Chống trùng lặp giữa các tập" trong `SOUND-PLAN.md` |
| *(Kênh)* **Nhạc vui nhộn**: hồi hộp + khựng ≤ 20 % thời lượng; cảnh nhạc ở giọng thứ ≤ 20 % thời lượng. Cảnh rình rập, rón rén ưu tiên giọng trưởng và phong cách hài (`mood='funny'`) | `qa.py` |
| *(Vui tươi)* **Nhạc luôn vui tươi** (từ SHORT-011, thay cho mục trên): mọi cảnh nhạc ở **giọng trưởng**; **không** phong cách hồi hộp (`mood='suspense'`), **không** điệu rình rập / rón rén / nhịp tim / lắng nghe / dừng nhịp (`sneak`, `tiptoe`, `tension`, `hush`, `stab`); mọi cảnh có điệu **≥ 108 BPM, năng lượng ≥ 2**. Chỗ khựng cho gag là khựng hài ≤ 1,2 s, giọng trưởng. Cảnh rình rập dùng điệu nảy, vui (`skip`, `hop`, `stride`, điệu riêng của tập); cảnh khám phá trong kính dùng `float` / `twinkle` ≥ 108 BPM; cảnh kết luôn vui (không bài ru) | `qa.py`: "Nhạc vui tươi" |
| *(Đệm lời)* **Nhạc đệm khi nhân vật nói**, không chỉ còn bass + kick dưới lời. Lời thường chiếm 50–70 % thời lượng; nếu dưới lời nhạc chỉ còn nhịp trầm thì mọi cảnh nghe giống nhau ("đồng điệu"). Dưới lời giữ: (1) đủ nhịp đệm hợp âm của điệu, chỉ nhỏ lại, ở dải cao (≥ C5), nốt ngắn; (2) một **bè phụ ở dải cao** (C6–D7, 3–4 nốt hợp âm mỗi ô) bằng nhạc cụ sáng của cảnh, nên mỗi cảnh vẫn nghe ra màu riêng. Nhạc nhường giọng vừa đủ (`duck(.66, .3)`: dải giọng −9 dB, ngoài dải −3 dB). Câu nào lời chưa hơn nền 11 dB thì `speech_guard` hạ riêng nhạc ở câu đó | `qa.py`: nhạc ở dải giọng (300–4000 Hz) tụt ≤ 8 dB khi có lời, ≥ 2 nốt đệm có cao độ / giây lời (`music.json`); "Lời rõ" vẫn ≥ 10 dB |
| *(Đệm lời)* **Đổi cảnh là đổi nhạc vui tươi, nghe ra ngay**, kể cả khi có lời ở điểm cắt: không "vào mềm" / "nhẹ dưới lời". Khi có lời: trống dồn, nốt mồi ở dải cao, hoặc "ta!" hợp âm cao của cảnh mới (`bump`), rồi phách đầu được nhấn theo phong cách | `qa.py`: "vào mềm" / "nhẹ dưới lời" ≤ 10 % số chỗ đổi cảnh |
| *(Đệm lời)* **Chủ đề nhạc của tập**: một câu 6–8 nốt vui, dễ nhớ (`G.theme`), được nhạc cụ hát chính của từng cảnh hát lại ở câu đáp đầu cảnh, theo giọng, điệu và tốc độ của cảnh (biến tấu, không lặp nguyên), cách nhau ≥ 18–20 s | `qa.py`: ≥ 1 lần / 45 s |
| *(Đệm lời)* **Điểm nhấn viết tay không đè lên lời**: mô-típ bí mật, "bum-bum", "ta-da" đặt ngay sau câu thoại hoặc trong khoảng trống; lớp đệm dày hơn thì chừa đỉnh cho bộ mã AAC (`T.master(mix, 10.5)`) | `qa.py`: lời rõ, đỉnh thật |
| Có tiếng động cho mọi chuyển động chính: nhân vật (nhảy, giật mình, khoe), kính (chụp, lao vào, lùi ra), sổ (lật, dán), gag. *(SDP)* Bảng tiếng động theo hành động trong [`audio/toon.py`](audio/toon.py): boing, pop, whoosh (`swish`, `zip_`), va chạm nhẹ (`bonk`), bước chân (`footsteps`), chạy (`scurry`), nhảy (`boing` + `swish`), cười (`giggle`), ngạc nhiên (`surprise`), reo vui (`cheer`), chuyển cảnh (`swirl`, `revcymbal`), "ta-da" (`band.tada`) | `SOUND.md` + cột SFX của `SOUND-PLAN.md` |
| *(SDP)* **Tiếng động không lạm dụng, không lấn lời**: ≤ 8 cue trong 1 s bất kỳ sau móc; mỗi câu lời hơn riêng tiếng động ≥ 11 dB (dải 300–4000 Hz) | `qa.py` |
| Nền (ambience) theo bối cảnh: đêm (gió, dế xa), vườn (chim xa, gió lá)…, nhường giọng như nhạc | `mix.py` |

## 5. Hình ảnh và chuyển động

| Quy tắc | Kiểm |
|---|---|
| Không khung trống hoặc đen | `qa.py` |
| Không chớp sáng mạnh quá 3 lần/giây (an toàn cho trẻ) | `qa.py` |
| Màu rực, đúng bảng màu của phong cách (độ rực ≥ 0,35) | `qa.py` |
| Biểu cảm rõ ở cỡ điện thoại: mắt to khi ngạc nhiên, phản ứng kéo dài ≥ 0,4 s | khung tĩnh + checklist |
| *(Vui tươi)* **Mặt nhân vật luôn vui tươi** (từ SHORT-011): không mếu, không hét, không nhắm buồn / nhắm nhăn, không mí xếch lo âu hay cau có, không nước mắt, mồ hôi. Bất ngờ = mắt to + miệng cười (không miệng tròn sợ hãi); bị giật mình, va chạm, "too loud" vẫn cười. Đang nói thì miệng cười há. Làm bằng `LOOK.cheer = true` (đổi tên biểu cảm: worried → curious, sad → hopeful, cry → laugh, strain / shout → excited, annoyed / sleepy → happy, confused → curious, crosseyed → silly; và đổi miệng, mắt, lông mày, ký hiệu của biểu cảm tự viết) | `qa.py`: "Mặt nhân vật vui tươi" (đo mọi mặt vẽ bằng `drawChar`, qua `tools/safezone.mjs`) + khung tĩnh |
| Không biến dạng nhân vật, không che mặt hay chữ, không lơ lửng, không cắt mép | khung tĩnh (bước 3) + checklist |
| Chuyển động có keyframe mượt (ease), có nhún hoặc vọt nhẹ khi dừng | checklist |
| Máy quay có zoom, lia hoặc rung nhẹ ở các điểm nhấn (móc, tiếng chạm, phát hiện, gag, chữ móc trở lại); cảnh dài có máy trôi chậm | khung tĩnh + `qa.py` (đoạn đứng yên) |
| Có chiều sâu: nền trôi chậm hơn máy, tiền cảnh trôi nhanh hơn, chi tiết nhỏ chuyển động nhẹ (bụi sáng, cỏ lắc) nhưng không che nhân vật hay chữ | khung tĩnh |
| *(11/2026)* **Khoảnh khắc bí mật to và rõ**: kính r ≥ 300 px (khoảng 55 % chiều rộng khung) hoặc cận cảnh toàn khung. Chi tiết chính (vòi bướm, tai dế) rộng ≥ 10 % khung, không phải một nét mảnh | khung tĩnh ở cỡ điện thoại |
| *(11/2026)* **Vùng giao diện YouTube Shorts** (ước lượng trên khung 1080×1920; `SAFE` trong [`episode.js`](episode.js)): đáy tấm phụ đề trên 1500 px (tập mới gọi `subtitle(c, card, t, 510, SAFE.subY)`). Chữ và mặt nhân vật ngoài thanh trên (150 px), vùng tên kênh/tiêu đề/nhạc (từ 1530 px) và cột nút phải (x > 940, y 880–1780) | `qa.py` (qua `tools/safezone.mjs`) + `tools/safesheet.py` |
| *(11/2026)* **Phụ đề không che mặt nhân vật**: khi có phụ đề, mặt đứng trên 1250 px hoặc lệch hẳn sang bên | `qa.py` (qua `tools/safezone.mjs`) |
| *(11/2026)* **Chữ đọc được trên mọi nền**: chữ trên nền sáng có viền tối hoặc nền đặc; chữ nằm trên lớp mây, khói, hiệu ứng | khung tĩnh + checklist |
| *(11/2026)* **Nền tương phản với nhân vật chính** (không hồng trên hồng như nền của SHORT-005) | khung tĩnh + checklist |
| **Kỹ thuật:** Short 1080×1920, video dài 1920×1080; **30 fps** (`video.mjs --fps 30`, `mux.sh … 30`); không watermark | `qa.py` |

## 6. Tương tác và khả năng xem lại

| Quy tắc | Kiểm |
|---|---|
| **3–5 s cuối: một câu hỏi ngắn cho trẻ trả lời to** (≤ 1,5 s, ví dụ *"Where are YOUR ears?"*), gắn với chính bí mật của tập. Không kêu gọi bình luận: video cho trẻ em bị YouTube tắt bình luận. *(11/2026b: tập theo chuẩn mới xem §8)* CTA cụ thể ghi `cta: true`: câu hỏi hoặc một việc làm thật gắn với bí mật, ≤ 2 s (video dài ≤ 3 s), không comment / subscribe / like / share | `qa.py` |
| **Cảnh cuối gợi lại câu móc**: chữ móc trở lại đúng chỗ, đúng cỡ của khung 0 (`hookTitle`, mốc `HIT.recall`), hoặc âm thanh/hành động của câu móc trở lại; không để màn hình trống hay kết cụt | `qa.py` |
| Bản B phát vòng lặp liền (khung cuối mở về khung đầu); tập A có câu cuối nối câu móc. Phim lặp kết bằng một sự kiện tên chứa `iris` trong 1,5 s cuối (hoặc khai báo mốc `loop` trong `HIT`) để `qa.py` đo khung nối | `qa.py` |
| Tập A có ít nhất một chi tiết để tìm lại (Rollo, Spindle, một chi tiết chỉ thấy trong kính) | `qa.py` + Treatment |
| Kết vui, có điểm nhấn (gag hoặc "ta-da"), không bỏ lửng | checklist |
| **Made for Kids:** không kêu gọi bình luận hay đăng ký trong phim (YouTube tắt bình luận với video cho trẻ em). Tương tác bằng câu hỏi cho trẻ trả lời to, trò tìm đồ vật, vòng lặp | checklist |

## 7. Giọng nhân vật

| Quy tắc | Kiểm |
|---|---|
| Mỗi nhân vật có lời một giọng riêng trong `voices.js`, dùng y hệt ở mọi tập; câu cửa miệng giữ đúng tốc độ. *(11/2026b: tập theo chuẩn mới xem §8)* Câu cửa miệng nói đúng tốc độ (từ 19/11/2026 không hát; giai điệu cố định `CATCH_TUNE` chỉ để đặt câu vào phách, `tune`). Miss Loupe luôn như SHORT-015 (§9.10) | `voices.js` |
| Hai nhân vật bất kỳ cách nhau ≥ 3 nửa cung (cao độ trung vị), hoặc khác hẳn chất giọng Anh/Mỹ (khi dàn nhân vật đông, ví dụ Dot và Blink giọng Anh cạnh Crumb giọng Mỹ). *(11/2026b: tập theo chuẩn mới xem §8)* Đo trên bản cuối (đã hát) | `qa.py` |
| Nhân vật trẻ em (Crumb, Blink, Dot) có giọng trẻ em: ≥ 240 Hz, nhanh, ngộ nghĩnh (`pitch` trong `voices.js`, xử lý bằng `voicefx.py`) | `qa.py` |
| Nhân vật người lớn (Miss Loupe, Albie…) vui, giàu cảm xúc, không đọc kiểu thuyết minh. Nếu đổi giọng thì đổi cho mọi tập; mẫu A/B ở [`voice-tests/`](voice-tests/) | checklist + A/B |
| Nhân vật không lời có tiếng đặc trưng riêng (Flutter "Mmm!", Chirp gáy, Waggle vo ve…) | `SOUND.md` |
| Nhân vật mới: thử A/B nhiều giọng, chọn giọng qua cả hai Whisper và cách các giọng khác ≥ 3 nửa cung | Treatment (ghi chú sản xuất) |

## 8. Chuẩn 11/2026b: chuẩn sản xuất mới và Musical Storytelling

Áp dụng cho tập có `STANDARD = '2026-11b'` (Short từ SHORT-016, video dài từ LONG-002). Nguồn: [`Task.md`](../Task.md) ngày 17/11/2026. Đo bằng [`qa_musical.py`](qa_musical.py) (nhóm "8a–8d Chuẩn mới" của `qa.py`). Mục ghi *(hiệu chỉnh)* đang ở mức tối đa CẢNH BÁO cho tới khi có số liệu của vài tập thật.

**Công cụ** (đều chỉ bật khi tập dùng tới; tập cũ dựng lại khớp từng byte):

| Công cụ | Làm gì |
|---|---|
| [`song.js`](song.js) | Bài hát của tập: giọng (trưởng), các phần (BPM ≥ 108, vòng hợp âm), motif; bản nhạc từng câu theo phách (`tune`) → thời điểm câu và nốt cho nhạc nền (`resolveLines`); phụ đề ≤ 7 từ có từ nhấn, chữ hiện theo lúc nói (`cardsOf`) |
| [`sing.py`](sing.py) | (không dùng từ 19/11/2026, §8.3) Hát bằng giọng TTS của nhân vật (PSOLA của Praat); chỉ để dựng lại bản cũ |
| [`tools/asr_sung.py`](tools/asr_sung.py) | (không dùng từ 19/11/2026) Lời hát còn nghe rõ, cho bản cũ có câu hát |
| [`audio/groove.py`](audio/groove.py) `song=` | Nhạc nền theo bài hát: cảnh có câu theo phách dùng hợp âm và lưới phách của bài (`chords='song'`), nhạc cụ chơi giai điệu điệp khúc dưới câu điệp khúc, `G.motif` đặt giai điệu đặc trưng |
| [`episode.js`](episode.js) | `hookStack(…, 'mid' / 'center' / 'wide')` đặt chữ móc ở giữa phía trên; `subtitleEm` (tự gọi khi tấm có `em`); bộ ghi `CAM`, `HOOK` cho `safezone.mjs` |
| [`tools/soundplan.py`](tools/soundplan.py) | `SOUND-PLAN.md` thêm Music Timeline (có cột Vocal Style), Sing-along Dialogue, SFX Timeline, AI Music Generation Prompts (tiếng Anh), Final Audio Checklist |
| [`template/`](template/), [`TREATMENT-TEMPLATE.md`](TREATMENT-TEMPLATE.md) | Khung của tập mới: `timeline.js`, `tools/lines.mjs`, `build.sh`, `mix.py` mẫu; treatment đủ 10 đầu ra và A–F |

### 8.1 Hình: hook, nhịp đổi hình, giải thích không đứng hình

| Quy tắc | Kiểm |
|---|---|
| **6 nhịp kể chuyện** khai báo trong `BEATS`: Hook → Setup → Discovery → Surprise → Payoff → CTA, đúng thứ tự; hook ≤ 3 s. Video dài: cả video theo 6 nhịp, mỗi chương có mở, khám phá, kết | `qa_musical.py` |
| **Chữ móc to, ở giữa hoặc giữa phía trên**, không sát mép trên / dưới, không che mặt: Short khung chữ trong y 380–1150, tâm y 560–1000 (`hookStack('mid')` cho khoảng 490–910); video dài tâm y 380–620. Trong 3 s đầu mặt nhân vật đứng dưới chữ (y 1000–1350) và không có phụ đề | `qa_musical.py` (khung chữ ở t = 0) |
| **Mỗi 2–4 s một thay đổi đáng chú ý** (góc máy, zoom, lia, cận cảnh, biểu cảm, hành động, thông tin), có mục đích: danh sách `SHOTS` (t, kind, why), khoảng ≤ 4 s (video dài ≤ 5 s), không cắt vụn (> 30 % khoảng < 1,2 s là CẢNH BÁO) | `qa_musical.py` |
| *(hiệu chỉnh)* **Nhịp đổi hình đo được** ≤ 4 s (video dài ≤ 5 s): zoom ≥ 5 % hoặc lia ≥ 45 px trong 0,6 s, cắt cảnh, kính hiện / đổi cỡ / phóng trong kính (`loupe(…, { mag, pan })`), đổi biểu cảm, hành động lớn; ≥ 80 % cú trong `SHOTS` đo thấy | `qa_musical.py` (safezone `--step 0.1` + khung hình) |
| **Đoạn giải thích không đứng hình**: câu ≥ 2,5 s phải có ít nhất một thay đổi hình hoặc chuyển động liên tục. Mục cũ "Hình gần đứng yên kéo dài" (§2) thành CHƯA ĐẠT | `qa_musical.py`, `qa.py` |
| **Độ dài**: bản B 15–25 s, tập A ≤ 48 s (`lines.mjs` in quỹ thời gian và dừng nếu vượt) | `qa_musical.py`, `lines.mjs` |

### 8.2 Chữ, phụ đề, CTA

| Quy tắc | Kiểm |
|---|---|
| **Phụ đề 3–7 từ mỗi cụm** (`cardsOf(…, { max: 7 })`): mỗi tấm thuộc một câu (không gộp lời hai người); 1–2 từ chỉ khi là thán từ (Wow!, Oops!…). Tấm cắt nhỏ giữ ≥ 1,2 s (ngoại lệ của mức 1,8 s ở DIRECTOR.md §7, vì chữ hiện theo từng từ) | `qa_musical.py` (cards.json) |
| **Nhấn từ khoá** bằng màu và cỡ (`em` của câu → `subtitleEm`: 64 px, `C.berry`): ≥ 50 % số tấm, từ khoá của bí mật (`SECRET.kw`) được nhấn ít nhất một lần. Giữ font, màu, kiểu tấm của kênh | `qa_musical.py` |
| **Không lặp chữ thừa**: không hai tấm liền nhau giống nhau (trừ điệp khúc); không phụ đề khi chữ móc đang trên hình (`hide`) | `qa_musical.py` |
| **CTA cụ thể, ngắn, tự nhiên** (`cta: true`): trong 4 s cuối (video dài 10 s), ≤ 2 s (video dài ≤ 3 s), là câu hỏi cho trẻ trả lời to hoặc một việc làm thật ("Listen for…", "Count…", "Watch again: find…"), có từ khoá của bí mật. **Made for Kids: không comment / subscribe / like / share / bell** (CLAUDE.md) | `qa_musical.py` (CHƯA ĐẠT nếu có các từ đó) |
| `TREATMENT.md` đủ các mục của [`TREATMENT-TEMPLATE.md`](TREATMENT-TEMPLATE.md) | `qa_musical.py` |

### 8.3 Bài hát và lời đọc theo phách (19/11/2026: kênh không hát nữa)

Chủ kênh (Task.md 18/11 và 19/11/2026) hai lần đòi giọng Miss Loupe trả lại như SHORT-015. Khi hát, cao độ của cô đã về như SHORT-015 (196 so với 202 Hz) nhưng ngữ điệu bị ép theo nốt (dải 4–5 nửa cung, khi nói ~7,9) và nguyên âm bị kéo dài, nên vẫn không phải giọng cô. Chủ kênh chọn: **không nhân vật nào hát**, bài hát nằm ở nhạc nền, lời đọc vào phách. Thay cho quy tắc "60–80 % số từ được hát" của 17/11/2026.

| Quy tắc | Kiểm |
|---|---|
| **Không ai bị biến thành giọng hát**: mọi câu là giọng TTS gốc của nhân vật (`tts.py`, `voicefx.py` nếu nhân vật có `pitch`), không qua `sing.py`. Trong `timeline.js` viết `tune` thay cho `sing` (cùng `at`, `notes`, `chorus`, `lyr`) | `qa_musical.py` "Không ai bị biến thành giọng hát" (CHƯA ĐẠT nếu còn câu hát) |
| **Lời đọc theo phách**: ≥ 60 % số từ ở câu có `tune`: nốt đầu của bản nhạc rơi đúng phách (lưới móc đơn của phần bài hát), câu bắt đầu sớm hơn `pre` (0,12 s) để nguyên âm đầu vào phách; độ dài là độ dài thật của bản nói (`voice/dur.json` → `voice/dur.js`, `song.js` `resolveLines(…, { durs })`). Phần còn lại nói tự nhiên | `qa_musical.py` "Lời đọc theo phách" |
| **Giọng nhân vật như khi nói ở các tập trước**: Miss Loupe như SHORT-015 (§9.10); các nhân vật khác giữ giọng, tốc độ của `voices.js` | `qa_musical.py` "Giọng Miss Loupe như SHORT-015" |
| **Bài hát ở nhạc nền**: giai điệu điệp khúc do nhạc cụ hát chính của cảnh chơi dưới câu điệp khúc (`groove.py` `_double`, `TUNE_G`) và ở các khoảng trống (`G.theme` với đúng các bậc của điệp khúc); `G.motif` đặt giai điệu đặc trưng | `qa_musical.py`, `out/music.json` (`tunes`, `motifs`) |
| **Điệp khúc nhắc lại để trẻ đọc theo**: ≥ 2 lần (video dài ≥ 3), cùng lời cùng nốt (`tune.chorus`), một lần trong 6 s cuối (video dài 30 s) nhắc lại trước CTA; mỗi lần ≤ 8 từ, ≤ 3,4 s; nhạc cụ chơi giai điệu dưới câu. Lần lặp không tính vào "Tốc độ lời" của §2 | `qa_musical.py` "Điệp khúc nhắc lại, giai điệu ở nhạc nền", `qa.py` |
| **Giai điệu đặc trưng của tập** (`SONG.motif`): không trùng tập khác, dùng ≥ 2 lần (`G.motif`, hoặc là câu mở của điệp khúc mà nhạc chơi) | `qa_musical.py` |
| **Giọng trưởng, ≥ 108 BPM** ở mọi phần của bài (luôn vui tươi); nốt ở phách mạnh của `tune` là nốt của hợp âm; mỗi câu trải ≤ 9 nửa cung. Giai điệu của `tune` là của nhạc cụ, không kiểm `home` của giọng | `song.js` (dừng build) |
| `tune.mode` (`half-sing`, `sing-talk`, `sing`) chỉ còn là màu biểu cảm của câu (hình: điệp khúc → excited, câu móc / khám phá → happy, giải thích → explaining), không phải kiểu hát | `film.js` của tập |

`sing.py`, `asr_sung.py`, `phones.py` vẫn còn trong `_shared/` để dựng lại bản cũ (git), không dùng cho tập mới. Các phép đo câu hát của `qa_musical.py` / `vocal_qc.py` chỉ chạy khi còn câu hát.

### 8.4 Âm thanh

| Quy tắc | Kiểm |
|---|---|
| *(hiệu chỉnh)* **Nhạc lùi dưới giọng**: nhạc ở dải 300–4000 Hz thấp hơn khoảng trống kề bên ≥ 8 dB dưới câu nói (6–14 dB dưới câu hát của bản cũ) | `qa_musical.py` |
| **Nhạc đổi theo từng cảnh và đi theo bài hát**: cảnh có câu theo phách dùng `chords='song'` và BPM của phần bài hát; dừng đột ngột, tăng / giảm tốc theo tình huống (các quy tắc SDP của §4 giữ nguyên) | `groove.py` (dừng build nếu sai), `qa.py` |
| **SFX khớp hành động, không lặp máy móc**: một loại tiếng không đánh dấu ≤ max(3, DUR/7) lần (video dài ≤ 3 lần / phút); chuỗi nhịp có chủ đích (Hop kéo chân theo phách, các tiếng tách) ghi `run: '<id>'` trong events, mỗi chuỗi ≤ 16 cue và ≤ 4 s, các chuỗi ≤ 40 % số cue; ≥ 10 loại tiếng (bản B) / 16 (tập A) / 20 (video dài) | `qa_musical.py` |
| **Bảng âm thanh của Task.md** (A–F): Music Direction viết tay trong `TREATMENT.md`; Music Timeline, Sing-along Dialogue, SFX Timeline, AI Music Generation Prompts sinh tự động vào `SOUND-PLAN.md` (không sửa tay); Final Audio Checklist điền tay | `soundplan.py`, checklist |

### 8.5 Checklist thủ công thêm (điền vào báo cáo giao)

- [ ] Nghe lại cả phim: nhạc sinh động, đổi theo cảnh; lời đọc vào phách; có đoạn dễ nhớ (điệp khúc, motif, giai điệu ở nhạc nền); lời rõ, không bị nhạc lấn; SFX khớp hành động; âm nhạc tạo cảm xúc và giữ chân (Final Audio Checklist của Task.md)
- [ ] Giọng từng nhân vật như ở các tập trước (Miss Loupe như SHORT-015); điệp khúc trẻ đọc / hát theo được ngay lần nghe thứ hai
- [ ] Xem ở cỡ điện thoại: chữ móc to, giữa phía trên, đọc được ngay; mỗi 2–4 s có thay đổi có mục đích, không chuyển cảnh máy móc
- [ ] CTA cụ thể, tự nhiên, không làm gián đoạn câu chuyện; không comment / subscribe (Made for Kids)
- [ ] Không có kiến thức nào bị đổi sai để vần hoặc để vào nhịp (đối chiếu `FACTS.md`)

### 8.6 Bảng hiệu chỉnh (11/2026b)

| Tập | Ngày | Kết quả | Ghi chú |
|---|---|---|---|
| `films/lab-musical` (bản thử từ SHORT-015, không đăng; đã xoá, xem `git show 137d621:films/lab-musical/TREATMENT.md`) | 17/11/2026 | 67 đạt · 4 cảnh báo · 0 chưa đạt | Nhịp đổi hình đo được: khoảng dài nhất 1,3 s; 14/15 cú của `SHOTS` đo thấy. Ngưỡng "cắt vụn" đổi từ < 1,2 s sang < 1 s (hook đúng chuẩn có 3 nhịp trong 3 s). Duck: tập cũ 14–16 dB dưới câu nói (SHORT-006…015), lab 7,9 dB dưới câu nói (câu nói cạnh chỗ khựng) và 11,6 dB dưới câu hát: giữ ngưỡng, còn hiệu chỉnh. Tốc độ lời: lần lặp của điệp khúc không tính là lời mới (53 → 45 từ, 1,88 từ/s). Motif: câu hát mở bằng đúng motif tính là một lần dùng |
| `films/short-016` (tập A thật đầu tiên theo chuẩn này) | 18/11/2026 | 77 đạt · 1 cảnh báo · 0 chưa đạt | Nhịp đổi hình đo được: khoảng dài nhất 3,2 s; 25/25 cú của `SHOTS` đo thấy. Duck 10,8 dB dưới câu nói, 6,6 dB dưới câu hát, cùng lúc nhạc đệm dưới lời chỉ tụt 7,2 dB (`accomp=True` + `song=`: hai ngưỡng thoả được cùng nhau). Phim hát gần như liền nên `G.theme` cần nhịp ngắn (móc đơn) mới tìm được khoảng trống. Whisper nghe sai chữ đầu câu bắt đầu bằng "H" khi hát ("Huddle" → "Cuddle", "Heater" → "Hear their"): sửa bằng `say`, `sing.speed .85`, nốt đầu dài hơn, hoặc đổi lời. Cảnh báo còn lại: trứng phục sinh không phải Rollo / Spindle |
| `films/short-011` (bản B, dựng lại từ bản 14/11) | 19/11/2026 | 91 đạt · 2 cảnh báo · 0 chưa đạt | 22 → 25 s (Miss Loupe .765 như SHORT-015, điệp khúc lần 2). Khung chia đôi có máy riêng: nhịp đổi hình đo được dài nhất 1,9 s, 16/18 cú của `SHOTS`; đẩy lệch trái làm mặt Miss Loupe ở khung phải lọt vào cột nút phải. Nhạc đệm dưới lời 8,0 dB; duck 9,5 dB dưới câu nói, 7,6 dB dưới câu theo phách. Hai cảnh báo là CẦN NGHE: Crumb không chậm được dưới .85 (Kokoro `af_jessica` sinh tiếng "uh" đầu câu, Whisper nghe "But / Or…"), lời rõ 11,1–11,4 dB |
| `films/short-012` (bản B, dựng lại từ bản 14/11) | 19/11/2026 | 91 đạt · 1 cảnh báo · 0 chưa đạt | Giữ 24 s: câu "I can go backwards too!" thành hành động để điệp khúc 2 vào 6 s cuối. Duck dưới câu nói (chỉ hai câu của Albie, khoảng trống kề bên là cú chụp / BONK viết tay) 6,1 → 8,1 dB khi hạ nhạc dưới riêng hai câu (LEVEL .42 / .44), nhạc đệm dưới lời vẫn 7,2 dB. Kính ghi `mag` / `pan`: 17/17 cú đo thấy |
| `films/short-013` (tập A, dựng lại từ bản 14/11) | 19/11/2026 | 91 đạt · 3 cảnh báo · 0 chưa đạt | 44 → 46 s. Lời nằm nhiều trong cảnh êm (−8 dB) nên nhạc đệm dưới lời 8,4 dB; 8,0 dB khi cảnh kính soi đầu gối thành năng lượng thường (cao trào – cảnh êm vẫn +5,1 LU). Chín câu không đổi giữ file giọng cũ (`voice_regen.py --adopt`). Ba cảnh báo là CẦN NGHE (Crumb nói nhanh, từ nhấn của Crumb, lời rõ của câu móc 10,9 dB) |
| `films/short-001` (tập A, dựng lại từ bản pilot 52 s) | 23/11/2026 | 90 đạt · 3 cảnh báo · 0 chưa đạt | 52 → 46 s: bỏ nhạc hiệu 2 s, cảnh bông hoa, "What about crickets?", lời dặn; sổ 8 → 4,1 s; bí mật 1 diễn ra trên chỗ kem bẹp của móc; điệp khúc "Tasting feet and hearing legs!". Nhịp đổi hình đo được dài nhất 1,6 s, 28/29 cú của `SHOTS`. Nhạc đệm dưới lời 10,0 → 7,9 dB khi hạ các cú viết tay trong khoảng trống (marimba "chụp", kèn mô-típ) và đưa nhạc dưới câu theo phách lên 1,0; duck dưới câu nói 8,1 dB. `qa_musical` tính bàn chân The Giant là "mặt" bị chữ móc che → gót đặt cao hơn ở khung 0. Ba cảnh báo: "Butterflies can!" 2 từ, hai CẦN NGHE (phát âm "can" / "on"; lời rõ 10,9–11,5 dB) |
| `films/short-002` (bản B, dựng lại từ bản 22 s) | 23/11/2026 | 92 đạt · 0 cảnh báo · 0 chưa đạt | 22 → 25 s: điệp khúc "Sweet on the feet? Out comes the straw!" ×2 và câu hỏi kết do Miss Loupe nói trên hình (cô vào trang sổ soi kính vào chân Flutter); nhân vật v1 → v2. Phim nói gần liền, mọi khoảng trống là điểm nhấn viết tay, nên `G.theme` chỉ đặt được ở nhịp móc kép trong khoảng 0,9 s. Lời rõ câu móc 10,4 → 12,1 dB (tiếng động dưới câu −4 dB, `speech_guard` 12 dB); nhạc đệm dưới lời giữ 7,6 dB nhờ nhạc dưới câu nói của Albie lùi nông hơn (LEVEL .56); duck 11,3 / 6,3 dB. Base.en nghe "Sweet on the feet" thành "It's sweet…": `say` có phẩy. Kính lia qua ba bàn chân: 18/18 cú đo thấy, nhịp đổi hình dài nhất 1,8 s |
| `films/short-003` (bản B, dựng lại từ bản 24 s) | 23/11/2026 | 92 đạt · 0 cảnh báo · 0 chưa đạt | 24 → 25 s: "Each one is like a tiny drum!" thành điệp khúc "Ears on the legs, like a tiny drum!" ×2; Miss Loupe vào sân sổ hét "NOPE!", soi kính vào chân Chirp cho điệp khúc 2 và hỏi câu kết trên hình; nhân vật v1 → v2; Rê thứ → Fa trưởng. Điệp khúc có phẩy sau "Ears" dài 3,14 s → bỏ phẩy 2,92 s (cả hai Whisper đúng). Chuyển động 1–2,5 s 1,34 → 6,00 (máy đẩy dần, Chirp nảy theo tiếng gáy). Chỗ khựng sau "NOPE!" làm khoảng trống kề câu nói rất êm, nên duck dưới câu nói chỉ 5,1 dB → 9,5 dB (LEVEL .5 dưới câu nói, ban nhạc chặn trước tiếng hét, vibraphone run run to hơn), nhạc đệm dưới lời vẫn 6,6 dB. Chủ đề của tập chỉ đặt được ở khoảng trống sau câu hỏi kết. 17/17 cú của `SHOTS` đo thấy, nhịp đổi hình dài nhất 1,2 s |
| `films/short-004` (tập A, dựng lại từ bản 52 s) | 23/11/2026 | 92 đạt · 2 cảnh báo · 0 chưa đạt | 52 → 48 s: bỏ nhạc hiệu 2 s và câu "Big secrets…"; sổ 10 → 4,2 s, "Can I hold the lens?" — "Not yet, Crumb!" thành lý do của gag cây kem; điệp khúc "Sniff with antennae, follow the trail!". Thế giới các cảnh nâng 100–150 px để chân nhân vật không nằm dưới phụ đề ở `SAFE.subY`. Rig ghi "mặt" cho bàn tay The Giant nên `safezone` báo vùng trên → đổi góc nghiêng. LRA 3,6 → 4,0 LU, cao trào – cảnh êm +2,3 → +3,7 LU khi cảnh êm −10 dB nhạc / −3,5 dB giọng (nhạc dưới L06 nâng riêng 1,4); `speech_guard` 12 dB → lời rõ 11,1 → 12,1 dB. Nhịp đổi hình dài nhất 2,7 s, 29/33 cú. Hai cảnh báo là CẦN NGHE: Crumb nói nhanh (không chậm được dưới .85; pace .95 sinh click), "So" xác suất thấp |
| `films/short-005` (bản B, dựng lại từ bản 24 s) | 23/11/2026 | 92 đạt · 1 cảnh báo · 0 chưa đạt | 24 → 25 s: "Same smell? Same home!" thành điệp khúc ×2 (lần 2: kính trùm hai cái đầu, chạm râu đúng hai chữ "Same"); bỏ "Hello, lens!" (thành hành động); nhân vật v1 → v2, trời hồng → trời xanh. Valse 3/4 trong `SONG` (`meter: 3`), phần cuối 126 BPM kết đúng ở 25 s. Stride dưới lời để lại 0,15 s im hoàn toàn ("Tiếng tụt đột ngột") → phong cầm + câu đáp. Hai ngưỡng ngược chiều (nhạc đệm dưới lời ≤ 8 dB, duck dưới câu theo phách ≥ 6 dB) đạt cùng lúc khi dùng LEVEL theo loại câu: dưới câu theo phách 0,72 / khoảng trống cạnh chúng 1,0, dưới câu nói 1,0 / khoảng trống cạnh chúng 0,72 (7,9 / 7,0 / 14,6 dB). Kính canh vào chỗ hai đầu râu chạm nhau (máy nghiêng) để ×1,65 thấy đầu râu; 15/17 cú của `SHOTS` đo thấy. Cảnh báo còn lại: tốc độ L01 / L02 / L10 (Crumb không chậm được dưới .85), CẦN NGHE |
| `films/short-006` (bản B, dựng lại từ bản 22 s) | 23/11/2026 | 93 đạt · 0 cảnh báo · 0 chưa đạt | 22 → 25 s: "Like milking tiny cows!" thành điệp khúc "Tap, tap! Like milking tiny cows!" ×2 (hai cú gõ râu làm giọt ngọt "POP!" trong chỗ nghỉ sau "tap!"; lần 2 Crumb gõ chú rệp lần nữa sau gag); câu hỏi kết thêm "sweets"; bỏ cảnh rón rén Đô thăng thứ; nhân vật v1 → v2. `cardsOf` hide làm mất phụ đề "My pet does!" (câu hết 3,2 s, chữ móc ẩn tới 2,8 s) → chữ móc rời đi 2,65 s. Duck đo từng câu: chỗ khựng hài 0,34 s ngay trước điệp khúc 2 kéo L09 xuống 1,1 dB → bỏ khựng, điểm nhấn viết tay dời ra sau câu; nhạc đệm dưới lời 8,4 → 7,8 dB khi câu nói lùi .55 và nhạc dưới câu giải thích trong cảnh êm nâng 1,5; duck 11,2 / 6,7 dB. 16/17 cú của `SHOTS` đo thấy, nhịp đổi hình dài nhất 1,6 s |
| `films/short-007` (tập A, dựng lại từ bản 44 s) | 26/11/2026 | 91 đạt · 3 cảnh báo · 0 chưa đạt | 44 → 48 s, không cắt cảnh (Miss Loupe .765, điệp khúc "Cold light, beetle wings, secret code!" ×2: ô sticker sáng theo cụm ở cảnh cả vườn, ba sticker bật lên ở lần 2); nhân vật v1 → v2. "Beetle" ở .765 bị base.en nghe "B-roll" / "be it all" → ba câu .83; Blink (+8 nửa cung) 4,8–6,7 âm tiết/s → `pace` .7–.85. Hạ nhạc dưới câu nói trong `LEVEL` (trước bước cân mức chung) làm nhạc chỗ khác to lên → hạ −3,5 dB sau bước đó (duck 6,7 → 11,3 dB); một đỉnh −0,5 dB của bản uốn L14 hạ cả giọng ~1,7 dB khi chuẩn hoá theo đỉnh → chặn đỉnh từng câu. Nhịp đổi hình đo được dài nhất 1,8 s, 30/31 cú của `SHOTS`; LRA 5,5 LU, cao trào – cảnh êm +6,3 LU. Ba cảnh báo là CẦN NGHE (L08 Blink 5,2 âm tiết/s, từ nhấn L05 +0,4 nửa cung, lời rõ điệp khúc 1 11,9 dB) |
| `films/short-008` (bản B, dựng lại từ bản 22 s) | 26/11/2026 | 93 đạt · 0 cảnh báo · 0 chưa đạt | 22 → 25 s: "Light with almost no heat!" thành điệp khúc "Mix, pop, glow! Almost no heat!" ×2 (lần 1 trong buồng sáng: tia sáng ở "mix", "pop", bừng sáng ở "glow", nhiệt kế ở "heat"; lần 2 ở trại: Miss Loupe lại hơ tay, đuôi nháy ba nhịp, tay vẫn lấp lánh băng); "Watch this!" → "Watch me shine!" (base.en nghe "Watch me glow!" thành "…go"); nhân vật v1 → v2; bỏ năm cảnh hồi hộp / dưới 108 BPM. Mốc từ Whisper lệch 0,1–0,3 s ở "pop", "glow" → mốc hành động đo trên file giọng (`CHW`), giai điệu điệp khúc theo nhịp đọc. Nhạc đệm dưới lời 8,2 → 5,7 dB khi khoảng trống sau điệp khúc 1 (73 % năng lượng khoảng trống) thành năng lượng thường; `LEVEL` bị bước lấp lỗ im bù mất một nửa nên duck dưới câu theo phách chỉnh thẳng bằng độ sâu duck (.46 → .61): duck 8,8 / 6,7 dB. Blink L08 .8, CTA .684 (≤ 4,0 âm tiết/s). 18/19 cú của `SHOTS` đo thấy, nhịp đổi hình dài nhất 1,6 s |
| `films/short-009` (bản B, dựng lại từ bản 24 s) | 26/11/2026 | 93 đạt · 0 cảnh báo · 0 chưa đạt | 24 → 25 s: điệp khúc "Count the wings to find the fly!" ×2 (lần 1 trong kính, kính lia về Fizz vỗ hai cánh; lần 2 thay "Nice try, Fizz!" làm lời kết của gag, số 1, 2 bật trên cánh Fizz; FACTS.md §6 trích "single pair of wings … most true flies"); câu hỏi kết "How many wings on a fly?" (.72, 1,95 s; câu cũ ở .765 dài 2,29 s); Blink đọc chậm .68 / .7 ("Me! I'm a firefly!" ở .7–.75 bị small.en nghe "To me…" → "Me, me!"); nhân vật v1 → v2. Phụ đề câu Blink trễ 0,75 s khi chữ móc che tới 2,65 s → chữ móc rời đi 2,05–2,35 s, câu bắt đầu 2,35 s, nhịp hook kết thúc 2,65 s. Ska ở 4/9 cảnh (> 40 %) → cảnh đếm cánh thành nảy `hop` (ska 34 % thời lượng). Duck dưới câu nói 7,0 → 8,1 dB khi độ sâu duck riêng câu nói .66 → .88, nhạc đệm dưới lời giữ 7,3 dB. 18/18 cú của `SHOTS` đo thấy, nhịp đổi hình dài nhất 1,2 s |
| `films/short-010` (tập A, dựng lại từ bản 44 s) | 26/11/2026 | 93 đạt · 1 cảnh báo · 0 chưa đạt | 44 → 48 s, không cắt cảnh (Miss Loupe .765, điệp khúc "Big eyes, tiny eyes, flying backwards!" ×2: lần 1 lấy chỗ 3 s không lời trong mắt kép phủ khung, nghìn Crumb tí hon nhảy theo ba cụm, `off` vì kính phủ khung; lần 2 ba sticker bật lên trên trời, Zip bay lùi một đoạn); logo 3,0 → 3,5 s; nhân vật v1 → v2. Zip đậu trên đỉnh kính nên chữ móc giữa phía trên cần máy đặt cao 185 px trong 3 s đầu; cuối phim máy nâng lên trong 0,72 s cuối, sau khi tấm phụ đề cuối tắt (trước đó phụ đề che mặt 1,2 s). Phần bài hát của mỗi điệp khúc mở sớm một ô nhịp để cảnh trước điệp khúc cũng theo bài hát; hai điệp khúc cùng 124 BPM (qa so trường độ nốt bằng giây). Cách chuyển `fill` 6/11 → đặt `swell`, `drop`, `riser`. Nhịp đổi hình đo được dài nhất 1,9 s, 25/27 cú của `SHOTS`; LRA 5,7 LU, cao trào – cảnh êm +5,0 LU; nhạc đệm dưới lời 4,8 dB, duck 12,1 / 7,6 dB. Cảnh báo còn lại là CẦN NGHE: tốc độ Crumb L02 / L06 / L10 / L13 (không chậm được dưới .85) và Miss Loupe L01 4,1 âm tiết/s |
| `films/short-017` (bản B, dựng mới) | 05/12/2026 | 90 đạt · 0 cảnh báo · 0 chưa đạt | 25 s, chỉ Miss Loupe nói (.765), điệp khúc "Shiver! Shiver! Bees make heat!" ×2; chữ "shiver" có nguồn (FACTS.md), SHORT-016 thì không. Base.en nghe "Shiver, shiver!" thành "a shiver…" → `say` "Shiver! Shiver! …". Cảnh không theo bài không được chạm 0,12 s mở đầu của câu theo phách → phần sau mở sớm nửa ô bằng C7. Lời gần như liền: LRA 3,1 → 5,0 LU khi cảnh êm −10 dB nhạc / −5 dB giọng, cao trào +4 / +2,5 dB; `speech_guard` 12 (+0,7 riêng câu móc): nhạc đệm dưới lời 7,2 dB, duck 12,4 / 8,4 dB. Giảm năng lượng cảnh dưới lời làm duck dưới câu theo phách tụt còn 3,9 dB → bỏ. Nhịp đổi hình dài nhất 2,5 s, 14/15 cú của `SHOTS` |
| `films/short-018` (bản B, MR từ móc của LONG-001) | 05/12/2026 | 93 đạt · 0 cảnh báo · 0 chưa đạt | 24 s; Kokoro đánh vần "BZZT" (sáu cách viết đã thử): `say` "Buzz! Not a bug!" qua cả hai Whisper, phụ đề giữ `CATCH.bzzt`; từ nhấn "Not" / "bug", vì `vocal_qc.py` tìm từ nhấn trong lời Whisper nghe ("Buzz"). "...Zero arms." (2 từ) → "Now... zero arms!". Bông tuyết vẽ trong mặt kính (`loupe` inside, `mag` / `pan`), mặt kính tối lại cho bông tuyết trắng nổi. 19/19 cú của `SHOTS` đo thấy, nhịp đổi hình dài nhất 1,1 s; LRA 5,0 LU, cao trào – cảnh êm +3,6 LU; lời rõ thấp nhất 13,4 dB |
| `films/short-019` (bản B, dựng mới) | 05/12/2026 | 92 đạt · 0 cảnh báo · 0 chưa đạt | 24 s; Dot (`bf_isabella` +3,5) đọc "Forty-one..." bị nghe "I've already won" / "41-42": mỗi số một dấu chấm than ("Forty-one! Forty-two! And...") thì cả hai Whisper đúng; "One, two..." bị Whisper đếm thêm "3" → "One, two, three..."; Loupe "safe from" → "save from" (thêm "they keep"). `qa.py` "Câu hỏi kết cho trẻ" vẫn đòi dấu "?" trong 5,5 s cuối kể cả khi CTA là việc làm. `G.theme` cần ~1,3 s trống trong một cảnh: giải phóng một khoảng sau điệp khúc 1. Hai mốc máy trùng thời điểm trong `track()` làm trống khung (chia cho 0). Duck dưới CTA / câu đếm của Dot: LEVEL .55 / .3–.42 → 8,7 / 7,1 dB; nhạc đệm dưới lời 6,1 dB; LRA 4,3 LU, cao trào – cảnh êm +3,9 LU |
| `films/short-020` (tập A, Spindle ra mắt) | 08/12/2026 | 94 đạt · 0 cảnh báo · 0 chưa đạt | 46 s; Kokoro đánh vần "BZZT" (B-Z-Z-T, 2,65 s; base.en "BeZT", small.en "B-Z-Z-T"): Albie đọc "Buzz!" (`say` / `asr`), phụ đề giữ câu cửa miệng, nhấn "NOT a bug". AAC 256k của `mux.sh` vọt đỉnh thật +2,1 dBTP ở một chỗ tiếng dán nhọn + ding + ta-da trùng nhau (mix.wav −6,5 dBFS, bản 192k không bị): lệch ta-da 0,14 s, làm mềm tiếng dán. "Nhạc đệm dưới lời" 9,6 → 7,8 dB: năng lượng khoảng trống dồn ở cảnh cao trào (sổ) nên hạ LEVEL ở khoảng trống đó và cho nhạc lùi nông như nhau dưới mọi câu (duck 12,8 / 6,2 dB). Gag 4,4 s không lời → thêm câu của Dot. Spindle (`af_kore` −1) đọc 5,2–5,8 âm tiết/s ở tốc độ chuẩn → `pace` .684; Spindle không có `home` trong `voices.js` nên không có câu theo phách. LRA 5,1 LU, cao trào – cảnh êm +5,0 LU; lời rõ thấp nhất 12,2 dB |

## 9. Vocal & Musical QC (18/11/2026)

Áp dụng cho tập có `STANDARD = '2026-11b'`. Nguồn: [`Task.md`](../Task.md) ngày 18/11/2026. Mục tiêu: giọng hát thiếu nhi tự nhiên, phát âm tiếng Anh chuẩn, giai điệu vui, đồng bộ với hoạt hình; **không coi một câu là đạt chỉ vì nhạc nghe vui**.

**Công cụ:**

| Công cụ | Làm gì |
|---|---|
| [`tools/voice_regen.py`](tools/voice_regen.py) | Chỉ câu đổi khoá (lời TTS, giọng, tốc độ, pitch, bản nhạc hát) đi lại chuỗi giọng (tts → voicefx → Whisper base + small → `sing.py` → `asr_sung.py`) trong `voice/_regen/`; đạt hết mới gộp. Câu không đổi giữ nguyên file và số đo (Task.md §6: lỗi câu nào tạo lại câu đó). `--force L04` ép một câu; `--adopt` nhận bộ giọng đang có làm mốc |
| [`tools/wordtimes.py`](tools/wordtimes.py) | Mốc từng từ thật của câu nói → `voice/words.js`; `timeline.js` đưa vào `cardsOf(…, { times })`: phụ đề câu nói chạy chữ đúng lúc nói (câu hát vốn theo nốt). `build.sh` chạy lại `lines.mjs` sau bước này |
| [`tools/vocal_qc.py`](tools/vocal_qc.py) | Sau `mix.py`: nghe lại từng câu bằng hai Whisper và đo trên file giọng cuối + stem cuối; ghi `VOCAL-QC.md` trong thư mục tập (A bảng lỗi · B lời trước / sau sửa · C hướng dẫn phát âm · D prompt tạo giọng hát · E prompt tạo nhạc · F hướng dẫn trộn · G checklist) và `out/vocal-qc.json` |
| [`qa_vocal.py`](qa_vocal.py) | Nhóm "9 Vocal QC" của `qa.py`: mỗi tiêu chuẩn của Task.md §10 một dòng |
| [`voices.js`](voices.js) `PROFILE` | Hồ sơ giọng tiếng Anh của từng nhân vật (cho prompt mục D); nhân vật mới thêm một dòng khi chọn giọng |
| [`voicefx.py`](voicefx.py), `mix.py` | Chặn đỉnh sau khi nâng giọng (hết quá tải ở giọng trẻ em); `mix.py` cân độ to từng câu về trung vị của chính nhân vật (± 6 dB) |

### 9.1 Hai mức của một phát hiện

Task.md: "không tự ý kết luận lỗi nếu chưa nghe hoặc kiểm tra được đoạn âm thanh". `vocal_qc.py` chia rõ:
- **LỖI** (đã xác nhận bằng số đo) → `qa.py` **CHƯA ĐẠT**: sửa và tạo lại đúng câu đó.
- **CẦN NGHE** (mới là dấu hiệu) → `qa.py` **CẢNH BÁO**: nghe đúng đoạn đó; sửa nếu đúng là lỗi, không thì ghi kết luận vào báo cáo giao.

| Nhóm lỗi (Task.md §2) | LỖI khi | CẦN NGHE khi |
|---|---|---|
| A Pronunciation | cả hai Whisper (small.en, base.en) nghe sai / mất / thừa cùng một từ; từ khoá (`em`) không nghe ra ở cả hai; câu hát mất chữ (`sing.py` không đặt được âm tiết nào của một từ, §9.7) | một Whisper nghe sai; xác suất từ < 0,5 ở cả hai; âm cuối (bugs, legs, wings…) yếu hơn bản nói gốc > 9 dB |
| B Singing | nốt hát / nửa hát mà < 30 % khung có thanh nằm trong dung sai (50 cent; sing-talk 70) và lệch > 1,5 lần dung sai, nguyên âm vang ≥ 120 ms | nốt lướt ngắn lệch; nguyên âm bị kéo ≥ 2,6× (trừ điệp khúc); > 60 % nốt dài có cao độ phẳng tuyệt đối (dễ thành "robot"); dao động cao độ > 110 cent trên nốt dài; độ trong (HNR) kém bản nói > 4 dB |
| C Rhythm | cả hai Whisper nghe hai từ dính thành một | > 3,2 âm tiết / s (hát, theo bản nhạc, trừ điệp khúc), > 4,0 (nói, trên đoạn có tiếng; §9.7); nốt < 110 ms; không ngắt ở dấu câu giữa câu |
| D Voice Consistency | quá tải (clipping), click ở chỗ nối âm tiết | cao độ trung vị lệch > 3,5 nửa cung, độ to lệch > 4 dB so với các câu cùng kiểu của cùng nhân vật |
| E Synchronization | phụ đề khác lời; khẩu hình thiếu khung; lời hơn nhạc + tiếng động < 10 dB (300–4000 Hz) | chữ phụ đề hiện lệch tiếng > 0,3 s; lời hơn nền 10–12 dB |

### 9.2 Viết lại lời và kiểm soát phát âm (Task.md §3–4)

- Câu ngắn, mỗi câu một ý, từ cho trẻ em, vần tự nhiên; không đổi nghĩa khoa học để dễ hát; tên loài và từ khoa học giữ đúng chữ (hướng dẫn phát âm IPA ở mục C của `VOCAL-QC.md`).
- Câu đã sửa lời ghi `was: '<lời cũ>'` và `why: '<lý do>'` trong `timeline.js` (bảng B). Kiểu hát mặc định theo nhịp kể chuyện (Task.md §5: móc → Energetic, playful · khám phá → Curious, melodic · giải thích → Clear rhythmic sing-talk · bất ngờ → Expressive, short musical reaction · hài → Funny voice, comedic timing · kết → Catchy, cheerful); khác thì ghi `style`.
- Khi Whisper nghe sai một từ, sửa theo thứ tự (số liệu SHORT-016): (1) đổi dấu câu cho TTS bằng `say` ("Huddle!" thay "Huddle,"); (2) `sing.speed` chậm hơn; (3) âm tiết đầu dài hơn, thêm nghỉ ¼ phách giữa hai từ dính nhau; (4) đổi lời, giữ nội dung (thuật ngữ khó hát chuyển thành chữ trên hình).
- Từ có phụ âm cuối (bugs, legs, wings, flies, pegs): nốt đủ ≥ ½ phách hoặc có nghỉ sau từ để âm cuối kịp vang.

### 9.3 Chia nhỏ và tạo lại (Task.md §6)

Mỗi câu một file giọng (`voice/<id>.wav`, 1–4 s), cùng một hồ sơ giọng. Câu lỗi: sửa `timeline.js` (hoặc `--force <id>`) rồi chạy `build.sh`: chỉ câu đó được tạo lại. Không tạo lại cả bài để "thử vận may".

### 9.4 Trộn (Task.md §7, mục F)

Giọng là lớp chính: lời hơn nhạc + tiếng động ≥ 10 dB mỗi câu; nhạc lùi dưới lời (§4, §8.4); độ to từng câu đã cân (± 6 dB về trung vị nhân vật); tiếng động rơi giữa câu được liệt kê ở mục F để soát. Nhạc theo §4 và §8 (ukulele, xylophone, marimba, pizzicato, piano, vỗ tay, bộ gõ nhẹ; không một giai điệu lặp suốt phim).

### 9.5 Checklist thủ công thêm (mục G của `VOCAL-QC.md`, điền vào báo cáo giao)

- [ ] Nghe mọi dòng CẦN NGHE và ghi kết luận (lỗi thật → tạo lại câu đó; không phải lỗi → lý do)
- [ ] Giai điệu tự nhiên, hợp cảm xúc từng cảnh; giọng không robot, không chuột chip; vibrato vừa phải; không dấu autotune
- [ ] Giọng hát nghe như chính nhân vật, cùng âm sắc giữa các đoạn; lời hát khớp hành động và khẩu hình
- [ ] Phụ đề khớp 100 % với lời nghe được

### 9.6 Bảng hiệu chỉnh

| Tập | Ngày | Kết quả | Ghi chú |
|---|---|---|---|
| `films/short-016` (lượt 6, không hát, giọng Miss Loupe như SHORT-015) | 19/11/2026 | 0 LỖI · 3 CẦN NGHE; `qa.py` 92 đạt · 2 cảnh báo · 0 chưa đạt | Miss Loupe 203 Hz, dải ngữ điệu 7,9 nửa cung (SHORT-015 202 Hz, 7,9). Lời nói ngắn hơn ô của bài: nhạc dâng sớm, nhạc đệm dưới lời 10,3 dB → mốc `LEVEL` theo hết đoạn nhạc của câu, nhạc ≈ 0,8 và lùi nông hơn dưới câu theo phách, `qa.py` không tính nhạc hiệu logo là khoảng trống → 7,1 dB. Cùng một nút chỉnh, "duck ≥ 8 dB dưới câu nói" và "nhạc đệm ≤ 8 dB" không cùng đạt khi mọi câu là câu nói (mid .2: 8,4 / 8,3) → câu theo phách dùng ngưỡng 6–14 dB như câu hát cũ |
| `films/short-016` (lượt 5, hát liền hơi) | 19/11/2026 | 0 LỖI · 7 CẦN NGHE (trước 12); `qa.py` 91 đạt · 4 cảnh báo · 0 chưa đạt | Câu hát im giữa các chữ 10–31 % → 0 % (L03 còn dấu nghỉ có chủ ý, L04 0,10 s sau "Wow!"); 10/10 câu hát small.en WER 0, base.en đúng 8/10 (điệp khúc "Huddle" → "I'll", như bản trước). Ba chỗ nhịp chấm dôi cho từ phụ nguyên âm ngắn (L03, L07, L09). Hát liền làm nhạc lùi suốt câu (8,5 dB > 8): dưới câu hát dải lời lùi .66 → .45, L01 +1 dB → 7,9 dB |
| `films/short-016` (lượt 3, giọng chậm lại) | 18/11/2026 | 0 LỖI; `qa.py` 89 đạt · 6 cảnh báo · 0 chưa đạt | Câu hát 3,0–3,5 → 2,7–2,8 âm tiết/s (nốt dài hơn, phim vẫn 48 s); câu nói Dot 4,2 / 3,9 → 3,4 / 2,9; CTA 4,2 → 3,9 (1,91 s). Lỗi cũ lộ ra khi đo kỹ: chữ "it" mất hẳn khi hát L01 (Whisper vẫn đoán ra) → phép đo "mất chữ khi hát"; im giữa từ khi ngân âm tiết đầu từ → phép đo "đứt giữa từ"; Dot đếm nhanh hơn hình (0,22 s / số, hình 0,5 s / số) → hình đi theo mốc giọng |
| `films/short-016` | 18/11/2026 | 0 LỖI · 14 CẦN NGHE (6/16 câu); `qa.py` 82 đạt · 6 cảnh báo · 0 chưa đạt | Lượt đầu báo 4 "lỗi", 3 trong đó do chính thước đo (câu không phụ đề có chủ đích khi chữ móc trên hình; dò cao độ nhảy quãng tám; đo lời / nền khác `qa.py`) → đã sửa công cụ: nốt chỉ là LỖI khi < 30 % khung trong dung sai và nguyên âm ≥ 120 ms. Lỗi thật đã sửa: giọng Dot quá tải 4 mẫu (`voicefx.py` chặn đỉnh); phụ đề câu nói lệch tiếng tới 0,55 s (`wordtimes.py`); hai "Nope!" to hơn các câu khác 4–5,6 dB (cân độ to từng câu); thiếu ngắt sau "Wow!"; CTA 5,0 âm tiết / s (chậm 15 %). Còn CẦN NGHE: base.en nghe "Huddle" ở điệp khúc chưa chắc (small.en đúng; TTS 0,8 thì chính bản nói bị nghe "Suddle", nên giữ 0,85), ba nốt lướt ngắn lệch (L07, L09, L11), cao độ trôi 263 cent trên nốt dài L07, L12 phụ đề lệch 0,33 s giữa hai mô hình |

### 9.7 Tốc độ và độ liền hơi của giọng (18/11/2026, lượt 3)

Chủ kênh nghe SHORT-016: "giọng đang nhanh", cần "chậm lại, hài hòa hơn". Ngưỡng cũ (4,8 / 5,5 âm tiết/s) để lọt. Từ nay:

| Đo | Mục tiêu | CẦN NGHE khi | Cách sửa |
|---|---|---|---|
| Câu nói: âm tiết / giây trên đoạn có tiếng (bỏ khoảng lặng TTS ở hai đầu) | ≤ 3,5 | > 4,0 | `pace` riêng cho câu (Dot: giọng có `pitch` +3,5 nửa cung, `voicefx.py` nâng giọng bằng đổi mẫu nên nói nhanh hơn `speed` ~22 %: thường cần `pace` .8); dời câu sau; bớt chữ. CTA ≤ 2 s vẫn là giới hạn trên |
| Câu hát: âm tiết / giây theo bản nhạc | ≤ 3,0 | > 3,2 (trừ điệp khúc) | từ nhấn và nốt cuối 1–1,5 phách, từ phụ ½ phách; dùng chỗ trống trước câu sau; không hạ BPM dưới 108 |
| Đếm (one, two, three…) | mỗi số ≥ 0,35 s | | `say` với "…" giữa các số; hình bật số theo mốc từ thật (`voice/words.js`) |

**Liền hơi (hài hoà với nhạc):** `sing: { …, fill, glide, hi }` ghi đè kiểu hát cho từng câu (`sing.py`). Mặc định của kiểu hát làm âm tiết ngắn, rời nhau ("nhát gừng"): half-sing `fill` .7, sing-talk `fill` .6 và kéo nguyên âm tối đa 1,6×. SHORT-016 dùng half-sing `fill .85, glide .08`; sing-talk `fill .75, glide .05, hi 2, speed .85`. (19/11/2026: chưa đủ, câu hát vẫn im 18–31 %. Thay bằng hát liền hơi §9.9; `fill` giờ chỉ áp cho âm tiết cuối cụm, `hi` cho âm tiết cuối cụm và cách cũ.)

**Chỉ ngân dài âm tiết cuối từ có nguyên âm dài** (go, fly, way, -ding, -co, leaves). `sing.py` kéo nguyên âm tới trần (half-sing 2,2×). Ở âm tiết đầu hoặc giữa từ, nguyên âm dò được thường ngắn (18–30 ms ở "hi-", "la-", "un-"), nên nốt dài để lại im tuyệt đối giữa từ: "hi……ding" 0,45 s, "la……dybugs" 0,32 s. `vocal_qc.py` báo CẦN NGHE "đứt giữa từ" khi khoảng im trong một từ > 0,15 s.

**Mất chữ khi hát:** từ một âm tiết đọc nhanh trong bản nói ("when it snows": "it" 80 ms) có thể bị `sing.py` bỏ hẳn. Whisper vẫn tự đoán ra chữ đó, nên chỉ `vocal_qc.py` bắt được: từ không còn âm tiết nào trong bản hát → LỖI. Sửa bằng `say` có dấu phẩy trước cụm từ ("Where do bugs go, when it snows?").

Đã thử và bỏ hai cách: kéo nguyên âm tới 3× (độ khớp nốt L07 tụt 0,91 → 0,78, L03 0,98 → 0,78) và dò "phần có thanh" rộng hơn. Cả hai gần như không lấp được các khoảng im.

**Không làm chậm TTS nguồn của câu nửa hát:** nguồn chậm thì phụ âm dài ra rồi bị nén lại khi vào nốt. Ở `sing.speed .85`, Whisper nghe "monarchs fly" thành "men lie", "Who is" thành "Who was". Câu nửa hát chậm lại bằng nốt dài hơn, không bằng TTS chậm.

**Câu nói chậm hơn:** khi câu nói chậm lại mà uốn ngữ điệu làm Whisper nghe sai (L05: "Do all" thành "Dual"), giảm độ uốn riêng câu đó bằng `emo_k` (L05: .5 → .3), không bỏ `emo`.

### 9.8 Giọng hát giữ đúng giọng nói của nhân vật (18/11/2026, lượt 4; thay bằng §9.10 ngày 19/11/2026: không hát nữa)

Chủ kênh nghe SHORT-016: giọng Miss Loupe khác SHORT-015, cần trả lại như cũ nhưng vẫn hát. Từ nay:
- **Nốt ngân (dài, cuối câu) nằm quanh cao độ nói của nhân vật.**
  - Miss Loupe: Sol / La giọng Đô, ~196–220 Hz; giọng nói của cô ở SHORT-015 là 187–213 Hz, trung vị 202 Hz.
  - Nốt cao (Đô, Si) chỉ đặt vào âm tiết ngắn. Nốt treo ở Đô / Si cao làm giọng cao hơn giọng nói 1–2,5 nửa cung, nghe như người khác.
  - Đo: cao độ trung vị từng câu hát cách trung vị giọng nói của chính nhân vật (các tập trước) ≤ 1 nửa cung.
- **Câu nói của nhân vật chính giữ ngữ điệu TTS gốc khi cần giữ giọng quen:** `emote: false` trên câu (vẫn giữ `emo` cho độ to trong `mix.py`).
  - Tắt `emote` thì `voice_regen.py` trả bản nói gốc (`voice/plain`).
- **Xử lý giọng theo nhân vật, không áp chung.**
  - Lọc 8,5 kHz chỉ cho giọng có `pitch` (Dot: tiếng rít khi nâng giọng).
  - Vang phòng không áp cho Miss Loupe.
- **Không tăng `alpha` để giọng hát "giống giọng nói":** dải cao độ gần như không đổi mà độ khớp nốt tụt (0,89 → 0,70).

### 9.9 Hát liền hơi, không ngập ngừng (19/11/2026, lượt 5; cùng ngày kênh bỏ hát, §8.3 và §9.10: chỉ còn cho bản cũ)

Chủ kênh nghe SHORT-016: "giọng nói của nhân vật bị ngập ngừng, không trơn tru". Đo trên `voice/<id>.wav` (khung 5 ms dưới đỉnh câu 35 dB): câu hát im 18–31 % thời gian ở giữa các chữ (L09 31 %, L11 25 %, L03 19 %, L07 18 %), bản nói gốc gần như liền. Nguyên nhân có hai:
- `sing.py` cắt từng âm tiết rồi đặt vào phách, nguyên âm chỉ được kéo tới trần `hi`, phần còn lại của nốt là im. `fill` và `hi` của §9.7 không lấp được.
- Mốc từ của Whisper lệch 50–150 ms ("fly" chỉ còn 60 ms, "Who" 18 ms nguyên âm), nên âm tiết bị cắt sai và nguyên âm dò được rất ngắn.

Từ nay (mặc định của `sing.py`, `VERSION` 2):
- **Cả câu kéo giãn liền một mạch** (một DurationTier). Nguyên âm của mỗi âm tiết vào đúng phách, phụ âm giữ độ dài, khoảng lặng giữa hai chữ còn 30 %, chỗ ngậm của phụ âm tắc còn 50 %, nguyên âm (và l, n, m, ng, r cuối âm tiết) ngân lấp phần còn lại.
- **Chỉ ngắt ở dấu nghỉ của bản nhạc (`r:`) và cuối câu.** Muốn có chỗ thở thì đặt `r:` vào bản nhạc, không trông vào dấu câu.
- **Ô quá chật thì nén theo thứ tự người hát làm:** khoảng lặng trước, rồi nguyên âm (tới 45 %), phụ âm sau cùng (tới 60 %). Nén đều thì "Huddle! Fly" (nốt "dle" ¼ phách) mất /f/, Whisper nghe "Ha, don't lie".
- **Âm tiết luyến nhiều nốt** ngân sang nốt cuối ≥ 150 ms ("No-o-pe!" mới rơi được xuống Đô).
- **Mốc âm tiết lấy từ Kokoro** (`_shared/tools/phones.py`, bước mới của `voice_regen.py`; cần gói `onnx`). Kokoro dự đoán độ dài từng âm vị nhưng tiếng thật đi sớm hơn 30–85 ms, nên mỗi nguyên âm được dời về chỗ có thanh và to. So với hát liền hơi trên mốc Whisper, độ khớp nốt tăng (L07 0,80 → 0,99, L08 0,86 → 0,97, L01 0,88 → 0,95) và hết các khoảng im do nguyên âm "đã tắt tiếng" bị kéo.
- **Hạt giống cho PSOLA.** Praat kéo giãn có phần ngẫu nhiên, hai lần dựng cùng đầu vào chỉ tương quan 0,96–0,99, và Whisper lúc đạt lúc không. `sing.py` đặt hạt giống theo bản nhạc của câu. `sing.seed` chọn "bản thu" khác cho riêng câu đó.
- **Nốt ¼ phách cho từ phụ có nguyên âm rất ngắn.** Kokoro đọc "of" chỉ 25 ms nguyên âm; ở ½ phách phải kéo 7,5× và Whisper nghe "ball of" thành "bottle of". Viết chấm dôi `5:.75 4:.25` ("BALL-of").
- `legato: false` trong `sing` của câu: cách cắt âm tiết cũ (chỉ để dựng lại đúng như trước).

`vocal_qc.py` đo thêm: **"hát ngắt quãng trong cụm"** = LỖI khi im > 100 ms giữa hai âm tiết liền nhau mà bản nhạc không có dấu nghỉ (sau dấu câu: > 180 ms là CẦN NGHE). Mục "nguyên âm bị kéo" với bản legato chỉ báo khi một nguyên âm ngắn bị kéo ≥ 6× (nghe xem có rè không), vì ngân lấp ô nhịp là chủ ý.

### 9.10 Giọng Miss Loupe luôn như SHORT-015 (19/11/2026, lượt 6, quy tắc cho mọi Short và video sau)

Chủ kênh (Task.md 18/11 và 19/11/2026): "đưa lại giọng của kính lúp về giống SHORT-015, sửa lại quy tắc cho các short sau và video sau". §9.8 (nốt ngân ở cao độ nói) và §9.9 (hát liền hơi) không đủ: hát làm ngữ điệu bám nốt và kéo nguyên âm, nên không còn là giọng cô. Từ nay (`voices.js` `loupe: { voice: 'af_heart', speed: .9, pace: .85, emote: false }`):

| Đo trên file giọng cuối (`voice/<id>.wav`) | SHORT-015 (chuẩn) | SHORT-016 khi hát (18/11) | Quy tắc |
|---|---|---|---|
| Giọng TTS | `af_heart` | `af_heart` + `sing.py` | `af_heart`, không qua `sing.py` |
| Tốc độ | lời dẫn .765, câu cửa miệng .9 | .765–.9 rồi kéo theo nốt | lời dẫn .765 (`pace .85` của nhân vật, thay `PACE` của tập), câu cửa miệng .9; câu dày chữ hoặc CTA quá 4,0 âm tiết/s chậm hơn bằng `pace` riêng (tốc độ ≥ .66: SHORT-016 L09 .684, L16 .702) |
| Cao độ trung vị | 202 Hz (187–214) | 196–197 Hz | ± 1 nửa cung của 202 Hz |
| Dải ngữ điệu (p10–p90) | 7,9 nửa cung | 4,1–4,8 (hát), 7,5 (hát-nói) | ≥ 5,9 nửa cung (ngữ điệu TTS gốc) |
| Uốn ngữ điệu (`emote.py`) | không | không (câu nói) | không bao giờ (`emote: false`) |
| Vang phòng / lọc 8,5 kHz | không | không | không |

`qa_musical.py` "Giọng Miss Loupe như SHORT-015": CHƯA ĐẠT nếu câu của cô có hát, uốn ngữ điệu, giọng khác `af_heart` hoặc tốc độ ngoài .66–.91; CẢNH BÁO nếu số đo lệch bảng trên. `vocal_qc.py` không đòi "từ nhấn cao hơn cả câu" với nhân vật `emote: false`. Nhân vật khác giữ giọng của `voices.js`; không ai hát (§8.3).

## 10. Thiết kế âm thanh theo cảnh, 4 lớp (18/11/2026)

Mỗi cảnh có đủ 4 lớp, thiết kế cùng nhau theo cảm xúc và diễn biến của cảnh (Task.md mục 5):

| Lớp | Làm gì | Công cụ / khai báo | Kiểm |
|---|---|---|---|
| 1 · Voice | Lời có cảm xúc và nhấn nhá: mỗi câu một `emo` (happy · surprised · curious · excited · startled "giật mình vui" · calm · proud · playful); câu nói được uốn ngữ điệu theo `emo` (dải cao độ, đẩy từ đầu khi ngạc nhiên / giật mình, đuôi đi lên khi tò mò, đỉnh cao độ + dài thêm + to thêm ở từ nhấn `em`), giữ chất giọng (PSOLA giữ formant) và tổng độ dài câu; câu hát nhấn từ khoá +1,5 dB; độ to theo cảm xúc (giải thích −2,5 dB … hào hứng +1,5 dB, điệp khúc +1,5 dB); nén giọng nhẹ (2,5:1) để giữ chênh lệch | `emo` trong `timeline.js` · [`emote.py`](emote.py) (bước 2 của `voice_regen.py`, có Whisper kiểm lại) · `EMO_RANGE` trong `voices.js` (Albie, Rollo dải hẹp) · `EMO_DB` trong `mix.py` | `vocal_qc.py`: dải cao độ câu nói ≥ 4 nửa cung, từ nhấn cao hơn cả câu ≥ 0,5 nửa cung, Whisper vẫn nghe đúng |
| 2 · Music | Nhạc đổi theo cảnh (§4, §8) và **mức năng lượng của cảnh**: `calm` −6 dB · `normal` −2,5 · `high` 0 · `peak` +2 cho nhạc và nền (tiếng động một nửa), áp **sau** bước lấp lỗ im; cao trào có riser, chũm chọe, kèn chặn, timpani; điệp khúc có vỗ tay; tình huống bất ngờ có stinger | `SCENES` + `energy_gain` trong `mix.py` → `out/scenes.json` | `qa.py`: LRA 4–9 LU; cao trào to hơn cảnh êm ≥ 3 LU (độ to ngắn hạn 3 s) |
| 3 · SFX | Mỗi hành động một tiếng đúng lúc: di chuyển (bước chân, `snowstep` trên tuyết, nhảy, đáp), bay (vo ve `flybuzz`, gió `gust`, vỗ cánh), xuất hiện / biến mất (pop, `textpop` cho chữ to, sticker), va chạm, bất ngờ (bonk, stinger), chuyển cảnh (whoosh, lật trang, gập trang); chuỗi nhịp có chủ đích ghi `run` | `EV` trong `timeline.js`, bảng `SFX` trong `mix.py`, `toon.py` | [`tools/av_sync.py`](tools/av_sync.py): ≥ 85 % điểm chuyển động mạnh (đo trên video) có tiếng trong ± 0,2 s; không tiếng nào lệch > 0,15 s |
| 4 · Ambient | Nền đúng bối cảnh, có ở mọi cảnh có chuyển động: vườn tuyết (gió lạnh có cơn, gió rít khẽ, chim mùa đông xa, tuyết lách tách), trong tổ ong (rì rầm ấm), trang sổ / bản đồ (phòng yên tĩnh, giấy), đống lá (xào xạc), bãi cỏ, vườn đêm, mép ao; chuyển cảnh crossfade 0,3 s; nhường giọng (`duck .7/.5`); chi tiết điểm xuyết né lời | [`audio/ambience.py`](audio/ambience.py) `beds(DUR, scenes)`; stem `out/stem_amb.wav` | `qa.py`: nền có ở ≥ 95 % số giây; mỗi cảnh có lớp nền |

**Cân bằng và chất lượng (Task.md 2.5):** giọng luôn nổi (lời hơn nhạc + tiếng động ≥ 10 dB, §4); độ to từng câu cân về trung vị của nhân vật rồi mới cộng độ to theo cảm xúc; không quá tải (voicefx chặn đỉnh), không tụt tiếng đột ngột; **khoảng nghỉ giữa các câu** ≥ 0,2 s giữa hai người nói, ≥ 0,12 s giữa hai câu của cùng một người (`qa.py`).

**Bảng 4 lớp theo cảnh** sinh tự động vào `SOUND-PLAN.md` (mục "Thiết kế âm thanh theo cảnh (4 lớp)") từ `out/scenes.json`, cùng mục "Đồng bộ hình – tiếng" từ `out/av-sync.json`.

**Checklist thủ công thêm:**
- [ ] Mỗi nhân vật nói đúng cảm xúc của tình huống (vui, ngạc nhiên, tò mò, giật mình vui, hào hứng); không câu nào đều đều; từ khoá được nhấn
- [ ] Cảnh êm và cảnh cao trào nghe khác nhau rõ; cao trào có điểm nhấn
- [ ] Mỗi hành động có tiếng đúng lúc (bước, bay, xuất hiện, va chạm, chuyển cảnh); không tiếng nào đến sớm / muộn
- [ ] Nền đúng bối cảnh, không cảnh nào "câm" giữa các câu

**Bảng hiệu chỉnh:**

| Tập | Ngày | Kết quả | Ghi chú |
|---|---|---|---|
| `films/short-016` | 18/11/2026 | `qa.py` 89 đạt · 5 cảnh báo · 0 chưa đạt; nhóm 10 đạt cả 5 mục | LRA 2,7 → 6,9 LU; cao trào – cảnh êm +1,8 → +4,4 LU; điểm chuyển động mạnh có tiếng 97 → 100 %; nền 100 % số giây; lời rõ thấp nhất 11,6 → 12,1 dB. Bài học: (1) bước "lấp lỗ im" của nhạc san phẳng mọi chênh lệch, nên năng lượng cảnh phải áp sau nó; (2) chỉ tăng nhạc ở cao trào thì lời sát ngưỡng bị che: cho cả giọng đi theo cảnh, nhẹ hơn nhạc (VDB), chênh giữa các cảnh tăng mà lời / nhạc trong cảnh giữ nguyên; (3) tiếng vo ve dải giữa che câu giải thích: đưa lên dải cao (> 1,8 kHz); (4) `vocal_qc.py` phải trừ chênh lệch cố ý theo cảm xúc và theo cảnh khi so độ to các câu |
| `films/short-017` | 05/12/2026 | `qa.py` 90 đạt · 0 cảnh báo · 0 chưa đạt; nhóm 10 đạt cả 5 mục | LRA 3,1 → 5,0 LU; cao trào – cảnh êm +2,9 → +4,6 LU. Phim một người nói gần liền: giọng phải theo cảnh mạnh hơn (cảnh êm −5 dB giọng) mới đủ LRA, trong khi nhạc đệm dưới lời vẫn ≤ 8 dB |

## Hiệu chỉnh các mục đo mới (11/2026)

Ngưỡng các mục mới của `qa.py` được chọn sao cho trên 5 Short đầu, các mục này bắt đúng những gì [bản phân tích](../PHAN-TICH-SHORTS/README.md) đã thấy bằng mắt.

| Mục | 001 | 002 | 003 | 004 | 005 |
|---|---|---|---|---|---|
| Chuyển động 1–2,5 s (≥ 2,0) | 5,11 | 2,99 | **1,30** | 2,64 | **1,18** |
| Đoạn không lời > 4 s | **33,3–42,0** | — | — | **21,6–30,3; 32,0–38,0** | — |
| Hình gần đứng yên > 3 s | **41,8–47,8** (sổ) | **4,2–7,9** (kính) | **5,8–9,0** (kính); **16,4–22,8** (kết) | **29,0–35,0; 36,5–46,0** (sổ); **46,6–50,2** | **1,5–11,0** (móc nhẹ và kính) |
| Câu cửa miệng (≥ 2,0) | **0,27** | **0,57** | **1,21** | **0,29** | **0,63** |
| Cảnh sổ tập A (≤ 4,5 s) | **8,0 s** | — | — | **10,0 s** | — |
| Người nói vắng | **6 câu dẫn** của Loupe | **20,4 s** | **17,7; 19,3; 20,7 s** | **6,5 s** | — |
| Vùng giao diện | chữ móc trở lại ở thanh trên; phụ đề riêng, không đo được | phụ đề 19 s; chữ móc 1,2–2,8 s | phụ đề 20 s | phụ đề 28,5 s; **mặt Loupe 20,0–27,5 s** | phụ đề 21,5 s; **mặt Loupe 4,0–5,8 s** |
| Phụ đề che mặt | không đo được | — | — | **Loupe 9,5–10,0; 20,5–22,5 s** | — |

Không báo nhầm ở những đoạn bản phân tích đánh giá tốt:
- móc của 002;
- đoạn kính trượt dọc đường mùi của 004 (22–27 s);
- gag của 005.

LONG-001 không có mục mới nào bị CẢNH BÁO. Hai mục "hình gần đứng yên" và "câu cửa miệng" chưa hiệu chỉnh cho video dài nên chỉ đo ở Short.

**Giới hạn:**
- Đo chuyển động bằng độ khác trung bình giữa hai khung, nên một chuyển động nhỏ lặp lại vẫn tính là "có chuyển động". Ví dụ, kính đứng ở 9–13 s của SHORT-001 lọt qua vì có nhịp nháy ngắn; hạ ngưỡng để bắt nó thì sẽ báo nhầm ở chỗ khác. Vì vậy vẫn phải soi khung tĩnh.
- Vùng giao diện là ước lượng, khác theo máy và phiên bản ứng dụng YouTube.
- "Người nói có trên hình" chỉ nhận ra mặt nhân vật vẽ bằng rig dùng chung (`drawChar`).
- Sau khi đăng, đối chiếu với biểu đồ giữ chân thật rồi chỉnh ngưỡng ([kế hoạch nâng cấp, mục 9](../PHAN-TICH-SHORTS/KE-HOACH-NANG-CAP.md#9-đo-sau-khi-đăng)).

### Hiệu chỉnh nhóm "Sound Design Plan" (11/2026)

Trước lượt này (nhạc dựng bằng lớp nhịp cũ), cả 7 Short đều chạy 120 BPM suốt phim, nên mục "BPM đổi theo nội dung" không đạt ở mọi tập, và một nhạc cụ hát chính thường giữ 3–5 cảnh (sáo ở SHORT-007: 5/12 cảnh; glockenspiel ở SHORT-004: 9/16). Hai mục tiếng động mới đã đạt sẵn ở cả 7 tập (dày nhất 5–8 cue / 1 s sau móc; lời hơn riêng tiếng động 11,6–22,1 dB), nên chúng chỉ chặn việc thêm tiếng động quá tay ở các tập sau. Tiếng động dùng nhiễu ngẫu nhiên, nên số đo lời / tiếng động lệch khoảng ±1 dB mỗi lần dựng lại; ngưỡng 11 dB chừa phần đó.

### Hiệu chỉnh nhóm "Nhạc đệm dưới lời" (16/11/2026)

Đo trên stem nhạc của các tập đã dựng (nhạc ở dải 300–4000 Hz, khoảng trống so với lúc có lời; số chỗ đổi cảnh "vào mềm / nhẹ dưới lời"):

| Tập | Lời chiếm | Nhạc tụt khi có lời | Đổi cảnh mềm |
|---|---|---|---|
| SHORT-001…010 | 42–69 % | 8,5–13,9 dB | 1–4 / 6–21 |
| LONG-001 | 53 % | 9,2 dB | — |
| LONG-002 trước lượt này | 64 % | 9,6 dB (0 nốt đệm ghi nhận, 0 chủ đề) | 1 / 33 |
| **LONG-002 sau lượt này** | 64 % | **6,8 dB** · 3,8 nốt đệm / giây lời · 6 lần chủ đề | 1 / 33 (không có lời ở điểm cắt) |

Ngưỡng 8 dB nằm giữa bản cũ tốt nhất (8,5 dB) và bản đã nâng cấp. Ở LONG-002, lời vẫn rõ: thấp nhất 10,8 dB, trung vị 15,6 dB. `speech_guard` chỉ phải hạ nhạc ở 9/107 câu, mỗi câu 0,6–2,9 dB.

## Checklist thủ công (điền vào báo cáo giao)

- [ ] 0–1 s gây chú ý · 1–2 s nhân vật phản ứng · 2–3 s câu hỏi hoặc bí ẩn chưa giải
- [ ] Mỗi 3–5 s có chuyện mới; không có cảnh nào kéo dài mà không có lý do
- [ ] Có ít nhất một gag hoặc bất ngờ; nhân vật đúng tính cách
- [ ] Nội dung đúng `FACTS.md`, phù hợp 4–8 tuổi, không đáng sợ
- [ ] Có thông điệp hoặc bài học nhỏ thấy được
- [ ] Biểu cảm đọc được ở cỡ điện thoại; không che, không cắt mép, không lơ lửng
- [ ] *(Vui tươi)* Xem lướt cả phim: mọi mặt nhân vật đều vui (kể cả lúc giật mình, va chạm, gag); nhạc nghe tươi từ đầu đến cuối, không đoạn nào chậm, buồn hay hồi hộp
- [ ] Nhạc đổi theo cảnh, khớp hành động; màu nhạc khác các tập trước
- [ ] *(Kênh)* Nghe tập này ngay sau tập đăng trước: điệu riêng nghe ra ngay; cảnh sổ, gag và cao trào không nghe như của tập trước; nhạc vui, phần lớn ở giọng trưởng
- [ ] Nghe lại cả phim: mỗi cảnh nhạc nghe ra khác cảnh trước; dưới lời vẫn còn nhịp; có câu đáp giữa các câu; không đoạn nào nghe như một vòng lặp đều
- [ ] *(Đệm lời)* Nghe một đoạn hội thoại dài: dưới lời vẫn có hợp âm đệm và bè phụ ở dải cao (không chỉ bass + kick), mà lời vẫn rõ; mỗi lần đổi cảnh nghe ra ngay nhạc mới, vui; nhận ra chủ đề của tập khi nó quay lại ở cảnh sau
- [ ] *(SDP)* Đọc `SOUND-PLAN.md`: phong cách, nhạc cụ và BPM của từng cảnh hợp với hành động và cảm xúc; mở đầu, diễn biến, cao trào, kết nghe khác nhau; chỗ đổi tốc độ không bị giật (có cầu nối); không cảnh nào nghe như cảnh khác chỉ đổi tốc độ; nhạc không lời (tập 11/2026b: chỉ nhân vật hát), vui, không buồn hay đáng sợ
- [ ] Kết có điểm nhấn và nối về đầu (vòng lặp hoặc câu cuối)
- [ ] Không kêu gọi bình luận hay đăng ký (Made for Kids); câu hỏi kết là câu trẻ trả lời to
- [ ] Tựa móc nảy ở khung đầu có tiếng; nhân vật phản ứng bất ngờ trong 1 s
- [ ] Chuyển cảnh kính → sổ có chuyển động nối (chụp sticker, match cut), không iris trơn
- [ ] Cảnh cuối gợi lại câu móc (chữ móc trở lại / âm thanh mở đầu); không màn hình trống
- [ ] Mỗi nhân vật có lời một giọng riêng; giọng trẻ em cho nhân vật trẻ em
- [ ] *(11/2026)* Khoảnh khắc bí mật to (kính r ≥ 300 px hoặc cận toàn khung) và bí mật "xảy ra" thành chuyển động; kính không đứng quá 3 s
- [ ] *(11/2026)* "Six legs? In you go!" nói trong lúc có hành động; tập A: cảnh sổ ≤ 4,5 s, có vòng mở "1 2 3"
- [ ] *(11/2026)* Người nói có trên hình; đạo cụ của gag đã gài trước; nghĩa ẩn dụ được nói rõ
- [ ] *(11/2026)* Phụ đề, chữ và mặt nhân vật ngoài vùng giao diện Shorts (`safesheet.py`); phụ đề không che mặt; chữ có viền hoặc nền đặc; nền tương phản với nhân vật chính
