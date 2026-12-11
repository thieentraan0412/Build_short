# SHORT-018 · Soundtrack Timeline

## Màu nhạc của tập: "Snowflake Two-Step"

Tập hỏi "sáu cánh có phải sáu chân không?", nên nhạc là **một two-step mùa đông** nảy như bước chân trên tuyết, đổi điệu theo việc xảy ra: đếm, chuông BZZT, băng lấp lánh, nắng làm tan.
- **Giọng Son trưởng.** Nốt Rê (bậc năm) ở cuối phim dẫn về hợp âm Son của khung đầu, nên vòng lặp liền.
- **Điệu riêng của tập: `zydeco`** (two-step; bộ gõ `rub`: "ván giặt" cạo móc kép bằng shaker, snare phách 2 và 4, mõ lệch phách; accordion nảy phách lẻ, bass gốc – năm). Dùng ở móc và hai điệp khúc: ≈ 38 % thời lượng. Đăng ký trong `_shared/audio/groove.py` (`STYLES`, `KITS`, `SIGNATURE`).
- **Bài hát** (`SONG` trong `timeline.js`, giải bằng `_shared/song.js`): 6 phần, BPM 112–128. Không ai hát (QUALITY.md §8.3): 6/8 câu đọc vào phách (83 % số từ).
- **Điệp khúc** *"Six icy arms, not six legs!"* (Rê Rê Si **Son cao** · nghỉ · Mi Mi **Rê**): leo lên ở "ARMS", đáp về ở "LEGS", nghỉ nửa phách giữa hai vế để trẻ chen vào. Hai lần (10,13 s; 18,13 s); trumpet chơi giai điệu dưới câu, vỗ tay phách 2 và 4.
- **Motif** = câu mở điệp khúc `5 5 3 1'` (celesta chơi lại ở khoảng trống của gag). **Chủ đề của tập** (`G.theme`) = cả câu điệp khúc theo đúng nhịp của nó.
- **Nhạc dưới lời** (`accomp=True`): dưới câu nói vẫn đủ đệm hợp âm + bè phụ ở dải cao; dưới giọng trầm của Albie lớp nhịp tự bỏ bass.
- **Điểm nhấn viết tay:** hợp âm Son (accordion + bass) ở giây 0; accordion chạy lên sau câu hỏi; marimba chạy lên khi đếm xong; kazoo "vè vè" sau câu của Albie; đàn hạc vuốt lên khi đẩy vào băng, celesta rải cao ở lưới lục giác; riser → chũm chọe + timpani mở điệp khúc 1; "ta-da" ấm khi nắng bừng; trombone trượt xuống theo từng cánh tan; trumpet đi xuống sau "zero arms"; vibraphone đi xuống theo bông tuyết mới; nốt Rê dẫn về Son.
- **Năng lượng theo cảnh** (`SCENES` trong `mix.py`): êm −8 dB (kính · ICE!) · thường −3 · mạnh +1,5 (móc, BZZT, điệp khúc 2) · cao trào +3 (điệp khúc 1) cho nhạc và nền; giọng đi theo nhẹ hơn (−2 … +1,5 dB).
- Bảng cảnh nhạc 7 cột, lý do từng cảnh, các chỗ chuyển, Music Timeline, Sing-along, SFX Timeline và AI prompts: **[SOUND-PLAN.md](SOUND-PLAN.md)** (sinh từ `out/music.json`, không sửa tay).

| Cảnh | Thời gian | Điệu · BPM | Nhạc cụ hát chính |
|---|---|---|---|
| móc | 0–2,8 | zydeco · 120 | accordion |
| Dot đếm | 2,8–5,55 | nảy lệch phách · 128 | marimba |
| BZZT! | 5,55–7,75 | polka · 116 | kèn đồ chơi |
| kính · ICE! | 7,75–10,0 | hộp nhạc lấp lánh · 112 | piano (cao) |
| điệp khúc 1 | 10,0–13,0 | zydeco · 120 | trumpet |
| nắng · tan chảy | 13,0–18,0 | ukulele nắng · 110 | trombone |
| điệp khúc 2 | 18,0–21,25 | zydeco · 120 (reprise) | trumpet |
| câu hỏi · vòng lặp | 21,25–24,0 | shuffle nhảy chân sáo · 120 | vibraphone |
