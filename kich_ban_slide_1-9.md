# Kịch bản slide 1–9 (Mở đầu, Phần 1 và Phần 2)

Dành cho bộ slide team đang dùng (slide 1–9). Slide 10–16 do người khác trình bày, nên kịch bản kết thúc bằng lời bàn giao ở slide 9. Bản đầy đủ 16 slide: `kich_ban.md`.

## Cách dùng tài liệu này

Mỗi slide có bốn mục:

- **Ý chính.** Một câu. Nếu quên hết lời, chỉ cần nói được câu này là slide vẫn đạt.
- **Lời nói.** Viết sẵn để nói thành tiếng. Chữ *[trong ngoặc vuông]* là việc cần làm (chỉ tay, dừng lại), không đọc lên. Dòng bắt đầu bằng **→** là câu nối sang slide sau, có nói ra.
- **Người nói cần hiểu.** Kiến thức nền để tự tin và trả lời câu hỏi. Không nói phần này, trừ khi được hỏi.
- **Nếu bị hỏi.** Câu hỏi dễ gặp và câu trả lời ngắn.

Không cần thuộc từng chữ. Hãy đọc to ba bốn lần, rồi tập nói lại bằng lời của mình, miễn giữ đúng thứ tự các ý và đúng các con số.

## Mạch truyện của 9 slide

Cả phần này là một câu chuyện có nút thắt và lời giải. Nắm được mạch thì rất khó quên lời:

1. **Mồi (slide 1–2).** Hai nửa hổ phù ở xa nhau vẫn khớp nhau. Hạt rối có giống vậy không?
2. **Dựng nền (slide 3–4).** Qubit khác bit ở chỗ chồng chập; cái lạ thật sự đến khi nhiều qubit rối nhau.
3. **Nút thắt (slide 5).** Cặp rối: mỗi bên đo ra ngẫu nhiên, nhưng hai bên luôn trùng nhau. Nghe y hệt hổ phù!
4. **Lời giải (slide 6).** Thí nghiệm Bell phân xử: hổ phù là "khớp sẵn", cặp rối thì không. Rối mạnh hơn mọi kiểu khớp sẵn.
5. **Vào máy tính (slide 7–8).** Trong máy tính lượng tử, tạo rối chỉ cần hai cổng; code vài dòng.
6. **Dùng để làm gì (slide 9).** Viễn tải: tiêu một cặp rối để chuyển một qubit. Rối là tài nguyên.

## Phân công (2 người, khoảng 12 phút)

| Người | Slide | Nội dung | Thời gian |
|---|---|---|---|
| Người 1 | 1–6 | Mở đầu + Phần 1: rối lượng tử là gì | ≈ 7 phút 30 |
| Người 2 | 7–9 | Phần 2: rối trong máy tính lượng tử | ≈ 5 phút |

Thời gian tính theo tốc độ nói chậm rãi, khoảng 170 tiếng mỗi phút. Bỏ hết các câu *(có thể bỏ)* thì rút được khoảng nửa phút.

- Bàn giao lần một ở cuối slide 6, lần hai (sang người trình bày phần ba) ở cuối slide 9. Người nói sau đứng sẵn cạnh máy từ slide trước đó.
- Người 2 chạy thử demo trên máy trình chiếu từ hôm trước (slide 8).
- Hỏi đáp: ai trình bày slide nào thì trả lời câu hỏi về slide đó.

Slide cần chuẩn bị kỹ nhất: **5 và 6** (Người 1), **7 và 9** (Người 2).

## Cách đọc ký hiệu và tên riêng

| Trên slide | Đọc là |
|---|---|
| \|0⟩, \|1⟩ | "trạng thái không", "trạng thái một" |
| \|ψ⟩ | "trạng thái psi" (pờ-xi) |
| α, β | "an-pha", "bê-ta" |
| \|Φ⁺⟩ | "cặp Bell" (không cần đọc "phi cộng") |
| ⊗ | "ghép với" |
| 2ⁿ | "hai mũ n" |
| 2√2 ≈ 2,83 | "khoảng hai phẩy tám ba" |
| S = 2,42 ± 0,20 | "S bằng hai phẩy bốn hai" (sai số chỉ nói khi được hỏi) |
| CNOT | "xi-nót" |
| Hadamard | "ha-đa-ma", hoặc gọi tắt "cổng H" |
| GHZ | đọc từng chữ cái: "G-H-Z" |
| Qiskit | "kít-kít" |

Mẹo chung:

- Nói chậm hơn mình nghĩ là cần. Sau mỗi ý quan trọng, dừng một nhịp.
- Nhìn người nghe, chỉ nhìn slide khi cần chỉ tay.
- Không biết câu trả lời thì nói thật: "Câu này em chưa chắc, em xin tìm hiểu thêm và trả lời thầy/cô sau ạ." Như vậy tốt hơn đoán sai.
- Lần tập đầu, bấm giờ. Nếu lố, cắt các câu có ghi *(có thể bỏ)*, không cắt ý chính.

---

## Slide 1 · Bìa (≈ 30 giây) — Người 1

**Ý chính.** Cả bài trả lời một câu hỏi: rối cho máy tính lượng tử điều gì mà bit cổ điển không có?

