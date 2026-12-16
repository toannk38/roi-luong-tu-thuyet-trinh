# Dàn ý slide — Rối lượng tử và ứng dụng trong máy tính lượng tử (11 slide)

## Slide 1 — Rối lượng tử là gì?
- Mở đầu tùy chọn bằng phép ví von hổ phù (hình `images/01`–`04`, chi tiết và giới hạn ví von ở `05-ho-phu-va-roi-luong-tu.md`): cặp tín vật khớp nhau từ xa, nhưng rối lượng tử không sao chép được và vượt qua mọi tương quan cổ điển kiểu hổ phù.
- Einstein gọi là "spooky action at a distance"; tranh luận EPR (1935) về tính đầy đủ của cơ học lượng tử.
- Hai hạt rối hành xử như một hệ thống nhất dù tách xa nhau.
- Nobel Vật lý 2022 (Aspect, Clauser, Zeilinger) cho thực nghiệm với photon rối.
- Nguồn: Hensen et al., Nature 2015 (Q1); Horodecki et al., RMP 2009 (Q1). Mốc Nobel 2022 chỉ nêu như sự kiện, không trích làm nguồn khoa học.

## Slide 2 — Định nghĩa toán học
- Trạng thái tách được: |ψ⟩_AB = |ψ⟩_A ⊗ |ψ⟩_B.
- Trạng thái Bell: |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 — không tồn tại a0, a1, b0, b1 để viết thành tích tensor ⇒ trạng thái rối.
- Hệ quả: đo qubit này cho thông tin về qubit kia; trạng thái của từng qubit riêng lẻ là hỗn hợp cực đại (không có trạng thái thuần riêng).
- Mở rộng nhiều qubit: trạng thái GHZ (|000⟩ + |111⟩)/√2.
- Nguồn: Horodecki et al., RMP 2009 (Q1); Amico et al., RMP 2008 (Q1).

## Slide 3 — Tạo rối trong máy tính lượng tử (demo)
- Mạch: Hadamard lên qubit 1 (chồng chập) → CNOT (qubit 1 điều khiển qubit 2) → trạng thái Bell.
- Kết quả đo: chỉ 00 và 11, mỗi loại ~50%; 01/10 chỉ xuất hiện do nhiễu.
- Demo Qiskit: xem `04-demo-qiskit.md`.
- Demo tự chạy bằng Qiskit (xem 04-demo-qiskit.md); cơ sở lý thuyết: Horodecki et al., RMP 2009 (Q1).

## Slide 4 — Kiểm chứng thực nghiệm: bất đẳng thức Bell / CHSH
- Lý thuyết biến ẩn cục bộ: |S| ≤ 2. Cơ học lượng tử: |S| tối đa 2√2 ≈ 2,828.
- Clauser (1972) → Aspect (1981–82, đóng lỗ hổng chuyển mạch đo) → Zeilinger (teleportation 1997, entanglement swapping 1998).
- Kết luận: tương quan rối là phi cổ điển thật, không giải thích bằng biến ẩn cục bộ.
- Nguồn: Hensen et al., Nature 2015 (Q1) — thực nghiệm Bell không lỗ hổng.

## Slide 5 — Rối như tài nguyên: quantum teleportation
- Công thức tài nguyên: 1 cặp Bell (1 e-bit) + 2 bit cổ điển → truyền 1 qubit chưa biết.
- Các bước: đo Bell ở Alice → gửi 2 bit cổ điển → Bob áp cổng X/Z sửa trạng thái.
- Không sao chép (no-cloning vẫn đúng vì trạng thái gốc bị phá khi đo), không nhanh hơn ánh sáng (phải chờ 2 bit cổ điển), không truyền vật chất.
- Nguồn: Bennett et al., PRL 1993 (Q1); Bouwmeester et al., Nature 1997 (Q1).

## Slide 6 — Superdense coding
- Công thức tài nguyên: 1 cặp Bell + gửi 1 qubit → truyền 2 bit cổ điển.
- Alice áp một trong {I, X, Z, XZ} lên qubit của mình → 4 trạng thái Bell trực giao → Bob đo Bell đọc ra 2 bit.
- Không có rối thì 1 qubit chỉ truyền tối đa 1 bit (giới hạn Holevo).
- Nguồn: Horodecki et al., RMP 2009 (Q1); mở rộng mật mã: Gisin et al., RMP 2002 (Q1), Scarani et al., RMP 2009 (Q1).

