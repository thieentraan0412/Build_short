# SHORT-009 · Vocal & Musical QC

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
| 0.13–1.69 (L01, loupe) | Which one is a fly? | (giữ nguyên) | Energetic, playful speech · speak |
| 2.35–4.18 (L02, blink) | Me! I'm a firefly! (tốc độ 1) | Me, me! I'm a firefly! — Blink đọc chậm .68 (ở tốc độ 1 là 5 âm tiết/s, nhanh với trẻ 4–8 tuổi); ở .68–.75 Kokoro thêm tiếng thở đầu câu, small.en nghe "To me…": "Me, me!" (Blink giành nhận) qua cả hai Whisper, 3,9 âm tiết/s | Natural, clear speech · speak |
| 4.38–5.01 (L03, loupe) | Nope! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 5.21–6.21 (L04, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 6.72–8.64 (L05, loupe) | A fly has two wings. | (giữ nguyên) | Natural, clear speech · speak |
| 8.86–11.27 (L06, loupe) | Blink has wing cases on top! | (giữ nguyên) | Natural, clear speech · speak |
| 11.49–12.89 (L07, blink) | So I'm a beetle! (tốc độ 1) | So I'm a beetle! — Blink đọc chậm .7 (ở tốc độ 1 là 5,3 âm tiết/s); .7 qua cả hai Whisper (.68 thì base.en nghe "obedient") | Natural, clear speech · speak |
| 13.13–15.38 (L11, loupe) | Blink has wing cases on top! / A fly has two wings. (không có điệp khúc) | Count the wings to find the fly! — điệp khúc 7 từ: chính cách phân biệt của nguồn ("a single pair of wings distinguishes most true flies from other insects with 'fly' in their names", FACTS.md §6); giai điệu leo từng bậc như đang đếm, trẻ đọc theo và đếm theo | Natural, clear speech · speak |
| 16.45–18.75 (L08, albie) | Six legs? In you go! | (giữ nguyên) | Funny voice, comedic timing · speak |
| 20.28–22.53 (L12, loupe) | Nice try, Fizz! | Count the wings to find the fly! — điệp khúc lần 2 thay câu "Nice try, Fizz!" làm lời kết của gag (Fizz giả làm bọ cánh cứng không được: đếm cánh là ra ruồi), để điệp khúc nằm trong 6 s cuối mà phim vẫn 25 s | Natural, clear speech · speak |
| 22.86–24.80 (L10, loupe) | How many wings does a fly have? (tốc độ .9) | How many wings on a fly? — câu hỏi kết cho trẻ trả lời to ("Two!"); câu cũ ở .765 dài 2,29 s (quá 2 s), ở .9 là 4,6 âm tiết/s; câu gọn hơn đọc .72 dài 1,95 s, 3,9 âm tiết/s | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| which | /wˈɪtʃ/ | 1 | âm tiết 1 | giữ rõ âm cuối /tʃ/ |
| firefly | /fˈaɪɚflaɪ/ | 3 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| wings | /wˈɪŋz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ŋz/ |
| beetle | /bˈiːɾəl/ | 2 | âm tiết 1 | tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| six | /sˈɪks/ | 1 | âm tiết 1 | giữ rõ âm cuối /ks/ |
| legs | /lˈɛɡz/ | 1 | âm tiết 1 | giữ rõ âm cuối /ɡz/ |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Which one is a fly?
- L02 (speak): Me, ‖ me! ‖ I'm a firefly!
- L03 (speak): Nope!
- L04 (speak): Let's zoom in!
- L05 (speak): A fly has two wings.
- L06 (speak): Blink has wing cases on top!
- L07 (speak): So I'm a beetle!
- L11 (speak): Count the wings to find the fly!
- L08 (speak): Six legs? ‖ In you go!
- L12 (speak): Count the wings to find the fly!
- L10 (speak): How many wings on a fly?

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Which one is a fly?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Me, me! I'm a firefly!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.8 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Nope!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (1.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("A fly has two wings.", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Blink has wing cases on top!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("So I'm a beetle!", spoken): Blink, a giggly firefly kid: very high, fast, laughing child voice, British English, about 325 Hz. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L11** ("Count the wings to find the fly!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Six legs? In you go!", spoken): Albie, a polite talking notebook: deep, slow, gentle adult male voice, Standard Southern British English, about 98 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L12** ("Count the wings to find the fly!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L10** ("How many wings on a fly?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.9 s · móc · ai là ruồi?**: Cartoon Musical (comedy), 120 BPM, D major, instrumental only. Lead kazoo; band: kazoo, piano, plucked bass; percussion: ska. Mood: tò mò, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **3.9–6.3 s · "Nope!" · "Let's zoom in!"**: Catchy Sing-along, 126 BPM, D major, instrumental only. Lead xylophone; band: xylophone, harp, plucked bass; percussion: claps and tambourine. Mood: bất ngờ, háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **6.3–8.7 s · đếm cánh ruồi · 1, 2**: Bouncy Melody, 112 BPM, D major, instrumental only. Lead vibraphone; band: vibraphone, ukulele, plucked bass; percussion: bongos. Mood: vui, rõ ràng. Leave space for a child's voice; end with a clear change into the next scene.
- **8.7–13.2 s · tấm cánh của Blink · 1–4**: Cartoon Musical (magical), 116 BPM, D major, instrumental only. Lead harp; band: harp, pizzicato strings, celesta, upright bass; percussion: tom. Mood: kỳ diệu, vỡ lẽ. Leave space for a child's voice; end with a clear change into the next scene.
- **13.2–15.4 s · điệp khúc 1 · count the wings!**: Catchy Sing-along, 128 BPM, D major, instrumental only. Lead trumpet; band: trumpet, toy horn, plucked bass; percussion: ska. Mood: phấn khích, vỡ lẽ. Leave space for a child's voice; build energy to a big ending.
- **16.4–18.8 s · sổ · Albie đếm chân**: Playful Kids Pop, 116 BPM, G major, instrumental only. Lead accordion; band: accordion, ukulele, plucked bass; percussion: hand claps and shaker. Mood: vui, tự hào. Leave space for a child's voice; end with a clear change into the next scene.
- **18.8–20.4 s · gag · Fizz bắt chước**: Cartoon Musical (comedy), 116 BPM, D major, instrumental only. Lead kazoo; band: kazoo, piano, tuba; percussion: cartoon woodblocks. Mood: buồn cười. Leave space for a child's voice; build energy to a big ending.
- **20.4–22.8 s · điệp khúc 2 · Fizz vỗ hai cánh**: Catchy Sing-along, 128 BPM, D major, instrumental only. Lead trumpet; band: trumpet, toy horn, plucked bass; percussion: ska. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **22.8–25.0 s · câu hỏi · Fizz bay một vòng**: Bouncy Melody, 128 BPM, D major, instrumental only. Lead flute; band: flute, marimba, plucked bass; percussion: hand claps and shaker. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -18.6 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -24.7 dBFS dưới lời, -22.1 dBFS ở khoảng trống (toàn dải; nhạc lùi 2.6 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 15.8 dB, L02 22.9 dB, L03 24.6 dB, L04 18.8 dB, L05 23.7 dB, L06 17.2 dB, L07 27.2 dB, L11 15.5 dB, L08 14.9 dB, L12 15.0 dB, L10 15.9 dB.
- **SFX:** tiếng động dưới lời -40.5 dBFS RMS (thấp hơn giọng 22 dB); cue rơi vào giữa câu (gộp theo loại): L01: wordpop, land, buzzout, rub ×2, L02: tadasmall, zip, L03: landL, L04: swish, L05: buzz, count ×2, swish, L06: clack, unfold, count ×4, L07: textpop, L11: chorus, widen, flap ×2, hop, L08: zip, countA ×3, jump, gulp, pops, L12: giggle, chorus, flap ×2, hop, L10: buzzloop, recall, hopout.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.9 s tay, 6.3 s gliss, 8.7 s fill, 13.2 s riser, 15.4 s tay, 16.4 s tay, 18.8 s fill, 20.4 s pickup, 22.8 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

