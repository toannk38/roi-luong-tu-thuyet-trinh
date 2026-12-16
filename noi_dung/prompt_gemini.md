# Prompt tạo hình bằng Gemini (tránh "AI slop")

Dùng khi muốn tự tạo hình thay cho 4 hình cũ. Nguyên tắc chung để hình không có "mùi AI":

- Mô tả như ảnh chụp hoặc tranh minh họa biên tập thật: nêu chất liệu, ánh sáng, góc máy. Tránh các từ "epic", "cinematic", "glowing", "magical".
- Không có sóng phát sáng, tia lửa, hạt bụi lấp lánh, lens flare, hologram, nền vũ trụ.
- Không để chữ trong hình. Chữ đặt trên slide.
- Bảng màu khớp theme slide: nền ngà #F8F7F4, xanh mực #0F1B33, xanh lam #0B5D8A, đồng cổ #8A5A12, đỏ đất #A83B1E.
- Tỷ lệ 16:9, có khoảng trống để đặt tiêu đề.
- Tạo mỗi prompt 3–4 lần, chọn hình ít lỗi nhất. Phải kiểm kỹ:
  - con hổ có đúng 4 chân không;
  - hai nửa hổ phù có khớp hình nhau không;
  - có chữ lạ, biến dạng trong hình không.

Prompt viết bằng tiếng Anh vì Gemini cho kết quả ổn định hơn. Có thể dán nguyên văn.

---

## 1. Bìa — hổ phù kiểu ảnh hiện vật bảo tàng

> Museum catalogue photograph of an ancient Chinese bronze tiger tally (hufu) from the Warring States period, split lengthwise into its left and right halves, the two halves lying side by side with a small gap between them on a plain warm off-white paper background (#F8F7F4). Dark green-brown bronze patina with visible corrosion, a crouching tiger shape about 10 cm long, faint engraved inscription lines along the back. Soft diffused studio lighting from the upper left, gentle realistic contact shadows, no reflections. Shot straight from above with a 100 mm macro lens, sharp focus, true-to-life colors, matte finish. The objects occupy the right 55% of the frame; the left 45% is empty background for a title. No text, no glow, no particles, no light rays, no fantasy elements. 16:9.

Dùng cho: slide bìa (nền sáng) hoặc slide điển tích.

## 2. Điển tích Tín Lăng Quân — tranh minh họa biên tập, tối giản

> Restrained editorial illustration in the style of a printed history textbook: a Warring States period general in plain dark robes receiving one half of a bronze tiger tally from a messenger, inside a simple wooden hall. Flat muted colors limited to ink blue (#0F1B33), aged bronze (#8A5A12), brick red (#A83B1E) and warm paper (#F8F7F4). Visible paper grain, clean ink outlines, very little shading, calm composition, figures small in the right half of the frame, the left half quiet and empty. Historically plausible clothing, no jewelry overload, no dramatic candles, no smoke, no glow. No text or calligraphy. 16:9.

## 3. Nguồn phát cặp hạt rối — sơ đồ phẳng kiểu sách giáo khoa

(Nên dùng sơ đồ vector có sẵn trong `noi_dung/hinh/so_do_*.svg`. Prompt này chỉ để thử.)

> Clean flat vector scientific diagram on a plain off-white background (#F8F7F4): a small source box in the center emitting two photons travelling in opposite directions along a straight thin line toward two identical detector boxes at the left and right edges, labelled only with the letters A and B. Thin uniform strokes in ink blue (#0F1B33), photons as small solid circles in quantum blue (#0B5D8A), detectors in bronze (#8A5A12). Generous whitespace, no shadows, no gradients, no 3D, no glow, no decorative background, textbook figure style like a physics journal illustration. 16:9.

## 4. Hổ phù cổ điển và cặp rối — hai ô so sánh

> Two-panel flat editorial illustration on warm off-white paper (#F8F7F4), divided by a thin vertical gap. Left panel: two hands fitting together the two halves of a bronze tiger tally, drawn with clean ink outlines and flat bronze color (#8A5A12). Right panel: two identical simple laboratory detectors far apart, each showing a single small blue dot (#0B5D8A), connected by a faint dashed line. Same line weight and the same muted palette in both panels, minimal shading, textbook figure style, no glow, no sparks, no lens flare, no text. 16:9.

---

Sau khi tạo xong, đặt file vào `noi_dung/hinh/` (JPG hoặc PNG, rộng khoảng 1600 px) và báo tôi tên file để đưa vào slide.
