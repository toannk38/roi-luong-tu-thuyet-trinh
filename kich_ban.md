# Kịch bản và giải thích chi tiết từng slide

Tài liệu cho người trình bày, không chiếu lên màn hình. Mỗi slide có sáu mục:

1. **Ý chính**: điều người nghe cần nhớ, gói trong một câu.
2. **Lời nói**: đọc to vài lần cho quen; không cần thuộc từng chữ.
3. **Hiểu sâu hơn**: để chính mình hiểu và trả lời được câu hỏi; không cần nói hết.
4. **Có thể bị hỏi**: câu hỏi hay gặp, kèm câu trả lời ngắn.
5. **Chuyển ý**: câu nối sang slide sau.
6. **Ý tưởng mở rộng**: nếu muốn làm thêm.

Lời nói trên slide (phần Notes trong .pptx, phím `N` trong bản HTML) là bản rút gọn của mục 2.

---

## Phân công (4 người, mỗi người một phần như trên slide)

| Người | Slide | Nội dung | Thời gian |
|---|---|---|---|
| Người 1 | 1–6 | Mở đầu (bìa, hổ phù, lộ trình) + **Phần 1** Rối lượng tử là gì | ≈ 8 phút |
| Người 2 | 7–9 | **Phần 2** Rối trong máy tính lượng tử: mạch tạo rối, demo, viễn tải | ≈ 4 phút |
| Người 3 | 10–11 | **Phần 3** Rối và thuật toán: cần nhưng chưa đủ, Shor/Grover | ≈ 3 phút 30 |
| Người 4 | 12–16 | **Phần 4** Áp dụng: mô phỏng phân tử, VQE, sửa lỗi, thách thức + Kết luận | ≈ 8 phút |

Phần 2 và 3 ngắn hơn, nên Người 2 và Người 3 nhận thêm việc ngoài giờ nói:
- Người 2 chuẩn bị và chạy thử demo trên máy trình chiếu (slide 8), đồng thời lo máy chiếu và chuyển slide cho cả nhóm.
- Người 3 nắm vững Phụ lục A (bốn câu khó), để đỡ phần hỏi đáp chung.

Câu hỏi cuối giờ: ai trình bày phần nào thì trả lời câu hỏi về phần đó.

Bàn giao giữa các người nằm ở cuối slide 6, 9 và 11 (mục "Chuyển ý"). Người nói sau nên đứng sẵn cạnh máy từ slide trước đó.

### Độ khó từng slide (để chọn người)

| Dễ | Vừa | Cần chuẩn bị kỹ |
|---|---|---|
| 1 Bìa, 2 Hổ phù, 3 Lộ trình, 8 Demo, 15 Thách thức, 16 Kết luận | 4 Qubit, 7 Mạch tạo rối, 9 Viễn tải, 11 Shor/Grover, 13 VQE, 14 Sửa lỗi | 5 Định nghĩa rối, 6 Thí nghiệm Bell, 10 Rối và thuật toán, 12 Mô phỏng phân tử |

### Mẹo chung

- Nói chậm. Mỗi slide chỉ cần người nghe nhớ đúng một ý (mục "Ý chính").
- Gặp ký hiệu thì đọc bằng lời: |0⟩ đọc là "ket không"; |ψ⟩ là "trạng thái psi"; √2 là "căn hai".
- Không biết câu trả lời thì nói thật: "Câu này em chưa chắc, em xin phép tìm hiểu thêm và trả lời sau." Như vậy tốt hơn đoán sai.
- Lần chạy thử đầu tiên, bấm giờ từng người. Người nào lố quá 30 giây thì cắt bớt ở mục "Hiểu sâu hơn", không cắt "Ý chính".

---

## Slide 1 · Bìa (30 giây) — Người 1

**Ý chính.** Bài trả lời một câu hỏi: rối cho máy tính lượng tử điều gì mà bit cổ điển không có?

**Lời nói.**
> Chào thầy cô và các bạn. Hôm nay nhóm em trình bày về rối lượng tử và cách máy tính lượng tử sử dụng hiện tượng này. Cả bài xoay quanh một câu hỏi: rối cho máy tính lượng tử điều gì mà bit cổ điển không có? Để bắt đầu, nhóm em mượn một điển tích quen thuộc.

**Hiểu sâu hơn.** Ảnh trên bìa là hổ phù thật bằng đồng, thời nhà Tần, đang trưng bày ở Bảo tàng Lịch sử Thiểm Tây (Tây An). Ảnh của Gary Todd, phát hành CC0 (ai cũng được dùng tự do).

**Chuyển ý.** "…một điển tích quen thuộc." → slide 2.

---

## Slide 2 · Hổ phù (1 phút 30) — Người 1

**Ý chính.** Hai nửa hổ phù ở xa nhau vẫn "khớp nhau". Câu hỏi đặt ra: cặp hạt rối có giống vậy không?

**Lời nói.**
> Thời Chiến Quốc, binh phù hình con hổ được đúc rồi chia làm hai nửa. Vua giữ một nửa, tướng ở biên ải giữ nửa kia. Khi sứ giả mang nửa của vua tới, hai nửa khớp nhau thì tướng mới nghe lệnh điều binh.
> Một câu chuyện nổi tiếng là Tín Lăng Quân từng nhờ Như Cơ lấy trộm nửa hổ phù để điều quân cứu nước Triệu.
> Điểm đáng chú ý: hai vật ở rất xa nhau mà vẫn khớp nhau. Báo chí phổ biến khoa học Trung Quốc từng dùng chính hình ảnh này để giới thiệu rối lượng tử.
> Vậy cặp hạt rối có giống một cặp hổ phù không? Câu trả lời: giống một chút, nhưng khác ở những chỗ quan trọng nhất. Đó là điều cả bài sẽ làm rõ.

