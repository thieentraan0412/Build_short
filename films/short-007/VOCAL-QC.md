# SHORT-007 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 19 câu · **0 lỗi đã xác nhận** · 3 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| 7.97–8.84 (L05) | Look! No fire! | Voice: từ nhấn chưa nổi: đỉnh cao độ +0.4 nửa cung so với cả câu | CẦN NGHE | tăng em của emote.py hoặc kiểm từ nhấn |
| 13.95–15.18 (L08) | I'm a little beetle! | Rhythm: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 28.38–31.00 (L18) | Cold light, beetle wings, secret code! | Synchronization: lời hơn nhạc + tiếng động 11.9 dB (sát ngưỡng 10) | CẦN NGHE | nghe xem có bị che không |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–1.55 (L01, loupe) | Could your tummy glow? | (giữ nguyên) | Energetic, playful speech · speak |
| 1.88–3.00 (L02, blink) | My tummy can! | (giữ nguyên) — tốc độ .85 (bản cũ 1: 4,8 âm tiết/s; giọng Blink nâng 8 nửa cung bằng đổi mẫu nên nói nhanh hơn tốc độ TTS ~37 %); không uốn ngữ điệu (emote: false): bản uốn bị base.en nghe "My turn we can" / "My time again" | Energetic, playful speech · speak |
| 3.95–4.95 (L03, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.29–7.47 (L04, loupe) | Fireflies make cold light! | (giữ nguyên) | Natural, clear speech · speak |
| 7.97–8.84 (L05, blink) | Look! No fire! | (giữ nguyên) | Natural, clear speech · speak |
| 10.62–12.51 (L06, loupe) | Is a firefly a fly? | (giữ nguyên) | Natural, clear speech · speak |
| 13.00–13.63 (L07, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 13.95–15.18 (L08, blink) | I'm a little beetle! | (giữ nguyên) — tốc độ .8 (bản cũ 1: 6,7 âm tiết/s; ở .7 base.en nghe "Sewing a little beetle"); không uốn ngữ điệu (emote: false): uốn "proud" (kể cả emo_k .5) thì base.en nghe "I'm a little bit of" / "Beethoven" | Natural, clear speech · speak |
| 15.38–17.28 (L09, loupe) | See? Beetle wing cases! | (giữ nguyên) — tốc độ .83 thay .765: ở .765 base.en nghe "beetle" thành "B-roll" (thử ở .83 và .9: cả hai Whisper nghe đúng) | Natural, clear speech · speak |
| 18.24–20.13 (L10, loupe) | Blink, any more secrets? | (giữ nguyên) | Natural, clear speech · speak |
| 20.35–21.21 (L11, blink) | No! | No, no! — một chữ "No!" có xác suất nhận dạng thấp ở cả hai Whisper (< 0,5); "No, no!" rõ hơn, vẫn là thán từ, tốc độ .85 như các câu Blink khác | Funny voice, comedic timing · speak |
| 21.75–23.10 (L12, blink) | Okay, yes. | Oh, okay, yes! — tấm phụ đề 2 từ là quá ngắn ("okay" không phải thán từ); thêm "Oh," cho rõ lúc Blink chịu thua; tốc độ .8 như các câu Blink khác | Natural, clear speech · speak |
| 23.41–26.22 (L13, loupe) | Some fireflies flash a secret code! | (giữ nguyên) | Natural, clear speech · speak |
| 26.63–28.05 (L14, blink) | Light up, everyone! | (giữ nguyên) — tốc độ .7 (bản cũ 1: 5,8 âm tiết/s; .75 vẫn 4,0); vào phách sớm hơn nửa phách để còn chỗ trước điệp khúc | Natural, clear speech · speak |
| 28.38–31.00 (L18, loupe) | (không có) | Cold light, beetle wings, secret code! — điệp khúc mới gom ba bí mật (chuẩn 11/2026b): trẻ đọc theo được, nhạc cụ chơi giai điệu dưới câu; lần 1 khi cả vườn nháy theo nhịp dế. Tốc độ .83: ở .765 base.en nghe "beetle wings" thành "be it all wings" và câu dài 3,2 s | Natural, clear speech · speak |
| 32.55–34.85 (L15, albie) | Six legs? In you go! | (giữ nguyên) | Natural, clear speech · speak |
| 37.85–39.46 (L16, loupe) | Is it winking at me? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 42.38–45.00 (L19, loupe) | (không có) | Cold light, beetle wings, secret code! — điệp khúc lần 2 trong 6 s cuối, ngay trước câu hỏi kết (chuẩn 11/2026b); tốc độ .83 như lần 1 | Natural, clear speech · speak |
| 45.38–47.35 (L17, loupe) | Can YOU blink a secret code? (tốc độ .9) | Can YOU blink a secret code? — câu hỏi kết cho trẻ làm theo; tốc độ .79 (ở .765 câu dài 2,04 s, quá 2 s; ở .83 dài 1,65 s nhưng 4,6 âm tiết/s; ở .79 dài 1,97 s); chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| fireflies | /fˈaɪɚflaɪz/ | 3 | âm tiết 1 | âm cuối /z/ hoặc /s/ phải nghe ra; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| firefly | /fˈaɪɚflaɪ/ | 3 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| beetle | /bˈiːɾəl/ | 2 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| secrets | /sˈiːkɹᵻts/ | 2 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| everyone | /ˈɛvɹɪwˌʌn/ | 3 | âm tiết 1 | — |
| wings | /wˈɪŋz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ŋz/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Could your tummy glow?
- L02 (speak): My tummy can!
- L03 (speak): Let's zoom in!
- L04 (speak): Fireflies make cold light!
- L05 (speak): Look! ‖ No fire!
- L06 (speak): Is a firefly a fly?
- L07 (speak): Nope!
- L08 (speak): I'm a little beetle!
- L09 (speak): See? ‖ Beetle wing cases!
- L10 (speak): Blink, ‖ any more secrets?
- L11 (speak): No, ‖ no!
- L12 (speak): Oh, ‖ okay, ‖ yes!
- L13 (speak): Some fireflies flash a secret code!
- L14 (speak): Light up, ‖ everyone!
- L18 (speak): Cold light, ‖ beetle wings, ‖ secret code!
- L15 (speak): Six legs? ‖ In you go!
- L16 (speak): Is it winking at me?
- L19 (speak): Cold light, ‖ beetle wings, ‖ secret code!
- L17 (speak): Can YOU blink a secret code?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Could your tummy glow?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("My tummy can!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Fireflies make cold light!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Look! No fire!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Is a firefly a fly?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("I'm a little beetle!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (4.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("See? Beetle wing cases!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Blink, any more secrets?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("No, no!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Oh, okay, yes!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L13** ("Some fireflies flash a secret code!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L14** ("Light up, everyone!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L18** ("Cold light, beetle wings, secret code!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L15** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L16** ("Is it winking at me?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L19** ("Cold light, beetle wings, secret code!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L17** ("Can YOU blink a secret code?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.0 s · móc · bossa lấp lánh**: Playful Kids Pop, 120 BPM, Bb major, instrumental only. Lead glockenspiel; band: glockenspiel, electric piano, plucked bass; percussion: rim clicks and brushes. Mood: bất ngờ, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **3.8–7.5 s · ánh sáng lạnh**: Cartoon Musical (magical), 112 BPM, Bb major, instrumental only. Lead vibraphone; band: vibraphone, celesta, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **7.5–10.5 s · kẹo dẻo · tíc tắc**: Cartoon Musical (comedy), 112 BPM, Bb major, instrumental only. Lead bassoon; band: bassoon, pizzicato strings, low pizzicato; percussion: woodblock and shaker. Mood: hài hước, chờ đợi. Leave space for a child's voice; end with a clear change into the next scene.
- **10.5–12.5 s · đom đóm là ruồi?**: Playful Kids Pop, 126 BPM, Bb major, instrumental only. Lead flute; band: flute, pizzicato strings, plucked bass; percussion: tom. Mood: thắc mắc, tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.
- **13.0–18.1 s · họ bọ cánh cứng · đồng diễn**: Bouncy Melody, 126 BPM, Bb major, instrumental only. Lead muted trumpet; band: muted trumpet, marimba, plucked bass; percussion: bongos. Mood: bất ngờ, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **18.1–23.0 s · "No!" · Oh, okay, yes**: Cartoon Musical (comedy), 116 BPM, Bb major, instrumental only. Lead xylophone; band: xylophone, accordion, tuba; percussion: cartoon woodblocks. Mood: tinh nghịch, hài. Leave space for a child's voice; end with a clear change into the next scene.
- **23.0–26.0 s · mật mã · hộp nhạc**: Nursery Rhyme, 116 BPM, Bb major, instrumental only. Lead celesta; band: celesta, electric piano, plucked bass; percussion: rim clicks and brushes. Mood: kỳ diệu, bí ẩn vui. Leave space for a child's voice; end with a clear change into the next scene.
- **26.0–31.4 s · cả vườn · điệp khúc 1**: Cartoon Musical (big finish), 120 BPM, Bb major, instrumental only. Lead toy horn; band: toy horn, piano, spiccato strings, tuba; percussion: timpani and snare. Mood: phấn khích, vỡ oà. Leave space for a child's voice; build energy to a big ending.
- **32.2–35.4 s · sổ · bossa sáo**: Catchy Sing-along, 116 BPM, F major, instrumental only. Lead xylophone; band: xylophone, ukulele, plucked bass; percussion: rim clicks and brushes. Mood: vui, thoả mãn. Leave space for a child's voice; end with a clear change into the next scene.
- **35.4–39.5 s · gag · ánh lóe trên kính**: Cartoon Musical (comedy), 112 BPM, Bb major, instrumental only. Lead clarinet; band: clarinet, piano, tuba; percussion: jazz. Mood: ngờ vực, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **39.5–42.0 s · nháy đáp · vui**: Bouncy Melody, 132 BPM, Bb major, instrumental only. Lead marimba; band: marimba, electric piano, plucked bass; percussion: rim clicks and brushes. Mood: vui, ấm áp. Leave space for a child's voice; end with a clear change into the next scene.
- **42.0–45.2 s · điệp khúc 2 · ba sticker**: Catchy Sing-along, 120 BPM, Bb major, instrumental only. Lead steel drum; band: steel drum, marimba, plucked bass; percussion: hand claps and tambourine. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **45.2–47.4 s · câu hỏi kết**: Nursery Rhyme, 120 BPM, Bb major, instrumental only. Lead toy piano; band: toy piano, harp, plucked bass; percussion: claps and tambourine. Mood: tinh nghịch, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.
- **47.4–48.0 s · nối vòng lặp**: Playful Kids Pop, 120 BPM, Bb major, instrumental only. Lead glockenspiel; band: glockenspiel, electric piano, plucked bass; percussion: rim clicks and brushes. Mood: tò mò. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.3 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.0 dBFS dưới lời, -21.4 dBFS ở khoảng trống (toàn dải; nhạc lùi 4.6 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 14.1 dB, L02 15.0 dB, L03 19.6 dB, L04 20.5 dB, L05 20.7 dB, L06 17.1 dB, L07 12.6 dB, L08 20.8 dB, L09 13.5 dB, L10 22.9 dB, L11 26.3 dB, L12 23.2 dB, L13 17.0 dB, L14 15.9 dB, L18 11.9 dB, L15 14.0 dB, L16 24.9 dB, L19 12.6 dB, L17 14.5 dB.
- **SFX:** tiếng động dưới lời -36.5 dBFS RMS (thấp hơn giọng 17 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, flash ×2, land, turn, L02: flare, glint, slots, L03: steps, L04: tick ×3, L06: bubble, hush, L07: pop, hop, L09: clack ×3, L11: flash ×2, L12: blush, L13: code ×3, L14: reply, roll, L18: chorus, sync ×5, L15: slotstamp, zip, count ×3, jump, gulp, pops, L16: wink, L19: chorus, badgepop ×3, L17: recall, liftfly.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.0 s tay, 3.8 s tay, 7.5 s bump, 10.5 s pickup, 12.5 s tay, 13.0 s tay, 18.1 s fill, 23.0 s swell, 26.0 s riser, 31.4 s tay, 32.2 s tay, 35.4 s fill, 39.5 s run, 42.0 s fill, 45.2 s pickup, 47.4 s tay ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | ĐẠT | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | — |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | CẦN NGHE | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | L08: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0) |
| Nhịp hát phù hợp hình ảnh | ĐẠT | âm tiết / giây, nốt ngắn nhất, ngắt ở dấu câu, từ dính nhau · khớp hành động chỉ xem được | — |
| Giọng có cảm xúc, có nhấn nhá | CẦN NGHE | câu nói: dải cao độ ≥ 4 nửa cung, từ nhấn cao hơn cả câu ≥ 0,5 nửa cung (emote.py uốn theo emo của câu) · cảm xúc có hợp tình huống: chỉ nghe được | L05: từ nhấn chưa nổi: đỉnh cao độ +0.4 nửa cung so với cả câu |
| Giữ nhất quán giọng nhân vật | ĐẠT | cao độ trung vị và âm lượng từng câu so với các câu khác của cùng nhân vật | — |
| Không bị nhạc nền che lấp | CẦN NGHE | lời hơn nhạc + tiếng động ≥ 10 dB ở dải 300–4000 Hz (stem cuối) | L18: lời hơn nhạc + tiếng động 11.9 dB (sát ngưỡng 10) |
| Phụ đề khớp 100% với lời thoại | ĐẠT | chữ trên phụ đề = lời; chữ hiện đúng lúc hát (± 0,3 s); khẩu hình đủ khung | — |

**Chỉ nghe / xem được (điền tay khi duyệt):**

- [ ] Giai điệu tự nhiên, hợp cảm xúc từng cảnh (không chỉ "nghe vui")
- [ ] Giọng không robot, không chuột chip; vibrato vừa phải; không thấy dấu autotune
- [ ] Giọng hát nghe như chính nhân vật, giữ cùng âm sắc giữa các đoạn
- [ ] Lời hát khớp hành động và khẩu hình
- [ ] Nếu một tiêu chí không đạt: chỉ tạo lại đúng câu đó (`sing.py --only <id>`)