**Lời nói.**

> Em chào thầy cô và các bạn. Nhóm em xin trình bày đề tài: rối lượng tử, và cách đưa nó vào máy tính lượng tử.
>
> *[chỉ dòng chữ vàng]* Cả bài hôm nay chỉ đi tìm câu trả lời cho một câu hỏi: rối cho máy tính lượng tử điều gì, mà bit cổ điển không có?
>
> **→** Còn con hổ bằng đồng trên màn hình này là gì, em xin kể ngay sau đây.

**Người nói cần hiểu.** Ảnh bìa là một chiếc hổ phù thật bằng đồng thời Tần, đang trưng bày ở Bảo tàng Lịch sử Thiểm Tây (Tây An, Trung Quốc). Ảnh của Gary Todd, phát hành CC0, tức ai cũng được dùng tự do.

---

## Slide 2 · Hổ phù: hai nửa khớp nhau dù ở xa (≈ 1 phút 30) — Người 1

**Ý chính.** Hai nửa hổ phù ở xa nhau vẫn khớp nhau. Cặp hạt rối có giống vậy không?

**Lời nói.**

> *[chỉ ảnh bên trái]* Đây là một chiếc hổ phù, làm bằng đồng, từ hơn hai nghìn năm trước.
>
> Hổ phù là tín vật để điều binh. *[chỉ sơ đồ bên phải]* Người xưa đúc một con hổ, rồi tách dọc ra làm hai nửa. Vua giữ một nửa. Vị tướng ngoài biên ải giữ nửa kia. Khi sứ giả mang nửa của vua đến, tướng đem nửa của mình ra ghép thử. Hai nửa khớp nhau, thì đó mới là lệnh thật.
>
> *(có thể bỏ)* Trong sử còn có chuyện Tín Lăng Quân nhờ nàng Như Cơ lấy trộm nửa hổ phù, để điều quân đi cứu nước Triệu.
>
> Điều thú vị là: hai nửa ở rất xa nhau, nhưng luôn khớp với nhau. Vì vậy báo chí khoa học Trung Quốc hay mượn hổ phù để giới thiệu rối lượng tử: hai hạt ở rất xa, mà kết quả đo vẫn ăn khớp.
>
> Nhưng phép so sánh này đúng đến đâu? *[dừng một nhịp, chỉ câu hỏi màu xanh]* Một cặp hạt rối có thật sự giống một cặp hổ phù không?
>
> Em xin nói trước đáp án: giống ở bề ngoài, nhưng khác ở đúng chỗ quan trọng nhất. Chỗ khác đó là gì, phần một sẽ trả lời.
>
> **→** Trước hết, em xin giới thiệu bố cục của bài.

**Người nói cần hiểu.**
- Ảnh trái là hiện vật thật. Hình phải là sơ đồ nhóm tự vẽ: tấm phù khắc hai chữ 虎符 ("hổ phù"), tách đôi theo đường răng cưa.
- Chuyện Tín Lăng Quân ("trộm phù cứu Triệu") được chép trong *Sử ký* của Tư Mã Thiên. Nửa hổ phù bị lấy trộm là của vua nước Ngụy.
- Dòng chữ nhỏ cuối slide nói rõ đây chỉ là hình ảnh trực giác, không phải mô hình vật lý. Slide 6 sẽ chỉ ra hổ phù khác rối ở đâu, nên đừng nói ở slide này rằng "rối chính là hổ phù".

**Nếu bị hỏi.**
- *Ai nghĩ ra phép so sánh này?* → "Phép ví von này xuất hiện trên báo chí phổ biến khoa học Trung Quốc. Nhóm em chưa tìm được nguồn gốc chính xác, nên không gán cho một tác giả cụ thể ạ."

---

## Slide 3 · Bốn phần của bài trình bày (≈ 30 giây) — Người 1

**Ý chính.** Bài có bốn phần; nhóm mình trình bày phần một và phần hai.

**Lời nói.**

> *[chỉ lần lượt bốn ô]* Bài gồm bốn phần.
>
> Phần một: rối lượng tử là gì. Phần hai: máy tính lượng tử tạo ra rối và dùng rối như thế nào. Phần ba: có rối thì thuật toán có nhanh hơn không. Và phần bốn: áp dụng vào bài toán thực tế, trong đó có mô phỏng phân tử, nối trực tiếp với phần DFT mà lớp chúng ta đã học.
>
> *[chỉ dòng chữ nghiêng phía dưới]* Xuyên suốt cả bài vẫn là câu hỏi lúc nãy: cặp hạt rối có giống cặp hổ phù không?
>
> **→** Muốn hiểu rối, trước hết chúng ta cần hiểu qubit.

**Người nói cần hiểu.** Thanh nhỏ ở góc phải trên của các slide sau cho biết bài đang ở phần nào.

---

## Slide 4 · Từ bit đến qubit (≈ 1 phút 30) — Người 1

**Ý chính.** Chồng chập là tính chất của một qubit; rối là tính chất của nhiều qubit cùng nhau.

**Lời nói.**