**Hiểu sâu hơn.**
- Ảnh trái là hiện vật thật. Hình phải là sơ đồ nhóm tự vẽ: hai nửa tấm phù khắc chữ 虎符 ("hổ phù"), ghép theo đường răng cưa.
- Chân slide ghi rõ: đây chỉ là hình ảnh để dễ hình dung, không phải mô hình vật lý. Nhớ câu này, vì slide 6 sẽ chỉ ra hổ phù khác rối ở đâu.

**Có thể bị hỏi.** "Có phải nhà khoa học nào đó nghĩ ra phép so sánh này?" → "Phép ví von này phổ biến trên báo chí khoa học Trung Quốc. Nhóm em chưa tìm được nguồn gốc chính xác nên không gán cho ai."

**Chuyển ý.** "Để trả lời câu hỏi đó, bài đi qua bốn phần."

---

## Slide 3 · Lộ trình (30 giây) — Người 1

**Ý chính.** Bốn phần: rối là gì → máy tính lượng tử dùng rối ra sao → rối và thuật toán → ứng dụng thật.

**Lời nói.**
> Bài có bốn phần. Phần một: rối là gì, và vì sao nó không giống hổ phù. Phần hai: máy tính lượng tử tạo ra và dùng rối thế nào. Phần ba: có rối thì máy có nhanh hơn không. Phần bốn: các ứng dụng thực tế, gồm mô phỏng phân tử, nối trực tiếp với phần DFT của môn học, và sửa lỗi lượng tử.

**Hiểu sâu hơn.** Thanh nhỏ ở góc phải trên mỗi slide cho biết đang ở phần nào. Người nghe nhờ đó không bị lạc.

**Chuyển ý.** "Trước khi nói về rối, chúng ta cần nhắc lại qubit khác bit cổ điển thế nào."

---

## Slide 4 · Từ bit đến qubit (1 phút 30) — Người 1

**Ý chính.** Một qubit có thể chồng chập 0 và 1. Điều thật sự mới xuất hiện khi nhiều qubit rối với nhau.

**Lời nói.**
> Bit cổ điển chỉ là 0 hoặc 1. Qubit thì có thể ở trạng thái chồng chập: α nhân ket không, cộng β nhân ket một. Hai ký hiệu ket không và ket một chỉ là hai trạng thái cơ bản; α và β là hai hệ số.
> Khi đo, qubit chỉ cho đúng một kết quả: 0 hoặc 1, với xác suất lần lượt là bình phương độ lớn của α và của β.
> Với nhiều qubit: nếu chúng không liên quan nhau, mỗi qubit chỉ cần 2 số để mô tả. Nhưng khi chúng rối với nhau, trạng thái chung có thể cần tới 2 mũ n số. Năm mươi qubit đã là khoảng một triệu tỷ số. Vì vậy máy cổ điển rất khó mô phỏng.
> Nói ngắn gọn, chồng chập là tính chất của một qubit, còn rối là tính chất của nhiều qubit cùng nhau.

**Hiểu sâu hơn.**
- Ví dụ: α = β = 1/√2. Khi đó |α|² = |β|² = 1/2, tức đo ra 0 hay 1 mỗi kết quả 50%, như tung đồng xu. Điều kiện |α|² + |β|² = 1 nghĩa là tổng xác suất bằng 100%.
- Vì sao "2n so với 2ⁿ": 3 qubit không rối thì mỗi qubit 2 số, tổng 6 số. Nếu rối, phải ghi riêng hệ số cho từng tổ hợp 000, 001, …, 111, tức 2³ = 8 số. Với 50 qubit: 100 số so với 2⁵⁰ ≈ 1,1 × 10¹⁵ số. Mỗi số phức cần khoảng 16 byte, tổng cộng khoảng 18 petabyte bộ nhớ.
- Nguồn: Childs & van Dam (2010) nêu rằng mô phỏng thô cần 2ⁿ biên độ.

**Có thể bị hỏi.** "α, β có thể âm hay là số phức không?" → "Có. Chúng là số phức, có độ lớn và pha. Xác suất chỉ phụ thuộc độ lớn, còn pha quan trọng khi các khả năng giao thoa với nhau, sẽ nói ở slide 10."

**Chuyển ý.** "Vậy chính xác thì 'rối' nghĩa là gì?"

---

## Slide 5 · Rối là trạng thái không thể tách rời (2 phút) — Người 1

**Ý chính.** Cặp rối không thể mô tả bằng "trạng thái của hạt A" cộng "trạng thái của hạt B". Đo theo 0/1 thì mỗi bên ngẫu nhiên nhưng hai bên luôn trùng nhau.

**Lời nói.**
> Hai qubit gọi là không rối nếu chúng ta có thể mô tả riêng từng qubit rồi ghép lại. Dấu nhân vòng tròn trên slide chỉ có nghĩa là "ghép" như vậy.
> Cặp Bell Φ cộng thì khác: nó chỉ gồm hai khả năng, không-không và một-một. Nếu thử tìm trạng thái riêng cho từng qubit để ghép lại ra đúng hai khả năng này, thì không thể làm được. Lý do là hễ có không-không và một-một, phép ghép luôn kéo theo cả không-một và một-không. Vì vậy chúng ta gọi đây là trạng thái "không tách được", tức là rối.
> Nhìn hình bên phải: một nguồn phát cặp hạt rối về hai phía. Nếu hai bên cùng đo theo 0/1, mỗi bên thấy một dãy ngẫu nhiên như tung đồng xu. Nhưng đem hai dãy so với nhau thì chúng luôn trùng nhau.
> Năm 1935, Einstein, Podolsky và Rosen dùng một cặp hạt có tương quan như vậy để hỏi: cơ học lượng tử đã mô tả đầy đủ thực tại chưa?
> Đến đây, có bạn sẽ hỏi: vậy khác gì hổ phù, vốn cũng khớp nhau?

**Hiểu sâu hơn.**
- **Chứng minh bằng tay** (nên tự làm một lần trên giấy). Giả sử qubit A là a|0⟩ + b|1⟩ và qubit B là c|0⟩ + d|1⟩. Ghép lại được:
  ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩.
  Muốn ra Φ⁺ thì cần ac ≠ 0 và bd ≠ 0, tức cả a, b, c, d đều khác 0. Nhưng khi đó ad và bc cũng khác 0, nên |01⟩ và |10⟩ xuất hiện. Mâu thuẫn, vậy Φ⁺ không tách được.
