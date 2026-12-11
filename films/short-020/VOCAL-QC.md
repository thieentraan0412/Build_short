# SHORT-020 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 14 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.30–2.15 (L01, spindle) | Is a spider a bug? | (giữ nguyên) — tốc độ chuẩn của Spindle (.95) đọc 5,8 âm tiết/s (> 4,0 cho trẻ 4–8 tuổi): .684, cả hai Whisper đúng | Energetic, playful speech · speak |
| 3.92–4.92 (L02, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.35–9.66 (L03, dot) | One, two, three, four, five, six, seven, eight legs! | (giữ nguyên) — đếm chậm, mỗi số một nhịp (QUALITY.md §9.7: mỗi số ≥ 0,35 s; dấu phẩy cho các số cách nhau 0,28–0,36 s, dấu "..." cho 0,36–0,52 s), hình bật số theo mốc từ thật | Natural, clear speech · speak |
| 9.87–13.35 (L04, loupe) | Bugs have six legs. Spiders have eight! | (giữ nguyên) | Natural, clear speech · speak |
| 13.54–17.49 (L05, loupe) | Bugs have three body parts. Spiders have two! | (giữ nguyên) | Natural, clear speech · speak |
| 18.08–20.93 (L06, loupe) | Eight legs, two parts? Not a bug! | (giữ nguyên) | Natural, clear speech · speak |
| 22.38–23.89 (L07, loupe) | Wow! Eight of me! | (giữ nguyên) | Natural, clear speech · speak |
| 24.79–26.99 (L08, loupe) | Many spiders have eight eyes! | (giữ nguyên) | Natural, clear speech · speak |
| 29.45–31.07 (L09, albie) | BZZT! Not a bug! | (giữ nguyên) — Kokoro đánh vần "BZZT"/"Bzzt" thành B-Z-Z-T (2,65 s, base.en nghe "BeZT", small.en nghe "B-Z-Z-T"): đọc "Buzz!" (cả hai Whisper đúng, 1,62 s), tiếng còi "bzzt" là tiếng động; phụ đề giữ câu cửa miệng của kênh | Natural, clear speech · speak |
| 32.25–33.78 (L14, dot) | Wow, a silk sticker! | Wow! A silk sticker! — gag dài 4,4 s không lời: Dot reo lên lúc Spindle dệt xong; "Wow," ở .72–.765 base.en nghe "stick area", "Wow!" ở .8 cả hai Whisper đúng | Funny voice, comedic timing · speak |
| 35.40–37.14 (L10, spindle) | Is it my turn yet? | (giữ nguyên) — tốc độ chuẩn đọc 5,2 âm tiết/s: .684; emo playful nâng giọng Spindle lên 183 Hz (gần Miss Loupe 2 nửa cung): happy, uốn nhẹ .5; bỏ từ nhấn (từ nhấn của câu hỏi không nổi) | Funny voice, comedic timing · speak |
| 37.35–37.98 (L11, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 40.12–42.98 (L12, loupe) | Eight legs, two parts? Not a bug! | (giữ nguyên) | Natural, clear speech · speak |
| 43.15–45.04 (L13, loupe) | Spider legs... six or eight? | Spider legs, six or eight? — dấu "..." làm câu dài 2,5 s (> 2 s) và base.en nghe thừa "and" ở đầu câu; bỏ dấu, đọc .83 (ở .81 base.en nghe thừa "A" ở đầu câu; .83 cả hai Whisper đúng, 1,89 s) | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| spider | /spˈaɪdɚ/ | 2 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| bugs | /bˈʌɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| parts | /pˈɑːɹts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Is a spider a bug?
- L02 (speak): Let's zoom in!
- L03 (speak): One, ‖ two, ‖ three, ‖ four, ‖ five, ‖ six, ‖ seven, ‖ eight legs!
- L04 (speak): Bugs have six legs. ‖ Spiders have eight!
- L05 (speak): Bugs have three body parts. ‖ Spiders have two!
- L06 (speak): Eight legs, ‖ two parts? ‖ Not a bug!
- L07 (speak): Wow! ‖ Eight of me!
- L08 (speak): Many spiders have eight eyes!
- L09 (speak): BZZT! ‖ Not a bug!
- L14 (speak): Wow! ‖ A silk sticker!
- L10 (speak): Is it my turn yet?
- L11 (speak): Nope!
- L12 (speak): Eight legs, ‖ two parts? ‖ Not a bug!
- L13 (speak): Spider legs, ‖ six or eight?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Is a spider a bug?", spoken): Spindle, a small spider: warm, low, slightly dramatic female voice, American English, about 157 Hz. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("One, two, three, four, five, six, seven, eight legs!", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Bugs have six legs. Spiders have eight!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Bugs have three body parts. Spiders have two!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Eight legs, two parts? Not a bug!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Wow! Eight of me!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Many spiders have eight eyes!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("BZZT! Not a bug!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L14** ("Wow! A silk sticker!", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Is it my turn yet?", spoken): Spindle, a small spider: warm, low, slightly dramatic female voice, American English, about 157 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Eight legs, two parts? Not a bug!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L13** ("Spider legs, six or eight?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.0 s · móc · Spindle lộn ngược trước kính**: Playful Kids Pop, 120 BPM, G major, instrumental only. Lead accordion; band: accordion, banjo, plucked bass; percussion: frame drum and tambourine. Mood: bất ngờ, tò mò. Leave space for a child's voice; end with a clear change into the next scene.
- **3.8–9.8 s · Dot đếm tám chân**: Bouncy Melody, 126 BPM, G major, instrumental only. Lead xylophone; band: xylophone, ukulele, low pizzicato; percussion: woodblock and shaker. Mood: hào hứng, đếm theo. Leave space for a child's voice; end with a clear change into the next scene.
- **9.8–13.4 s · 6 chân và 8 chân**: Cartoon Musical (comedy), 126 BPM, G major, instrumental only. Lead marimba; band: marimba, high piano, plucked bass; percussion: cartoon woodblocks. Mood: buồn cười, so sánh. Leave space for a child's voice; end with a clear change into the next scene.
- **13.4–18.2 s · ba phần thân, hai phần thân**: Nursery Rhyme, 116 BPM, G major, instrumental only. Lead clarinet; band: clarinet, piano, upright bass; percussion: rim clicks and brushes. Mood: tò mò, rõ ràng. Leave space for a child's voice; end with a clear change into the next scene.
- **18.2–21.7 s · điệp khúc 1**: Catchy Sing-along, 124 BPM, G major, instrumental only. Lead flute; band: flute, banjo, glockenspiel, plucked bass; percussion: frame drum and tambourine. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **21.7–24.7 s · tám mắt · tám Miss Loupe**: Cartoon Musical (magical), 112 BPM, G major, instrumental only. Lead celesta; band: celesta, vibraphone, upright bass; percussion: rim clicks and brushes. Mood: kỳ diệu, ngạc nhiên. Leave space for a child's voice; end with a clear change into the next scene.
- **24.7–27.2 s · tám mắt chớp lần lượt**: Nursery Rhyme, 112 BPM, G major, instrumental only. Lead toy piano; band: toy piano, harp, low pizzicato; percussion: triangle and soft shaker. Mood: dễ thương, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **27.2–31.6 s · sổ · "BZZT! Not a bug!"**: Cartoon Musical (big finish), 132 BPM, G major, instrumental only. Lead trumpet; band: trumpet, ukulele, tuba; percussion: frame drum and tambourine. Mood: cao trào, buồn cười. Leave space for a child's voice; build energy to a big ending.
- **31.6–34.5 s · gag · sticker bằng tơ**: Cartoon Musical (comedy), 120 BPM, G major, instrumental only. Lead bassoon; band: bassoon, ukulele, tuba; percussion: cartoon woodblocks. Mood: tinh nghịch, hồi hộp vui. Leave space for a child's voice; end with a clear change into the next scene.
- **35.2–38.6 s · "Is it my turn yet?" — "Nope!"**: Cartoon Musical (comedy), 116 BPM, G major, instrumental only. Lead kazoo; band: kazoo, accordion, plucked bass; percussion: hand claps and tambourine. Mood: buồn cười, đáng yêu. Leave space for a child's voice; end with a clear change into the next scene.
- **38.6–40.0 s · Spindle đu tơ**: Cartoon Musical (magical), 126 BPM, G major, instrumental only. Lead spiccato strings; band: spiccato strings, high piano, low pizzicato; percussion: bongos. Mood: phấn khởi. Leave space for a child's voice; end with a clear change into the next scene.
- **40.0–43.1 s · điệp khúc 2**: Catchy Sing-along, 124 BPM, G major, instrumental only. Lead flute; band: flute, banjo, glockenspiel, plucked bass; percussion: frame drum and tambourine. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **43.1–46.0 s · CTA · vòng lặp**: Catchy Sing-along, 120 BPM, G major, instrumental only. Lead steel drum; band: steel drum, banjo, plucked bass; percussion: hand claps and shaker. Mood: mời gọi, vui. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.6 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -27.7 dBFS dưới lời, -21.1 dBFS ở khoảng trống (toàn dải; nhạc lùi 6.6 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 16.8 dB, L02 17.5 dB, L03 19.7 dB, L04 14.4 dB, L05 13.4 dB, L06 12.2 dB, L07 18.1 dB, L08 16.7 dB, L09 13.5 dB, L14 16.7 dB, L10 24.5 dB, L11 15.1 dB, L12 13.2 dB, L13 15.0 dB.
- **SFX:** tiếng động dưới lời -36.9 dBFS RMS (thấp hơn giọng 17 dB); cue rơi vào giữa câu (gộp theo loại): L01: land, popup, twirl, L03: count ×8, textpop, L04: sixpop, legwave, lensslide, L05: swipe, slotstamp, partpop ×5, textpop, L06: slotstamp, chorus, slotbounce ×2, qpop, tap ×5, lensdown, L07: eyepop ×7, L08: wink ×8, L09: bzzt, yoyo, L14: sparkle, tiptoe, stick, L11: nope, peel, L12: badgepop ×3, tap ×5, L13: wiggle.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.0 s tay, 3.8 s tay, 9.8 s fill, 13.4 s swell, 18.2 s pickup, 21.7 s gliss, 24.7 s tail, 27.2 s riser, 31.6 s run, 34.5 s tay, 35.2 s tay, 38.6 s riser, 40.0 s pickup, 43.1 s run ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

