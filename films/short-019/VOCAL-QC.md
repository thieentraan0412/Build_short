# SHORT-019 · Vocal & Musical QC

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
| 0.38–2.62 (L01, loupe) | Could you sleep in a pile of friends? | (giữ nguyên) | Energetic, playful speech · speak |
| 3.32–4.32 (L02, loupe) | Let's zoom in! | (giữ nguyên) | Natural, clear speech · speak |
| 4.48–7.15 (L03, loupe) | Some ladybugs nap in a big pile! | (giữ nguyên) | Natural, clear speech · speak |
| 7.54–10.31 (L04, loupe) | Together, safe from the cold! | Together, they keep safe from the cold! — base.en nghe "safe from" thành "save from" (05/12/2026); thêm "they keep" thì cả hai Whisper nghe đúng | Natural, clear speech · speak |
| 10.48–12.42 (L05, loupe) | Pile up! Nap all winter! | (giữ nguyên) | Natural, clear speech · speak |
| 14.10–16.16 (L06, dot) | Forty-one... forty-two... (say: "Forty one... forty two...") | Forty-one... forty-two... and... — Kokoro bf_isabella +3,5 nửa cung đọc "Forty-one..." thành tiếng mà Whisper nghe "I’ve already won" / "A 41-42"; dấu chấm than tách hai số thì cả hai Whisper nghe "41, 42" (thử 14 cách, 05/12/2026). Thêm "and..." (Dot ngủ gật trước khi kịp nói số 43): phụ đề đủ 3 từ, cả hai Whisper nghe đúng | Funny voice, comedic timing · speak |
| 18.08–20.02 (L07, loupe) | Pile up! Nap all winter! | (giữ nguyên) | Natural, clear speech · speak |
| 20.26–21.95 (L08, loupe) | Can YOU count the ladybugs? (pace .9) | Can YOU count this pile? — CTA ≤ 2 s mà vẫn chậm: câu cũ ở .81 nói 4,0 âm tiết/s (Vocal QC), ở .72–.75 dài 2,03–2,15 s; "How many ladybugs?" ở .765 nói 4,25 âm tiết/s, chậm hơn thì small.en nghe "lay debugs"; "Count the ladybug pile!" không phải câu hỏi (qa.py: câu hỏi kết cho trẻ). "Can YOU count this pile?" ở .765: 1,69 s, 3,2 âm tiết/s, cả hai Whisper nghe đúng (thử 15 cách, 05/12/2026). Câu hỏi trẻ trả lời bằng cách đếm; Dot đếm ngay sau đó | Cheerful, inviting question · speak |
| 22.40–23.89 (L09, dot) | One, two... | One, two, three... — Whisper nghe "One, two..." thành "1, 2, 3" / "1, 2, 8" (tự đếm tiếp); "One, two, three..." thì cả hai Whisper nghe đúng | Cheerful, inviting question · speak |

## C. Pronunciation Guide

Từ khó (nhiều âm tiết, tên loài, cụm phụ âm cuối dễ bị nuốt, từ Whisper nghe chưa chắc). IPA lấy từ bộ phiên âm của Kokoro (espeak-ng, en-us); `ˈ` đứng trước âm tiết có trọng âm.

| Từ | IPA | Âm tiết | Trọng âm | Lưu ý |
|---|---|---|---|---|
| friends | /fɹˈɛndz/ | 1 | âm tiết 1 | giữ rõ âm cuối /dz/ |
| let's | /lˈɛts/ | 1 | âm tiết 1 | giữ rõ âm cuối /ts/ |
| ladybugs | /lˈeɪdɪbˌʌɡz/ | 3 | âm tiết 1 | giữ rõ âm cuối /ɡz/; tên loài: viết và đọc đúng, không đổi từ để dễ hát |
| together | /təɡˈɛðɚ/ | 3 | âm tiết 2 | — |
| fortytwo | /fˌɔːɹɾɪtˈuː/ | 3 | âm tiết 3 | — |

**Cách ngắt câu** (‖ = chỗ thở / ngắt; theo dấu câu và nghỉ trong bản nhạc):

- L01 (speak): Could you sleep in a pile of friends?
- L02 (speak): Let's zoom in!
- L03 (speak): Some ladybugs nap in a big pile!
- L04 (speak): Together, ‖ they keep safe from the cold!
- L05 (speak): Pile up! ‖ Nap all winter!
- L06 (speak): Forty-one... ‖ forty-two... ‖ and...
- L07 (speak): Pile up! ‖ Nap all winter!
- L08 (speak): Can YOU count this pile?
- L09 (speak): One, ‖ two, ‖ three...

## D. Vocal Generation Prompt

Mỗi câu một đoạn riêng (3–8 s), cùng hồ sơ giọng (`PROFILE` trong `_shared/voices.js`). Câu lỗi chỉ tạo lại đúng câu đó. Trong phim, mọi câu là giọng TTS của chính nhân vật, không hát (từ 19/11/2026, QUALITY.md §8.3); prompt dưới đây dùng khi tạo bằng công cụ AI khác hoặc khi thu giọng thật.