- **Ý "ngẫu nhiên mà trùng nhau":** đo qubit A ra 0 hay 1 là 50–50. Đo xong A, nếu đo B theo cùng kiểu 0/1 thì luôn ra giống A.
- **Lưu ý:** câu "luôn trùng nhau" chỉ đúng khi hai bên cùng đo theo 0/1. Đo theo hai góc khác nhau thì không còn luôn trùng; slide 6 dùng chính điều này.
- EPR (1935) thật ra dùng vị trí và động lượng của hạt chứ không dùng qubit. Vì vậy lời nói chỉ ghi "một cặp hạt có tương quan như vậy".

**Có thể bị hỏi.** "Đo A thì B 'biết' ngay, vậy có truyền tin nhanh hơn ánh sáng không?" → "Không. A ra 0 hay 1 là ngẫu nhiên, người đo không chọn được. Bên B đứng riêng chỉ thấy dãy ngẫu nhiên; phải gửi hai danh sách cho nhau qua kênh cổ điển (điện thoại, internet) mới thấy chúng trùng nhau." (Phụ lục A, câu 2.)

**Chuyển ý.** "Hổ phù cũng khớp nhau. Vậy làm sao phân biệt được? Câu trả lời đến từ một thí nghiệm."

---

## Slide 6 · Hổ phù khớp sẵn, cặp rối thì không (2 phút) — Người 1

**Ý chính.** Bell nghĩ ra một phép thử: mọi cặp "khớp sẵn" cho điểm S ≤ 2. Thí nghiệm năm 2015 đo được S = 2,42, nên cặp hạt rối không mang đáp án soạn sẵn.

**Lời nói.**
> Hổ phù là tương quan cổ điển: hai nửa đã khớp từ lúc đúc, đáp án có sẵn từ trước. Năm 1964, Bell đề xuất một phép kiểm tra thực nghiệm để xem cặp hạt có mang đáp án soạn sẵn như vậy không.
> Cách làm: mỗi bên đổi qua lại ngẫu nhiên giữa hai cách đo, rồi tính một điểm số S, đo mức độ ăn khớp giữa hai bên. Mọi cặp khớp sẵn kiểu hổ phù đều cho S không quá 2. Cơ học lượng tử thì dự đoán có thể lên tới khoảng 2,83.
> Năm 2015, nhóm Hensen ở Delft, Hà Lan, đo được S bằng 2,42, sai số cộng trừ 0,2, với hai hạt cách nhau 1,3 km. Kết quả vượt mức 2, tức cặp hạt rối không thể là một cặp hổ phù.
> Năm 2022, giải Nobel Vật lý trao cho Aspect, Clauser và Zeilinger vì các thí nghiệm với photon rối.
> Ngoài ra còn hai điểm khác hổ phù. Thứ nhất, hai hạt rối không cần mang lại ghép với nhau, mà mỗi bên đo ngay tại chỗ. Thứ hai, hổ phù có thể đúc giả, còn trạng thái lượng tử chưa biết thì không thể sao chép.

**Hiểu sâu hơn.**
- **Vì sao cặp "khớp sẵn" có S ≤ 2** (chứng minh ngắn, rất đáng hiểu):
  Bên A có hai cách đo, cho đáp án soạn sẵn là A₁, A₂; bên B tương tự có B₁, B₂. Mỗi đáp án là +1 hoặc −1. Xét
  A₁B₁ + A₁B₂ + A₂B₁ − A₂B₂ = A₁(B₁ + B₂) + A₂(B₁ − B₂).
  B₁ và B₂ hoặc bằng nhau, hoặc ngược dấu. Nếu bằng nhau thì (B₁ − B₂) = 0 và (B₁ + B₂) = ±2; nếu ngược dấu thì ngược lại. Trường hợp nào biểu thức cũng bằng ±2. S là trung bình của biểu thức này qua nhiều lần đo, nên |S| ≤ 2.
- Cơ học lượng tử cho tối đa 2√2 ≈ 2,83, gọi là giới hạn Tsirelson; chỉ cần nhớ con số.
- **Delft 2015:** hai spin electron trong kim cương, cách nhau 1,3 km; 245 lần thử thành công; p = 0,039 (xác suất một mô hình khớp sẵn tình cờ cho kết quả như vậy là khoảng 4%).
- **"Không lỗ hổng":** các thí nghiệm cũ hoặc đặt hai đầu đo quá gần, đến mức về nguyên tắc hai bên kịp "báo tin" cho nhau, hoặc làm mất phần lớn photon. Delft 2015 lần đầu đóng được cả hai lỗ hổng cùng lúc.
- Dòng chân slide tóm tắt lịch sử; slide đầy đủ là Phụ lục C (A3).

**Có thể bị hỏi.** "S = 2,42 mà sai số ±0,20, vậy có chắc vượt 2 không?" → "2,42 − 0,20 = 2,22, vẫn lớn hơn 2. Nhóm tác giả tính được p = 0,039, tức khả năng một cặp khớp sẵn tình cờ cho kết quả này chỉ khoảng 4%."

**Chuyển ý (bàn giao cho Người 2).** "Vậy rối là có thật và không phải kiểu 'khớp sẵn'. Tiếp theo, bạn [tên Người 2] sẽ trình bày cách máy tính lượng tử tạo ra và sử dụng rối."

---

## Slide 7 · Tạo rối chỉ cần hai cổng (1 phút 30) — Người 2

**Ý chính.** Cổng H rồi cổng CNOT biến hai qubit |00⟩ thành cặp Bell. Nhưng chỉ nhìn kết quả 00/11 thì chưa chứng minh được là rối.

