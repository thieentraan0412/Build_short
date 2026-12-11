# SHORT-006 · Bảng cue âm thanh

> **Cập nhật 23/11/2026 (dựng lại theo chuẩn 11/2026b, như SHORT-016):** phần dưới đây mô tả bản 22 s. Mốc thời gian của các cue đã dời theo timeline mới (25 s); "POP!" nay nằm giữa điệp khúc 1, sau hai cú gõ "Tap, tap!"; các tiếng lặp được ghi thành chuỗi có chủ đích (`taps1`, `chtaps1/2`, `albiecount`, `run`, `walk`, `bounce`); thêm chữ móc thu nhỏ, kính lia / lùi trong lúc giải thích, Albie đếm chân, máy đẩy vào ở câu hỏi kết và điệp khúc 2 (gõ, khúc khích, đốm bò, CLONK!). Bảng hiện hành: [`SOUND-PLAN.md`](SOUND-PLAN.md) (sinh từ `out/music.json`, `events.json`, `out/scenes.json`), [`TREATMENT.md`](TREATMENT.md) mục 7, 8, A và H.

- Tiếng động lấy từ [`_shared/audio/toon.py`](../../_shared/audio/toon.py) và các hàm riêng trong `mix.py` (`cowbell`, `slurp`, `steps`, `puff`).
- Nhạc cụ lấy từ [`_shared/audio/band.py`](../../_shared/audio/band.py).
- Không dùng mẫu âm thanh của bên thứ ba.
- Nhạc theo cảnh: [MUSIC.md](MUSIC.md). Mốc thời gian lấy từ `HIT` trong `timeline.js`.

## 3 giây đầu (hook)

| Thời điểm | Hình | Tiếng |
|---|---|---|
| 0,00 | Giọt ngọt đã bật khỏi đuôi rệp, bay vòng qua lưng rệp; tia sáng; chữ SWEET / PET?! đủ ở khung 0; máy đẩy nhanh vào | Chữ bật + "boing" của giọt + swish của máy; hợp âm Mi |
| 0,00 · 0,12 | Hai dòng chữ móc nảy | Wordpop ×2 |
| 0,10 | | Lời: "What if your pet made you sweets?" |
| 1,05 | Crumb nhảy lên chụp giọt ngọt; máy đẩy vào thêm; chữ móc lắc | "Plip" |
| 1,30 | Crumb ôm giọt ngọt, lắc người mừng rỡ | Bong bóng "squish" |
| 2,15 | Crumb quay ra phía người xem | Swish nhỏ; xylophone "ta-da" |
| 2,25 | | Lời: "My pet does!" |

## Kính lớn, "tiny cows", nhịp "ồ"

| Thời điểm | Hình | Tiếng |
|---|---|---|
| 3,20 · 3,60 | Miss Loupe nhảy vào từ trái, đáp xuống lá | Boing + swish; tiếng đáp |
| 3,30 | Crumb quay lại phía chú rệp | Blip |
| 3,40 | Crumb nuốt chửng giọt ngọt | "Ực" (hơi hút + bong bóng) |
| 3,80 | | Lời: "Let's zoom in!" |
| 4,85 | Miss Loupe bật về phía máy, kính lớn | Zoom (riser + còi đi lên) |
| 5,45 | | Lời: "Some ants tap aphids for sweet drops!" |
| 5,70 · 6,10 | Râu Crumb gõ lên trán rệp, vạch "tap" | Tap ×2 (click + ting gỗ) |
| 5,85 | Rệp cười khúc khích, co người | Xylophone khúc khích |
| 6,50–8,45 | Giọt ngọt phồng dần ở đuôi rệp, vòng sáng nhấp nháy | Swell (lớp sáng dâng dần, dải cao, sau lời) |
| 8,50 | "Pop!": giọt bật ra, tia sáng, chữ POP! | Pop + boing + lấp lánh; **mô-típ bí mật** |
| 8,50–9,05 | Giọt bay vòng qua lưng rệp | — |
| 9,05 · 9,25 | Crumb chụp giọt, ôm vào ngực | Plip; squish |
| 9,00 | Kính lùi ra thấy cả chú rệp | Swish đi xuống |
| 9,15 | | Lời: "Like milking tiny cows!" |
| 9,35 | Đốm bò bật lên từng đốm | Chuỗi bong bóng |
| 9,50 | Chuông bò dưới cằm rệp, chữ CLONK! | **Chuông bò "clonk"** |
| 11,35 | Đốm bò và chuông tắt | "Phù" + lấp lánh đi xuống |
| 11,50 | Nhịp "ồ": Crumb ôm giọt, nhắm mắt, lấp lánh | Lấp lánh đi lên |
| 11,80 | Rệp nháy mắt, tim nhỏ | Tink nhỏ |

## Sổ

| Thời điểm | Hình | Tiếng |
|---|---|---|
| 12,15 | Kính "chụp" | Snap + lấp lánh; marimba chạy lên |
| 12,25–12,90 | Máy lao xuyên mặt kính → sticker → lùi ra lộ trang sổ | Zoom in, zoom out; đàn hạc vuốt lên rồi xuống |
| 12,90 | Trang sổ | Giấy |
| 13,05 | Sticker "Tap / for sweet drops" dán | Swipe → stamp + ding |
| 13,35 | | Lời (Albie): "Six legs? In you go!" |
| 13,70–14,40 | Crumb chạy vào từ phải | Bước chân |
| 14,70 | Crumb nhảy lên | Boing + swish đi lên |
| 15,20 | Crumb nhảy ùm vào trang, gợn sóng, giọt bắn | **Splash** + bong bóng + lấp lánh đi xuống; xylophone trượt xuống |
| 15,60 | Sticker Crumb tí hon bật lên | Chuỗi bong bóng |
| 16,05–16,55 | Lật trang sang chiếc lá | Giấy lật + swish |

## Gag và vòng lặp

| Thời điểm | Hình | Tiếng |
|---|---|---|
| 16,55–17,30 | Crumb đội giọt ngọt đi vào | Bước chân |
| 17,35 | Giọt trượt, nảy khỏi đầu Crumb; chữ BOING! | Boing (trầm) |
| 17,60 | | Lời (Crumb): "Wait! Come back!" |
| 17,85 · 18,35 | Giọt nảy trên lưng rệp, rồi xuống lá | Boing cao dần ×2; rệp tròn mắt |
| 18,80 | Giọt trúng mặt kính, Miss Loupe giật mình | **Tink!**; nhạc khựng |
| 19,30 | Giọt nảy về lưng rệp; Miss Loupe bật cười | Plip; xylophone khúc khích |
| 19,75 | | Lời: "What would YOUR pet make?" |
| 21,00 | Chữ móc trở lại đúng chỗ của khung đầu | Recall (chữ bật + wordpop ×2) |
| 21,05 | Giọt nảy lên về phía máy | Boing cao |
| 21,25–22,00 | Giọt phình thành vòng tròn vàng mật, mở về khung đầu | Swirl + cymbal ngược + bong bóng |

## Nền

Vườn buổi chiều:
- gió nhẹ ở dải trầm;
- vài tiếng chim rất xa (2,6–3,6 kHz), chỉ đặt vào chỗ không có lời (4,85 · 12,2 · 16,2 · 21,3 s).
