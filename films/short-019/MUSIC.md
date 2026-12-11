# SHORT-019 · Soundtrack Timeline

## Màu nhạc của tập: "Ladybug Pile Doo-Wop"

Một đống bạn bọ rùa ngủ suốt mùa đông, nên nhạc là **một bài doo-wop thập niên 50 vui như bài hát ru** (búng tay, piano gõ ba móc đơn mỗi phách), nhưng không bao giờ chậm hay buồn: mọi phần ≥ 108 BPM, năng lượng ≥ 2, giọng trưởng.
- **Giọng Sol trưởng.** Vòng doo-wop Sol – Mi thứ – Đô – Rê ở móc. Nốt Rê ở cuối phim dẫn về hợp âm Sol của khung đầu, nên vòng lặp liền.
- **Điệu riêng của tập: `doowop`** (12/8: mỗi phách của phim chia ba móc đơn như `jig`, nên hình vẫn nhún đúng phách; bass R-5-6-5, đệm piano / vibraphone ba móc đơn mỗi phách; bộ gõ `doowop`: búng tay 2–4, shaker khẽ). Thêm vào `_shared/audio/groove.py` ngày 05/12/2026 (`SIGNATURE['doowop'] = 'short-019'`). Dùng ở móc, điệp khúc 1, điệp khúc 2 (khoảng 30 % thời lượng).
- **Bài hát** (`SONG` trong `timeline.js`, giải bằng `_shared/song.js`): 6 phần, BPM 108–126. Không ai hát (QUALITY.md §8.3): 7 câu của Miss Loupe đọc vào phách (87 % số từ), hai câu đếm của Dot nói tự nhiên.
- **Điệp khúc** "Pile up! Nap all winter!" (`5:.5 6:.5 r:.5 1':.5 6:.5 5:.5 3:1` = Rê–Mi, nghỉ, Sol cao rơi Mi–Rê–Si như một cái ngáp): hai lần (10,5 s; 18,1 s), trumpet bịt chơi giai điệu dưới câu, vỗ tay và búng tay phách 2 và 4.
- **Motif** = câu điệp khúc (nhạc cụ chơi dưới hai lần điệp khúc). **Chủ đề của tập** (`G.theme`) = cả câu điệp khúc theo đúng nhịp móc đơn: bassoon của cảnh gag hát lại ngay khi kính hạ xuống (12,7 s; khoảng trống 1,4 s trong một cảnh).
- **Nhạc dưới lời** (`accomp=True`): dưới câu nói vẫn đủ đệm hợp âm + bè phụ ở dải cao; dưới câu theo phách nhạc lùi nông hơn (ngưỡng 6–14 dB như câu hát cũ).
- **Năng lượng theo cảnh** (`SCENES` trong `mix.py`): êm −8 dB (gió tuyết ngoài khe, Dot ngủ gật) · thường −3 · mạnh +1,5 (móc, điệp khúc 2) · cao trào +3 (điệp khúc 1) cho nhạc và nền; giọng đi theo nhẹ hơn (−2 … +1,5 dB).
- Bảng cảnh nhạc 7 cột, lý do từng cảnh, các chỗ chuyển, Music Timeline, Sing-along, SFX Timeline và AI prompts: **[SOUND-PLAN.md](SOUND-PLAN.md)** (sinh từ `out/music.json`, không sửa tay).

| Cảnh | Thời gian | Điệu · BPM | Nhạc cụ hát chính |
|---|---|---|---|
| móc · Dot ngả xuống đống bạn | 0–3,2 | doo-wop · 120 | vibraphone |
| "Let's zoom in!" | 3,2–4,6 | pop nảy · 126 | glockenspiel |
| kính · đống bọ rùa dài mãi | 4,6–8,2 | rải lơ lửng · 108 | piano đồ chơi |
| kính · gió tuyết ngoài khe | 8,2–10,6 | shuffle · 108 | clarinet |
| điệp khúc 1 | 10,6–12,7 | doo-wop · 124 | trumpet bịt |
| gag · Dot đếm bạn | 12,7–16,2 | nảy lệch phách · 116 | bassoon |
| gag · ngủ gật, ngáy, chăn lá | 16,2–18,2 | hộp nhạc · 116 | celesta |
| điệp khúc 2 | 18,2–20,13 | doo-wop · 124 (reprise) | trumpet bịt |
| câu hỏi · vòng lặp | 20,13–24 | phi ngựa · 124 | banjo |
