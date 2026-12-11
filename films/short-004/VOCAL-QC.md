# SHORT-004 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 18 câu · **0 lỗi đã xác nhận** · 4 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| 12.03–13.11 (L07) | Tap, tap, hello! | Rhythm: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 14.75–16.01 (L08) | So, they follow a map? | Pronunciation: xác suất thấp ở cả hai mô hình (< 0,5): "so" | CẦN NGHE | nghe kỹ các từ này |
| 14.75–16.01 (L08) | So, they follow a map? | Rhythm: nói nhanh: 5.1 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 38.80–39.84 (L15) | I can carry it! | Rhythm: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–2.07 (L01, loupe) | Could you smell with your fingers? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.38–3.73 (L02, crumb) | Ants can! Well, sort of! | (giữ nguyên) | Natural, clear speech · speak |
| 5.07–6.85 (L04, loupe) | This is Crumb, the ant! | (giữ nguyên) | Natural, clear speech · speak |
| 7.21–8.21 (L05, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 8.82–10.82 (L06, loupe) | Ants sniff with their antennae! | (giữ nguyên) | Natural, clear speech · speak |
| 12.03–13.11 (L07, crumb) | Tap, tap, hello! | (giữ nguyên) | Natural, clear speech · speak |
| 14.75–16.01 (L08, crumb) | So, they follow a map? | (giữ nguyên) | Natural, clear speech · speak |
| 16.82–17.44 (L09, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.88–19.74 (L10, loupe) | They follow a smell trail! | (giữ nguyên) | Natural, clear speech · speak |
| 20.13–22.82 (L03, loupe) | Big secrets of tiny bugs! (câu của nhạc hiệu 2 s, đã bỏ) | Sniff with antennae, follow the trail! — điệp khúc mới gom bí mật 1 và 2 (chuẩn 11/2026b): đọc theo được, nhạc cụ chơi giai điệu dưới câu; logo 0,8 s không lời | Natural, clear speech · speak |
| 25.69–27.87 (L11, loupe) | Some ants keep tiny cows! | (giữ nguyên) | Natural, clear speech · speak |
| 28.10–29.76 (L17, crumb) | (không có) | They give sweet drops, like milk! — nói rõ nghĩa ẩn dụ "tiny cows" cho trẻ 4–8 tuổi (QUALITY.md §3); nguồn: kiến "milk" giọt ngọt (honeydew) từ rệp (FACTS.md §4) | Natural, clear speech · speak |
| 31.45–33.75 (L12, albie) | Six legs? In you go! | (giữ nguyên) | Natural, clear speech · speak |
| 34.85–36.19 (L13, crumb) | Can I hold the lens? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 36.45–37.83 (L14, loupe) | Not yet! | Not yet, Crumb! — tấm phụ đề 2 từ là quá ngắn (không phải thán từ); thêm tên Crumb cho ấm | Funny voice, comedic timing · speak |
| 38.80–39.84 (L15, crumb) | I can carry it! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 42.13–44.82 (L18, loupe) | Sniff with antennae, follow the trail! | (giữ nguyên) | Natural, clear speech · speak |
| 45.13–46.87 (L16, loupe) | What can YOU smell right now? (tốc độ .9) | What can YOU smell right now? — câu hỏi kết cho trẻ trả lời to; đọc ở tốc độ lời dẫn .765 như SHORT-015, vẫn ≤ 2 s; chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| ants | /ˈænts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| antennae | /æntˈɛniː/ | 3 | âm tiết 2 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| so | /sˈoʊ/ | 1 | âm tiết 1 | Whisper từng nghe chưa chắc |
| drops | /dɹˈɑːps/ | 1 | âm tiết 1 | giữ rõ âm cuối /ps/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| lens | /lˈɛnz/ | 1 | âm tiết 1 | giữ rõ âm cuối /nz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Could you smell with your fingers?
- L02 (speak): Ants can! ‖ Well, ‖ sort of!
- L04 (speak): This is Crumb, ‖ the ant!
- L05 (speak): Let's zoom in!
- L06 (speak): Ants sniff with their antennae!
- L07 (speak): Tap, ‖ tap, ‖ hello!
- L08 (speak): So, ‖ they follow a map?
- L09 (speak): Nope!
- L10 (speak): They follow a smell trail!
- L03 (speak): Sniff with antennae, ‖ follow the trail!
- L11 (speak): Some ants keep tiny cows!
- L17 (speak): They give sweet drops, ‖ like milk!
- L12 (speak): Six legs? ‖ In you go!
- L13 (speak): Can I hold the lens?
- L14 (speak): Not yet, ‖ Crumb!
- L15 (speak): I can carry it!
- L18 (speak): Sniff with antennae, ‖ follow the trail!
- L16 (speak): What can YOU smell right now?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Could you smell with your fingers?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Ants can! Well, sort of!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("This is Crumb, the ant!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Ants sniff with their antennae!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Tap, tap, hello!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("So, they follow a map?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (4.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("They follow a smell trail!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Sniff with antennae, follow the trail!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("Some ants keep tiny cows!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L17** ("They give sweet drops, like milk!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L13** ("Can I hold the lens?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L14** ("Not yet, Crumb!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L15** ("I can carry it!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (4.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L18** ("Sniff with antennae, follow the trail!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L16** ("What can YOU smell right now?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.9 s · móc · diễu hành nhón chân**: Playful Kids Pop, 120 BPM, F major, instrumental only. Lead glockenspiel; band: glockenspiel, pizzicato strings, tuba; percussion: march. Mood: tò mò, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **4.7–8.7 s · Crumb ra mắt · second-line**: Catchy Sing-along, 112 BPM, F major, instrumental only. Lead trumpet; band: trumpet, trombone, tuba; percussion: second. Mood: tự hào, háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **8.7–11.0 s · hạt mùi bay vào râu**: Cartoon Musical (magical), 112 BPM, F major, instrumental only. Lead flute; band: flute, celesta, harp, plucked bass; percussion: triangle and soft shaker. Mood: kỳ diệu, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **11.0–14.3 s · tap, tap · nhảy chân sáo**: Playful Kids Pop, 112 BPM, F major, instrumental only. Lead xylophone; band: xylophone, ukulele, low pizzicato; percussion: hand claps and shaker. Mood: vui, thân thiện. Leave space for a child's voice; end with a clear change into the next scene.
- **14.3–17.5 s · tấm bản đồ · "Nope!"**: Cartoon Musical (comedy), 116 BPM, F major, instrumental only. Lead muted trumpet; band: muted trumpet, piano, tuba; percussion: woodblock and shaker. Mood: tò mò, tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.
- **17.8–20.1 s · đường mùi sáng lên**: Cartoon Musical (magical), 120 BPM, F major, instrumental only. Lead small bells; band: small bells, harp, glockenspiel, plucked bass; percussion: triangle and soft shaker. Mood: kỳ diệu, vỡ lẽ. Leave space for a child's voice; end with a clear change into the next scene.
- **20.1–23.1 s · điệp khúc 1 · đàn kiến diễu hành**: Cartoon Musical (big finish), 120 BPM, F major, instrumental only. Lead xylophone; band: xylophone, spiccato strings, tuba; percussion: march. Mood: phiêu lưu, vỡ oà. Leave space for a child's voice; build energy to a big ending.
- **24.2–27.0 s · trại rệp · second-line**: Catchy Sing-along, 112 BPM, F major, instrumental only. Lead clarinet; band: clarinet, toy horn, tuba; percussion: second. Mood: vui, ngạc nhiên. Leave space for a child's voice; end with a clear change into the next scene.
- **27.0–30.3 s · TINY COWS · like milk**: Cartoon Musical (comedy), 112 BPM, F major, instrumental only. Lead glockenspiel; band: glockenspiel, accordion, tuba; percussion: hand claps and tambourine. Mood: phấn khích, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **31.2–34.1 s · sổ · ukulele nắng**: Catchy Sing-along, 124 BPM, F major, instrumental only. Lead accordion; band: accordion, ukulele, plucked bass; percussion: hand claps and tambourine. Mood: tự hào, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **34.1–37.9 s · gag · Can I hold the lens?**: Bouncy Melody, 124 BPM, F major, instrumental only. Lead steel drum; band: steel drum, marimba, low pizzicato; percussion: hand claps and shaker. Mood: nài nỉ, tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.
- **37.9–40.0 s · gag · I can carry it!**: Bouncy Melody, 132 BPM, F major, instrumental only. Lead kazoo; band: kazoo, pizzicato strings, tuba; percussion: cartoon woodblocks. Mood: hồi hộp vui, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **40.5–41.6 s · ngón tay ngửi kem**: Cartoon Musical (comedy), 124 BPM, F major, instrumental only. Lead toy horn; band: toy horn, piano, tuba; percussion: brushes. Mood: buồn cười, ấm. Leave space for a child's voice; end with a clear change into the next scene.
- **41.6–45.0 s · điệp khúc 2 · đàn kiến diễu hành vào**: Cartoon Musical (big finish), 120 BPM, F major, instrumental only. Lead xylophone; band: xylophone, spiccato strings, tuba; percussion: march. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **45.0–46.9 s · câu hỏi kết**: Nursery Rhyme, 120 BPM, F major, instrumental only. Lead celesta; band: celesta, harp, plucked bass; percussion: triangle and soft shaker. Mood: tinh nghịch, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.
- **46.9–48.0 s · nối vòng lặp**: Playful Kids Pop, 120 BPM, F major, instrumental only. Lead glockenspiel; band: glockenspiel, pizzicato strings, tuba; percussion: march. Mood: tò mò. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -20.8 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.0 dBFS dưới lời, -22.1 dBFS ở khoảng trống (toàn dải; nhạc lùi 3.9 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.4 dB, L02 19.1 dB, L04 15.7 dB, L05 20.9 dB, L06 19.6 dB, L07 18.4 dB, L08 15.2 dB, L09 12.1 dB, L10 17.9 dB, L03 12.2 dB, L11 14.4 dB, L17 17.3 dB, L12 13.1 dB, L13 23.2 dB, L14 21.3 dB, L15 16.6 dB, L18 12.6 dB, L16 17.3 dB.
- **SFX:** tiếng động dưới lời -37.6 dBFS RMS (thấp hơn giọng 17 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, sniff ×2, popup, blip, L02: slots, swipe, swish, L04: thud, L05: punch, scent, L07: tap ×2, textpop, L09: buzzer, swish, L10: textpop, glide, L03: march ×5, chorus, roll, freeze, steps, L11: blip, L17: blip, fall, L12: slotstamp, count ×3, gulp, pops, L14: wiggle, L15: windup, wobble, fall, L18: chorus, march ×5, badgepop ×2, L16: march, recall, ringiris.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.9 s tay, 4.7 s tay, 8.7 s swell, 11.0 s bump, 14.3 s bump, 17.5 s tay, 17.8 s tay, 20.1 s riser, 23.1 s tay, 24.2 s tay, 27.0 s fill, 30.3 s tay, 31.2 s tay, 34.1 s tail, 37.9 s fill, 40.0 s tay, 40.5 s tay, 41.6 s bump, 45.0 s swell, 46.9 s tay ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | CẦN NGHE | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | L08: xác suất thấp ở cả hai mô hình (< 0,5): "so" |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | CẦN NGHE | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | L07: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0); L08: nói nhanh: 5.1 âm tiết/s trên đoạn có tiếng (> 4.0); L15: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0) |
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