**Lời nói.**
> Trong tự nhiên, kiểm chứng rối cần thí nghiệm rất công phu. Còn trong máy tính lượng tử, tạo rối lại rất đơn giản. Đây là "nhà máy" tạo rối, chỉ gồm hai cổng. Cổng Hadamard, chữ H, đưa qubit đầu vào chồng chập. Cổng CNOT giống câu lệnh nếu–thì: qubit đầu là 1 thì lật qubit sau, là 0 thì giữ nguyên. Vì qubit đầu đang chồng chập cả 0 lẫn 1, hai qubit bị khóa vào nhau, ra cặp Bell.
> Biểu đồ là kết quả mô phỏng 1000 lần đo. Cột xanh là máy lý tưởng: chỉ có 00 và 11. Cột đỏ là khi nhóm em thêm nhiễu minh họa: xuất hiện thêm 01 và 10.
> Một lưu ý quan trọng: chỉ thấy 00 và 11 thì chưa đủ chứng minh là rối, vì hai đồng xu được sao chép giống nhau cũng cho kết quả tương tự. Muốn chứng nhận rối, người ta đo thêm theo cách khác, ví dụ thêm cổng H lên cả hai qubit trước khi đo: cặp rối vẫn khớp nhau, còn hai bit sao chép sẽ trở nên ngẫu nhiên.

**Hiểu sâu hơn.**
- **Đi từng bước:**
  1. Bắt đầu |00⟩.
  2. H lên qubit đầu: (|0⟩ + |1⟩)/√2 ⊗ |0⟩ = (|00⟩ + |10⟩)/√2.
  3. CNOT (qubit đầu điều khiển): |00⟩ giữ nguyên, |10⟩ thành |11⟩. Kết quả: (|00⟩ + |11⟩)/√2 = Φ⁺.
- **Bảng CNOT:** 00→00, 01→01, 10→11, 11→10.
- **Vì sao "thêm H rồi đo" phân biệt được:** áp H lên cả hai qubit của Φ⁺ thì vẫn ra Φ⁺, nên kết quả vẫn chỉ 00 và 11. Hai bit sao chép (nửa số lần 00, nửa số lần 11) qua H thì ra đều cả bốn kết quả, mỗi loại khoảng 25%.
- **Nhiễu minh họa** là mô hình nhóm tự đặt (lỗi 1% mỗi cổng một qubit, 3% mỗi CNOT, 2% lỗi đọc), không phải số đo trên máy thật. Caption trên slide có ghi rõ.

**Có thể bị hỏi.** "Sao lý tưởng ra 504 và 496 mà không đúng 500–500?" → "Mỗi lần đo là ngẫu nhiên, như tung đồng xu 1000 lần thì hiếm khi được đúng 500 mặt ngửa. Lệch vài chục là bình thường."

**Chuyển ý.** "Hai cổng trên viết thành code chỉ vài dòng. Nhóm em chạy thử."

---

## Slide 8 · Demo Qiskit (1 phút) — Người 2

**Ý chính.** Code thật chạy được. Thêm một CNOT là có GHZ: ba qubit chỉ ra "toàn 0" hoặc "toàn 1".

**Lời nói.**
> Đây là code chạy thật, nằm trong thư mục demo của nhóm. Thêm một cổng CNOT nữa là có trạng thái GHZ: bản mở rộng của cặp Bell lên ba qubit, cả ba khóa chung vào hai khả năng, toàn 0 hoặc toàn 1.
> Kết quả 1000 lần đo: cặp Bell chỉ ra 00 và 11. GHZ chỉ ra 000 và 111; sáu kết quả còn lại đều bằng 0.

**Hiểu sâu hơn.**
- Lệnh chạy, từ thư mục gốc của repo:
  `uv run --no-project --with qiskit --with qiskit-aer python demo/bell_state.py`
  Lần đầu, lệnh cần mạng để tải Qiskit. **Chạy thử trên máy trình chiếu từ hôm trước**, để hôm trình bày không phụ thuộc mạng.
- Kết quả cũng đã lưu sẵn ở `demo/ket_qua_bell.json`. Lỡ máy lỗi thì chiếu slide này là đủ, không cần chạy trực tiếp.
- Đọc code: `qc.h(0)` là cổng H lên qubit 0; `qc.cx(0, 1)` là CNOT, qubit 0 điều khiển qubit 1; `shots=1000` là đo 1000 lần.

**Ý tưởng mở rộng.** Mở IBM Quantum Composer (trang web kéo thả cổng) và kéo H rồi CNOT. Người nghe thấy trực quan hơn, nhưng cần mạng và tài khoản; nên chuẩn bị trước.

**Chuyển ý.** "Có rối rồi thì dùng nó vào việc gì? Ví dụ rõ nhất là viễn tải."

---

## Slide 9 · Viễn tải (1 phút 30) — Người 2

**Ý chính.** Một cặp rối cộng 2 bit gửi qua kênh cổ điển thì chuyển được một qubit. Cặp rối bị dùng hết, không có gì nhanh hơn ánh sáng.

**Lời nói.**
> Rối là một tài nguyên: dùng được, và dùng xong thì mất. Ví dụ rõ nhất là viễn tải lượng tử, do Bennett và cộng sự đề xuất năm 1993; năm 1997 nhóm Bouwmeester làm được bằng thực nghiệm với photon.
> Mời thầy cô và các bạn theo dõi bốn bước trên hình. Bước một, Alice và Bob chia nhau một cặp Bell. Bước hai, Alice cho qubit cần gửi tương tác với nửa cặp của mình rồi thực hiện phép đo Bell, thu được 2 bit. Bước ba, Alice gửi 2 bit đó qua kênh cổ điển, như điện thoại hay internet. Bước bốn, dựa vào 2 bit nhận được, Bob giữ nguyên hoặc chỉnh qubit của mình bằng cổng X, Z, và thu được đúng trạng thái cần gửi.
> Tóm lại: một cặp rối cộng 2 bit thì chuyển được một qubit.
> Có ba điểm thường được hỏi. Thứ nhất, bản gốc của Alice mất đi khi đo, nên không tạo ra bản sao nào. Thứ hai, Bob phải chờ 2 bit đi qua kênh cổ điển, nên không truyền tin nhanh hơn ánh sáng. Thứ ba, quá trình này chỉ chuyển trạng thái, chứ không chuyển vật chất.
> Và đây không chỉ là chuyện liên lạc: máy tính lượng tử chịu lỗi cũng dùng viễn tải ngay bên trong mạch.