> *[chỉ thẻ bên trái]* Bit cổ điển thì chúng ta đã quen: tại mỗi thời điểm, nó hoặc là 0, hoặc là 1.
>
> *[chỉ thẻ bên phải]* Qubit thì khác. Nó có thể ở trạng thái chồng chập, tức là có cả phần 0 lẫn phần 1 cùng một lúc. Công thức trên slide nói đúng điều đó: trạng thái của qubit bằng an-pha lần trạng thái 0, cộng bê-ta lần trạng thái 1. An-pha và bê-ta là hai hệ số, cho biết mỗi phần nặng bao nhiêu.
>
> Nhưng khi đo, qubit không cho ra cả hai. Nó chỉ cho đúng một kết quả: 0 hoặc 1. An-pha càng lớn thì càng dễ ra 0; bê-ta càng lớn thì càng dễ ra 1. Chính xác hơn, xác suất bằng bình phương độ lớn của hai hệ số này.
>
> Đến đây, một qubit vẫn chưa có gì quá lạ. Cái lạ xuất hiện khi có nhiều qubit. *[chỉ gạch đầu dòng cuối của thẻ phải]* Nếu các qubit độc lập với nhau, mô tả n qubit chỉ cần 2n con số. Nhưng nếu chúng rối với nhau, phải cần tới hai mũ n con số. Với 50 qubit, đó là khoảng một triệu tỷ con số: máy tính thông thường không thể lưu nổi.
>
> *[chỉ dòng chữ xanh]* Em xin thầy cô và các bạn nhớ giúp một câu: chồng chập là tính chất của một qubit, còn rối là tính chất của nhiều qubit cùng nhau.
>
> **→** Vậy nói cho chính xác, rối là gì?

**Người nói cần hiểu.**
- **Ví dụ cụ thể.** Lấy α = β = 1/√2. Khi đó |α|² = |β|² = 1/2: đo ra 0 hay 1 đều 50%, như tung đồng xu. Điều kiện |α|² + |β|² = 1 nghĩa là tổng xác suất bằng 100%.
- **Vì sao 2n so với 2ⁿ.** Ba qubit độc lập: mỗi qubit 2 số, tổng 6 số. Ba qubit rối: phải ghi một hệ số riêng cho từng tổ hợp 000, 001, …, 111, tức 2³ = 8 số. Chênh lệch nhỏ khi n nhỏ, nhưng tăng rất nhanh: 50 qubit là 100 số so với 2⁵⁰ ≈ 1,1 × 10¹⁵ số. Mỗi số cần khoảng 16 byte, tổng cộng khoảng 18 petabyte (18 triệu gigabyte).
- **Nguồn.** Childs & van Dam (2010): mô phỏng trực tiếp n qubit cần 2ⁿ biên độ.

**Nếu bị hỏi.**
- *α, β có âm được không, có phải số phức không?* → "Dạ có. Chúng là số phức, có độ lớn và pha. Xác suất chỉ phụ thuộc độ lớn. Còn pha thì quan trọng khi các khả năng giao thoa với nhau; phần ba của bài sẽ nói kỹ hơn ạ."
- *Chồng chập có phải là "vừa 0 vừa 1" không?* → "Đó là cách nói hình ảnh. Chính xác thì qubit ở một trạng thái mới, là tổ hợp của 0 và 1; chỉ khi đo mới ra một trong hai ạ."

---

## Slide 5 · Rối là trạng thái không thể tách rời (≈ 2 phút) — Người 1

**Ý chính.** Cặp rối không mô tả được bằng "trạng thái hạt A" ghép với "trạng thái hạt B". Khi đo, mỗi bên ra ngẫu nhiên, nhưng hai bên luôn trùng nhau.

**Lời nói.**

> Em bắt đầu từ trường hợp bình thường. *[chỉ thẻ phía trên]* Hai qubit không rối là khi mỗi qubit có trạng thái của riêng nó. Muốn mô tả cả hai, ta mô tả từng qubit rồi ghép lại. Ký hiệu vòng tròn có dấu nhân này chỉ có nghĩa là "ghép lại".
>
> *[chỉ thẻ phía dưới]* Còn đây là trạng thái rối nổi tiếng nhất, gọi là cặp Bell. Nó là chồng chập của hai khả năng: cả hai qubit cùng là 0, hoặc cả hai cùng là 1. Không bao giờ có chuyện một bên 0, một bên 1.
>
> Điểm đặc biệt là: không có cách nào viết cặp này thành "trạng thái của qubit thứ nhất" ghép với "trạng thái của qubit thứ hai". Ta không nói riêng được từng qubit đang ở trạng thái nào; chỉ nói được về cả cặp. Vì thế nó được gọi là trạng thái không thể tách rời. Và đó chính là định nghĩa của rối.
>
> Vậy trong thí nghiệm, rối trông như thế nào? *[chỉ hình bên phải]* Ở giữa là một nguồn, phát ra từng cặp hạt rối. Một hạt bay sang trái, đến bạn A. Hạt kia bay sang phải, đến bạn B. Mỗi bạn đo hạt của mình, theo cùng một cách, và ghi kết quả vào sổ.
>
> Bạn A nhìn sổ của mình, chỉ thấy một dãy 0 và 1 lộn xộn, như tung đồng xu. Bạn B cũng vậy. Nhưng khi hai bạn đem hai cuốn sổ ra so, thì hai dãy giống hệt nhau, từng lần đo một.
>
> *[chỉ dòng chữ xanh]* Mỗi bên thì ngẫu nhiên, nhưng hai bên luôn trùng nhau.
>
> *(có thể bỏ)* Chính điều này từng làm Einstein băn khoăn. Năm 1935, ông cùng Podolsky và Rosen nêu ra một cặp hạt tương quan như thế, để hỏi: cơ học lượng tử đã mô tả đầy đủ thực tại hay chưa?
>
> **→** *[quay lại nhìn người nghe]* Nhưng khoan đã. Ở xa nhau mà luôn khớp nhau: nghe rất giống hổ phù. Hai nửa hổ phù cũng khớp nhau, dù ở xa. Vậy rối có gì hơn?