- **L01** ("Could you sleep in a pile of friends?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Energetic, playful speech. Natural, expressive speech at a child-friendly pace (3.6 syllables/s), clear final consonants, same voice as the character's other lines.
- **L02** ("Let's zoom in!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L03** ("Some ladybugs nap in a big pile!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.4 syllables/s), clear final consonants, same voice as the character's other lines.
- **L04** ("Together, they keep safe from the cold!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.2 syllables/s), clear final consonants, same voice as the character's other lines.
- **L05** ("Pile up! Nap all winter!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L06** ("Forty-one... forty-two... and...", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Funny voice, comedic timing. Natural, expressive speech at a child-friendly pace (2.9 syllables/s), clear final consonants, same voice as the character's other lines.
- **L07** ("Pile up! Nap all winter!", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Natural, clear speech. Natural, expressive speech at a child-friendly pace (3.1 syllables/s), clear final consonants, same voice as the character's other lines.
- **L08** ("Can YOU count this pile?", spoken): Miss Loupe, a cheerful adult female cartoon host (a walking magnifying glass): clear General American English, warm, bright and smiling, never breathy; speaking pitch about 202 Hz (G3), natural speech intonation as in SHORT-015, never sung. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (3.0 syllables/s), clear final consonants, same voice as the character's other lines.
- **L09** ("One, two, three...", spoken): Dot, a little ladybug who counts everything like a small teacher: bright, clear child voice, British English, precise consonants, about 255 Hz. Style: Cheerful, inviting question. Natural, expressive speech at a child-friendly pace (2.0 syllables/s), clear final consonants, same voice as the character's other lines.

## E. Music Generation Prompt

Mỗi cảnh nhạc một prompt (theo `out/music.json`). Chỉ để tham khảo: nhạc trong phim tổng hợp bằng code. Không lấn giọng: dưới lời giữ dải 300–4000 Hz thưa.

- **0.0–3.2 s · móc · Dot ngả xuống đống bạn**: Nursery Rhyme, 120 BPM, G major, instrumental only. Lead vibraphone; band: vibraphone, piano, upright bass; percussion: finger snaps and soft shaker. Mood: ấm áp, tò mò, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **3.2–4.6 s · "Let's zoom in!"**: Catchy Sing-along, 126 BPM, G major, instrumental only. Lead glockenspiel; band: glockenspiel, ukulele, plucked bass; percussion: claps and tambourine. Mood: háo hức. Leave space for a child's voice; end with a clear change into the next scene.
- **4.6–8.2 s · kính · đống bọ rùa dài mãi**: Cartoon Musical (magical), 108 BPM, G major, instrumental only. Lead toy piano; band: toy piano, harp, celesta, upright bass; percussion: triangle and soft shaker. Mood: kỳ diệu, ngạc nhiên. Leave space for a child's voice; end with a clear change into the next scene.
- **8.2–10.6 s · kính · gió tuyết ngoài khe**: Playful Kids Pop, 108 BPM, G major, instrumental only. Lead clarinet; band: clarinet, pizzicato strings, low pizzicato; percussion: brushes. Mood: yên tâm, thích thú. Leave space for a child's voice; end with a clear change into the next scene.
- **10.6–12.6 s · điệp khúc 1**: Catchy Sing-along, 124 BPM, G major, instrumental only. Lead muted trumpet; band: muted trumpet, piano, upright bass; percussion: finger snaps and soft shaker. Mood: vui, đọc theo. Leave space for a child's voice; build energy to a big ending.
- **12.6–16.2 s · gag · Dot đếm bạn**: Cartoon Musical (comedy), 116 BPM, C major, instrumental only. Lead bassoon; band: bassoon, ukulele, tuba; percussion: cartoon woodblocks. Mood: buồn cười, ngái ngủ. Leave space for a child's voice; end with a clear change into the next scene.
- **16.2–18.2 s · gag · ngủ gật, ngáy, chăn lá**: Nursery Rhyme, 116 BPM, G major, instrumental only. Lead celesta; band: celesta, harp, upright bass; percussion: triangle and soft shaker. Mood: đáng yêu, buồn cười. Leave space for a child's voice; end with a clear change into the next scene.
- **18.2–20.1 s · điệp khúc 2**: Catchy Sing-along, 124 BPM, G major, instrumental only. Lead muted trumpet; band: muted trumpet, piano, upright bass; percussion: finger snaps and soft shaker. Mood: vui, đọc theo. Leave space for a child's voice; end with a clear change into the next scene.
- **20.1–24.0 s · câu hỏi · vòng lặp**: Bouncy Melody, 124 BPM, G major, instrumental only. Lead banjo; band: banjo, marimba, plucked bass; percussion: hand claps and shaker. Mood: háo hức, mời gọi. Leave space for a child's voice; end with a clear change into the next scene.

## F. Audio Mixing Guide (số đo trên bản trộn cuối)

- **Vocal volume:** giọng -19.3 dBFS RMS khi có lời (bản cuối −14 LUFS).
- **Background music volume:** nhạc -27.0 dBFS dưới lời, -21.0 dBFS ở khoảng trống (toàn dải; nhạc lùi 6.0 dB dưới lời, dải giọng xem qa.py "Nhạc lùi dưới giọng"). Lời hơn nhạc + tiếng động từng câu (300–4000 Hz): L01 12.2 dB, L02 20.0 dB, L03 17.6 dB, L04 13.6 dB, L05 13.0 dB, L06 27.3 dB, L07 15.4 dB, L08 19.4 dB, L09 22.3 dB.
- **SFX:** tiếng động dưới lời -37.8 dBFS RMS (thấp hơn giọng 18 dB); cue rơi vào giữa câu (gộp theo loại): L01: flop, bounce, startle, jiggle, puzzle, L02: zoom, L03: glide, L04: pull, gust ×2, L05: chorus, tumble ×2, zees, L06: count ×2, L07: chorus, breaths, L08: glow ×3, L09: count ×3.
- **Fade in / out:** 20 ms vào ở đầu phim (mix.py); mỗi âm tiết hát nối bằng fade 5 / 8 ms (sing.py); phim lặp liền nên không fade cuối.
- **Audio transition:** 3.2 s pickup, 4.6 s fill, 8.2 s bump, 10.6 s riser, 12.6 s drop, 16.2 s swell, 18.2 s pickup, 20.1 s fill ("tay" = viết tay; bảng đầy đủ trong SOUND-PLAN.md).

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

