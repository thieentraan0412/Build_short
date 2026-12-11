# SHORT-010 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 18 câu · **0 lỗi đã xác nhận** · 5 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| 0.13–1.99 (L01) | Could you see behind your head? | Rhythm: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 2.20–3.47 (L02) | Hey! How did it see me? | Rhythm: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 11.88–13.25 (L06) | Can I sneak up on it? | Rhythm: nói nhanh: 4.7 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 22.00–23.25 (L10) | Hi there, everybody! | Rhythm: nói nhanh: 6.1 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |
| 33.95–35.43 (L13) | Can I hold the lens now? | Rhythm: nói nhanh: 4.3 âm tiết/s trên đoạn có tiếng (> 4.0) | CẦN NGHE | pace thấp hơn cho câu này (giọng Dot có pitch +3,5 nửa cung nên nhanh hơn speed ~22 %), dời câu sau, hoặc bớt chữ |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–1.99 (L01, loupe) | Could you see behind your head? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.20–3.47 (L02, crumb) | Hey! How did it see me? | (giữ nguyên) | Natural, clear speech · speak |
| 4.46–5.46 (L03, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.85–8.19 (L04, loupe) | Its eyes cover most of its head! | (giữ nguyên) | Natural, clear speech · speak |
| 8.44–10.65 (L05, loupe) | So it sees almost all around! | (giữ nguyên) | Natural, clear speech · speak |
| 11.88–13.25 (L06, crumb) | Can I sneak up on it? | (giữ nguyên) | Natural, clear speech · speak |
| 14.06–14.69 (L07, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 14.97–17.01 (L08, loupe) | It can even fly backwards! | (giữ nguyên) | Natural, clear speech · speak |
| 18.96–21.72 (L09, loupe) | Each eye has thousands of tiny eyes! | (giữ nguyên) | Natural, clear speech · speak |
| 22.00–23.25 (L10, crumb) | Hi, everybody! | Hi there, everybody! — tấm phụ đề 2 từ là quá ngắn ("everybody" không phải thán từ); "Hi there," vẫn là lời chào vui của Crumb | Natural, clear speech · speak |
| 23.63–26.54 (L17, loupe) | (không có) | Big eyes, tiny eyes, flying backwards! — điệp khúc mới gom ba bí mật (chuẩn 11/2026b): trẻ đọc theo được, nhạc cụ chơi giai điệu dưới câu; lần 1 khi hàng nghìn Crumb tí hon nhảy theo trong mắt kép. Tốc độ .83: ở .765 câu dài 3,48 s (quá 3,4 s của điệp khúc) | Natural, clear speech · speak |
| 27.02–28.71 (L11, loupe) | That's a lot of Crumbs! | (giữ nguyên) | Natural, clear speech · speak |
| 30.40–32.70 (L12, albie) | Six legs? In you go! | (giữ nguyên) | Natural, clear speech · speak |
| 33.95–35.43 (L13, crumb) | Can I hold the lens now? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 35.65–36.95 (L14, loupe) | Not yet! | Not yet, Crumb! — tấm phụ đề 2 từ là quá ngắn; gọi tên Crumb cho rõ ai được trả lời (như SHORT-004) | Funny voice, comedic timing · speak |
| 39.85–41.02 (L15, crumb) | One, two, three, boo! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 42.03–44.94 (L18, loupe) | (không có) | Big eyes, tiny eyes, flying backwards! — điệp khúc lần 2 trong 6 s cuối, ngay trước câu hỏi kết (chuẩn 11/2026b): ba sticker bí mật bật lên trên trời theo ba cụm từ | Natural, clear speech · speak |
| 45.42–47.37 (L16, loupe) | Can YOU see who's behind me? (tốc độ .9) | Can YOU see who's behind me? — câu hỏi kết cho trẻ trả lời to ("Crumb!"): tốc độ .792 (ở .765 câu dài 2,12 s, quá 2 s; ở .846 dài 1,64 s nhưng 4,5 âm tiết/s); chữ YOU viết hoa trên phụ đề, TTS đọc chữ thường | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| its | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| backwards | /bˈækwɚdz/ | 2 | âm tiết 1 | giữ rõ âm cuối /dz/ |
| each | /ˈiːtʃ/ | 1 | âm tiết 1 | giữ rõ âm cuối /tʃ/ |
| thousands | /θˈaʊzəndz/ | 2 | âm tiết 1 | giữ rõ âm cuối /dz/ |
| everybody | /ˈɛvɹɪbˌɑːdi/ | 5 | âm tiết 1 | — |
| that's | /ðˈæts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| crumbs | /kɹˈʌmz/ | 1 | âm tiết 1 | giữ rõ âm cuối /mz/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| lens | /lˈɛnz/ | 1 | âm tiết 1 | giữ rõ âm cuối /nz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Could you see behind your head?
- L02 (speak): Hey! ‖ How did it see me?
- L03 (speak): Let's zoom in!
- L04 (speak): Its eyes cover most of its head!
- L05 (speak): So it sees almost all around!
- L06 (speak): Can I sneak up on it?
- L07 (speak): Nope!
- L08 (speak): It can even fly backwards!
- L09 (speak): Each eye has thousands of tiny eyes!
- L10 (speak): Hi there, ‖ everybody!
- L17 (speak): Big eyes, ‖ tiny eyes, ‖ flying backwards!
- L11 (speak): That's a lot of Crumbs!
- L12 (speak): Six legs? ‖ In you go!
- L13 (speak): Can I hold the lens now?
- L14 (speak): Not yet, ‖ Crumb!
- L15 (speak): One, ‖ two, ‖ three, ‖ boo!
- L18 (speak): Big eyes, ‖ tiny eyes, ‖ flying backwards!
- L16 (speak): Can YOU see who's behind me?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Could you see behind your head?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Hey! How did it see me?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (4.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Its eyes cover most of its head!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("So it sees almost all around!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Can I sneak up on it?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (4.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("It can even fly backwards!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Each eye has thousands of tiny eyes!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Hi there, everybody!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (5.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L17** ("Big eyes, tiny eyes, flying backwards!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("That's a lot of Crumbs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L13** ("Can I hold the lens now?", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (4.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L14** ("Not yet, Crumb!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L15** ("One, two, three, boo!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L18** ("Big eyes, tiny eyes, flying backwards!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L16** ("Can YOU see who's behind me?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.5 s · móc · Crumb rón rén**: Cartoon Musical (comedy), 120 BPM, Eb major, instrumental only. Lead pizzicato strings; band: pizzicato strings, bassoon, low pizzicato; percussion: woodblock and shaker. Mood: tinh nghịch, bất ngờ. Leave space for a child's voice; end with a clear change into the next scene.
- **4.3–8.3 s · bí mật 1 · mắt chiếm gần hết đầu**: Cartoon Musical (magical), 108 BPM, Eb major, instrumental only. Lead glockenspiel; band: glockenspiel, harp, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **8.3–11.7 s · Crumb đi một vòng, mắt theo mãi**: Cartoon Musical (comedy), 116 BPM, Eb major, instrumental only. Lead clarinet; band: clarinet, pizzicato strings, tuba; percussion: cartoon woodblocks. Mood: buồn cười, bị bắt quả tang. Leave space for a child's voice; end with a clear change into the next scene.
- **11.7–13.3 s · bí mật 2 · "Can I sneak up on it?"**: Bouncy Melody, 120 BPM, Eb major, instrumental only. Lead low bassoon; band: low bassoon, low pizzicato, upright bass; percussion: brushes. Mood: tinh nghịch, háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **14.0–17.0 s · "Nope!" · Zip bay lùi**: Bouncy Melody, 132 BPM, Eb major, instrumental only. Lead xylophone; band: xylophone, marimba, plucked bass; percussion: samba. Mood: bất ngờ, phấn khích. Leave space for a child's voice; end with a clear change into the next scene.
- **17.0–18.8 s · đứng yên giữa trời**: Cartoon Musical (magical), 108 BPM, Ab major, instrumental only. Lead vibraphone; band: vibraphone, harp, plucked bass; percussion: no drums. Mood: ngạc nhiên, lơ lửng. Leave space for a child's voice; end with a clear change into the next scene.
- **18.8–21.8 s · vào mắt kép**: Nursery Rhyme, 108 BPM, Eb major, instrumental only. Lead toy piano; band: toy piano, celesta, plucked bass; percussion: triangle and soft shaker. Mood: kinh ngạc. Leave space for a child's voice; build energy to a big ending.
- **21.8–23.6 s · hàng nghìn Crumb tí hon**: Catchy Sing-along, 124 BPM, Eb major, instrumental only. Lead marimba; band: marimba, ukulele, plucked bass; percussion: samba. Mood: vui sướng, buồn cười. Leave space for a child's voice; build energy to a big ending.
- **23.6–26.7 s · điệp khúc 1 · nghìn Crumb nhảy**: Cartoon Musical (big finish), 124 BPM, Eb major, instrumental only. Lead trumpet; band: trumpet, spiccato strings, tuba; percussion: timpani and snare. Mood: phấn khích, vỡ oà. Leave space for a child's voice; build energy to a big ending.
- **26.7–29.1 s · "That's a lot of Crumbs!"**: Cartoon Musical (comedy), 124 BPM, Eb major, instrumental only. Lead trombone; band: trombone, piano, tuba; percussion: march. Mood: buồn cười. Leave space for a child's voice; build energy to a big ending.
- **30.1–33.2 s · sổ · samba**: Cartoon Musical (big finish), 116 BPM, Eb major, instrumental only. Lead toy horn; band: toy horn, marimba, plucked bass; percussion: samba. Mood: tự hào, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **33.2–37.6 s · gag · "Can I hold the lens now?"**: Catchy Sing-along, 112 BPM, Ab major, instrumental only. Lead accordion; band: accordion, ukulele, plucked bass; percussion: brushes. Mood: nũng nịu, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **37.6–40.2 s · gag · lại rón rén**: Cartoon Musical (comedy), 120 BPM, Eb major, instrumental only. Lead pizzicato strings; band: pizzicato strings, bassoon, low pizzicato; percussion: woodblock and shaker. Mood: tinh nghịch, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **40.2–42.0 s · "…boo!" · giật bắn**: Cartoon Musical (comedy), 124 BPM, Eb major, instrumental only. Lead flute; band: flute, ukulele, plucked bass; percussion: bongos. Mood: háo hức → bất ngờ vui. Leave space for a child's voice; end with a clear change into the next scene.
- **42.0–45.3 s · điệp khúc 2 · ba sticker**: Catchy Sing-along, 124 BPM, Eb major, instrumental only. Lead steel drum; band: steel drum, marimba, plucked bass; percussion: samba. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **45.3–47.4 s · câu hỏi kết**: Playful Kids Pop, 124 BPM, Eb major, instrumental only. Lead kazoo; band: kazoo, ukulele, tuba; percussion: hand claps and shaker. Mood: vui, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.
- **47.4–48.0 s · lại rón rén (nối vòng lặp)**: Cartoon Musical (comedy), 120 BPM, Eb major, instrumental only. Lead pizzicato strings; band: pizzicato strings, bassoon, low pizzicato; percussion: woodblock and shaker. Mood: tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.4 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -25.8 dBFS dưới lời, -22.9 dBFS ở khoảng trống (toàn dải; nhạc lùi 2.9 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.2 dB, L02 24.0 dB, L03 20.5 dB, L04 17.0 dB, L05 18.7 dB, L06 25.8 dB, L07 12.5 dB, L08 12.3 dB, L09 15.5 dB, L10 21.7 dB, L17 12.3 dB, L11 14.4 dB, L12 13.7 dB, L13 32.5 dB, L14 25.8 dB, L15 20.5 dB, L18 12.2 dB, L16 12.5 dB.
- **SFX:** tiếng động dưới lời -38.0 dBFS RMS (thấp hơn giọng 19 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, tiptoe ×3, peek, zip, startle, bump, turn, L02: slots, L04: shine, sparkle, L05: tiptoe ×5, peek ×3, giggle, L06: tiptoe ×3, L07: rewind, flop, L08: zip, rewind, hover, L09: dive, facets, pop, popup, L10: wave, L17: chorus, dance ×3, raspberry, L11: giggle, L12: count ×3, jump, gulp, pops, L14: swish, L15: rewind, tap, L18: chorus, badgepop ×3, L16: tiptoe ×2, zip, recall.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.5 s tay, 4.3 s tay, 8.3 s fill, 11.7 s fill, 13.3 s tay, 14.0 s tay, 17.0 s swell, 18.8 s pickup, 21.8 s riser, 23.6 s swell, 26.7 s drop, 29.1 s tay, 30.1 s tay, 33.2 s fill, 37.6 s tay, 40.2 s fill, 42.0 s riser, 45.3 s pickup, 47.4 s tay ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | ĐẠT | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | — |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | CẦN NGHE | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | L01: nói nhanh: 4.1 âm tiết/s trên đoạn có tiếng (> 4.0); L02: nói nhanh: 5.2 âm tiết/s trên đoạn có tiếng (> 4.0); L06: nói nhanh: 4.7 âm tiết/s trên đoạn có tiếng (> 4.0); L10: nói nhanh: 6.1 âm tiết/s trên đoạn có tiếng (> 4.0) |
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