**Hiểu sâu hơn.**
- **Vì sao cần đúng 2 bit:** phép đo của Alice có 4 kết quả khả dĩ. Mỗi kết quả ứng với một cách chỉnh của Bob: không làm gì, áp X, áp Z, hoặc áp cả hai. Bốn khả năng thì cần 2 bit để báo. Bảng ghép cụ thể giữa kết quả và cách chỉnh tùy quy ước, không cần nhớ.
- **Cổng X** lật 0 ↔ 1. **Cổng Z** giữ nguyên 0 và 1 nhưng đổi dấu (pha) của |1⟩.
- **Trước khi nhận 2 bit**, qubit của Bob hoàn toàn ngẫu nhiên, không mang thông tin gì. Chính vì vậy viễn tải không truyền tin nhanh hơn ánh sáng.
- **Dùng trong máy tính:** Google (2025) nhắc tới "viễn tải cổng" (gate teleportation) như một khối dựng của máy tính lượng tử chịu lỗi. Ý tưởng là dùng cặp rối để thực hiện phép tính giữa hai qubit không đặt cạnh nhau.
- Lưu ý: file PDF `bouwmeester-1997` trong thư mục paper đang bị nhầm bài khác. Bài đúng là Bouwmeester et al., Nature 390, 575 (1997).

**Có thể bị hỏi.** "Viễn tải có dịch chuyển người được không?" → "Không. Chỉ chuyển trạng thái lượng tử của một hạt sang một hạt đã có sẵn ở phía Bob. Vật chất không đi đâu cả."

**Chuyển ý (bàn giao cho Người 3).** "Rối là một tài nguyên quan trọng. Nhưng có rối thì máy tính lượng tử có chắc chắn nhanh hơn không? Để trả lời, mời bạn [tên Người 3] tiếp tục với phần ba."

---

## Slide 10 · Rối cần cho tăng tốc, nhưng chưa đủ (2 phút) — Người 3

**Ý chính.** Không có rối lan rộng thì không tăng tốc lớn được. Nhưng có nhiều rối cũng chưa chắc nhanh; còn cần giao thoa.

**Lời nói.**
> Đây là slide chống ngộ nhận quan trọng nhất.
> Ý thứ nhất, ở hàng màu xanh: năm 2003, Jozsa và Linden chứng minh rằng nếu rối chỉ giới hạn trong từng nhóm nhỏ qubit, thì máy cổ điển vẫn mô phỏng hiệu quả được thuật toán đó. Nên muốn tăng tốc lớn, rối phải lan ra ngày càng nhiều qubit. Họ cũng chỉ ra thuật toán Shor có đúng loại rối này.
> Ý thứ hai, ở hàng màu nâu: chiều ngược lại thì không đúng. Mạch GHZ vừa demo chỉ dùng cổng H và CNOT, tạo rối giữa mọi qubit, vậy mà máy cổ điển vẫn tính nhanh; đó là định lý Gottesman–Knill, được nhắc ngay trong bài của Jozsa và Linden.
> Ý thứ ba, ở hàng màu đỏ: máy lượng tử không phải là "thử mọi đáp án cùng lúc rồi đọc ra". Đo chỉ cho một kết quả. Bí quyết là giao thoa: giống hai làn sóng gặp nhau, thuật toán chỉnh pha để sóng của đáp án sai triệt tiêu nhau, còn sóng của đáp án đúng cộng dồn.

**Hiểu sâu hơn.**
- **Jozsa–Linden** nói về điều kiện *cần*: thiếu rối lan rộng thì không có tăng tốc theo hàm mũ. Nó không nói có rối là đủ.
- **Gottesman–Knill:** có một nhóm mạch đặc biệt (gồm H, CNOT và vài cổng khác) mà máy cổ điển theo dõi được rất gọn, dù trạng thái rối khắp nơi. Muốn vượt máy cổ điển thì mạch phải có thêm các cổng "khó" nằm ngoài nhóm này.
- **Giao thoa, ví dụ đời thường:** tai nghe chống ồn phát ra sóng âm ngược pha với tiếng ồn, hai sóng cộng lại thành gần như im lặng. Thuật toán lượng tử làm điều tương tự với các khả năng sai.
- Phần biên độ có pha (dấu) ở slide 4 chính là thứ làm cho giao thoa xảy ra được.

**Có thể bị hỏi.** "Vậy rốt cuộc máy lượng tử nhanh nhờ cái gì?" → "Nhờ kết hợp ba thứ: chồng chập trên nhiều qubit, rối lan rộng giữa chúng, và một thuật toán được thiết kế để giao thoa khuếch đại đáp án đúng. Thiếu một trong ba thì không có tăng tốc."

**Chuyển ý.** "Ba thuật toán nổi tiếng cho thấy điều đó."

---

## Slide 11 · Shor, Grover và ưu thế lượng tử (1 phút 30) — Người 3

**Ý chính.** Shor tăng tốc theo hàm mũ, Grover tăng tốc bậc hai, Google 2019 chứng minh phần cứng làm được việc khó. Nhưng chưa cái nào là ứng dụng thực tế ngay.

**Lời nói.**
> Sau đây là ba ví dụ tiêu biểu. Thứ nhất, thuật toán Shor phân tích số lớn ra thừa số nguyên tố nhanh hơn theo hàm mũ so với mọi cách cổ điển đã biết. Đây là lý do máy lượng tử đe dọa mật mã RSA.
> Grover giải bài toán tìm kiếm: trong N khả năng chỉ cần khoảng căn N lần kiểm tra. Với một triệu khả năng, chỉ cần cỡ một nghìn lần.
> Ưu thế lượng tử: năm 2019, nhóm Google cho chip 53 qubit lấy mẫu từ một mạch rối ngẫu nhiên, bài toán được chọn vì nó khó với máy cổ điển. Hướng "chứng minh ưu thế bằng bài toán lấy mẫu" được Aaronson và Arkhipov mở đường năm 2011, với một bài toán khác dùng photon.
> Nhưng bài toán lấy mẫu chưa có ứng dụng, còn Shor cần một máy rất lớn đã sửa lỗi. Vậy đâu là bài toán thực tế tự nhiên nhất cho máy lượng tử?

