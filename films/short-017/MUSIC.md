# SHORT-017 · Soundtrack Timeline

## Màu nhạc của tập: "Shiver Boogie"

Tập về ong **run** để giữ ấm, nên nhạc là một bài **boogie-woogie** ấm áp cho buổi tối tuyết: tay trái piano đi móc đơn lên xuống R-3-5-6 không nghỉ, như cả đàn ong "run run" trong tổ.
- **Giọng Fa trưởng.** Hợp âm Đô bảy ở nửa ô cuối phim dẫn về Fa của khung đầu, nên vòng lặp liền.
- **Điệu riêng của tập: `boogie`** (`_shared/audio/groove.py`, `SIGNATURE` → short-017; bộ gõ `boogie`: chổi phách 2–4, shaker, búng tay; bậc bass `'6'` mới cho đường bass boogie). Dùng ở móc, điệp khúc 1, điệp khúc 2: khoảng 33 % thời lượng.
- **Bài hát** (`SONG` trong `timeline.js`, giải bằng `_shared/song.js`): 5 phần, BPM 112–126. Không ai hát (QUALITY.md §8.3): Miss Loupe đọc 7/9 câu vào phách (83 % số từ), giọng như SHORT-015.
- **Điệp khúc** "Shiver, shiver! Bees make heat!" (đô la đô la · nghỉ · fa rê đô): hai chữ "SHI-ver" ở phách mạnh như hai cái rùng mình, nghỉ nửa phách cho trẻ hít hơi, "BEES make HEAT!" vọt lên Fa cao rồi về Đô ngân dài. Hai lần (8,0 s; 20,0 s); trumpet chơi giai điệu dưới câu.
- **Motif** = câu điệp khúc; **chủ đề của tập** (`G.theme`) = cùng các bậc đó, nhạc cụ hát chính của cảnh hát lại ở câu đáp đầu cảnh.
- **Nhạc dưới lời** (`accomp=True`): dưới câu nói vẫn đủ đệm hợp âm + bè phụ ở dải cao.
- **Màu từng cảnh:** cảnh zoom nảy lệch phách với piano đồ chơi; kính ấm là trống thép hát tròn trên celesta rải; kết là polka accordion + tuba "um-pa" (lượt 2: ba công thức cũ trùng SHORT-004 / 007 / 012 / 019 được đổi).
- **Điểm nhấn viết tay:** hợp âm Fa piano + "ting" bông tuyết ở giây 0; piano láy run run khi Waggle rùng mình; piano đi lên dò hỏi ở dấu "?"; đàn hạc vuốt lên khi kính bật; celesta đi xuống khi băng phủ kính; vibraphone dâng + đàn hạc khi kính ấm bật; riser → chũm chọe + timpani mở điệp khúc 1; vỗ tay phách 2 và 4 ở hai điệp khúc; trumpet "ta-da" nhỏ sau điệp khúc 1; celesta "ting" khi cánh đứng hình; xylophone chạy lên theo dòng ong ùa vào khăn; "ta-da" kèn + tuba "bwomp" ở cú "phịch"; bassoon "hô hô" khi Miss Loupe cười; hợp âm Fa nhỏ khi chữ móc trở lại; bass Đô ở nửa phách cuối dẫn về khung đầu.
- **Năng lượng theo cảnh** (`SCENES` trong `mix.py`): êm −10 dB (kính ấm, cánh đứng yên) · thường −3 · mạnh +2 (móc, khăn, điệp khúc 2) · cao trào +4 (điệp khúc 1) cho nhạc và nền; giọng đi theo nhẹ hơn (−5 … +2,5 dB). Dưới lời nhạc chỉ đi theo 30 % mức của cảnh, để nhạc đệm dưới lời vẫn ≤ 8 dB.
- Bảng cảnh nhạc 7 cột, lý do từng cảnh, các chỗ chuyển, Music Timeline, Sing-along, SFX Timeline và AI prompts: **[SOUND-PLAN.md](SOUND-PLAN.md)** (sinh từ `out/music.json`, không sửa tay).

| Cảnh | Thời gian | Điệu · BPM | Nhạc cụ hát chính |
|---|---|---|---|
| móc · Waggle rùng mình | 0–3,25 | boogie-woogie · 120 | piano (cao) |
| "Let's zoom in!" | 3,25–4,8 | nảy lệch phách · 126 | piano đồ chơi |
| kính ấm · ong túm lại | 4,8–8,0 | rải lơ lửng · 112 | trống thép |
| điệp khúc 1 · trong quả bóng | 8,0–10,3 | boogie-woogie · 120 | trumpet |
| cánh đứng yên | 10,3–12,35 | hộp nhạc · 120 | đàn hạc |
| gag · gió tuyết, đưa khăn | 12,35–15,6 | shuffle · 116 | clarinet |
| gag · cả đàn ùa vào khăn | 15,6–19,75 | ragtime · 132 | kazoo |
| điệp khúc 2 · khăn phồng | 19,75–22,45 | boogie-woogie · 120 (reprise) | trumpet |
| câu hỏi · vòng lặp | 22,45–25 | polka · 120 | accordion |
