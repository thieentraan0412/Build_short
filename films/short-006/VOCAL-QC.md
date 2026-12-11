# SHORT-006 · Vocal & Musical QC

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
| 0.13–2.11 (L01, loupe) | What if your pet made you sweets? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.35–3.25 (L02, crumb) | My pet does! | (giữ nguyên) | Energetic, playful speech · speak |
| 3.76–4.75 (L03, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 5.28–8.23 (L04, loupe) | Some ants tap aphids for sweet drops! | (giữ nguyên) | Natural, clear speech · speak |
| 9.13–12.14 (L05, loupe) | Like milking tiny cows! | Tap, tap! Like milking tiny cows! — thành điệp khúc 6 từ: "Tap, tap!" là hai cú gõ râu làm giọt ngọt bật ra (bí mật thành chuyển động), "like" giữ phép so sánh của nguồn (FACTS.md §2); nhắc lại ở gag để trẻ đọc theo | Natural, clear speech · speak |
| 13.90–16.20 (L06, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 17.75–18.61 (L07, crumb) | Wait! Come back! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 19.13–22.14 (L09, loupe) | Tap, tap! Like milking tiny cows! | (giữ nguyên) | Natural, clear speech · speak |
| 22.38–24.31 (L08, loupe) | What would YOUR pet make? (tốc độ .9) | What sweets would YOUR pet make? — thêm "sweets" của câu móc (từ khoá của bí mật trong câu hỏi kết, qa_musical); đọc ở tốc độ lời dẫn .765 thay .9 (chậm, rõ cho trẻ 4–8 tuổi), vẫn ≤ 2 s; `say` chữ thường để Kokoro không đánh vần YOUR | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| sweets | /swˈiːts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| ants | /ˈænts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| aphids | /ˈeɪfɪdz/ | 2 | âm tiết 1 | giữ rõ âm cuối /dz/ |
| drops | /dɹˈɑːps/ | 1 | âm tiết 1 | giữ rõ âm cuối /ps/ |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): What if your pet made you sweets?
- L02 (speak): My pet does!
- L03 (speak): Let's zoom in!
- L04 (speak): Some ants tap aphids for sweet drops!
- L05 (speak): Tap, ‖ tap! ‖ Like milking tiny cows!
- L06 (speak): Six legs? ‖ In you go!
- L07 (speak): Wait! ‖ Come back!
- L09 (speak): Tap, ‖ tap! ‖ Like milking tiny cows!
- L08 (speak): What sweets would YOUR pet make?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("What if your pet made you sweets?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("My pet does!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.3 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Some ants tap aphids for sweet drops!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.7 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Tap, tap! Like milking tiny cows!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Wait! Come back!", spoken): Crumb, a tiny excited ant kid: high, quick, giggly child voice, American English, about 270 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (3.5 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("Tap, tap! Like milking tiny cows!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("What sweets would YOUR pet make?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.4 s · móc · đồng quê**: Catchy Sing-along, 120 BPM, E major, instrumental only. Lead xylophone; band: xylophone, banjo, tuba; percussion: woodblock and shaker. Mood: tò mò, vui. Leave space for a child's voice; end with a clear change into the next scene.
- **3.4–5.4 s · "Let's zoom in!" · phi ngựa**: Bouncy Melody, 126 BPM, E major, instrumental only. Lead muted trumpet; band: muted trumpet, ukulele, tuba; percussion: hand claps and shaker. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **5.4–8.5 s · kính · gõ râu, giọt ngọt phồng**: Cartoon Musical (magical), 112 BPM, E major, instrumental only. Lead celesta; band: celesta, pizzicato strings, harp, low pizzicato; percussion: woodblock and shaker. Mood: kỳ diệu, chờ đợi (vui). Leave space for a child's voice; end with a clear change into the next scene.
- **8.5–12.8 s · điệp khúc 1 · POP! · tiny cows**: Cartoon Musical (comedy), 120 BPM, E major, instrumental only. Lead kazoo; band: kazoo, banjo, tuba; percussion: cartoon woodblocks. Mood: phấn khích, buồn cười, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **13.8–16.4 s · sổ · shuffle banjo**: Playful Kids Pop, 112 BPM, A major, instrumental only. Lead banjo; band: banjo, ukulele, plucked bass; percussion: hand claps and tambourine. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **16.4–19.0 s · gag · polka**: Bouncy Melody, 136 BPM, E major, instrumental only. Lead trombone; band: trombone, accordion, tuba; percussion: hand claps and shaker. Mood: tinh nghịch, náo nhiệt. Leave space for a child's voice; end with a clear change into the next scene.
- **19.0–22.2 s · điệp khúc 2 · gõ lần nữa**: Cartoon Musical (comedy), 120 BPM, E major, instrumental only. Lead kazoo; band: kazoo, banjo, tuba; percussion: cartoon woodblocks. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.2–25.0 s · câu hỏi · về khung đầu**: Catchy Sing-along, 120 BPM, E major, instrumental only. Lead clarinet; band: clarinet, ukulele, plucked bass; percussion: claps and tambourine. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -18.9 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -26.5 dBFS dưới lời, -20.5 dBFS ở khoảng trống (toàn dải; nhạc lùi 6.0 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.9 dB, L02 22.3 dB, L03 17.6 dB, L04 17.7 dB, L05 12.1 dB, L06 18.3 dB, L07 21.5 dB, L09 12.2 dB, L08 18.4 dB.
- **SFX:** tiếng động dưới lời -37.0 dBFS RMS (thấp hơn giọng 18 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, plip, squish, L02: hop, L03: slurp, L04: lenspan ×2, tap ×2, giggle, swell, L05: chorus, tap ×2, pop, textpop, plip, squish, pops, clonk, L06: countA ×2, steps, jump, splash, pops, L07: boing ×2, L09: chorus, tap ×2, giggle, pops, clonk, push, L08: poof, recall.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.4 s fill, 5.4 s gliss, 8.5 s riser, 12.8 s tay, 13.8 s tay, 16.4 s run, 19.0 s pickup, 22.2 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

