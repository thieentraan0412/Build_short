# SHORT-001 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 17 câu · **0 lỗi đã xác nhận** · 5 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| 0.38–2.22 (L01) | Can you taste with your feet? | Pronunciation: xác suất thấp ở cả hai mô hình (< 0,5): "can" | CẦN NGHE | nghe kỹ các từ này |
| 0.38–2.22 (L01) | Can you taste with your feet? | Synchronization: lời hơn nhạc + tiếng động 11.4 dB (sát ngưỡng 10) | CẦN NGHE | nghe xem có bị che không |
| 8.80–10.51 (L07) | Sweet! Time to eat! | Synchronization: lời hơn nhạc + tiếng động 11.5 dB (sát ngưỡng 10) | CẦN NGHE | nghe xem có bị che không |
| 14.05–15.18 (L10) | On its head? | Pronunciation: xác suất thấp ở cả hai mô hình (< 0,5): "on" | CẦN NGHE | nghe kỹ các từ này |
| 29.19–30.93 (L15) | The dance shows the way! | Synchronization: lời hơn nhạc + tiếng động 10.9 dB (sát ngưỡng 10) | CẦN NGHE | nghe xem có bị che không |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.38–2.22 (L01, loupe) | Can you taste with your feet? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.38–3.92 (L02, loupe) | Butterflies can! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 4.91–5.91 (L05, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 6.30–8.63 (L06, loupe) | Tiny taste spots on its feet tell it right away: | Tiny taste spots on its feet! — gọn lại cho trẻ 4–8 tuổi và cho giọng .765 (câu cũ 2,7 s ở .9); "right away" đã thấy trên hình: vòi duỗi ra ngay | Natural, clear speech · speak |
| 8.80–10.51 (L07, loupe) | Sweet! Time to eat! | (giữ nguyên) | Natural, clear speech · speak |
| 12.24–13.88 (L09, loupe) | Where are its ears? | (giữ nguyên) | Natural, clear speech · speak |
| 14.05–15.18 (L10, loupe) | On its head? | (giữ nguyên) | Natural, clear speech · speak |
| 15.86–16.49 (L11, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.15–19.77 (L12, loupe) | A cricket's ears are on its front legs! | (giữ nguyên) | Natural, clear speech · speak |
| 19.93–22.31 (L08, loupe) | (không có) | Tasting feet and hearing legs! — điệp khúc mới gom hai bí mật ở chân (chuẩn 11/2026b): đọc theo được, nhạc cụ chơi giai điệu dưới câu | Natural, clear speech · speak |
| 24.15–25.90 (L13, loupe) | Honeybees can't talk, | (giữ nguyên) | Natural, clear speech · speak |
| 26.29–27.87 (L14, loupe) | so they dance! | (giữ nguyên) — "so they dance!" ở .765: base.en nghe "I saw they dance", small.en nghe "And so they dance"; "So... they dance!" qua cả hai | Natural, clear speech · speak |
| 29.19–30.93 (L15, loupe) | The dance shows the way! | (giữ nguyên) | Natural, clear speech · speak |
| 33.75–36.05 (L16, albie) | Six legs? In you go! | (giữ nguyên) | Natural, clear speech · speak |
| 38.25–40.25 (L18, loupe) | Hey... is it tasting me? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 40.48–42.86 (L19, loupe) | Tasting feet and hearing legs! | (giữ nguyên) | Natural, clear speech · speak |
| 43.81–45.48 (L20, loupe) | Go outside with a grown-up, and look closely! | Can YOUR feet taste ice cream? — CTA cụ thể ≤ 2 s cho trẻ trả lời to ("No!"), gắn với bí mật và với cây kem của câu móc; lời dặn cũ 3,1 s ở .765. Đọc ở .9 (pace 1): ở .765 câu dài 2,2 s (> 2 s) | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| can | /kˈæn/ | 1 | âm tiết 1 | Whisper từng nghe chưa chắc |
| butterflies | /bˈʌɾɚflˌaɪz/ | 3 | âm tiết 1 | âm cuối /z/ hoặc /s/ phải nghe ra; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| spots | /spˈɑːts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| on | /ˈɔn/ | 1 | âm tiết 1 | Whisper từng nghe chưa chắc |
| its | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| cricket's | /kɹˈɪkɪts/ | 2 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| honeybees | /hˈʌnɪbˌiːz/ | 3 | âm tiết 1 | âm cuối /z/ hoặc /s/ phải nghe ra; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Can you taste with your feet?
- L02 (speak): Butterflies can!
- L05 (speak): Let's zoom in!
- L06 (speak): Tiny taste spots on its feet!
- L07 (speak): Sweet! ‖ Time to eat!
- L09 (speak): Where are its ears?
- L10 (speak): On its head?
- L11 (speak): Nope!
- L12 (speak): A cricket's ears are on its front legs!
- L08 (speak): Tasting feet and hearing legs!
- L13 (speak): Honeybees can't talk,
- L14 (speak): so they dance!
- L15 (speak): The dance shows the way!
- L16 (speak): Six legs? ‖ In you go!
- L18 (speak): Hey... ‖ is it tasting me?
- L19 (speak): Tasting feet and hearing legs!
- L20 (speak): Can YOUR feet taste ice cream?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Can you taste with your feet?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Butterflies can!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Tiny taste spots on its feet!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Sweet! Time to eat!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Where are its ears?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("On its head?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("A cricket's ears are on its front legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Tasting feet and hearing legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L13** ("Honeybees can't talk,", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L14** ("so they dance!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (1.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L15** ("The dance shows the way!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L16** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L18** ("Hey... is it tasting me?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L19** ("Tasting feet and hearing legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L20** ("Can YOUR feet taste ice cream?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–4.0 s · móc · cây kem bị giẫm**: Catchy Sing-along, 120 BPM, C major, instrumental only. Lead xylophone; band: xylophone, pizzicato strings, plucked bass; percussion: hand claps and shaker. Mood: bất ngờ, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **4.8–8.7 s · bí mật 1 · điểm nếm ở bàn chân**: Cartoon Musical (magical), 108 BPM, C major, instrumental only. Lead marimba; band: marimba, celesta, upright bass; percussion: triangle and soft shaker. Mood: tò mò, kỳ diệu. Leave space for a child's voice; end with a clear change into the next scene.
- **8.7–12.1 s · SWEET! · vòi liếm kem**: Bouncy Melody, 108 BPM, C major, instrumental only. Lead glockenspiel; band: glockenspiel, ukulele, plucked bass; percussion: hand claps and tambourine. Mood: vui sướng. Leave space for a child's voice; end with a clear change into the next scene.
- **12.1–16.5 s · bí mật 2 · tai ở đâu?**: Playful Kids Pop, 116 BPM, C major, instrumental only. Lead vibraphone; band: vibraphone, pizzicato strings, low pizzicato; percussion: woodblock and shaker. Mood: tò mò, tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.
- **17.1–20.1 s · tai ở chân trước!**: Nursery Rhyme, 116 BPM, C major, instrumental only. Lead flute; band: flute, harp, plucked bass; percussion: triangle and soft shaker. Mood: ngạc nhiên, thích thú. Leave space for a child's voice; end with a clear change into the next scene.
- **20.1–24.0 s · điệp khúc 1 · Chirp nhấc chân**: Playful Kids Pop, 126 BPM, C major, instrumental only. Lead xylophone; band: xylophone, accordion, plucked bass; percussion: bodhran. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **24.0–26.2 s · bí mật 3 · ong không nói được**: Cartoon Musical (comedy), 112 BPM, C major, instrumental only. Lead kazoo; band: kazoo, pizzicato strings, tuba; percussion: cartoon woodblocks. Mood: buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **26.2–28.4 s · ong nhảy · jig**: Playful Kids Pop, 112 BPM, C major, instrumental only. Lead flute; band: flute, accordion, buzzy bass; percussion: bodhran. Mood: vui nhộn. Leave space for a child's voice; end with a clear change into the next scene.
- **28.4–32.5 s · bản đồ điệu nhảy · cao trào**: Cartoon Musical (big finish), 132 BPM, C major, instrumental only. Lead toy horn; band: toy horn, pizzicato strings, small bells, plucked bass; percussion: timpani and snare. Mood: phiêu lưu, vỡ oà. Leave space for a child's voice; build energy to a big ending.
- **33.5–36.3 s · sổ · jig**: Catchy Sing-along, 120 BPM, C major, instrumental only. Lead accordion; band: accordion, marimba, plucked bass; percussion: bodhran. Mood: tự hào, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **36.3–40.6 s · gag · Flutter nếm... Miss Loupe**: Cartoon Musical (comedy), 124 BPM, C major, instrumental only. Lead muted trumpet; band: muted trumpet, pizzicato strings, tuba; percussion: hand claps and shaker. Mood: bất ngờ, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **40.6–43.7 s · điệp khúc 2**: Playful Kids Pop, 126 BPM, C major, instrumental only. Lead xylophone; band: xylophone, accordion, plucked bass; percussion: bodhran. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **43.7–45.5 s · câu hỏi kết · bàn chân trở lại**: Catchy Sing-along, 126 BPM, C major, instrumental only. Lead celesta; band: celesta, harp, plucked bass; percussion: triangle and soft shaker. Mood: tinh nghịch, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.
- **45.5–46.0 s · nối vòng lặp**: Catchy Sing-along, 120 BPM, C major, instrumental only. Lead xylophone; band: xylophone, pizzicato strings, plucked bass; percussion: hand claps and shaker. Mood: tò mò. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.4 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.0 dBFS dưới lời, -20.9 dBFS ở khoảng trống (toàn dải; nhạc lùi 5.1 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 11.4 dB, L02 16.5 dB, L05 20.5 dB, L06 18.8 dB, L07 11.5 dB, L09 18.5 dB, L10 21.6 dB, L11 13.6 dB, L12 14.4 dB, L08 17.1 dB, L13 12.5 dB, L14 15.5 dB, L15 10.9 dB, L16 16.3 dB, L18 22.7 dB, L19 15.4 dB, L20 21.7 dB.
- **SFX:** tiếng động dưới lời -36.1 dBFS RMS (thấp hơn giọng 17 dB); cue rơi vào giữa câu (gộp theo loại): L01: boop, windup, drop, stomp, splat, wobble, plip ×3, swipe, zip, flutter, L02: land, tink ×2, slots, L05: punch, L06: sparkle, taste ×4, L07: textpop, uncurl, slurp, L10: swish, L11: buzzer, textpop, L12: reveal, textpop, slide, L08: chorus, earpulse ×4, L13: pop, blip ×6, L14: stamp, textpop, waggle, L15: buzzby, bloom, roll, L16: slotstamp, count ×3, buzzshort, gulp, pops, L18: tink ×4, L19: chorus, tink ×4, badgepop ×2, L20: flutter, drop, recall.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 4.0 s tay, 4.8 s tay, 8.7 s fill, 12.1 s bump, 16.5 s tay, 17.1 s tay, 20.1 s bump, 24.0 s fill, 26.2 s swell, 28.4 s riser, 32.5 s tay, 33.5 s tay, 36.3 s fill, 40.6 s pickup, 43.7 s run, 45.5 s tay ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

## G. Final Quality Checklist

| Tiêu chí (Task.md §10) | Đo được | Cách đo | Chi tiết |
|---|---|---|---|
| Phát âm rõ ràng | CẦN NGHE | Whisper small.en + base.en nghe từng từ; từ có xác suất < 0,5 ở cả hai mô hình | L01: xác suất thấp ở cả hai mô hình (< 0,5): "can"; L10: xác suất thấp ở cả hai mô hình (< 0,5): "on" |
| Không sai từ | ĐẠT | cả hai mô hình nghe ra đúng mọi từ và mọi từ khoá | — |
| Không nuốt âm | ĐẠT | năng lượng xát / bật ở cuối từ (bugs, legs, wings…) so với bản nói gốc | — |
| Không lặp từ ngoài ý muốn | ĐẠT | không mô hình nào nghe ra từ thừa | — |
| Giai điệu tự nhiên | ĐẠT | cao độ từng nốt so với bản nhạc (dung sai theo kiểu hát), độ kéo nguyên âm · phần "tự nhiên" chỉ nghe được | — |
| Không bị méo giọng | ĐẠT | quá tải, click ở chỗ nối, HNR so với bản nói, cao độ phẳng, vibrato | — |
| Tốc độ giọng vừa tai trẻ | ĐẠT | câu nói ≤ 4.0 âm tiết/s trên đoạn có tiếng; câu hát ≤ 3.2 âm tiết/s theo bản nhạc (trừ điệp khúc) · chậm, liền hơi: chỉ nghe được | — |
| Nhịp hát phù hợp hình ảnh | ĐẠT | âm tiết / giây, nốt ngắn nhất, ngắt ở dấu câu, từ dính nhau · khớp hành động chỉ xem được | — |
| Giọng có cảm xúc, có nhấn nhá | ĐẠT | câu nói: dải cao độ ≥ 4 nửa cung, từ nhấn cao hơn cả câu ≥ 0,5 nửa cung (emote.py uốn theo emo của câu) · cảm xúc có hợp tình huống: chỉ nghe được | — |
| Giữ nhất quán giọng nhân vật | ĐẠT | cao độ trung vị và âm lượng từng câu so với các câu khác của cùng nhân vật | — |
| Không bị nhạc nền che lấp | CẦN NGHE | lời hơn nhạc + tiếng động ≥ 10 dB ở dải 300–4000 Hz (stem cuối) | L01: lời hơn nhạc + tiếng động 11.4 dB (sát ngưỡng 10); L07: lời hơn nhạc + tiếng động 11.5 dB (sát ngưỡng 10); L15: lời hơn nhạc + tiếng động 10.9 dB (sát ngưỡng 10) |
| Phụ đề khớp 100% với lời thoại | ĐẠT | chữ trên phụ đề = lời; chữ hiện đúng lúc hát (± 0,3 s); khẩu hình đủ khung | — |

**Chỉ nghe / xem được (điền tay khi duyệt):**

- [ ] Giai điệu tự nhiên, hợp cảm xúc từng cảnh (không chỉ "nghe vui")
- [ ] Giọng không robot, không chuột chip; vibrato vừa phải; không thấy dấu autotune
- [ ] Giọng hát nghe như chính nhân vật, giữ cùng âm sắc giữa các đoạn
- [ ] Lời hát khớp hành động và khẩu hình
- [ ] Nếu một tiêu chí không đạt: chỉ tạo lại đúng câu đó (`sing.py --only <id>`)

