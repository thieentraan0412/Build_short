# SHORT-018 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 8 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.38–2.66 (L01, loupe) | Six arms... is it a bug? | (giữ nguyên) | Energetic, playful speech · speak |
| 3.15–5.49 (L02, dot) | One, two, three, four, five, six! | (giữ nguyên) | Natural, clear speech · speak |
| 5.95–7.57 (L03, albie) | BZZT! Not a bug! | (giữ nguyên) — Kokoro đánh vần "BZZT" thành "B-Z-Z-T" (small.en nghe từng chữ cái); "Buzz!" qua cả hai Whisper (thử 05/12/2026), phụ đề giữ đúng câu cửa miệng. Từ nhấn "Not" + "bug" (nhấn tương phản: NOT a bug); không nhấn "BZZT" vì Whisper nghe "Buzz", qa không tìm ra từ khoá | Natural, clear speech · speak |
| 7.90–9.91 (L04, loupe) | It's a tiny ice crystal! | (giữ nguyên) | Natural, clear speech · speak |
| 10.13–12.98 (L05, loupe) | Six arms are not six legs. (Albie, đề cương) | Six icy arms, not six legs! — thành điệp khúc của Miss Loupe: thêm "icy" (bí mật: đó là băng), trẻ đọc theo được hai lần | Natural, clear speech · speak |
| 16.05–17.83 (L06, dot) | ...Zero arms. | Now... zero arms! — "Zero arms." chỉ 2 từ (tấm phụ đề quá ngắn); "Um..." bị nghe "and", "Oops!" bị base.en nghe "Loops" (thử 05/12/2026) | Funny voice, comedic timing · speak |
| 18.13–20.98 (L07, loupe) | Six icy arms, not six legs! | (giữ nguyên) | Natural, clear speech · speak |
| 21.38–23.06 (L08, loupe) | Can YOU count its arms? | (giữ nguyên) | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| arms | /ˈɑːɹmz/ | 1 | âm tiết 1 | giữ rõ âm cuối /mz/ |
| it's | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| its | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Six arms... ‖ is it a bug?
- L02 (speak): One, ‖ two, ‖ three, ‖ four, ‖ five, ‖ six!
- L03 (speak): BZZT! ‖ Not a bug!
- L04 (speak): It's a tiny ice crystal!
- L05 (speak): Six icy arms, ‖ not six legs!
- L06 (speak): Now... ‖ zero arms!
- L07 (speak): Six icy arms, ‖ not six legs!
- L08 (speak): Can YOU count its arms?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Six arms... is it a bug?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("One, two, three, four, five, six!", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("BZZT! Not a bug!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("It's a tiny ice crystal!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Six icy arms, not six legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Now... zero arms!", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Six icy arms, not six legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Can YOU count its arms?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–2.8 s · móc · bông tuyết trên kính**: Bouncy Melody, 120 BPM, G major, instrumental only. Lead accordion; band: accordion, ukulele, plucked bass; percussion: rubboard scrape, snare and woodblock. Mood: tò mò, bất ngờ. Leave space for a child's voice; end with a clear change into the next scene.
- **2.8–5.5 s · Dot đếm sáu cánh**: Bouncy Melody, 128 BPM, G major, instrumental only. Lead marimba; band: marimba, pizzicato strings, upright bass; percussion: hand claps and shaker. Mood: háo hức, đếm. Leave space for a child's voice; end with a clear change into the next scene.
- **5.5–7.8 s · BZZT! Albie**: Cartoon Musical (comedy), 116 BPM, G major, instrumental only. Lead toy horn; band: toy horn, piano, tuba; percussion: cartoon woodblocks. Mood: buồn cười, dứt khoát. Leave space for a child's voice; end with a clear change into the next scene.
- **7.8–10.0 s · kính · ICE!**: Cartoon Musical (magical), 112 BPM, G major, instrumental only. Lead high piano; band: high piano, celesta, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, vỡ lẽ. Leave space for a child's voice; end with a clear change into the next scene.
- **10.0–13.0 s · điệp khúc 1**: Catchy Sing-along, 120 BPM, G major, instrumental only. Lead trumpet; band: trumpet, accordion, plucked bass; percussion: rubboard scrape, snare and woodblock. Mood: vui, đọc theo. Leave space for a child's voice; build energy to a big ending.
- **13.0–18.0 s · nắng · tan chảy**: Cartoon Musical (comedy), 110 BPM, G major, instrumental only. Lead trombone; band: trombone, ukulele, tuba; percussion: hand claps and tambourine. Mood: bất ngờ, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **18.0–21.2 s · điệp khúc 2**: Catchy Sing-along, 120 BPM, G major, instrumental only. Lead trumpet; band: trumpet, accordion, plucked bass; percussion: rubboard scrape, snare and woodblock. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **21.2–24.0 s · câu hỏi · vòng lặp**: Playful Kids Pop, 120 BPM, G major, instrumental only. Lead vibraphone; band: vibraphone, marimba, plucked bass; percussion: hand claps and shaker. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.1 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.9 dBFS dưới lời, -20.3 dBFS ở khoảng trống (toàn dải; nhạc lùi 6.6 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 13.4 dB, L02 24.7 dB, L03 16.6 dB, L04 14.1 dB, L05 13.5 dB, L06 28.7 dB, L07 14.9 dB, L08 19.6 dB.
- **SFX:** tiếng động dưới lời -40.8 dBFS RMS (thấp hơn giọng 22 dB); cue rơi vào giữa câu (gộp theo loại): L01: startle, dotpop, L02: count ×6, allglow, pull, hop, L03: xmark, push, L04: magnify, hex, textpop, pull, L05: chorus, legs, L06: snow, L07: cover ×3, dotjump, hop, chorus, legs, push, L08: fall, recall.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 2.8 s fill, 5.5 s drop, 7.8 s gliss, 10.0 s riser, 13.0 s drop, 18.0 s pickup, 21.2 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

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

