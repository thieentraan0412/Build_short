# SHORT-020 · Soundtrack Timeline

## Màu nhạc của tập: "Eight-Leg Tarantella"

Spindle ra mắt, nên nhạc của tập là **điệu múa của nhện**: tarantella 6/8 (điệu múa Ý; tên điệu và tên "tarantula" cùng gốc thành phố Taranto — chỉ là ghi chú cho người làm phim). Câu hỏi "Is a spider a bug?" có ba lần soi (chân, phần thân, mắt) và một chữ "Nope!" lớn, nên bài hát đi qua ba "phòng": đếm chân (nảy), so phần thân (ragtime nhẹ), tám mắt (lấp lánh), rồi bùng lên ở trang sổ "BZZT!".
- **Giọng Sol trưởng.** Nốt Rê bảy ở cuối phim dẫn về hợp âm Sol của khung đầu, nên vòng lặp liền.
- **Điệu riêng của tập: `tarantella`** (`_shared/audio/groove.py`, lượt SHORT-017…020; bộ gõ `tamb`: trống khung trầm + lục lạc rung mọi móc đơn, mõ lệch phách; bass "um-pa" ở phách 1 và 4 của 6/8; đàn gảy chặn hai móc sau mỗi phách). Chia ba mỗi phách của phim (`'swing': 'trip'`), nên hình vẫn nhún đúng phách. Dùng ở móc, điệp khúc 1, sổ (cao trào) và điệp khúc 2: khoảng 30 % thời lượng.
- **Bài hát** (`SONG` trong `timeline.js`): 7 phần, BPM 112–132. Không ai hát (QUALITY.md §8.3): 8/13 câu đọc vào phách (71 % số từ); bài hát nằm ở nhạc nền.
- **Điệp khúc** "Eight legs, two parts? Not a bug!" (rê rê – đô la – si la sol): hai nốt đứng cho "EIGHT legs", bước xuống ở "TWO parts", đáp về Sol ở "BUG". Hai lần (18,1 s; 40,1 s); sáo chơi giai điệu dưới câu nói (`TUNE_G`); vỗ tay phách 2 và 4.
- **Motif** = câu mở điệp khúc `5 5 4 2` (celesta chơi lại khi trang sổ hiện ra). **Chủ đề của tập** (`G.theme`) = đúng các bậc của điệp khúc, nhạc cụ hát chính của cảnh chơi ở câu đáp đầu cảnh.
- **Nhạc dưới lời** (`accomp=True`): dưới câu nói vẫn đủ đệm hợp âm + bè phụ ở dải cao.
- **Điểm nhấn viết tay:** hợp âm Sol (banjo + lục lạc) ở giây 0; nhạc hiệu 0,8 s ở cú lao vào kính; mỗi số Dot đếm một nốt xylophone leo lên thang Sol trưởng; kèn trumpet chặn ở "8 LEGS!"; marimba gõ đúng từng số phần thân; celesta rải lên theo tám hình phản chiếu; "BZZT!": timpani + trombone "wah-wah"; "ta-da" 0,14 s sau khi sticker 3 dán vào trang (không chồng tiếng dán: AAC vọt đỉnh); khựng có vibraphone run run lúc "PTOO!"; trombone hài sau "Nope!"; hợp âm Sol nhỏ khi chữ móc trở lại.
- **Năng lượng theo cảnh** (`SCENES` trong `mix.py`): êm −8 dB (kính so phần thân) · thường −3 · mạnh +1,5 (móc, hai điệp khúc) · cao trào +3 (sổ "BZZT!") cho nhạc và nền; giọng đi theo nhẹ hơn (−2 … +1,5 dB). LRA 5,1 LU, cao trào – cảnh êm +5,0 LU.
- **Nhạc dưới lời:** nhạc ở dải giọng tụt 7,8 dB khi có lời (4,4 nốt đệm / giây lời); duck 12,8 dB dưới câu nói, 6,2 dB dưới câu theo phách; lời rõ thấp nhất 12,2 dB.
- Bảng cảnh nhạc 7 cột, lý do từng cảnh, các chỗ chuyển, Music Timeline, Sing-along, SFX Timeline và AI prompts: **[SOUND-PLAN.md](SOUND-PLAN.md)** (sinh từ `out/music.json`, không sửa tay).

| Cảnh | Thời gian | Điệu · BPM | Nhạc cụ hát chính |
|---|---|---|---|
| móc | 0–3,0 | tarantella · 120 | accordion |
| logo | 3,0–3,8 | nhạc hiệu | kèn đồ chơi |
| Dot đếm tám chân | 3,8–9,77 | shuffle · 126 | xylophone |
| 6 chân và 8 chân | 9,77–13,4 | nảy lệch phách · 126 | marimba |
| ba phần thân, hai phần thân | 13,4–18,2 | ragtime nhẹ · 116 | clarinet |
| điệp khúc 1 | 18,2–21,7 | tarantella · 124 | sáo |
| tám mắt · tám Miss Loupe | 21,7–24,69 | rải lơ lửng · 112 | celesta |
| tám mắt chớp | 24,69–27,25 | hộp nhạc · 112 | piano đồ chơi |
| sổ · "BZZT!" | 27,25–31,65 | tarantella · 132 | trumpet |
| gag · sticker bằng tơ | 31,65–34,55 | polka · 120 | bassoon |
| khựng · "PTOO!" | 34,55–35,2 | khựng hài | vibraphone |
| "Is it my turn yet?" — "Nope!" | 35,2–38,65 | pop nảy · 116 | kazoo (đệm accordion) |
| Spindle đu tơ | 38,65–40,0 | phiêu lưu · 126 | dàn dây spiccato |
| điệp khúc 2 | 40,0–43,1 | tarantella · 124 (reprise) | sáo |
| CTA · vòng lặp | 43,1–46,0 | ukulele nắng · 120 | trống thép (đệm banjo) |
