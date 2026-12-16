# Thuyết trình TI107: Rối lượng tử và máy tính lượng tử

Đề bài: nói về rối lượng tử, và áp dụng nó vào bài toán máy tính lượng tử.
Thời lượng: 25 phút trình bày + 5 phút hỏi đáp. Nhóm trình bày mới học lượng tử (1 tuần đến 3 tháng), nên nội dung giữ ở mức dễ hiểu: mỗi thuật ngữ được giải thích bằng một câu ngay khi xuất hiện.

## Sản phẩm

**Xem slide trực tuyến:** https://toannk38.github.io/roi-luong-tu-thuyet-trinh/html/ (phím ← → chuyển slide, `N` ghi chú, `F` toàn màn hình)

| File | Dùng để |
|---|---|
| `dist/roi-luong-tu.pptx` | Trình chiếu bằng PowerPoint / LibreOffice; ghi chú người nói nằm trong phần Notes của từng slide |
| `dist/roi-luong-tu.pdf` | Bản in / gửi trước |
| `kich_ban.md` | Kịch bản cho 4 người nói: lời nói, giải thích sâu hơn, câu dễ bị hỏi, chuyển ý cho từng slide |
| `kich_ban_slide_1-9.md` | Kịch bản cho bộ slide team (slide 1–9, 2 người nói; phần sau do người khác trình bày) |
| `html/index.html` | Bản trình chiếu trong trình duyệt (mở trực tiếp, không cần mạng). Phím: ← → chuyển slide, `N` hiện ghi chú, `F` toàn màn hình |

## Cấu trúc bài (16 slide chính + 4 phụ lục)

| # | Slide | Thời gian |
|---|---|---|
| 1–3 | Bìa · Hổ phù · Lộ trình | 2 phút 30 |
| 4–6 | **Phần 1** Rối là gì: qubit · không tách được · thí nghiệm Bell | 5 phút 30 |
| 7–9 | **Phần 2** Máy tính lượng tử: H + CNOT · demo Qiskit · viễn tải | 4 phút |
| 10–11 | **Phần 3** Thuật toán: rối cần nhưng chưa đủ · Shor, Grover | 3 phút 30 |
| 12–15 | **Phần 4** Áp dụng: mô phỏng phân tử (nối DFT) · VQE · sửa lỗi · thách thức | 7 phút |
| 16 | Kết luận | 1 phút |
| A1–A4 | Hỏi đáp · Siêu đặc & QKD · Lịch sử · Tài liệu | khi được hỏi |

Tổng theo ghi chú: 23 phút 30, chừa khoảng 1 phút 30 cho đổi người nói.

## Thư mục

```
noi_dung/slides.json     Nguồn nội dung duy nhất: chữ trên slide, ghi chú người nói, nguồn trích dẫn
noi_dung/hinh/           Ảnh hổ phù thật (CC0) và sơ đồ vector tự vẽ (so_do_*.svg/.png)
noi_dung/prompt_gemini.md  Prompt nếu muốn tự tạo thêm ảnh minh họa bằng Gemini
demo/bell_state.py       Demo Qiskit: cặp Bell, GHZ, mô hình nhiễu minh họa → demo/ket_qua_bell.json
build/build_pptx.js      Dựng .pptx và html/slides.js từ slides.json
build/ve_so_do.py        Vẽ lại các sơ đồ
html/                    Bản trình chiếu HTML (index.html, deck.js, deck.css; slides.js sinh tự động)
tai_lieu/ghi_chu/        Ghi chú gốc của nhóm
tai_lieu/slide_tham_khao/  Slide tham khảo ban đầu
tai_lieu/danh_muc_papers.md  Danh mục 22 paper, đối chiếu từng con số trên slide
tai_lieu/papers/         PDF paper (chỉ lưu ở máy, không đưa lên git)
```

## Dựng lại

Chạy từ thư mục gốc của repo:

```bash
# 1. Demo Qiskit (cập nhật số đếm)
uv run --no-project --with qiskit --with qiskit-aer python demo/bell_state.py

# 2. Sơ đồ
uv run --no-project --with cairosvg --with pillow python build/ve_so_do.py

# 3. Slide .pptx + dữ liệu HTML (cài pptxgenjs một lần: cd build && npm install pptxgenjs)
NODE_PATH=build/node_modules node build/build_pptx.js

# 4. Test bản HTML
node --test html/tests/
```

Sửa nội dung thì chỉ sửa `noi_dung/slides.json`, rồi chạy lại bước 3.

## Thiết kế

Bìa và kết luận nền xanh đen, các trang nội dung nền ngà. Màu mang nghĩa: xanh `#0B5D8A` cho lượng tử, đồng `#8A5A12` cho cổ điển, đỏ đất `#A83B1E` cho nhiễu và ngộ nhận. Font Cambria (tiêu đề), Calibri (chữ), Cambria Math (công thức). Trên máy Linux không có Calibri, fontconfig tự thay bằng Carlito, font cùng độ rộng, đủ dấu tiếng Việt.
Đề xuất bố cục và phản biện nội dung do Gemini viết, Claude đối chiếu với paper rồi chốt.

## Nguồn

Mọi tài liệu trích là bài trên tạp chí Q1 (SCImago) hoặc hội nghị CORE A* (STOC); danh sách đầy đủ ở slide A4. Mọi con số trên slide đã đối chiếu với PDF, xem `tai_lieu/danh_muc_papers.md`.

Cần bổ sung vào thư mục paper trên Drive:
- `bouwmeester-1997-…pdf` đang là nhầm bài của Cleve và cộng sự: cần thay bằng Bouwmeester et al., Nature 390, 575 (1997).
- `arute-2019-…pdf` mới chỉ có phần Supplementary: nên thêm bài chính Nature 574, 505 (2019).
- `amico-2008-…pdf` nhầm bài toán học (slide không dùng).

## Ảnh

- `ho-phu-that-tan.jpg`: Hổ phù nước Tần, Bảo tàng Lịch sử Thiểm Tây. Ảnh: Gary Todd, CC0, Wikimedia Commons.
- `ho-phu-that-so.jpg`: Hổ phù nước Sở, Bảo tàng Quốc gia Trung Quốc. Ảnh: Gary Todd, CC0, Wikimedia Commons.
- `so_do_*`: tự vẽ bằng `build/ve_so_do.py`.