**Người nói cần hiểu.**
- **Tự chứng minh một lần trên giấy** rằng cặp Bell không tách được. Giả sử qubit A là a|0⟩ + b|1⟩, qubit B là c|0⟩ + d|1⟩. Ghép lại (nhân hai ngoặc) được:
  ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩.
  Cặp Bell có |00⟩ và |11⟩, nên ac ≠ 0 và bd ≠ 0, tức cả bốn số a, b, c, d đều khác 0. Nhưng khi đó ad và bc cũng khác 0, nghĩa là |01⟩ và |10⟩ phải xuất hiện. Cặp Bell lại không có hai số hạng này. Mâu thuẫn, vậy không tách được.
- **"Ngẫu nhiên mà trùng nhau".** Đo qubit A: ra 0 hay 1 với xác suất 50–50, không ai đoán trước được. Nhưng đo xong A thì B, nếu đo cùng kiểu, chắc chắn ra giống A.
- **Chữ "theo cùng một cách" là quan trọng.** "Luôn trùng nhau" chỉ đúng khi hai bên đo cùng kiểu. Nếu hai bên đo theo hai kiểu khác nhau thì không còn luôn trùng. Thí nghiệm Bell ở slide 6 khai thác chính điều này.
- **EPR 1935** thật ra xét vị trí và động lượng của hai hạt, không phải qubit. Vì vậy lời nói chỉ ghi "một cặp hạt tương quan như thế".

**Nếu bị hỏi.**
- *Đo A thì B "biết" ngay. Vậy có truyền tin nhanh hơn ánh sáng không?* → "Dạ không. Kết quả ở A là ngẫu nhiên, người đo không chọn được ra 0 hay 1, nên không gửi được thông điệp nào. Bên B đứng riêng chỉ thấy một dãy ngẫu nhiên. Phải gửi hai cuốn sổ cho nhau qua kênh cổ điển, như điện thoại hay internet, mới thấy chúng trùng nhau ạ."
- *Hai hạt rối là hạt gì?* → "Có thể là hai photon, hoặc hai spin electron như trong thí nghiệm ở slide sau. Trong máy tính lượng tử thì là hai qubit ạ."

---

## Slide 6 · Hổ phù khớp sẵn, cặp rối thì không (≈ 2 phút) — Người 1

**Ý chính.** Mọi cặp "khớp sẵn" kiểu hổ phù đều cho S không quá 2. Thí nghiệm năm 2015 đo được 2,42. Vậy cặp hạt rối không phải hổ phù.

**Lời nói.**

> Câu trả lời nằm ở một chữ: "sẵn". *[chỉ nửa trái của hình]* Hổ phù khớp nhau vì nó được đúc sẵn như vậy. Trước khi sứ giả lên đường, mọi thứ đã định xong. Em gọi đó là "khớp sẵn".
>
> Câu hỏi là: cặp hạt rối có khớp sẵn như thế không? Tức là mỗi hạt có mang theo sẵn một bảng đáp án, từ lúc rời nguồn, hay không?
>
> Suốt gần ba mươi năm, đây chỉ là chuyện tranh luận. Đến năm 1964, nhà vật lý John Bell tìm ra cách phân xử bằng thí nghiệm. Ý tưởng như sau: thay vì chỉ đo một kiểu, mỗi bên được chọn ngẫu nhiên giữa hai kiểu đo. Sau rất nhiều lần, người ta tính ra một điểm số, ký hiệu là S, cho biết hai bên ăn khớp với nhau mạnh đến đâu.
>
> *[chỉ thẻ số thứ nhất]* Nếu các hạt mang bảng đáp án soạn sẵn, kiểu hổ phù, thì dù soạn khéo đến đâu, S cũng không vượt quá 2.
>
> *[chỉ thẻ số thứ hai]* Còn cơ học lượng tử dự đoán: với cặp hạt rối, S có thể lên tới khoảng 2,83.
>
> Hai dự đoán khác nhau, nên chỉ cần đo là biết bên nào đúng. *[chỉ thẻ số thứ ba]* Năm 2015, một nhóm nghiên cứu ở Delft, Hà Lan, đặt hai hạt cách nhau 1,3 km, và đo được S bằng 2,42. *[dừng một nhịp]* Lớn hơn 2.
>
> *[chỉ nửa phải của hình]* Kết luận: cặp hạt rối không phải là hổ phù. Không có bảng đáp án soạn sẵn nào giải thích được kết quả này. Các thí nghiệm theo hướng này đã được trao giải Nobel Vật lý năm 2022.
>
> *(có thể bỏ)* Còn một điểm khác nữa: hổ phù có thể bị đúc giả, còn một trạng thái lượng tử chưa biết thì không thể sao chép.
>
> **→** *[bàn giao]* Như vậy, rối là có thật, và nó mạnh hơn mọi kiểu khớp sẵn. Câu hỏi tiếp theo là: làm sao tạo ra rối và dùng nó trong máy tính lượng tử? Em xin mời bạn [tên Người 2] trình bày tiếp.