## Slide 7 — Vai trò của rối trong thuật toán lượng tử
- Jozsa–Linden (2003): thuật toán trạng thái thuần muốn tăng tốc hàm mũ so với cổ điển thì bắt buộc có rối đa hạt, số hạt rối cùng nhau tăng không giới hạn theo kích thước bài toán.
- Rối bị chặn ở nhóm nhỏ cố định ⇒ mô phỏng cổ điển hiệu quả được.
- Ví dụ: rối đa hạt xuất hiện rõ trong thuật toán Shor.
- Lưu ý sắc thái: rối là điều kiện cần (với trạng thái thuần), không phải điều kiện đủ; tăng tốc còn cần chồng chập + giao thoa thiết kế đúng.
- Nguồn: Jozsa & Linden, Proc. R. Soc. A 2003 (Q1); Childs & van Dam, RMP 2010 (Q1); Grover, STOC 1996 (A*); Aaronson & Arkhipov, STOC 2011 (A*); Arute et al., Nature 2019 (Q1).

## Slide 8 — Ứng dụng: mô phỏng lượng tử hệ nhiều hạt
- Bài toán: mô phỏng phân tử/vật liệu — chính là nơi DFT (TI107) gặp giới hạn khi tương quan điện tử mạnh.
- Zhao, Zhou & Childs (*Nature Physics* 2025): rối làm giảm lỗi của thuật toán mô phỏng product-formula; có thuật toán thích ứng dùng đo lường để ước lượng lỗi.
- Thông điệp: rối vừa là thứ máy cổ điển "sợ", vừa là thứ máy lượng tử "thích".
- Nguồn: Zhao, Zhou & Childs, Nature Physics 2025 (Q1); McArdle et al., RMP 2020 (Q1); Cao et al., Chemical Reviews 2019 (Q1); Peruzzo et al., Nature Communications 2014 (Q1); Kandala et al., Nature 2017 (Q1).

## Slide 9 — Ứng dụng: sửa lỗi lượng tử
- Qubit logic = thông tin phân tán trên trạng thái rối của nhiều qubit vật lý; đo syndrome phát hiện lỗi mà không đo trực tiếp dữ liệu.
- Google Willow (*Nature* 2025): mã bề mặt distance-7, 101 qubit vật lý, lỗi logic 0,143%/chu kỳ, Λ = 2,14 (tăng distance thêm 2 thì lỗi giảm hơn một nửa), vượt breakeven 2,4 lần.
- Đây là điều kiện để chạy thuật toán dài kiểu Shor ở quy mô thực tế.
- Nguồn: Google Quantum AI, Nature 2025 (Q1); Terhal, Nature 2015 (Q1); Fowler et al., Physical Review A 2012 (Q1).

## Slide 10 — Thách thức
- Decoherence: tương tác môi trường phá rối; cổng 2 qubit là nguồn lỗi chính.
- Chi phí tạo/duy trì rối quy mô lớn; bài toán kết nối (connectivity) giữa các qubit.
- Thời kỳ NISQ: máy hiện tại 50–1000+ qubit vật lý nhưng chưa fault-tolerant đầy đủ.
- Nguồn: Preskill, Quantum 2018 (Q1); Google Quantum AI, Nature 2025 (Q1); Eisert et al., RMP 2010 (Q1).

## Slide 11 — Kết luận + tài liệu tham khảo
- Rối là tài nguyên thông tin: đo được, đếm được (e-bit), tiêu thụ được (teleportation/superdense coding).
- Trong máy tính lượng tử, rối là điều kiện cần cho tăng tốc (trạng thái thuần), là nền của sửa lỗi và mô phỏng hệ nhiều hạt.
- Liệt kê 5–7 nguồn chính từ `01-nguon-tai-lieu.md`.

## Ba điểm dễ bị hỏi vặn
1. "Rối có truyền tin nhanh hơn ánh sáng không?" — Không; kết quả đo từng phía là ngẫu nhiên, phải có kênh cổ điển mới dùng được tương quan.
2. "Máy lượng tử thử mọi đáp án cùng lúc nhờ rối?" — Không đúng bản chất; sức mạnh đến từ giao thoa biên độ của các trạng thái rối/chồng chập, thuật toán phải thiết kế để đáp án đúng được khuếch đại.
3. "Có rối là máy lượng tử nhanh hơn?" — Chưa đủ; Jozsa–Linden chỉ cho điều kiện cần với trạng thái thuần, và rối nhóm nhỏ vẫn mô phỏng cổ điển được.
