# SHORT-017 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 9 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.38–2.78 (L01, loupe) | How do bees stay warm in winter? | (giữ nguyên) | Energetic, playful speech · speak |
| 3.37–4.37 (L02, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.48–7.40 (L03, loupe) | Bees huddle up and shiver! | (giữ nguyên) | Natural, clear speech · speak |
| 7.88–10.38 (L04, loupe) | Shiver, shiver! Bees make heat! | (giữ nguyên) — TTS đọc "Shiver, shiver!" có tiếng thở đầu câu, base.en nghe thành "a shiver…"; hai dấu chấm than thì cả hai Whisper đúng | Natural, clear speech · speak |
| 10.63–12.29 (L05, loupe) | Their wings stay still! | (giữ nguyên) | Natural, clear speech · speak |
| 13.45–15.26 (L06, loupe) | Want my scarf, Waggle? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.20–18.70 (L07, loupe) | Room for everyone! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 19.88–22.38 (L08, loupe) | Shiver, shiver! Bees make heat! | (giữ nguyên) — TTS đọc "Shiver, shiver!" có tiếng thở đầu câu, base.en nghe thành "a shiver…"; hai dấu chấm than thì cả hai Whisper đúng | Natural, clear speech · speak |
| 22.63–24.55 (L09, loupe) | Can YOU shiver like a bee? (tốc độ .765) | Can YOU shiver like a bee? — ở .765 câu hỏi kết nói 4,2 âm tiết/s (> 4,0, Vocal QC): pace .78 (tốc độ .702), vẫn ≤ 2 s | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| bees | /bˈiːz/ | 1 | âm tiết 1 | âm cuối /z/ hoặc /s/ phải nghe ra; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| wings | /wˈɪŋz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ŋz/ |
| everyone | /ˈɛvɹɪwˌʌn/ | 3 | âm tiết 1 | — |
| bee | /bˈiː/ | 1 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): How do bees stay warm in winter?
- L02 (speak): Let's zoom in!
- L03 (speak): Bees huddle up and shiver!
- L04 (speak): Shiver, ‖ shiver! ‖ Bees make heat!
- L05 (speak): Their wings stay still!
- L06 (speak): Want my scarf, ‖ Waggle?
- L07 (speak): Room for everyone!
- L08 (speak): Shiver, ‖ shiver! ‖ Bees make heat!
- L09 (speak): Can YOU shiver like a bee?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("How do bees stay warm in winter?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Bees huddle up and shiver!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Shiver, shiver! Bees make heat!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Their wings stay still!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Want my scarf, Waggle?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Room for everyone!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Shiver, shiver! Bees make heat!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Can YOU shiver like a bee?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.2 s · móc · Waggle rùng mình**: Cartoon Musical (comedy), 120 BPM, F major, instrumental only. Lead high piano; band: high piano, piano, upright bass; percussion: brushes, shaker and finger snaps. Mood: tò mò, lập cập vui. Leave space for a child's voice; end with a clear change into the next scene.
- **3.2–4.8 s · "Let's zoom in!"**: Catchy Sing-along, 126 BPM, F major, instrumental only. Lead toy piano; band: toy piano, ukulele, plucked bass; percussion: hand claps and tambourine. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **4.8–8.0 s · kính ấm · ong túm lại**: Cartoon Musical (magical), 112 BPM, F major, instrumental only. Lead steel drum; band: steel drum, celesta, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, ấm dần. Leave space for a child's voice; end with a clear change into the next scene.
- **8.0–10.3 s · điệp khúc 1 · trong quả bóng**: Cartoon Musical (big finish), 120 BPM, F major, instrumental only. Lead trumpet; band: trumpet, piano, upright bass; percussion: brushes, shaker and finger snaps. Mood: wow, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **10.3–12.3 s · cánh đứng yên**: Nursery Rhyme, 120 BPM, F major, instrumental only. Lead harp; band: harp, celesta, plucked bass; percussion: woodblock and shaker. Mood: ngạc nhiên, nín thở vui. Leave space for a child's voice; end with a clear change into the next scene.
- **12.3–15.6 s · gag · gió tuyết, đưa khăn**: Playful Kids Pop, 116 BPM, F major, instrumental only. Lead clarinet; band: clarinet, ukulele, plucked bass; percussion: hand claps and shaker. Mood: tinh nghịch, tốt bụng. Leave space for a child's voice; end with a clear change into the next scene.
- **15.6–19.8 s · gag · cả đàn ùa vào khăn**: Cartoon Musical (comedy), 132 BPM, F major, instrumental only. Lead kazoo; band: kazoo, banjo, tuba; percussion: cartoon woodblocks. Mood: bất ngờ, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **19.8–22.4 s · điệp khúc 2 · khăn phồng**: Catchy Sing-along, 120 BPM, F major, instrumental only. Lead trumpet; band: trumpet, piano, upright bass; percussion: brushes, shaker and finger snaps. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.4–25.0 s · câu hỏi · vòng lặp**: Bouncy Melody, 120 BPM, F major, instrumental only. Lead accordion; band: accordion, marimba, tuba; percussion: hand claps and tambourine. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -20.1 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -27.3 dBFS dưới lời, -22.8 dBFS ở khoảng trống (toàn dải; nhạc lùi 4.5 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.9 dB, L02 25.4 dB, L03 16.3 dB, L04 12.0 dB, L05 19.7 dB, L06 19.0 dB, L07 18.2 dB, L08 12.4 dB, L09 22.1 dB.
- **SFX:** tiếng động dưới lời -32.7 dBFS RMS (thấp hơn giọng 13 dB); cue rơi vào giữa câu (gộp theo loại): L01: flake, brrr, startle, zipin, snowpuff, hum, huh, hop, L02: zoom, L03: huddle, pulse, L04: chorus, pulse ×2, heat, tilt, L05: still, textpop, L06: unwrap, peek, L08: chorus, puff ×2, heat, turn, L09: recall, home.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.2 s fill, 4.8 s gliss, 8.0 s riser, 10.3 s swell, 12.3 s drop, 15.6 s fill, 19.8 s pickup, 22.4 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