**Người nói cần hiểu.**
- **Vì sao "khớp sẵn" thì S ≤ 2.** Đây là chứng minh ngắn, rất nên tự làm một lần.
  Mỗi bên có hai kiểu đo. Giả sử hạt bên A mang sẵn đáp án A₁, A₂ cho hai kiểu đo; hạt bên B mang sẵn B₁, B₂. Mỗi đáp án là +1 hoặc −1. Xét biểu thức
  A₁B₁ + A₁B₂ + A₂B₁ − A₂B₂ = A₁(B₁ + B₂) + A₂(B₁ − B₂).
  B₁ và B₂ hoặc bằng nhau, hoặc trái dấu. Nếu bằng nhau thì (B₁ − B₂) = 0 và (B₁ + B₂) = ±2. Nếu trái dấu thì ngược lại. Trường hợp nào biểu thức cũng bằng +2 hoặc −2. S là giá trị trung bình của biểu thức này qua rất nhiều cặp hạt, nên S nằm giữa −2 và +2.
- **Tên gọi.** Bất đẳng thức gốc của Bell ra đời năm 1964. Dạng dùng điểm số S ở trên do Clauser, Horne, Shimony và Holt đưa ra năm 1969, nên gọi là bất đẳng thức CHSH (ghi ở nhãn nhỏ đầu slide).
- **2,83** chính là 2√2, mức tối đa mà cơ học lượng tử cho phép.
- **Thí nghiệm Delft 2015** (Hensen và cộng sự, tạp chí Nature): hai spin electron nằm trong hai viên kim cương, đặt cách nhau 1,3 km; 245 lần thử; S = 2,42 ± 0,20; p = 0,039.
- **Vì sao phải đợi đến 2015.** Các thí nghiệm trước đó (từ 1972) đều vi phạm bất đẳng thức, nhưng còn "lỗ hổng": hoặc hai đầu đo đặt gần đến mức về nguyên tắc chúng kịp báo tin cho nhau, hoặc máy đo bỏ sót phần lớn hạt. Thí nghiệm 2015 lần đầu đóng được cả hai lỗ hổng cùng lúc.
- **Không sao chép được.** Định lý không sao chép (no-cloning): không tồn tại cỗ máy nào nhân bản được một trạng thái lượng tử chưa biết. Ý này sẽ gặp lại ở slide 9.

**Nếu bị hỏi.**
- *S = 2,42 mà sai số ±0,20, vậy có chắc vượt 2 không?* → "Dạ, 2,42 trừ 0,20 là 2,22, vẫn lớn hơn 2. Nhóm tác giả tính được p bằng 0,039: nếu các hạt thật sự khớp sẵn, khả năng tình cờ ra kết quả như vậy chỉ khoảng 4% ạ."
- *"Hai kiểu đo" cụ thể là gì?* → "Là đo theo hai hướng khác nhau, ví dụ hai góc phân cực khác nhau với photon. Mỗi lần, mỗi bên chọn ngẫu nhiên một trong hai hướng ạ."
- *Giải Nobel 2022 trao cho ai?* → "Cho Alain Aspect, John Clauser và Anton Zeilinger ạ."

---

## Slide 7 · Tạo rối chỉ cần hai cổng (≈ 1 phút 45) — Người 2

**Ý chính.** Cổng H rồi cổng CNOT biến hai qubit 00 thành cặp Bell. Nhưng chỉ thấy 00 và 11 thì chưa đủ để nói là rối.

**Lời nói.**

