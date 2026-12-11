# SHORT-002 · Vocal & Musical QC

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
| 0.13–2.64 (L01, loupe) | What if your socks could taste your snack? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.86–3.86 (L02, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 4.46–6.96 (L03, loupe) | Its feet have tiny taste spots. | (giữ nguyên) | Natural, clear speech · speak |
| 7.63–10.71 (L05, loupe) | "It's sweet!" · "So out comes its curly straw!" | Sweet on the feet? Out comes the straw! — gộp hai câu thành điệp khúc 8 từ (nguyên nhân → kết quả như thí nghiệm của Minnich), nhắc lại ở cuối phim để trẻ đọc theo; TTS đọc "Sweet," (có phẩy) vì không phẩy thì base.en nghe "It’s sweet on the feet" | Natural, clear speech · speak |
| 11.75–12.32 (L06, loupe) | Wow! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 14.60–16.90 (L07, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.62–19.34 (L08, albie) | Not my pages! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 19.63–22.71 (L10, loupe) | Sweet on the feet? Out comes the straw! | (giữ nguyên) | Natural, clear speech · speak |
| 23.38–25.01 (L09, loupe) | What would YOUR feet taste? (tốc độ .9) | What would YOUR feet taste? — đọc ở tốc độ lời dẫn .765 thay .9: ở .9 là 4,2 âm tiết/s, nhanh với trẻ 4–8 tuổi; vẫn ≤ 2 s | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| socks | /sˈɑːks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| its | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| spots | /spˈɑːts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| comes | /kˈʌmz/ | 1 | âm tiết 1 | giữ rõ âm cuối /mz/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): What if your socks could taste your snack?
- L02 (speak): Let's zoom in!
- L03 (speak): Its feet have tiny taste spots.
- L05 (speak): Sweet on the feet? ‖ Out comes the straw!
- L06 (speak): Wow!
- L07 (speak): Six legs? ‖ In you go!
- L08 (speak): Not my pages!
- L10 (speak): Sweet on the feet? ‖ Out comes the straw!
- L09 (speak): What would YOUR feet taste?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("What if your socks could taste your snack?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Its feet have tiny taste spots.", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Sweet on the feet? Out comes the straw!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Wow!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Not my pages!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Sweet on the feet? Out comes the straw!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("What would YOUR feet taste?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–2.8 s · móc · dậm chân, vòi bung**: Playful Kids Pop, 120 BPM, G major, instrumental only. Lead xylophone; band: xylophone, steel drum, plucked bass; percussion: claves and shaker. Mood: bất ngờ, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **2.8–4.3 s · "Let's zoom in!"**: Catchy Sing-along, 128 BPM, G major, instrumental only. Lead high piano; band: high piano, ukulele, plucked bass; percussion: hand claps and shaker. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **4.3–7.1 s · kính · điểm nếm sáng**: Cartoon Musical (magical), 108 BPM, G major, instrumental only. Lead celesta; band: celesta, pizzicato strings, steel drum, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, khám phá. Leave space for a child's voice; end with a clear change into the next scene.
- **7.1–10.8 s · điệp khúc 1 · tia ngọt, vòi duỗi**: Bouncy Melody, 120 BPM, G major, instrumental only. Lead flute; band: flute, steel drum, plucked bass; percussion: bongos. Mood: phấn khích, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **10.8–12.4 s · "Wow!" · nhìn xuống giày**: Nursery Rhyme, 112 BPM, G major, instrumental only. Lead glockenspiel; band: glockenspiel, ukulele, plucked bass; percussion: triangle and soft shaker. Mood: ấm áp, thán phục. Leave space for a child's voice; end with a clear change into the next scene.
- **14.3–16.8 s · sổ · Albie đếm chân**: Catchy Sing-along, 116 BPM, G major, instrumental only. Lead kazoo; band: kazoo, banjo, plucked bass; percussion: hand claps and tambourine. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **16.8–19.6 s · gag · Flutter đậu lên trang**: Cartoon Musical (comedy), 126 BPM, G major, instrumental only. Lead bassoon; band: bassoon, pizzicato strings, tuba; percussion: cartoon woodblocks. Mood: hài hước, tinh nghịch. Leave space for a child's voice; end with a clear change into the next scene.
- **19.6–23.2 s · điệp khúc 2 · vòi lại duỗi**: Bouncy Melody, 120 BPM, G major, instrumental only. Lead flute; band: flute, steel drum, plucked bass; percussion: bongos. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **23.2–25.0 s · câu hỏi · về khung đầu**: Catchy Sing-along, 120 BPM, G major, instrumental only. Lead xylophone; band: xylophone, marimba, plucked bass; percussion: claps and tambourine. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -21.5 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -27.5 dBFS dưới lời, -21.5 dBFS ở khoảng trống (toàn dải; nhạc lùi 6.0 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.1 dB, L02 14.9 dB, L03 15.7 dB, L05 12.3 dB, L06 26.6 dB, L07 15.2 dB, L08 21.4 dB, L10 12.3 dB, L09 14.5 dB.
- **SFX:** tiếng động dưới lời -36.0 dBFS RMS (thấp hơn giọng 14 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, squish, splash, punch, sproing, curl, tink, pullback, shrink, swipe, L02: zoom, L03: tap, tastespot ×3, bubbles, L05: chorus, signal, slide, slurp, L06: wonder, L07: countA ×2, gohop, flutter, L08: swipe, L10: chorus, pageglow, slide, slurp, L09: pageup, recall, flutter, flyby, eyeiris, descend.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 2.8 s fill, 4.3 s gliss, 7.1 s riser, 10.8 s swell, 12.4 s tay, 13.4 s tay, 14.3 s tay, 16.8 s run, 19.6 s pickup, 23.2 s tail ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

