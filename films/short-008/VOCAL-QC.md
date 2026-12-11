# SHORT-008 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 10 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–2.46 (L01, loupe) | Could you glow without getting hot? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.68–3.59 (L02, blink) | Watch this! | Watch me shine! — tấm phụ đề 2 từ không phải thán từ (qa_musical "Số từ mỗi tấm"); "Watch me glow!" bị base.en nghe "Watch me go" (giọng Blink +8 nửa cung), "Watch me shine!" qua cả hai Whisper; khoe rồi lại chối "I'm not glowing!" ở gag | Natural, clear speech · speak |
| 3.95–4.95 (L03, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.65–8.40 (L04, loupe) | Tiny bits mix together and make light! | (giữ nguyên) | Natural, clear speech · speak |
| 8.88–11.61 (L05, loupe) | Light with almost no heat! | Mix, pop, glow! Almost no heat! — thành điệp khúc 6 từ: "mix, pop, glow" là ba nhịp của bí mật thấy được trong buồng sáng (trộn → tia sáng → bừng sáng), "almost no heat" giữ đúng chữ "minimal heat" của nguồn (FACTS.md §2, không nói "no heat at all"); nhắc lại ở gag để trẻ đọc theo | Natural, clear speech · speak |
| 13.75–16.05 (L06, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 16.57–18.30 (L07, loupe) | You're so bright, Blink! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 18.51–19.66 (L08, blink) | I'm not glowing! | (giữ nguyên) — tốc độ .8 (ở 1,0 là 4,8 âm tiết/s, ở .85 là 4,1: nhanh với trẻ 4–8 tuổi; .8 vẫn qua cả hai Whisper); nhấn "not" (chỗ chối) thay "glowing": ở cuối câu cao độ đi xuống, từ nhấn chỉ +0,1 nửa cung | Funny voice, comedic timing · speak |
| 19.88–22.61 (L10, loupe) | Mix, pop, glow! Almost no heat! | (giữ nguyên) | Natural, clear speech · speak |
| 22.88–24.44 (L09, loupe) | What would YOU light up? (tốc độ .9) | What would YOU light up? — câu hỏi kết cho trẻ trả lời to; tốc độ .684 (ở .765 là 4,2 âm tiết/s, quá 4,0), vẫn ≤ 2 s; `say` chữ thường để Kokoro không đánh vần YOU | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| watch | /wˈɑːtʃ/ | 1 | âm tiết 1 | giữ rõ âm cuối /tʃ/ |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| bits | /bˈɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| mix | /mˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| together | /təɡˈɛðɚ/ | 3 | âm tiết 2 | — |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Could you glow without getting hot?
- L02 (speak): Watch me shine!
- L03 (speak): Let's zoom in!
- L04 (speak): Tiny bits mix together and make light!
- L05 (speak): Mix, ‖ pop, ‖ glow! ‖ Almost no heat!
- L06 (speak): Six legs? ‖ In you go!
- L07 (speak): You're so bright, ‖ Blink!
- L08 (speak): I'm not glowing!
- L10 (speak): Mix, ‖ pop, ‖ glow! ‖ Almost no heat!
- L09 (speak): What would YOU light up?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Could you glow without getting hot?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Watch me shine!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Tiny bits mix together and make light!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Mix, pop, glow! Almost no heat!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("You're so bright, Blink!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("I'm not glowing!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Mix, pop, glow! Almost no heat!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("What would YOU light up?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.6 s · móc · run cầm cập**: Cartoon Musical (comedy), 120 BPM, Ab major, instrumental only. Lead bassoon; band: bassoon, marimba, plucked bass; percussion: woodblock and shaker. Mood: buồn cười, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **3.6–5.5 s · "Let's zoom in!" · disco**: Bouncy Melody, 128 BPM, Ab major, instrumental only. Lead marimba; band: marimba, spiccato strings, plucked bass; percussion: disco. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **5.5–8.8 s · buồng sáng · trộn và "pop"**: Cartoon Musical (magical), 112 BPM, Ab major, instrumental only. Lead celesta; band: celesta, pizzicato strings, harp, upright bass; percussion: tom. Mood: kỳ diệu, khám phá. Leave space for a child's voice; end with a clear change into the next scene.
- **8.8–12.7 s · điệp khúc 1 · mix, pop, glow!**: Catchy Sing-along, 120 BPM, Ab major, instrumental only. Lead trumpet; band: trumpet, spiccato strings, plucked bass; percussion: disco. Mood: phấn khích, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **13.6–16.1 s · sổ · Albie đếm chân**: Catchy Sing-along, 116 BPM, Db major, instrumental only. Lead toy piano; band: toy piano, spiccato strings, plucked bass; percussion: hand claps and tambourine. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **16.1–18.7 s · về trại · "You're so bright!"**: Nursery Rhyme, 112 BPM, Db major, instrumental only. Lead flute; band: flute, harp, low pizzicato; percussion: brushes. Mood: ấm áp, ngượng ngùng. Leave space for a child's voice; end with a clear change into the next scene.
- **18.7–19.9 s · "I'm not glowing!" · bùng chói**: Cartoon Musical (big finish), 132 BPM, Ab major, instrumental only. Lead trombone; band: trombone, spiccato strings, tuba; percussion: timpani and snare. Mood: phấn khích, buồn cười. Leave space for a child's voice; build energy to a big ending.
- **19.9–22.8 s · điệp khúc 2 · tay vẫn lạnh**: Catchy Sing-along, 120 BPM, Ab major, instrumental only. Lead trumpet; band: trumpet, spiccato strings, plucked bass; percussion: disco. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.8–25.0 s · câu hỏi · về khung đầu**: Playful Kids Pop, 120 BPM, Ab major, instrumental only. Lead glockenspiel; band: glockenspiel, ukulele, plucked bass; percussion: hand claps and shaker. Mood: vui, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -18.8 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.4 dBFS dưới lời, -22.6 dBFS ở khoảng trống (toàn dải; nhạc lùi 3.8 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.5 dB, L02 12.5 dB, L03 23.8 dB, L04 19.2 dB, L05 12.4 dB, L06 15.6 dB, L07 27.9 dB, L08 19.4 dB, L10 13.9 dB, L09 19.8 dB.
- **SFX:** tiếng động dưới lời -35.8 dBFS RMS (thấp hơn giọng 17 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, breath, frost, startle, brrr, giggle, shrink, L02: flare, L03: swish, L04: bubbles, mix ×6, L05: mix ×2, chorus, bloom, textpop, swipe, chatter, tick, L06: count ×3, jump, gulp, pops, L07: blush, L08: blaze, huh, L10: dim, chorus, flash ×3, twinkle, L09: recall.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.6 s fill, 5.5 s gliss, 8.8 s riser, 12.7 s tay, 13.6 s tay, 16.1 s fill, 18.7 s swell, 19.9 s pickup, 22.8 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