> Em cảm ơn bạn [tên Người 1]. Chúng ta vừa thấy: muốn kiểm chứng rối trong tự nhiên, cần những thí nghiệm rất công phu. Nhưng bên trong máy tính lượng tử, tạo ra rối lại đơn giản đến bất ngờ: chỉ cần hai cổng.
>
> *[chỉ sơ đồ mạch]* Hai đường ngang này là hai qubit, ban đầu đều ở trạng thái 0. Mạch đọc từ trái sang phải.
>
> *[chỉ ô chữ H]* Cổng thứ nhất là cổng H. Nó đưa qubit phía trên vào trạng thái chồng chập: một phần 0, một phần 1, bằng nhau.
>
> *[chỉ đường nối dọc]* Cổng thứ hai là cổng CNOT. Nó giống một câu lệnh "nếu, thì": nếu qubit trên là 1 thì lật qubit dưới; nếu là 0 thì để nguyên.
>
> Bây giờ ghép hai bước lại. Qubit trên đang có cả phần 0 lẫn phần 1. Ở phần 0, qubit dưới giữ nguyên là 0: ta được 00. Ở phần 1, qubit dưới bị lật thành 1: ta được 11. Kết quả là chồng chập của 00 và 11. Đó chính là cặp Bell mà bạn [tên Người 1] vừa giới thiệu.
>
> *[chỉ biểu đồ]* Nhóm em đã chạy mạch này 1000 lần trên máy mô phỏng. Cột xanh là máy lý tưởng: chỉ có 00 và 11, mỗi loại khoảng một nửa. Cột đỏ là khi nhóm em cố ý thêm nhiễu: lúc này 01 và 10 bắt đầu xuất hiện, vài chục lần.
>
> *[chỉ dòng chữ nghiêng]* Có một điểm em muốn lưu ý. Chỉ thấy 00 và 11 thì chưa đủ để nói là rối. Nếu em viết cùng một con số lên hai tờ giấy rồi gửi cho hai người, họ cũng luôn nhận được kết quả giống nhau. Đó là khớp sẵn, không phải rối. Muốn khẳng định là rối, phải đo thêm theo một kiểu khác, đúng như ý tưởng của thí nghiệm Bell ở phần một.
>
> **→** Mạch này viết thành code chỉ có vài dòng. Mời thầy cô và các bạn xem.

**Người nói cần hiểu.**
- **Đi từng bước bằng công thức.**
  1. Bắt đầu: |00⟩.
  2. H lên qubit trên: (|0⟩ + |1⟩)/√2 ghép với |0⟩, tức (|00⟩ + |10⟩)/√2.
  3. CNOT, qubit trên điều khiển: |00⟩ giữ nguyên, |10⟩ thành |11⟩. Kết quả: (|00⟩ + |11⟩)/√2, chính là cặp Bell.
- **Bảng cổng CNOT** (qubit đầu điều khiển, qubit sau bị lật): 00→00, 01→01, 10→11, 11→10.
- **"Đo thêm theo kiểu khác" là thế nào.** Thêm cổng H lên cả hai qubit rồi mới đo. Với cặp Bell, kết quả vẫn chỉ có 00 và 11. Với hai tờ giấy ghi sẵn (nửa số lần 00, nửa số lần 11), kết quả ra đều cả bốn loại, mỗi loại khoảng 25%. Nhờ đó phân biệt được.
- **Số liệu trên biểu đồ.** Lý tưởng: 504 lần 00, 496 lần 11. Có nhiễu: 479, 30, 26, 465.
- **Nhiễu là minh họa.** Mức nhiễu do nhóm tự đặt (1% mỗi cổng một qubit, 3% mỗi cổng CNOT, 2% lỗi đọc), không phải số đo trên máy thật. Dòng chú thích dưới biểu đồ có ghi rõ; nếu bị hỏi thì nói đúng như vậy.

**Nếu bị hỏi.**
- *Sao máy lý tưởng ra 504 và 496, không đúng 500–500?* → "Vì mỗi lần đo là ngẫu nhiên ạ. Giống tung đồng xu 1000 lần, hiếm khi được đúng 500 mặt ngửa. Lệch vài chục là bình thường."
- *Cổng H là gì về mặt vật lý?* → "Tùy loại máy ạ. Với qubit siêu dẫn, đó là một xung vi sóng có độ dài và pha được chỉnh chính xác. Phần cứng cụ thể nằm ngoài phạm vi bài của nhóm em."
- *01 và 10 từ đâu ra khi có nhiễu?* → "Nhiễu làm một trong hai qubit bị lật nhầm, hoặc bị đọc nhầm, nên hai qubit không còn giống nhau ạ."

---

## Slide 8 · Chạy thử: cặp Bell và trạng thái GHZ (≈ 1 phút) — Người 2

**Ý chính.** Code thật, vài dòng. Thêm một cổng CNOT là cả ba qubit cùng rối: chỉ ra "toàn 0" hoặc "toàn 1".

**Lời nói.**

> *[chỉ khối code]* Đây là đoạn code Qiskit mà nhóm em đã chạy. Thầy cô và các bạn có thể nhận ra ngay hai cổng vừa rồi: dòng `qc.h` là cổng H, dòng `qc.cx` là cổng CNOT.
>
> *[chỉ dòng `qc.cx(0, 2)`]* Ở đây nhóm em thêm một cổng CNOT nữa, nối sang qubit thứ ba. Chỉ thêm một cổng, mà cả ba qubit cùng rối với nhau. Trạng thái này có tên là GHZ.
>
> *[chỉ hai thẻ kết quả]* Đây là kết quả sau 1000 lần đo. Với cặp Bell: 504 lần ra 00, 496 lần ra 11. Với GHZ: 496 lần ra 000, 504 lần ra 111. Sáu khả năng còn lại không xuất hiện lần nào.
>
> Tức là cả ba qubit luôn cùng là 0, hoặc cùng là 1. Biết một qubit là biết cả ba.
>
> **→** Tạo ra rối thì dễ như vậy. Nhưng tạo ra để làm gì? Em xin lấy ví dụ nổi tiếng nhất: viễn tải lượng tử.

