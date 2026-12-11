# SHORT-005 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 11 câu · **0 lỗi đã xác nhận** · 3 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| 0.13–2.50 (L01) | What if you said hello with a sniff? | Rhythm: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 2.88–4.12 (L02) | That's how I say hi! | Rhythm: nói nhanh: 4.3 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 19.05–20.34 (L10) | You don't smell like home! | Rhythm: nói nhanh: 4.2 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–2.50 (L01, loupe) | What if you said hello with a sniff? | (giữ nguyên) — lời dẫn .765 đọc 9 âm tiết trong 2,0 s có tiếng (4,5 âm tiết/s, > 4,0): pace riêng .76 (tốc độ .684, như L09 của SHORT-016) | Energetic, playful speech · speak |
| 2.88–4.12 (L02, crumb) | That's how I say hi! | (giữ nguyên) — từ nhấn "how" thay "hi" (vocal_qc: đỉnh cao độ của "hi" thấp hơn cả câu 1 nửa cung, vì "hi" rơi xuống cuối câu); thử ngắt "…" trước "hi" để chậm lại thì không đổi tốc độ đo được → bỏ | Natural, clear speech · speak |
| 4.63–5.63 (L03, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.86–8.17 (L04, loupe) | Their antennae are like noses! | (giữ nguyên) | Natural, clear speech · speak |
| 8.29–10.45 (L05, loupe) | Same smell? Same home! | (giữ nguyên) | Natural, clear speech · speak |
| 11.25–12.25 (L06, crumb) | Hey, who's that? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 13.05–13.68 (L07, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 15.30–17.60 (L08, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 19.05–20.34 (L10, crumb) | You don't smell like home! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 20.59–22.75 (L12, loupe) | Same smell? Same home! | (giữ nguyên) | Natural, clear speech · speak |
| 22.98–24.43 (L11, loupe) | How do YOU say hi? (tốc độ .9) | How do YOU say hi? — đọc ở tốc độ lời dẫn .765 thay .9 (ở .9 là 4,2 âm tiết/s, nhanh với trẻ 4–8 tuổi), vẫn ≤ 2 s; chữ thường cho TTS (chữ in hoa có thể bị đánh vần) | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| that's | /ðˈæts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| antennae | /æntˈɛniː/ | 3 | âm tiết 2 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): What if you said hello with a sniff?
- L02 (speak): That's how I say hi!
- L03 (speak): Let's zoom in!
- L04 (speak): Their antennae are like noses!
- L05 (speak): Same smell? ‖ Same home!
- L06 (speak): Hey, ‖ who's that?
- L07 (speak): Nope!
- L08 (speak): Six legs? ‖ In you go!
- L10 (speak): You don't smell like home!
- L12 (speak): Same smell? ‖ Same home!
- L11 (speak): How do YOU say hi?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("What if you said hello with a sniff?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("That's how I say hi!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (4.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Their antennae are like noses!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Same smell? Same home!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (1.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Hey, who's that?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("You don't smell like home!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Same smell? Same home!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (1.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("How do YOU say hi?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–4.3 s · chạm râu · valse**: Nursery Rhyme, 120 BPM, A major, instrumental only. Lead celesta; band: celesta, harp, low pizzicato; percussion: hand claps and shaker. Mood: tò mò, dễ thương. Leave space for a child's voice; end with a clear change into the next scene.
- **4.3–5.7 s · Miss Loupe vào · nảy**: Bouncy Melody, 132 BPM, A major, instrumental only. Lead xylophone; band: xylophone, piano, plucked bass; percussion: bongos. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **5.7–8.4 s · kính ngửi · râu là mũi**: Cartoon Musical (magical), 108 BPM, A major, instrumental only. Lead flute; band: flute, celesta, low pizzicato; percussion: no drums. Mood: kỳ diệu, khám phá. Leave space for a child's voice; end with a clear change into the next scene.
- **8.4–10.8 s · điệp khúc 1 · cùng mùi**: Nursery Rhyme, 126 BPM, A major, instrumental only. Lead vibraphone; band: vibraphone, accordion, low pizzicato; percussion: brushes. Mood: ấm áp, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **10.8–12.9 s · chú kiến lạ · lon ton**: Cartoon Musical (comedy), 112 BPM, A major, instrumental only. Lead bassoon; band: bassoon, accordion, tuba; percussion: woodblock and shaker. Mood: tò mò, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **15.1–17.6 s · sổ · Albie đếm chân**: Catchy Sing-along, 116 BPM, A major, instrumental only. Lead toy piano; band: toy piano, ukulele, low pizzicato; percussion: hand claps and tambourine. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **17.6–20.6 s · lật trang · polka lon ton**: Cartoon Musical (comedy), 132 BPM, A major, instrumental only. Lead kazoo; band: kazoo, pizzicato strings, low pizzicato; percussion: cartoon woodblocks. Mood: tinh nghịch, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **20.7–22.9 s · điệp khúc 2 · lại cùng mùi**: Nursery Rhyme, 126 BPM, A major, instrumental only. Lead vibraphone; band: vibraphone, accordion, low pizzicato; percussion: brushes. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.9–25.0 s · câu hỏi · về khung đầu**: Cartoon Musical (magical), 126 BPM, A major, instrumental only. Lead glockenspiel; band: glockenspiel, harp, low pizzicato; percussion: no drums. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.1 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -28.2 dBFS dưới lời, -20.2 dBFS ở khoảng trống (toàn dải; nhạc lùi 8.0 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 18.3 dB, L02 18.8 dB, L03 19.6 dB, L04 16.6 dB, L05 13.3 dB, L06 22.8 dB, L07 27.0 dB, L08 17.5 dB, L10 14.0 dB, L12 14.6 dB, L11 15.0 dB.
- **SFX:** tiếng động dưới lời -38.5 dBFS RMS (thấp hơn giọng 19 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, tap ×2, sniff ×2, turn, L02: swipe, L04: puffin, tap ×2, wisp, L05: chorus, pops, merge, L06: slide, L07: shrug, L08: countA ×2, gohop, peek, L10: sniff, lensup, L12: chorus, tap ×2, L11: wave, recall, liftoff.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 4.3 s fill, 5.7 s gliss, 8.4 s riser, 10.8 s run, 12.9 s tay, 13.9 s tay, 15.1 s tay, 17.6 s fill, 20.7 s pickup, 22.9 s swell ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | ĐẠT | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | — |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | CẦN NGHE | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | L01: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0); L02: nói nhanh: 4.3 âm tiết/s trên đoạn có tiếng (> 4.0); L10: nói nhanh: 4.2 âm tiết/s trên đoạn có tiếng (> 4.0) |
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