**Hiểu sâu hơn.**
- **RSA** dựa trên việc nhân hai số nguyên tố lớn thì dễ, nhưng tách ngược tích ra thì rất khó với máy cổ điển (nguồn: Childs & van Dam 2010).
- **Grover:** cách cổ điển phải kiểm tra trung bình N/2 lần, trường hợp xấu nhất N lần, nên slide ghi "cỡ N lần". Grover cần khoảng (π/4)·√N lần. Với N = 10⁶ là khoảng 785, nên lời nói dùng "cỡ một nghìn".
- **"Tăng tốc bậc hai"** nghĩa là từ N bước xuống √N bước. Shor mạnh hơn nhiều: từ thời gian tăng theo hàm mũ xuống thời gian tăng theo đa thức.
- **Ưu thế lượng tử** dựa trên các giả thuyết của lý thuyết độ phức tạp. Sau năm 2019, các nhóm khác đã cải tiến cách mô phỏng cổ điển, nên mức chênh lệch được tranh luận. Không cần nói phần này, trừ khi bị hỏi.
- File `arute-2019` trong thư mục paper mới có phần Supplementary; con số 53 qubit có trong file đó.

**Có thể bị hỏi.** "Bao giờ máy lượng tử phá được RSA?" → "Cần máy đã sửa lỗi với rất nhiều qubit logic; slide 14 và 15 cho thấy hiện mới giữ được một qubit logic. Nhóm em không dự đoán mốc thời gian."

**Chuyển ý (bàn giao cho Người 4).** "…Câu trả lời là mô phỏng phân tử, bài toán mà lớp chúng ta đã tiếp cận bằng DFT. Mời bạn [tên Người 4] trình bày phần cuối: áp dụng vào bài toán thực tế."

---

## Slide 12 · Electron tương quan mạnh: chỗ DFT gặp khó (2 phút 30) — Người 4

**Ý chính.** DFT nhanh nhưng phải xấp xỉ phần tương quan electron. Khi electron rối mạnh, xấp xỉ dễ sai, còn máy lượng tử biểu diễn rối đó một cách tự nhiên.

**Lời nói.**
> Phần này nối trực tiếp với nội dung DFT của môn học. Trong bài lab SIESTA, chúng ta thay hệ nhiều electron tương tác bằng các electron độc lập trong một trường trung bình, rồi gộp phần tương quan vào phiếm hàm gần đúng GGA-PBE. Cách này nhanh, tính được cả bề mặt Pt(100).
> Nhưng khi các electron tương quan mạnh, ví dụ lúc một liên kết bị kéo giãn rồi bẻ gãy, hàm sóng thật là chồng chập của nhiều cấu hình, tức các electron rối với nhau. Lúc đó phiếm hàm gần đúng dễ sai.
> Còn các phương pháp hàm sóng chính xác trên máy cổ điển thì chi phí tăng theo hàm mũ khi rối lan rộng. Eisert và cộng sự tổng kết rằng nhiều hệ chỉ ít rối, theo một quy luật gọi là "định luật diện tích", và chính nhờ vậy máy cổ điển mới mô phỏng được chúng.
> Máy lượng tử thì khác: rối giữa các electron được biểu diễn trực tiếp bằng rối giữa các qubit. Năm 2025, Zhao, Zhou và Childs còn cho thấy: khi mô phỏng theo từng bước thời gian, trạng thái càng rối thì sai số do chia bước càng nhỏ. Đây là sai số của thuật toán, không phải nhiễu của phần cứng.

**Hiểu sâu hơn.**
- **DFT dùng gì:** Kohn–Sham DFT (như SIESTA) giải bài toán các electron *không tương tác* sao cho mật độ electron giống hệ thật. Mọi hiệu ứng nhiều hạt khó tính được dồn vào phiếm hàm trao đổi–tương quan; GGA-PBE là một công thức gần đúng cho phiếm hàm đó.
- **Ví dụ kinh điển** (kiến thức chung trong hóa lượng tử): kéo giãn phân tử H₂ cho tới khi đứt. Gần chỗ đứt, hai electron ở trạng thái chồng chập của nhiều cấu hình, gọi là tương quan tĩnh mạnh. Các phiếm hàm gần đúng thông thường mô tả vùng này kém.
- **Không nói quá:** DFT về nguyên lý là chính xác; chỉ vì ta không biết phiếm hàm chính xác nên mới phải xấp xỉ. Máy lượng tử cũng có xấp xỉ riêng (số orbital hữu hạn, chia bước thời gian…).
- **Định luật diện tích:** lượng rối giữa một vùng và phần còn lại chỉ tăng theo diện tích mặt biên, không tăng theo thể tích. Trạng thái như vậy "ít rối", nên máy cổ điển nén được.
- **Zhao 2025:** khi mô phỏng tiến hóa theo thời gian, ta chia thời gian thành nhiều bước nhỏ và mỗi bước có một sai số nhỏ. Bài báo chứng minh rằng với trạng thái rối nhiều, các sai số này bù trừ nhau tốt hơn, nên cần ít bước hơn.

**Có thể bị hỏi.** "SIESTA tính Pt(100) có sai không?" → "Với nhiều hệ, GGA-PBE cho kết quả đủ tốt; nhóm em không nói kết quả lab sai. Ý của slide là có những tình huống, như phá vỡ liên kết với tương quan mạnh, mà phiếm hàm gần đúng khó mô tả. Đó là chỗ máy lượng tử có thể giúp."