**Người nói cần hiểu.**
- **Đọc code.** `QuantumCircuit(3, 3)`: mạch 3 qubit, 3 bit để ghi kết quả. `qc.h(0)`: cổng H lên qubit 0. `qc.cx(0, 1)`: CNOT, qubit 0 điều khiển qubit 1. `qc.measure(...)`: đo cả ba. `shots=1000`: lặp lại 1000 lần.
- **GHZ** là tên ghép từ ba nhà vật lý Greenberger, Horne và Zeilinger. Trạng thái là (|000⟩ + |111⟩)/√2.
- **Nếu muốn chạy trực tiếp.** Từ thư mục gốc của repo:
  `uv run --no-project --with qiskit --with qiskit-aer python demo/bell_state.py`
  Lần đầu lệnh cần mạng để tải Qiskit, nên **chạy thử trên máy trình chiếu từ hôm trước**. Kết quả đã lưu sẵn ở `demo/ket_qua_bell.json`; nếu máy trục trặc thì chỉ chiếu slide là đủ, không cần chạy.
- Chạy lại thì các con số sẽ giống hệt trên slide, vì code cố định hạt giống ngẫu nhiên (seed).

**Nếu bị hỏi.**
- *Đây là máy lượng tử thật hay mô phỏng?* → "Dạ là mô phỏng trên máy tính thường, bằng thư viện Qiskit Aer. Cùng đoạn code này có thể gửi lên máy lượng tử thật của IBM, khi đó kết quả sẽ có nhiễu như cột đỏ ở slide trước ạ."
- *Mô phỏng được thì cần gì máy lượng tử?* → "Với 3 qubit thì mô phỏng rất dễ. Nhưng như slide 4 đã nói, số con số cần lưu tăng theo hai mũ n, nên đến vài chục qubit rối nhau là máy thường không mô phỏng nổi ạ."

---

## Slide 9 · Viễn tải: gửi một qubit bằng 1 cặp rối và 2 bit (≈ 2 phút) — Người 2

**Ý chính.** Tiêu một cặp rối, gửi thêm 2 bit thường, là chuyển được trạng thái của một qubit sang nơi khác. Rối là tài nguyên: dùng xong thì hết.

**Lời nói.**

> Bài toán như sau. Bạn Alice có một qubit, ở một trạng thái mà chính Alice cũng không biết. Alice muốn chuyển đúng trạng thái đó cho bạn Bob ở rất xa. Alice không thể đo rồi đọc kết quả cho Bob, vì đo chỉ ra 0 hoặc 1, và phép đo phá luôn trạng thái ban đầu.
>
> Lời giải, được đề xuất năm 1993, là dùng một cặp rối. *[chỉ lần lượt các số trên hình]*
>
> Bước một: từ trước, Alice và Bob chia nhau một cặp Bell, mỗi người giữ một nửa.
>
> Bước hai: Alice đo chung qubit cần gửi với nửa cặp của mình. Phép đo này cho ra 2 bit.
>
> Bước ba: Alice gửi 2 bit đó cho Bob bằng đường thông thường, như điện thoại hay internet.
>
> Bước bốn: tùy theo 2 bit nhận được, Bob giữ nguyên, hoặc chỉnh qubit của mình bằng cổng X, cổng Z. Sau bước này, qubit của Bob mang đúng trạng thái mà Alice muốn gửi.
>
> Năm 1997, việc này đã được làm thành công trong phòng thí nghiệm, với photon.
>
> *[chỉ khung ghi chú phía dưới]* Có hai điều dễ hiểu lầm, em xin nói rõ. Một: đây không phải sao chép; qubit gốc của Alice mất trạng thái ngay khi đo. Hai: không có gì đi nhanh hơn ánh sáng, vì Bob phải chờ 2 bit đến nơi mới chỉnh được.
>
> *(có thể bỏ)* Viễn tải cũng không chỉ dùng để liên lạc: các máy tính lượng tử chịu lỗi dùng nó ngay bên trong mạch.
>
> Điều em muốn nhấn mạnh nhất: cặp rối ở đây bị tiêu thụ. Chuyển xong một qubit là hết một cặp. Vì vậy người ta coi rối là một tài nguyên, giống như nhiên liệu.
>
> **→** *[bàn giao]* Tóm lại, qua hai phần vừa rồi: rối là có thật và không phải khớp sẵn; máy tính lượng tử tạo ra nó chỉ bằng hai cổng, và tiêu thụ nó như một tài nguyên. Nhưng có rối rồi, máy tính lượng tử có chắc chắn nhanh hơn không? Em xin mời bạn [tên người trình bày phần ba] tiếp tục.

