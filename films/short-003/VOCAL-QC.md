# SHORT-003 · Vocal & Musical QC

> Sinh tự động bởi `_shared/tools/vocal_qc.py` ([`QUALITY.md`](../../_shared/QUALITY.md) §9, Task.md 18/11/2026). Không sửa tay: sửa `timeline.js` / `mix.py` rồi chạy lại.
> Nghe lại bằng Whisper small.en và base.en trên từng file giọng cuối (`voice/<id>.wav`); số đo âm thanh trên stem cuối (`out/stem_*.wav`).
> **LỖI** = đã xác nhận bằng số đo; **CẦN NGHE** = mới là dấu hiệu, phải nghe đoạn đó trước khi kết luận. Những gì chỉ nghe được nằm ở mục G.

**Kết quả:** 11 câu · **0 lỗi đã xác nhận** · 0 chỗ cần nghe.

## A. Bảng phân tích lỗi

| Timestamp | Lời thoại | Loại lỗi | Mức độ | Cách sửa |
|---|---|---|---|---|
| — | — | không phát hiện lỗi đo được | — | — |

## B. Bảng lời thoại sau khi cải thiện

| Timestamp | Original Lyrics | Improved Lyrics | Vocal Style |
|---|---|---|---|
| 0.13–2.27 (L01, loupe) | What if your ears were on your knees? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.86–3.86 (L02, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 4.18–6.35 (L03, loupe) | Its ears are on its front legs! | (giữ nguyên) | Natural, clear speech · speak |
| 6.63–9.55 (L04, loupe) | Each one is like a tiny drum! | Ears on the legs, like a tiny drum! — thành điệp khúc 8 từ (vị trí của tai + phép so sánh mặt trống), nhắc lại ở cuối phim để trẻ đọc theo; giữ chữ "like" (so sánh, FACTS.md §2); không phẩy sau "Ears" (có phẩy thì câu dài 3,14 s, quá ô của giai điệu 2,75 s) | Natural, clear speech · speak |
| 10.16–11.60 (L05, loupe) | Hello, little ears! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 13.20–15.50 (L06, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 15.75–17.23 (L07, albie) | Ears on its head? | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.45–18.08 (L08, loupe) | NOPE! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 18.28–19.49 (L09, loupe) | Oops! Sorry! | Oops! I'm sorry! — tấm phụ đề 2 từ mà "Sorry!" không phải thán từ (qa_musical: 3–7 từ); bản cũ cả hai Whisper nghe "oops" với xác suất < 0,5 | Funny voice, comedic timing · speak |
| 19.63–22.55 (L11, loupe) | Ears on the legs, like a tiny drum! | (giữ nguyên) | Natural, clear speech · speak |
| 22.88–24.13 (L10, loupe) | Where are YOUR ears? (tốc độ .9, Miss Loupe không có trên hình) | Where are YOUR ears? — đọc ở tốc độ lời dẫn .765 thay .9 (chậm, rõ cho trẻ 4–8 tuổi), vẫn ≤ 2 s; Miss Loupe hỏi khi đang đứng cạnh Chirp | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| its | /ɪts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| oops | /ˈuːps/ | 1 | âm tiết 1 | giữ rõ âm cuối /ps/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): What if your ears were on your knees?
- L02 (speak): Let's zoom in!
- L03 (speak): Its ears are on its front legs!
- L04 (speak): Ears on the legs, ‖ like a tiny drum!
- L05 (speak): Hello, ‖ little ears!
- L06 (speak): Six legs? ‖ In you go!
- L07 (speak): Ears on its head?
- L08 (speak): NOPE!
- L09 (speak): Oops! ‖ I'm sorry!
- L11 (speak): Ears on the legs, ‖ like a tiny drum!
- L10 (speak): Where are YOUR ears?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("What if your ears were on your knees?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Its ears are on its front legs!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Ears on the legs, like a tiny drum!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Hello, little ears!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Ears on its head?", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("NOPE!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Oops! I'm sorry!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("Ears on the legs, like a tiny drum!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("Where are YOUR ears?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–2.8 s · móc · swing đêm**: Playful Kids Pop, 120 BPM, F major, instrumental only. Lead vibraphone; band: vibraphone, electric piano, upright bass; percussion: jazz. Mood: tò mò, bất ngờ. Leave space for a child's voice; end with a clear change into the next scene.
- **2.8–4.3 s · "Let's zoom in!"**: Catchy Sing-along, 132 BPM, F major, instrumental only. Lead xylophone; band: xylophone, banjo, plucked bass; percussion: claps and tambourine. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **4.3–6.5 s · kính · cái tai sáng lên**: Cartoon Musical (magical), 112 BPM, F major, instrumental only. Lead flute; band: flute, harp, pizzicato strings, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, khám phá. Leave space for a child's voice; end with a clear change into the next scene.
- **6.5–10.0 s · điệp khúc 1 · mặt trống**: Bouncy Melody, 120 BPM, F major, instrumental only. Lead trumpet; band: trumpet, piano, upright bass; percussion: tom. Mood: phấn khích, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **10.0–12.2 s · "Hello" · ồ**: Nursery Rhyme, 108 BPM, F major, instrumental only. Lead toy piano; band: toy piano, vibraphone, upright bass; percussion: triangle and soft shaker. Mood: dễ thương, ấm áp. Leave space for a child's voice; end with a clear change into the next scene.
- **13.1–15.3 s · sổ · Albie đếm chân**: Playful Kids Pop, 116 BPM, F major, instrumental only. Lead kazoo; band: kazoo, piano, upright bass; percussion: hand claps and tambourine. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **15.3–17.4 s · gag · Chirp nhảy tới, Miss Loupe đi vào**: Cartoon Musical (comedy), 124 BPM, F major, instrumental only. Lead bassoon; band: bassoon, ukulele, tuba; percussion: cartoon woodblocks. Mood: tinh nghịch, chờ đợi. Leave space for a child's voice; end with a clear change into the next scene.
- **18.3–22.8 s · "Oops!" · điệp khúc 2 · soi cái tai**: Bouncy Melody, 120 BPM, F major, instrumental only. Lead trumpet; band: trumpet, piano, upright bass; percussion: tom. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.8–25.0 s · câu hỏi · về khung đầu**: Catchy Sing-along, 120 BPM, F major, instrumental only. Lead marimba; band: marimba, ukulele, plucked bass; percussion: claps and tambourine. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -18.3 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -24.8 dBFS dưới lời, -20.8 dBFS ở khoảng trống (toàn dải; nhạc lùi 4.0 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.2 dB, L02 16.5 dB, L03 16.2 dB, L04 15.3 dB, L05 24.3 dB, L06 16.9 dB, L07 16.0 dB, L08 15.1 dB, L09 17.2 dB, L11 17.3 dB, L10 14.5 dB.
- **SFX:** tiếng động dưới lời -34.3 dBFS RMS (thấp hơn giọng 16 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, hear, twitch, chirp ×4, notepop ×3, legup, farchirp, L02: tink, zoom, L03: sparkle, scan, L04: swish, chorus, farchirp ×3, drum ×3, textpop, L06: countA ×2, gohop, hop, L07: land, steps, L08: squeeze, L09: blip, pageup, lensup, legup, L11: chorus, farchirp ×3, drum ×3, L10: show.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 2.8 s fill, 4.3 s gliss, 6.5 s riser, 10.0 s tail, 12.2 s tay, 13.1 s tay, 15.3 s run, 17.4 s tay, 18.3 s tay, 22.8 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