**Chuyển ý.** "Vậy cụ thể máy lượng tử tính năng lượng phân tử thế nào?"

---

## Slide 13 · VQE (2 phút) — Người 4

**Ý chính.** VQE chia việc: máy lượng tử chuẩn bị trạng thái và đo năng lượng, máy cổ điển chỉnh tham số. Cổng CNOT tạo rối là thứ nắm bắt tương quan electron.

**Lời nói.**
> VQE chia việc giữa hai máy. Máy lượng tử dựng một trạng thái thử bằng mạch có các góc xoay θ, rồi đo năng lượng trung bình E của phân tử ở trạng thái đó. Máy cổ điển điều chỉnh θ để năng lượng giảm dần, rồi lặp lại đến khi hội tụ, tương tự cách SIESTA lặp cho đến khi năng lượng ổn định.
> Về lý thuyết, nguyên lý biến phân bảo đảm năng lượng của mọi trạng thái thử không thấp hơn năng lượng thật. Nên hạ E xuống thấp nhất là tiến gần đáp án.
> Rối nằm ở đâu? Ở các cổng CNOT trong mạch: bỏ chúng đi thì mạch chỉ tạo được trạng thái không rối, và bỏ sót đúng phần tương quan electron mà DFT phải xấp xỉ.
> Năm 2014, Peruzzo và cộng sự chạy VQE lần đầu với phân tử He-H cộng trên chip quang tử. Năm 2017, Kandala và cộng sự tính H₂, LiH và BeH₂ trên chip siêu dẫn, tối đa 6 qubit.
> Vì sao mới tính được phân tử nhỏ trong khi SIESTA tính cả bề mặt? Hướng thực tế là kết hợp: chỉ đưa một nhóm nhỏ orbital quan trọng nhất, gọi là không gian hoạt động, lên máy lượng tử; phần còn lại vẫn để máy cổ điển.

**Hiểu sâu hơn.**
- **Nguyên lý biến phân:** với mọi trạng thái thử ψ, năng lượng trung bình ⟨ψ|H|ψ⟩ ≥ E₀, trong đó E₀ là năng lượng trạng thái cơ bản. Cũng là ý tưởng của phương pháp Hartree–Fock.
- **"Về lý thuyết":** trên máy thật có nhiễu và số lần đo hữu hạn, giá trị đo được có thể lệch, kể cả thấp hơn E₀ một chút. Vì vậy lời nói có chữ "về lý thuyết".
- **Mỗi orbital ↔ qubit:** trong cách mã hóa thường dùng, mỗi spin-orbital được gán cho một qubit; qubit là 1 nghĩa là orbital có electron. Nhờ vậy 6 qubit tương ứng 6 spin-orbital.
- **Không có CNOT** thì mỗi qubit tự xoay riêng, trạng thái là tích của từng qubit, tức chỉ một cấu hình electron. Đó là kiểu gần đúng trường trung bình, bỏ sót tương quan.
- **Không gian hoạt động** (active space): chỉ chọn các orbital gần mức Fermi, nơi xảy ra tương quan mạnh, để tính chính xác (nguồn: Cao 2019, McArdle 2020).

**Có thể bị hỏi.** "Bỏ CNOT cho đỡ nhiễu được không?" → "Mạch sẽ ít nhiễu hơn, nhưng chỉ tạo được trạng thái không rối, nên mất phần năng lượng tương quan. Phải cân bằng giữa đủ rối và không quá nhiều cổng."

**Chuyển ý.** "Nhiễu chính là rào cản lớn nhất. Và điều thú vị là cách chống nhiễu lại sử dụng chính hiện tượng rối."

---

## Slide 14 · Sửa lỗi lượng tử (1 phút 30) — Người 4

**Ý chính.** Một qubit logic được trải ra trên cả lưới qubit vật lý rối với nhau. Google 2025 đã giữ được một qubit logic tốt hơn qubit vật lý tốt nhất.

**Lời nói.**
> Sửa lỗi là nơi rối được dùng nhiều nhất trong máy tính lượng tử. Trong mã bề mặt, không qubit nào giữ thông tin một mình; thông tin trải trên cả lưới qubit rối với nhau.
> Xen giữa là các qubit kiểm tra, tức là các chấm màu xanh trên hình. Chúng chỉ hỏi "hai qubit cạnh nhau đang giống hay khác nhau", không hỏi "đang là 0 hay 1". Nhờ vậy tìm được lỗi mà không phá dữ liệu.
> Kết quả của Google năm 2025: lưới bậc 7 dùng 101 qubit vật lý, lỗi logic 0,143% mỗi vòng sửa lỗi. Mỗi lần lưới lớn thêm một nấc, lỗi giảm khoảng 2,14 lần. Qubit logic sống lâu hơn qubit vật lý tốt nhất khoảng 2,4 lần.
> Đây mới là cột mốc đầu tiên: giữ được bộ nhớ logic. Muốn chạy Shor còn cần rất nhiều qubit logic và các cổng logic chịu lỗi.

**Hiểu sâu hơn.**
- **Ví dụ đời thường về "hỏi giống hay khác":** ba người giữ cùng một bí mật 0 hoặc 1. Người kiểm tra không hỏi bí mật là gì, chỉ hỏi từng cặp "hai bạn có giống nhau không". Nếu người thứ hai bị nhầm, hai cặp liên quan đều báo "khác", nên biết ngay người nhầm là ai mà không cần biết bí mật.
- **"Bậc" (distance)** là số lỗi cần xảy ra để làm hỏng qubit logic, càng lớn càng an toàn. Thí nghiệm so sánh bậc 3, 5, 7: mỗi lần tăng thì lỗi giảm khoảng 2,14 lần, đúng điều kiện "dưới ngưỡng". Nghĩa là làm lưới to hơn thì tốt hơn, không tệ đi.
- **Số liệu đầy đủ** (để trả lời nếu bị hỏi): lỗi 0,143% ± 0,003%; hệ số giảm Λ = 2,14 ± 0,02; sống lâu hơn 2,4 ± 0,3 lần.
- **Sơ đồ lưới trên slide** chỉ minh họa ý tưởng (5×5 chấm), không đúng kích thước thật.