**Người nói cần hiểu.**
- **Vì sao đúng 2 bit.** Phép đo chung của Alice (gọi là phép đo Bell) có 4 kết quả có thể xảy ra. Mỗi kết quả ứng với một việc Bob phải làm: không làm gì, áp X, áp Z, hoặc áp cả hai. Bốn khả năng thì cần đúng 2 bit để báo.
- **Cổng X** đổi 0 thành 1 và ngược lại. **Cổng Z** giữ nguyên 0 và 1 nhưng đổi dấu của phần |1⟩.
- **Trước khi nhận 2 bit**, qubit của Bob trông hoàn toàn ngẫu nhiên, không mang thông tin gì. Đây là lý do viễn tải không truyền tin nhanh hơn ánh sáng.
- **Không vi phạm "không sao chép"** (slide 6): lúc nào cũng chỉ có một bản. Bản của Alice mất thì bản của Bob mới xuất hiện.
- **"Viễn tải" không chở vật chất.** Hạt của Bob đã nằm sẵn ở chỗ Bob; chỉ có trạng thái được chuyển sang.
- **Nguồn.** Đề xuất: Bennett và cộng sự, Physical Review Letters (1993). Thực nghiệm với photon: Bouwmeester và cộng sự, Nature (1997). Dùng trong máy tính chịu lỗi: bài của Google Quantum AI, Nature (2025), nhắc tới "viễn tải cổng" (gate teleportation) như một khối dựng của máy tính lượng tử chịu lỗi.

**Nếu bị hỏi.**
- *Viễn tải có dịch chuyển được người hay đồ vật không?* → "Dạ không. Nó chỉ chuyển trạng thái lượng tử của một hạt sang một hạt đã có sẵn ở nơi nhận. Vật chất không đi đâu cả ạ."
- *Cặp rối ban đầu chia cho hai người bằng cách nào?* → "Tạo cặp ở một nơi rồi gửi mỗi hạt về một phía, ví dụ gửi photon qua cáp quang. Phần này phải làm trước, và đi không nhanh hơn ánh sáng ạ."
- *Viễn tải liên quan gì tới máy tính lượng tử?* → "Trên chip, một qubit thường chỉ tương tác được với qubit nằm cạnh nó. Viễn tải cho phép chuyển trạng thái, hoặc thực hiện một cổng, giữa hai qubit ở xa nhau ạ."

---

## Hỏi đáp chung cho phần 1–2

**Nếu tôi ghi sẵn cùng một số lên hai tờ giấy, kết quả cũng luôn giống nhau. Sao biết là rối?**
Chỉ đo một kiểu thì đúng là không phân biệt được. Phải đo thêm theo kiểu khác: với mạch ở slide 7, thêm cổng H lên cả hai qubit rồi mới đo. Cặp rối vẫn khớp nhau, còn hai tờ giấy ghi sẵn thì ra ngẫu nhiên. Phép kiểm tra chuẩn là bất đẳng thức Bell (slide 6).

**Rối có truyền tin nhanh hơn ánh sáng không?**
Không. Kết quả đo ở mỗi bên là ngẫu nhiên; chỉ khi so hai danh sách qua kênh cổ điển mới thấy chúng trùng nhau. Viễn tải cũng phải chờ 2 bit cổ điển (slide 9).

**Vậy rốt cuộc rối khác tương quan thông thường ở đâu?**
Tương quan thông thường là khớp sẵn: kết quả đã định từ trước, và luôn cho S ≤ 2. Rối cho S lớn hơn 2, tức là không có bảng đáp án soạn sẵn nào giải thích được.

---

## Ý tưởng mở rộng (nếu còn thời gian chuẩn bị)

- **Hỏi cả lớp ở slide 2:** "Ai nghĩ cặp hạt rối giống hổ phù, xin giơ tay?" Đến slide 6 nhắc lại: "Lúc nãy nhiều bạn giơ tay; bây giờ chúng ta biết câu trả lời là không."
- **Viết bảng ở slide 6:** A₁(B₁ + B₂) + A₂(B₁ − B₂), rồi mời một bạn chọn bốn giá trị ±1 bất kỳ, để cả lớp thấy luôn ra ±2. Mất khoảng một phút, nhưng rất thuyết phục.
- **Thêm phép đo "kiểu khác" vào demo:** áp H lên cả hai qubit trước khi đo, để có con số chạy thật cho câu hỏi "hai tờ giấy ghi sẵn".

---

## Tài liệu trích ở slide 1–9

Nếu bộ slide team cần một trang tài liệu tham khảo riêng:

1. A. M. Childs & W. van Dam, “Quantum algorithms for algebraic problems”, Reviews of Modern Physics 82, 1–52 (2010)
2. R. Horodecki, P. Horodecki, M. Horodecki & K. Horodecki, “Quantum entanglement”, Reviews of Modern Physics 81, 865–942 (2009). DOI: 10.1103/RevModPhys.81.865
3. B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres”, Nature 526, 682–686 (2015)
4. C. H. Bennett et al., “Teleporting an unknown quantum state via dual classical and Einstein–Podolsky–Rosen channels”, Physical Review Letters 70, 1895–1899 (1993)
5. D. Bouwmeester et al., “Experimental quantum teleportation”, Nature 390, 575–579 (1997)
6. Google Quantum AI and Collaborators, “Quantum error correction below the surface code threshold”, Nature 638, 920–926 (2025). DOI: 10.1038/s41586-024-08449-y

Lưu ý: file `bouwmeester-1997` trong thư mục paper trên Drive đang bị nhầm bài khác; bài đúng là Bouwmeester et al., Nature 390, 575 (1997).