**Có thể bị hỏi.** "Đo qubit kiểm tra thì có làm sập dữ liệu không?" → "Không. Phép đo chỉ cho biết các qubit cạnh nhau giống hay khác, không cho biết giá trị 0/1 của dữ liệu, nên trạng thái logic không bị phá."

**Chuyển ý.** "Từ đó thấy được những thách thức còn lại."

---

## Slide 15 · Thách thức (1 phút) — Người 4

**Ý chính.** Tạo rối thì dễ, giữ rối mới khó. Số qubit quảng cáo chưa nói lên sức mạnh thật.

**Lời nói.**
> Bốn thách thức trên đều quy về ba câu hỏi cốt lõi: tạo được bao nhiêu rối, giữ được bao lâu, và sửa lỗi tốn bao nhiêu qubit.
> Preskill gọi giai đoạn hiện nay là NISQ: máy lượng tử cỡ vài chục đến khoảng một trăm qubit, còn nhiều nhiễu, chưa sửa lỗi đầy đủ. Ông viết năm 2018 rằng lỗi mỗi cổng hai qubit còn trên 0,1%, nên mạch dài quá khoảng 1000 cổng thì nhiễu lấn át tín hiệu.
> Fowler và cộng sự ước tính một qubit logic đủ tốt cần cỡ một nghìn đến mười nghìn qubit vật lý. Vì vậy con số qubit trong quảng cáo chưa nói lên sức mạnh thật của máy.

**Hiểu sâu hơn.**
- **Mất kết hợp** (decoherence): môi trường (nhiệt, sóng điện từ…) liên tục tác động lên qubit, làm mất pha và mất rối.
- **0,1% và 1000 cổng:** nếu mỗi cổng có xác suất lỗi 0,1%, chạy 1000 cổng thì trung bình đã có khoảng 1 lỗi. Đây là cách ước lượng thô, dễ hiểu.
- Con số 0,1% là mốc năm 2018 (Preskill). Một số hệ tốt nhất hiện nay đã cải thiện, nên luôn nói kèm năm.
- **Kết nối:** trên chip, qubit chỉ tương tác với qubit đặt cạnh. Hai qubit xa nhau phải hoán đổi qua nhiều bước, hoặc dùng viễn tải (nối lại slide 9).

**Chuyển ý.** "Quay lại câu hỏi mở đầu…"

---

## Slide 16 · Kết luận (1 phút) — Người 4

**Ý chính.** Hổ phù cho trực giác; rối lượng tử cho một tài nguyên thật.

**Lời nói.**
> Quay lại câu hỏi mở đầu. Cặp hổ phù chỉ là tương quan cổ điển, khớp sẵn từ lúc đúc và có thể làm giả. Cặp hạt rối thì vi phạm bất đẳng thức Bell, không sao chép được, và là một tài nguyên: máy tính lượng tử tạo ra nó bằng hai cổng, tiêu thụ nó trong viễn tải, và dùng nó để dựng qubit logic.
> Nhưng rối một mình chưa đủ. Nó chỉ thành lợi thế khi đi cùng giao thoa và kiểm soát được nhiễu, như trong mô phỏng phân tử, đúng ở chỗ DFT gặp khó.
> Cảm ơn thầy cô và các bạn đã lắng nghe. Nhóm em xin nhận câu hỏi.

**Hiểu sâu hơn.** Ảnh bên phải là hổ phù nước Sở, dùng làm giấy thông hành ra vào trạm dịch, khắc chữ 王命傳 ("lệnh vua truyền"); hiện ở Bảo tàng Quốc gia Trung Quốc. Ảnh của Gary Todd, CC0.

---

## Phụ lục — chỉ mở khi được hỏi

| Slide | Khi nào mở |
|---|---|
| A1 Bốn câu hỏi thường gặp | Câu hỏi về hai đồng xu sao chép, nhanh hơn ánh sáng, thay thế DFT, có rối là nhanh |
| A2 Mã hóa siêu đặc và mật mã lượng tử | Hỏi "rối còn dùng vào việc gì khác?" |
| A3 Lịch sử kiểm chứng | Hỏi về EPR, Bell, các thí nghiệm trước 2015 |
| A4 Tài liệu tham khảo | Hỏi nguồn |

**Mã hóa siêu đặc (A2), giải thích nhanh:** ngược với viễn tải. Có sẵn một cặp rối thì gửi 1 qubit mang được 2 bit thông tin. Alice áp một trong bốn phép (không làm gì, X, Z, hoặc cả hai) lên nửa của mình, tạo ra một trong bốn trạng thái Bell; Bob đo phân biệt được bốn trạng thái đó, đọc ra 2 bit.

**Mật mã Ekert 1991 (A2):** Alice và Bob đo các cặp rối để có chuỗi bit chung làm khóa. Họ kiểm tra thêm bất đẳng thức Bell: nếu vẫn vi phạm mạnh thì không ai khác biết trước kết quả; kẻ nghe lén sẽ làm yếu tương quan và bị phát hiện.

---

## Ý tưởng mở rộng (nếu còn thời gian chuẩn bị)

- **Thêm vào demo một phép đo "xoay góc":** áp H lên cả hai qubit trước khi đo, để thấy cặp rối vẫn chỉ ra 00/11, còn hai bit sao chép thì ra đều bốn kết quả. Đây chính là câu trả lời cho câu hỏi "hai đồng xu sao chép" (A1), dưới dạng con số chạy thật.
- **Hỏi nhanh cả lớp ở slide 2:** "Ai nghĩ cặp hạt rối giống hổ phù?" Giơ tay, rồi đến slide 6 nhắc lại kết quả.
- **Một phép tính tay trên bảng ở slide 6:** viết A₁(B₁ + B₂) + A₂(B₁ − B₂) và thử vài bộ ±1, để cả lớp thấy luôn ra ±2.
