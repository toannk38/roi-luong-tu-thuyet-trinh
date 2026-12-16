// Sinh tự động bởi build/build_pptx.js từ noi_dung/slides.json — đừng sửa tay.
window.DECK = {
  "meta": {
    "title": "Rối lượng tử và máy tính lượng tử",
    "course": "TI107",
    "date": "16/12/2026",
    "duration": "≈ 23 phút nói (16 slide chính) + khoảng 2 phút đệm khi đổi người nói + 5 phút hỏi đáp; 4 slide phụ lục dùng khi hỏi đáp",
    "number_note": "Số thập phân viết theo kiểu Việt Nam (dấu phẩy). Mọi con số đã đối chiếu nguyên văn trong PDF ở tai_lieu/papers/ hoặc lấy từ demo/ket_qua_bell.json."
  },
  "refs": {
    "horodecki2009": {
      "short": "Horodecki et al., Rev. Mod. Phys. 81, 865 (2009)",
      "full": "R. Horodecki, P. Horodecki, M. Horodecki & K. Horodecki, “Quantum entanglement”, Reviews of Modern Physics 81, 865–942 (2009). DOI: 10.1103/RevModPhys.81.865"
    },
    "hensen2015": {
      "short": "Hensen et al., Nature 526, 682 (2015)",
      "full": "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres”, Nature 526, 682–686 (2015)"
    },
    "bennett1993": {
      "short": "Bennett et al., Phys. Rev. Lett. 70, 1895 (1993)",
      "full": "C. H. Bennett et al., “Teleporting an unknown quantum state via dual classical and Einstein–Podolsky–Rosen channels”, Physical Review Letters 70, 1895–1899 (1993)"
    },
    "bouwmeester1997": {
      "short": "Bouwmeester et al., Nature 390, 575 (1997)",
      "full": "D. Bouwmeester et al., “Experimental quantum teleportation”, Nature 390, 575–579 (1997)"
    },
    "gisin2002": {
      "short": "Gisin et al., Rev. Mod. Phys. 74, 145 (2002)",
      "full": "N. Gisin, G. Ribordy, W. Tittel & H. Zbinden, “Quantum cryptography”, Reviews of Modern Physics 74, 145–195 (2002)"
    },
    "scarani2009": {
      "short": "Scarani et al., Rev. Mod. Phys. 81, 1301 (2009)",
      "full": "V. Scarani et al., “The security of practical quantum key distribution”, Reviews of Modern Physics 81, 1301–1350 (2009)"
    },
    "jozsa2003": {
      "short": "Jozsa & Linden, Proc. R. Soc. A 459, 2011 (2003)",
      "full": "R. Jozsa & N. Linden, “On the role of entanglement in quantum computational speed-up”, Proceedings of the Royal Society A 459, 2011–2032 (2003)"
    },
    "childs2010": {
      "short": "Childs & van Dam, Rev. Mod. Phys. 82, 1 (2010)",
      "full": "A. M. Childs & W. van Dam, “Quantum algorithms for algebraic problems”, Reviews of Modern Physics 82, 1–52 (2010)"
    },
    "grover1996": {
      "short": "Grover, Proc. STOC 1996, 212",
      "full": "L. K. Grover, “A fast quantum mechanical algorithm for database search”, Proc. 28th ACM STOC, 212–219 (1996)"
    },
    "aaronson2011": {
      "short": "Aaronson & Arkhipov, Proc. STOC 2011, 333",
      "full": "S. Aaronson & A. Arkhipov, “The computational complexity of linear optics”, Proc. 43rd ACM STOC, 333–342 (2011)"
    },
    "arute2019": {
      "short": "Arute et al., Nature 574, 505 (2019)",
      "full": "F. Arute et al., “Quantum supremacy using a programmable superconducting processor”, Nature 574, 505–510 (2019)"
    },
    "eisert2010": {
      "short": "Eisert et al., Rev. Mod. Phys. 82, 277 (2010)",
      "full": "J. Eisert, M. Cramer & M. B. Plenio, “Area laws for the entanglement entropy”, Reviews of Modern Physics 82, 277–306 (2010)"
    },
    "zhao2025": {
      "short": "Zhao, Zhou & Childs, Nat. Phys. (2025)",
      "full": "Q. Zhao, Y. Zhou & A. M. Childs, “Entanglement accelerates quantum simulation”, Nature Physics (2025). DOI: 10.1038/s41567-025-02945-2"
    },
    "peruzzo2014": {
      "short": "Peruzzo et al., Nat. Commun. 5, 4213 (2014)",
      "full": "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor”, Nature Communications 5, 4213 (2014)"
    },
    "kandala2017": {
      "short": "Kandala et al., Nature 549, 242 (2017)",
      "full": "A. Kandala et al., “Hardware-efficient variational quantum eigensolver for small molecules and quantum magnets”, Nature 549, 242–246 (2017)"
    },
    "mcardle2020": {
      "short": "McArdle et al., Rev. Mod. Phys. 92, 015003 (2020)",
      "full": "S. McArdle, S. Endo, A. Aspuru-Guzik, S. C. Benjamin & X. Yuan, “Quantum computational chemistry”, Reviews of Modern Physics 92, 015003 (2020)"
    },
    "cao2019": {
      "short": "Cao et al., Chem. Rev. 119, 10856 (2019)",
      "full": "Y. Cao et al., “Quantum chemistry in the age of quantum computing”, Chemical Reviews 119, 10856–10915 (2019)"
    },
    "google2025": {
      "short": "Google Quantum AI, Nature 638, 920 (2025)",
      "full": "Google Quantum AI and Collaborators, “Quantum error correction below the surface code threshold”, Nature 638, 920–926 (2025). DOI: 10.1038/s41586-024-08449-y"
    },
    "fowler2012": {
      "short": "Fowler et al., Phys. Rev. A 86, 032324 (2012)",
      "full": "A. G. Fowler, M. Mariantoni, J. M. Martinis & A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation”, Physical Review A 86, 032324 (2012)"
    },
    "preskill2018": {
      "short": "Preskill, Quantum 2, 79 (2018)",
      "full": "J. Preskill, “Quantum computing in the NISQ era and beyond”, Quantum 2, 79 (2018). DOI: 10.22331/q-2018-08-06-79"
    }
  },
  "slides": [
    {
      "id": "bia",
      "layout": "cover",
      "section": "Mở đầu",
      "image": "hinh/ho-phu-that-tan.jpg",
      "image_alt": "Hổ phù bằng đồng hình con hổ, khắc chữ dát vàng, trưng bày trong bảo tàng",
      "kicker": "TI107 · Thuyết trình",
      "title": "Rối lượng tử",
      "subtitle": "và cách đưa nó vào máy tính lượng tử",
      "question": "Rối cho máy tính lượng tử điều gì mà bit cổ điển không có?",
      "notes": "(≈ 30 giây) Chào thầy cô và các bạn. Hôm nay nhóm em trình bày về rối lượng tử và cách máy tính lượng tử dùng nó. Câu hỏi xuyên suốt: rối cho máy tính lượng tử điều gì mà bit cổ điển không có? Nhóm em xin bắt đầu bằng một điển tích quen thuộc.",
      "sources": [],
      "image_caption": "Hổ phù bằng đồng nước Tần, Bảo tàng Lịch sử Thiểm Tây. Ảnh: Gary Todd (CC0, Wikimedia Commons)"
    },
    {
      "id": "ho-phu",
      "layout": "story",
      "section": "Mở đầu",
      "kicker": "Mở đầu · Một điển tích",
      "title": "Hổ phù: hai nửa khớp nhau dù ở xa",
      "image": "hinh/ho-phu-that-tan.jpg",
      "image_alt": "Hổ phù bằng đồng nước Tần",
      "points": [
        "Vua giữ một nửa, tướng ở biên ải giữ nửa kia",
        "Hai nửa khớp nhau thì lệnh điều binh mới có hiệu lực"
      ],
      "question": "Một cặp hạt rối có giống một cặp hổ phù không?",
      "footnote": "Phép ví von từng được báo chí phổ biến khoa học Trung Quốc dùng để giới thiệu rối lượng tử; đây là hình ảnh trực giác, không phải mô hình vật lý.",
      "notes": "(≈ 1 phút 30) Thời Chiến Quốc, binh phù hình con hổ được đúc rồi chia làm hai nửa. Vua giữ một nửa, tướng ở biên ải giữ nửa kia; khi sứ giả mang nửa của vua tới và hai nửa khớp nhau thì tướng mới nghe lệnh. Tín Lăng Quân từng nhờ Như Cơ lấy trộm nửa hổ phù để điều quân cứu nước Triệu. Điểm đáng chú ý: hai vật ở rất xa nhau nhưng vẫn 'khớp nhau'. Bài phổ biến khoa học 'Ký sự rối lượng tử' của Nhân Dân Nhật Báo hải ngoại từng mở đầu bằng điển tích này. Câu hỏi cho cả bài: cặp hạt rối có giống cặp hổ phù không? Câu trả lời: giống một chút, nhưng khác ở những chỗ quan trọng nhất.",
      "sources": [],
      "image_caption": "Hổ phù nước Tần (Bảo tàng Lịch sử Thiểm Tây). Ảnh: Gary Todd, CC0",
      "diagram": "hinh/so_do_ho_phu.png",
      "diagram_caption": "Sơ đồ: hai nửa khớp răng cưa",
      "diagram_alt": "Sơ đồ tấm phù khắc chữ hổ phù tách đôi theo đường răng cưa"
    },
    {
      "id": "lo-trinh",
      "layout": "agenda",
      "section": "Mở đầu",
      "kicker": "Lộ trình",
      "title": "Bốn phần của bài trình bày",
      "parts": [
        {
          "num": "1",
          "head": "Rối lượng tử là gì",
          "text": "Qubit, thế nào là rối, và thí nghiệm Bell cho thấy rối không phải “khớp sẵn”"
        },
        {
          "num": "2",
          "head": "Rối trong máy tính lượng tử",
          "text": "Hai cổng tạo rối, demo Qiskit, viễn tải lượng tử"
        },
        {
          "num": "3",
          "head": "Rối và thuật toán",
          "text": "Rối cần nhưng chưa đủ để tăng tốc; Shor và Grover"
        },
        {
          "num": "4",
          "head": "Áp dụng vào bài toán",
          "text": "Mô phỏng phân tử (nối với DFT), VQE, sửa lỗi lượng tử"
        }
      ],
      "notes": "(≈ 30 giây) Bài có bốn phần. Phần 1: rối là gì, và vì sao nó không giống hổ phù. Phần 2: máy tính lượng tử tạo và dùng rối thế nào. Phần 3: có rối thì máy có nhanh hơn không. Phần 4: các ứng dụng thực tế, gồm mô phỏng phân tử, nối trực tiếp với phần DFT của môn học, và sửa lỗi.",
      "sources": [],
      "thread": "Câu hỏi xuyên suốt: cặp hạt rối có giống cặp hổ phù không?"
    },
    {
      "id": "qubit",
      "layout": "qubit",
      "section": "Phần 1 · Rối lượng tử là gì",
      "kicker": "Nền tảng",
      "title": "Từ bit đến qubit",
      "left": {
        "label": "Bit cổ điển",
        "formula": "0  hoặc  1",
        "items": [
          "Tại mỗi thời điểm có đúng một giá trị",
          "n bit: lưu đúng một trong 2ⁿ khả năng"
        ]
      },
      "right": {
        "label": "Qubit",
        "formula": "|ψ⟩ = α|0⟩ + β|1⟩",
        "items": [
          "α, β là hai hệ số: đo ra 0 với xác suất |α|², ra 1 với xác suất |β|²",
          "Khi n qubit rối nhau, máy cổ điển cần tới 2ⁿ số để lưu trạng thái (không rối thì chỉ cần 2n số)"
        ]
      },
      "takeaway": "Chồng chập là tính chất của một qubit; rối là tính chất của nhiều qubit cùng nhau.",
      "notes": "(≈ 1 phút 30) Bit cổ điển chỉ là 0 hoặc 1. Qubit có thể ở trạng thái chồng chập α|0⟩ + β|1⟩. Ký hiệu |0⟩, |1⟩ chỉ là hai trạng thái cơ bản; α và β là hai hệ số, bình phương độ lớn của chúng cho xác suất đo ra 0 hay ra 1. Khi đo, qubit chỉ cho đúng một kết quả. Với n qubit không liên quan nhau, mỗi qubit chỉ cần 2 số, tổng cộng 2n số. Nhưng khi chúng rối với nhau, trạng thái chung có thể cần tới 2ⁿ số: 50 qubit đã là khoảng một triệu tỷ số. Childs và van Dam nêu đúng điểm này: mô phỏng thô trên máy cổ điển tốn bộ nhớ theo hàm mũ. Vậy điều thật sự mới không nằm ở một qubit, mà ở nhiều qubit rối với nhau.",
      "sources": [
        "childs2010"
      ]
    },
    {
      "id": "dinh-nghia",
      "layout": "compare",
      "section": "Phần 1 · Rối lượng tử là gì",
      "kicker": "Định nghĩa",
      "title": "Rối là trạng thái không thể tách rời",
      "left": {
        "label": "Không rối (tách được)",
        "formula": "|ψ⟩ = |a⟩ ⊗ |b⟩",
        "caption": "Dấu ⊗: ghép hai qubit độc lập, mỗi qubit có trạng thái riêng"
      },
      "right": {
        "label": "Rối — cặp Bell",
        "formula": "|Φ⁺⟩ = (|00⟩ + |11⟩)/√2",
        "caption": "Chỉ có 00 hoặc 11; không tách thành hai trạng thái riêng"
      },
      "notes": "(≈ 2 phút) Hai qubit 'không rối' khi chúng ta có thể mô tả riêng từng qubit rồi ghép lại; dấu ⊗ chỉ có nghĩa là ghép như vậy. Cặp Bell Φ⁺ thì khác: nó chỉ gồm 00 và 11. Thử tìm trạng thái riêng cho từng qubit sao cho ghép lại ra đúng 00 và 11: không làm được, vì phép ghép đã có 00 và 11 thì luôn kéo theo cả 01 và 10. Vì vậy chúng ta gọi đây là trạng thái 'không tách được', tức là rối. Hệ quả nhìn thấy được, như hình bên phải: nếu hai bên cùng đo theo 0/1 thì mỗi bên thấy một dãy ngẫu nhiên như tung đồng xu, nhưng đem so thì hai dãy luôn trùng nhau. Năm 1935 Einstein, Podolsky và Rosen dùng một cặp hạt có tương quan như vậy để hỏi cơ học lượng tử có mô tả đầy đủ thực tại không. Câu hỏi tự nhiên: vậy khác gì hổ phù, vốn cũng 'khớp nhau'?",
      "sources": [
        "horodecki2009"
      ],
      "diagram": "hinh/so_do_nguon_roi.png",
      "diagram_caption": "Mỗi bên thấy kết quả ngẫu nhiên; so hai danh sách mới thấy chúng khớp",
      "diagram_alt": "Nguồn phát cặp hạt rối tới hai máy đo A và B, hai dãy kết quả giống nhau",
      "takeaway": "Đo theo 0/1 ở hai nơi: mỗi bên ngẫu nhiên, nhưng hai bên luôn trùng nhau."
    },
    {
      "id": "chsh",
      "layout": "image-stats",
      "section": "Phần 1 · Rối lượng tử là gì",
      "kicker": "Kiểm chứng: bất đẳng thức Bell (CHSH)",
      "title": "Hổ phù khớp sẵn, cặp rối thì không",
      "image": "hinh/so_do_so_sanh.png",
      "image_alt": "So sánh hổ phù và cặp hạt rối",
      "stats": [
        {
          "value": "|S| ≤ 2",
          "label": "Mọi cặp “khớp sẵn” kiểu hổ phù đều bị chặn ở 2"
        },
        {
          "value": "2√2 ≈ 2,83",
          "label": "Mức tối đa mà cơ học lượng tử cho phép"
        },
        {
          "value": "S = 2,42 ± 0,20",
          "label": "Đo thật năm 2015 ở Delft: hai hạt cách nhau 1,3 km"
        }
      ],
      "footnote": "S: điểm ăn khớp khi mỗi bên đổi ngẫu nhiên giữa 2 cách đo.  Bell 1964 → CHSH 1969 → thí nghiệm photon 1972, 1981–82 → Delft 2015 → Nobel Vật lý 2022.",
      "notes": "(≈ 2 phút) Hổ phù là tương quan cổ điển: hai nửa đã khớp từ lúc đúc, 'đáp án' có sẵn từ trước. Năm 1964 Bell đề xuất một phép kiểm tra thực nghiệm để xem cặp hạt có mang đáp án soạn sẵn như vậy không. Cách làm: mỗi bên đổi qua lại ngẫu nhiên giữa hai cách đo, rồi tính một điểm số S đo mức độ ăn khớp. Mọi cặp 'khớp sẵn' đều cho S không quá 2. Cơ học lượng tử dự đoán có thể lên tới khoảng 2,83. Năm 2015 nhóm Hensen ở Delft đo được S = 2,42 ± 0,20 với hai hạt cách nhau 1,3 km, vượt mức 2 của mọi cặp khớp sẵn, và đóng cùng lúc các 'lỗ hổng' mà thí nghiệm cũ còn để ngỏ. Năm 2022 giải Nobel Vật lý trao cho Aspect, Clauser và Zeilinger vì các thí nghiệm với photon rối. Thêm hai điểm khác hổ phù: hai hạt rối không cần mang lại ghép với nhau, mỗi bên đo tại chỗ; và hổ phù có thể đúc giả, còn trạng thái lượng tử chưa biết thì không sao chép được.",
      "sources": [
        "hensen2015",
        "horodecki2009"
      ],
      "image_caption": "Hổ phù: kết quả có sẵn từ trước. Cặp rối: không có bảng đáp án soạn sẵn nào khớp."
    },
    {
      "id": "mach-bell",
      "layout": "circuit-chart",
      "section": "Phần 2 · Rối trong máy tính lượng tử",
      "kicker": "Trong mạch lượng tử",
      "title": "Tạo rối chỉ cần hai cổng",
      "steps": [
        {
          "gate": "H",
          "text": "Hadamard: đưa q0 vào chồng chập (|0⟩+|1⟩)/√2"
        },
        {
          "gate": "CNOT",
          "text": "CNOT: q0 là 1 thì lật q1; kết quả là cặp Bell |Φ⁺⟩"
        }
      ],
      "chart": {
        "title": "1000 lần đo trên Qiskit Aer",
        "categories": [
          "00",
          "01",
          "10",
          "11"
        ],
        "series": [
          {
            "name": "Lý tưởng",
            "key": "ly_tuong"
          },
          {
            "name": "Có nhiễu (minh họa)",
            "key": "co_nhieu"
          }
        ]
      },
      "takeaway": "Chỉ đo theo 0/1 thì chưa chứng minh được rối: cần đo thêm theo một cách đo khác.",
      "caption": "Mô phỏng chạy thật bằng demo/bell_state.py. Nhiễu là mô hình minh họa tự đặt (1% cổng đơn, 3% CNOT, 2% lỗi đọc), không phải số đo máy thật.",
      "notes": "(≈ 1 phút 30) Đây là 'nhà máy' tạo rối của máy tính lượng tử, chỉ gồm hai cổng. Cổng Hadamard đưa qubit đầu vào chồng chập. Cổng CNOT giống câu lệnh nếu–thì: qubit đầu là 1 thì lật qubit sau, là 0 thì giữ nguyên. Vì qubit đầu đang chồng chập cả 0 lẫn 1, hai qubit bị khóa vào nhau: ra cặp Bell. Biểu đồ là kết quả mô phỏng 1000 lần đo: lý tưởng chỉ có 00 và 11. Thêm nhiễu minh họa thì 01 và 10 xuất hiện. Lưu ý quan trọng: chỉ thấy 00 và 11 thì chưa chứng minh được là rối, vì hai đồng xu được sao chép giống nhau cũng cho kết quả tương tự. Để chứng nhận rối, các nhà nghiên cứu đo thêm theo cách khác, ví dụ thêm cổng H lên cả hai qubit trước khi đo: cặp rối vẫn khớp, còn hai bit sao chép sẽ trở nên ngẫu nhiên.",
      "sources": []
    },
    {
      "id": "demo",
      "layout": "code-result",
      "section": "Phần 2 · Rối trong máy tính lượng tử",
      "kicker": "Demo Qiskit",
      "title": "Chạy thử: cặp Bell và trạng thái GHZ",
      "code": "from qiskit import QuantumCircuit\nfrom qiskit_aer import AerSimulator\n\nqc = QuantumCircuit(3, 3)\nqc.h(0)        # chồng chập\nqc.cx(0, 1)    # rối q0–q1\nqc.cx(0, 2)    # rối thêm q2 → GHZ\nqc.measure([0, 1, 2], [0, 1, 2])\n\ncounts = AerSimulator().run(qc, shots=1000).result().get_counts()",
      "results": [
        {
          "label": "Bell (2 qubit)",
          "key": "ly_tuong",
          "show": [
            "00",
            "11"
          ],
          "rest": "01, 10"
        },
        {
          "label": "GHZ (3 qubit)",
          "key": "ghz_ly_tuong",
          "show": [
            "000",
            "111"
          ],
          "rest": "6 kết quả còn lại"
        }
      ],
      "command": "uv run --no-project --with qiskit --with qiskit-aer python demo/bell_state.py",
      "takeaway": "GHZ: ba qubit khóa chung, chỉ ra “tất cả 0” hoặc “tất cả 1”.",
      "notes": "(≈ 1 phút) Đây là code chạy thật, nằm trong thư mục demo. Thêm một cổng CNOT nữa là có trạng thái GHZ: bản mở rộng của cặp Bell lên 3 qubit, cả ba khóa chung vào hai khả năng toàn 0 hoặc toàn 1. Kết quả 1000 lần đo: Bell chỉ ra 00 và 11; GHZ chỉ ra 000 và 111, sáu kết quả còn lại bằng 0. Khi trình bày nên chạy trên máy đã cài sẵn Qiskit (không phụ thuộc mạng), hoặc chiếu luôn kết quả đã lưu trong demo/ket_qua_bell.json.",
      "sources": []
    },
    {
      "id": "vien-tai",
      "layout": "protocol",
      "section": "Phần 2 · Rối trong máy tính lượng tử",
      "kicker": "Rối là tài nguyên · 1",
      "title": "Viễn tải: gửi một qubit bằng 1 cặp rối và 2 bit",
      "image": "hinh/so_do_vien_tai.png",
      "image_alt": "Sơ đồ viễn tải: cặp Bell, Alice đo Bell, gửi 2 bit, Bob áp X hoặc Z",
      "steps": [
        {
          "who": "Chuẩn bị",
          "text": "Alice và Bob mỗi người giữ một nửa cặp Bell"
        },
        {
          "who": "Alice đo Bell",
          "text": "Đo |ψ⟩ cùng nửa cặp của mình (phép đo Bell), được 2 bit"
        },
        {
          "who": "Gửi qua kênh cổ điển",
          "text": "Alice gửi 2 bit đó cho Bob (điện thoại, internet)"
        },
        {
          "who": "Bob hiệu chỉnh",
          "text": "Dựa vào 2 bit, giữ nguyên hoặc áp X, Z: Bob có đúng |ψ⟩"
        }
      ],
      "facts": [
        "Bản gốc của Alice mất khi đo, nên không có bản sao nào",
        "Phải chờ 2 bit cổ điển, nên không nhanh hơn ánh sáng",
        "Máy lượng tử chịu lỗi cũng dùng viễn tải ngay bên trong mạch"
      ],
      "notes": "(≈ 1 phút 30) Rối là tài nguyên: dùng được, và dùng xong thì mất. Ví dụ rõ nhất là viễn tải, do Bennett và cộng sự đề xuất năm 1993; Bouwmeester và cộng sự làm thực nghiệm với photon năm 1997. Đi theo số trên hình: (1) hai người chia nhau một cặp Bell; (2) Alice cho qubit cần gửi tương tác với nửa cặp của mình rồi đo, được 2 bit, gọi là phép đo Bell; (3) Alice gửi 2 bit qua kênh cổ điển; (4) Bob dựa vào 2 bit để giữ nguyên hoặc chỉnh qubit của mình bằng cổng X, Z, và nhận được đúng trạng thái |ψ⟩. Công thức: 1 cặp rối cộng 2 bit đổi lấy việc chuyển 1 qubit. Ba ý hay bị hỏi: bản gốc mất nên không vi phạm 'không sao chép'; phải chờ 2 bit nên không nhanh hơn ánh sáng; chỉ chuyển trạng thái, không chuyển vật chất. Và đây không chỉ là chuyện liên lạc: bài của Google năm 2025 nhắc tới viễn tải cổng như một khối dựng của máy tính lượng tử chịu lỗi.",
      "sources": [
        "bennett1993",
        "bouwmeester1997",
        "google2025"
      ],
      "image_caption": "Số trên hình khớp với 4 bước bên trái"
    },
    {
      "id": "thuat-toan",
      "layout": "rows",
      "section": "Phần 3 · Rối và thuật toán",
      "kicker": "Rối trong thuật toán",
      "title": "Rối cần cho tăng tốc, nhưng chưa đủ",
      "rows": [
        {
          "tag": "Cần",
          "head": "Rối phải lan rộng",
          "text": "Muốn tăng tốc theo hàm mũ, rối phải lan ra ngày càng nhiều qubit; rối chỉ trong nhóm nhỏ thì máy cổ điển mô phỏng được."
        },
        {
          "tag": "Chưa đủ",
          "head": "Nhiều rối vẫn chưa đủ",
          "text": "Mạch GHZ chỉ gồm H và CNOT, rối mọi qubit, nhưng máy cổ điển vẫn mô phỏng nhanh (định lý Gottesman–Knill)."
        },
        {
          "tag": "Ngộ nhận",
          "head": "“Thử mọi đáp án cùng lúc”",
          "text": "Đo chỉ cho một kết quả. Thuật toán phải làm đáp án sai triệt tiêu nhau, đáp án đúng mạnh lên: đó là giao thoa."
        }
      ],
      "notes": "(≈ 2 phút) Đây là slide chống ngộ nhận quan trọng nhất. Ý một: Jozsa và Linden chứng minh năm 2003 rằng nếu rối luôn bị giới hạn trong từng nhóm nhỏ qubit thì máy cổ điển mô phỏng được thuật toán đó hiệu quả. Nên muốn tăng tốc lớn thì rối phải lan rộng; họ chỉ ra thuật toán Shor có loại rối này. Ý hai: chiều ngược lại thì sai. Ngay trong bài của họ có nhắc định lý Gottesman–Knill: mạch chỉ dùng các cổng như H và CNOT, giống mạch GHZ vừa demo, tạo rối giữa rất nhiều qubit nhưng máy cổ điển vẫn tính nhanh. Ý ba: máy lượng tử không 'thử mọi đáp án rồi đọc ra'. Đo chỉ cho một kết quả. Giao thoa giống hai làn sóng gặp nhau: thuật toán chỉnh pha để sóng của đáp án sai triệt tiêu, sóng của đáp án đúng cộng dồn.",
      "sources": [
        "jozsa2003",
        "childs2010"
      ]
    },
    {
      "id": "shor-grover",
      "layout": "cards3",
      "section": "Phần 3 · Rối và thuật toán",
      "kicker": "Thuật toán tiêu biểu",
      "title": "Shor, Grover và ưu thế lượng tử",
      "cards": [
        {
          "label": "Shor",
          "stat": "hàm mũ",
          "stat_label": "nhanh hơn cách cổ điển tốt nhất đã biết",
          "text": "Phân tích số lớn ra thừa số nguyên tố, nền của mật mã RSA. Cần rối lan rộng nhiều qubit."
        },
        {
          "label": "Grover",
          "stat": "√N",
          "stat_label": "tăng tốc bậc hai",
          "text": "Tìm đáp án thỏa điều kiện trong N khả năng với khoảng √N lần kiểm tra, thay vì cỡ N lần."
        },
        {
          "label": "Ưu thế lượng tử",
          "stat": "53 qubit",
          "stat_label": "chip siêu dẫn, 2019",
          "text": "Arute và cộng sự cho chip lấy mẫu từ mạch rối ngẫu nhiên, bài toán được chọn vì khó với máy cổ điển."
        }
      ],
      "footnote": "Bài toán lấy mẫu chưa có ứng dụng thực tế, còn Shor cần máy rất lớn đã sửa lỗi. Vậy bài toán thực tế đầu tiên là gì?",
      "notes": "(≈ 1 phút 30) Ba ví dụ. Shor phân tích số lớn ra thừa số nguyên tố nhanh hơn theo hàm mũ so với mọi cách cổ điển đã biết; đây là lý do máy lượng tử đe dọa mật mã RSA. Grover tìm kiếm: trong N khả năng chỉ cần khoảng căn N lần kiểm tra; với một triệu khả năng là cỡ một nghìn lần. Ưu thế lượng tử: năm 2019 nhóm Google cho chip 53 qubit lấy mẫu từ mạch rối ngẫu nhiên, một bài toán được chọn vì khó cho máy cổ điển. Hướng 'chứng minh ưu thế bằng bài toán lấy mẫu' được Aaronson và Arkhipov mở đường năm 2011, với một bài toán khác dùng photon. Nhưng bài toán lấy mẫu chưa có ứng dụng, còn Shor cần máy rất lớn đã sửa lỗi. Vậy đâu là bài toán thực tế tự nhiên nhất? Chính là mô phỏng phân tử, bài toán mà lớp chúng ta đã tiếp cận bằng DFT.",
      "sources": [
        "childs2010",
        "grover1996",
        "arute2019",
        "aaronson2011"
      ]
    },
    {
      "id": "mo-phong",
      "layout": "two-panel",
      "section": "Phần 4 · Áp dụng vào bài toán",
      "kicker": "Ứng dụng 1 · Mô phỏng phân tử và vật liệu",
      "title": "Electron tương quan mạnh: chỗ DFT gặp khó",
      "left": {
        "label": "DFT trên máy cổ điển (lab SIESTA)",
        "items": [
          "Chạy nhanh nhờ gộp tương quan electron vào phiếm hàm gần đúng GGA-PBE",
          "Kém chính xác khi electron tương quan mạnh, ví dụ lúc liên kết bị kéo giãn hoặc bẻ gãy"
        ]
      },
      "right": {
        "label": "Máy lượng tử",
        "items": [
          "Các qubit rối biểu diễn trực tiếp trạng thái nhiều electron rối với nhau",
          "Zhao, Zhou & Childs (2025): hệ càng rối, sai số do chia bước thời gian khi mô phỏng càng nhỏ"
        ]
      },
      "takeaway": "Rối làm máy cổ điển tốn kém, nhưng lại là thứ máy lượng tử biểu diễn tự nhiên.",
      "notes": "(≈ 2 phút 30) Phần này nối trực tiếp với nội dung DFT của môn học. Trong bài lab SIESTA, chúng ta thay hệ nhiều electron tương tác bằng các electron độc lập trong một trường trung bình, rồi gộp phần tương quan vào phiếm hàm gần đúng GGA-PBE. Cách này nhanh, tính được cả bề mặt Pt(100). Nhưng khi các electron tương quan mạnh, ví dụ lúc một liên kết bị kéo giãn rồi bẻ gãy, hàm sóng thật là chồng chập của nhiều cấu hình, tức các electron rối với nhau, và phiếm hàm gần đúng dễ sai. Còn các phương pháp hàm sóng chính xác trên máy cổ điển thì tốn chi phí tăng theo hàm mũ khi rối lan rộng; Eisert và cộng sự tổng kết rằng trạng thái cơ bản của nhiều hệ chỉ ít rối, theo 'định luật diện tích', và chính nhờ vậy máy cổ điển mô phỏng được chúng. Máy lượng tử thì khác: rối của electron được biểu diễn trực tiếp bằng rối của qubit. Kết quả năm 2025 của Zhao, Zhou và Childs còn cho thấy: khi mô phỏng theo từng bước thời gian, trạng thái càng rối thì sai số do chia bước càng nhỏ. Lưu ý đây là sai số của thuật toán, không phải nhiễu của phần cứng.",
      "sources": [
        "eisert2010",
        "zhao2025",
        "mcardle2020"
      ]
    },
    {
      "id": "vqe",
      "layout": "loop",
      "section": "Phần 4 · Áp dụng vào bài toán",
      "kicker": "Thuật toán lai cổ điển–lượng tử",
      "title": "VQE: tìm năng lượng phân tử trên máy lượng tử",
      "loop": [
        {
          "who": "Máy lượng tử",
          "text": "Mạch có các góc xoay θ tạo trạng thái thử |ψ(θ)⟩; cổng CNOT tạo rối giữa các qubit"
        },
        {
          "who": "Máy lượng tử",
          "text": "Đo năng lượng trung bình E(θ) của phân tử ở trạng thái đó"
        },
        {
          "who": "Máy cổ điển",
          "text": "Chỉnh θ để E(θ) nhỏ dần, lặp đến khi hội tụ"
        }
      ],
      "principle": "Bỏ cổng CNOT thì mạch chỉ tạo được trạng thái không rối, và bỏ sót phần tương quan electron mà DFT phải xấp xỉ.",
      "results": [
        {
          "year": "2014",
          "text": "Peruzzo và cộng sự: He-H⁺ trên chip quang tử"
        },
        {
          "year": "2017",
          "text": "Kandala và cộng sự: H₂, LiH, BeH₂ trên chip siêu dẫn, tối đa 6 qubit"
        }
      ],
      "notes": "(≈ 2 phút) VQE chia việc giữa hai máy. Máy lượng tử dựng trạng thái thử bằng một mạch có các góc xoay θ, rồi đo năng lượng trung bình E(θ); năng lượng này tính theo toán tử năng lượng H của phân tử, giống Hamiltonian trong DFT. Máy cổ điển điều chỉnh θ để năng lượng giảm dần, lặp đến khi hội tụ, tương tự cách SIESTA lặp cho đến khi năng lượng ổn định. Về lý thuyết, nguyên lý biến phân bảo đảm năng lượng của mọi trạng thái thử không thấp hơn năng lượng thật, nên hạ E(θ) xuống thấp nhất là tiến gần đáp án. Rối nằm ở đâu? Ở các cổng CNOT trong mạch: bỏ chúng đi thì mạch chỉ tạo được trạng thái không rối, và bỏ sót đúng phần tương quan electron. Peruzzo và cộng sự chạy lần đầu năm 2014 với He-H⁺ trên chip quang tử; Kandala và cộng sự năm 2017 tính H₂, LiH, BeH₂ với tối đa 6 qubit. Vì sao mới tính được phân tử nhỏ trong khi SIESTA tính cả bề mặt? Hướng thực tế là kết hợp: chỉ đưa một nhóm nhỏ orbital quan trọng nhất, gọi là không gian hoạt động, lên máy lượng tử; phần còn lại vẫn để máy cổ điển.",
      "sources": [
        "peruzzo2014",
        "kandala2017",
        "mcardle2020",
        "cao2019"
      ]
    },
    {
      "id": "sua-loi",
      "layout": "grid-stats",
      "section": "Phần 4 · Áp dụng vào bài toán",
      "kicker": "Ứng dụng 2 · Sửa lỗi lượng tử",
      "title": "Qubit logic là một trạng thái rối nhiều qubit",
      "explain": "Thông tin của một qubit logic trải trên cả lưới qubit rối với nhau. Qubit kiểm tra chỉ hỏi “hai qubit cạnh nhau giống hay khác?”, nên tìm được lỗi mà không đọc dữ liệu.",
      "stats_title": "Google Willow, mã bề mặt (Nature 2025)",
      "stats": [
        {
          "value": "101",
          "label": "qubit vật lý cho một qubit logic (lưới bậc 7)"
        },
        {
          "value": "0,143%",
          "label": "lỗi logic mỗi vòng sửa lỗi"
        },
        {
          "value": "2,14×",
          "label": "lỗi giảm mỗi lần lưới lớn thêm (bậc 3 → 5 → 7)"
        },
        {
          "value": "2,4×",
          "label": "qubit logic sống lâu hơn qubit vật lý tốt nhất"
        }
      ],
      "footnote": "Mới là bộ nhớ: giữ được một qubit logic. Chạy được Shor còn cần nhiều qubit logic và cổng logic chịu lỗi.",
      "notes": "(≈ 1 phút 30) Sửa lỗi là chỗ rối được dùng nhiều nhất trong máy tính lượng tử. Trong mã bề mặt, không qubit nào giữ thông tin một mình: thông tin trải trên cả lưới qubit rối với nhau. Xen giữa là các qubit kiểm tra; chúng chỉ hỏi 'hai qubit cạnh nhau đang giống hay khác nhau', không hỏi 'đang là 0 hay 1', nhờ vậy tìm được lỗi mà không phá dữ liệu. Kết quả của Google năm 2025: lưới bậc 7 dùng 101 qubit vật lý, lỗi logic 0,143% mỗi vòng; mỗi lần lưới lớn thêm một nấc, lỗi giảm khoảng 2,14 lần; và qubit logic sống lâu hơn qubit vật lý tốt nhất khoảng 2,4 lần. Đây là cột mốc đầu tiên: giữ được bộ nhớ logic dưới ngưỡng lỗi. Còn chạy được Shor thì cần rất nhiều qubit logic và cổng logic chịu lỗi.",
      "sources": [
        "google2025",
        "fowler2012"
      ]
    },
    {
      "id": "thach-thuc",
      "layout": "quad",
      "section": "Phần 4 · Áp dụng vào bài toán",
      "kicker": "Thách thức",
      "title": "Tạo rối thì dễ, giữ rối mới khó",
      "cells": [
        {
          "head": "Mất kết hợp",
          "text": "Môi trường liên tục làm nhiễu hệ; rối giữa các qubit mất dần sau một thời gian rất ngắn"
        },
        {
          "head": "Nhiễu cổng hai qubit",
          "text": "Lỗi mỗi cổng còn trên 0,1% (Preskill, 2018), nên mạch chưa sửa lỗi chỉ chạy được cỡ 1000 cổng"
        },
        {
          "head": "Chi phí sửa lỗi",
          "text": "Một qubit logic đủ tốt cần cỡ 10³–10⁴ qubit vật lý"
        },
        {
          "head": "Kết nối",
          "text": "Qubit chỉ tương tác với lân cận; qubit xa nhau phải hoán đổi dần hoặc viễn tải trạng thái"
        }
      ],
      "notes": "(≈ 1 phút) Bốn thách thức trên đều quy về ba câu hỏi cốt lõi: tạo được bao nhiêu rối, giữ được bao lâu, và sửa lỗi tốn bao nhiêu qubit. Preskill gọi giai đoạn hiện nay là NISQ: máy lượng tử cỡ vài chục đến khoảng một trăm qubit, còn nhiều nhiễu, chưa sửa lỗi đầy đủ. Ông viết năm 2018 rằng lỗi cổng hai qubit còn trên 0,1%, nên mạch quá khoảng 1000 cổng thì nhiễu lấn át tín hiệu. Fowler và cộng sự ước tính một qubit logic đủ tốt cần cỡ một nghìn đến mười nghìn qubit vật lý. Vì vậy con số qubit trong quảng cáo chưa nói lên sức mạnh thật của máy.",
      "sources": [
        "preskill2018",
        "fowler2012"
      ]
    },
    {
      "id": "ket-luan",
      "layout": "conclusion",
      "section": "Kết luận",
      "kicker": "Kết luận",
      "title": "Hổ phù cho trực giác, lượng tử cho tài nguyên",
      "image": "hinh/ho-phu-that-so.jpg",
      "image_alt": "Hổ phù dẹt bằng đồng nước Sở",
      "points": [
        {
          "head": "Rối là tương quan không “khớp sẵn”",
          "text": "Vi phạm Bell; không sao chép được; không truyền tin nhanh hơn ánh sáng"
        },
        {
          "head": "Rối là tài nguyên",
          "text": "Tạo bằng H và CNOT, tiêu thụ trong viễn tải, dựng nên qubit logic"
        },
        {
          "head": "Rối cần giao thoa và sửa lỗi",
          "text": "Mới thành lợi thế thật, như mô phỏng phân tử ở chỗ DFT gặp khó"
        }
      ],
      "notes": "(≈ 1 phút) Quay lại câu hỏi mở đầu. Cặp hổ phù chỉ là tương quan cổ điển, khớp sẵn từ lúc đúc và có thể làm giả. Cặp hạt rối vi phạm bất đẳng thức Bell, không sao chép được, và là một tài nguyên: máy tính lượng tử tạo nó bằng hai cổng, tiêu thụ nó trong viễn tải, và dùng nó để dựng qubit logic. Nhưng rối một mình chưa đủ: nó chỉ thành lợi thế khi đi cùng giao thoa và kiểm soát được nhiễu, như trong mô phỏng phân tử ở đúng chỗ DFT gặp khó. Cảm ơn thầy cô và các bạn đã lắng nghe; nhóm em xin nhận câu hỏi.",
      "sources": [],
      "image_caption": "Hổ phù nước Sở, dùng làm giấy thông hành trạm dịch, Bảo tàng Quốc gia Trung Quốc. Ảnh: Gary Todd, CC0"
    },
    {
      "id": "hoi-dap",
      "layout": "qa",
      "section": "Phụ lục",
      "kicker": "Phụ lục A",
      "title": "Bốn câu hỏi thường gặp",
      "qa": [
        {
          "q": "Hai đồng xu sao chép cũng ra 00 và 11, sao biết là rối?",
          "a": "Phải đo thêm theo cách khác (thêm cổng H rồi đo): cặp rối vẫn khớp, hai bit sao chép thành ngẫu nhiên. Kiểm tra chuẩn là vi phạm Bell."
        },
        {
          "q": "Rối có truyền tin nhanh hơn ánh sáng không?",
          "a": "Không. Kết quả đo ở mỗi phía là ngẫu nhiên; chỉ khi so hai danh sách qua kênh cổ điển mới thấy tương quan."
        },
        {
          "q": "Máy lượng tử có thay thế DFT không?",
          "a": "Không. DFT vẫn nhanh cho hệ lớn; hướng thực tế là chỉ đưa nhóm orbital tương quan mạnh nhất lên máy lượng tử."
        },
        {
          "q": "Có rối là máy lượng tử nhanh hơn?",
          "a": "Chưa đủ. Mạch chỉ gồm H và CNOT rối rất nhiều qubit mà máy cổ điển vẫn mô phỏng nhanh; cần thêm giao thoa."
        }
      ],
      "notes": "Chỉ mở slide này khi có người hỏi. Câu chuẩn bị thêm (trả lời miệng):\n• Bỏ CNOT trong VQE cho đỡ nhiễu được không? Không: mạch chỉ tạo trạng thái không rối, bỏ sót tương quan electron (Kandala 2017, McArdle 2020).\n• Sửa lỗi phải đo, sao không làm sập dữ liệu? Qubit kiểm tra chỉ đo 'giống hay khác' giữa các qubit cạnh nhau, không đo giá trị 0/1 của dữ liệu (Google 2025, Fowler 2012).\n• Vì sao 2015 mới gọi là 'không lỗ hổng'? Thí nghiệm cũ hoặc đặt hai đầu đo quá gần, hoặc mất phần lớn photon; Hensen 2015 đặt hai spin cách 1,3 km và đọc được kết quả mỗi lần thử.\n• Slide thách thức nói nhiễu phá rối, sao Zhao 2025 nói rối làm giảm sai số? Hai loại sai số khác nhau: nhiễu phần cứng, và sai số toán học khi chia thời gian thành bước.",
      "sources": [
        "horodecki2009",
        "jozsa2003",
        "mcardle2020",
        "cao2019"
      ]
    },
    {
      "id": "sieu-dac-qkd",
      "layout": "two-cards",
      "section": "Phụ lục",
      "kicker": "Phụ lục B · Rối là tài nguyên",
      "title": "Mã hóa siêu đặc và mật mã lượng tử",
      "cards": [
        {
          "label": "Mã hóa siêu đặc",
          "formula": "1 e-bit + 1 qubit → 2 bit",
          "items": [
            "Alice áp I, X, Z hoặc XZ lên nửa cặp của mình",
            "Bốn kết quả là bốn trạng thái Bell trực giao",
            "Bob đo Bell, đọc ra 2 bit; không có rối thì 1 qubit chỉ mang tối đa 1 bit"
          ]
        },
        {
          "label": "Phân phối khóa dựa trên rối",
          "formula": "Ekert (1991)",
          "items": [
            "Alice và Bob đo các cặp rối để có chuỗi bit chung làm khóa",
            "Kiểm tra vi phạm Bell: tương quan còn mạnh thì không ai biết trước kết quả",
            "Kẻ nghe lén làm yếu tương quan và bị phát hiện"
          ]
        }
      ],
      "notes": "(≈ 1 phút 30) Mã hóa siêu đặc là chiều ngược của viễn tải: Bennett và Wiesner năm 1992 chỉ ra một cặp Bell giúp một qubit mang được 2 bit. Ứng dụng thứ hai là mật mã: năm 1991 Ekert đề xuất dùng chính vi phạm Bell để kiểm tra kênh. Nếu Alice và Bob thật sự có trạng thái EPR thì không ai khác biết được kết quả đo của họ. Gisin 2002 và Scarani 2009 là hai bài tổng quan về mật mã lượng tử và độ an toàn thực tế.",
      "sources": [
        "horodecki2009",
        "gisin2002",
        "scarani2009"
      ]
    },
    {
      "id": "dong-thoi-gian",
      "layout": "timeline",
      "section": "Phụ lục",
      "kicker": "Phụ lục C · Lịch sử kiểm chứng",
      "title": "Từ một nghi ngờ đến giải Nobel",
      "events": [
        {
          "year": "1935",
          "head": "EPR",
          "text": "Einstein, Podolsky, Rosen hỏi cơ học lượng tử có đầy đủ không",
          "kind": "ly-thuyet"
        },
        {
          "year": "1964",
          "head": "Bell",
          "text": "Bất đẳng thức loại trừ mọi mô hình biến ẩn cục bộ",
          "kind": "ly-thuyet"
        },
        {
          "year": "1969",
          "head": "CHSH",
          "text": "Dạng bất đẳng thức đo được bằng thí nghiệm",
          "kind": "ly-thuyet"
        },
        {
          "year": "1972",
          "head": "Freedman & Clauser",
          "text": "Thí nghiệm photon đầu tiên vi phạm Bell",
          "kind": "thuc-nghiem"
        },
        {
          "year": "1981–82",
          "head": "Aspect và cộng sự",
          "text": "Loạt thí nghiệm photon chính xác hơn",
          "kind": "thuc-nghiem"
        },
        {
          "year": "2015",
          "head": "Hensen và cộng sự",
          "text": "Vi phạm Bell không lỗ hổng, hai spin cách 1,3 km",
          "kind": "thuc-nghiem"
        },
        {
          "year": "2022",
          "head": "Nobel Vật lý",
          "text": "Aspect, Clauser, Zeilinger",
          "kind": "thuc-nghiem"
        }
      ],
      "notes": "(≈ 1 phút 30) Năm 1935 EPR cho rằng phải có 'biến ẩn' giải thích tương quan. Năm 1964 Bell chỉ ra mọi mô hình biến ẩn cục bộ phải thỏa một bất đẳng thức; năm 1969 Clauser, Horne, Shimony, Holt đưa nó về dạng đo được. Freedman và Clauser làm thí nghiệm đầu tiên năm 1972, Aspect và cộng sự làm chính xác hơn đầu thập niên 1980. Các thí nghiệm cũ còn 'lỗ hổng'; năm 2015 nhóm Hensen đóng được các lỗ hổng chính cùng lúc. Năm 2022, Aspect, Clauser và Zeilinger nhận Nobel Vật lý cho các thí nghiệm với photon rối.",
      "sources": [
        "horodecki2009",
        "hensen2015"
      ]
    },
    {
      "id": "tai-lieu",
      "layout": "refs",
      "section": "Phụ lục",
      "kicker": "Phụ lục D",
      "title": "Tài liệu tham khảo",
      "note": "Tạp chí Q1 (SCImago) hoặc hội nghị CORE A* (STOC).",
      "notes": "Nếu bị hỏi nguồn: Horodecki 2009 là bài tổng quan chuẩn của ngành; Jozsa–Linden trả lời câu hỏi rối có cần cho tăng tốc không; Zhao 2025 và Google 2025 là hai kết quả mới nhất trong bài.",
      "sources": [
        "horodecki2009",
        "hensen2015",
        "bennett1993",
        "bouwmeester1997",
        "gisin2002",
        "scarani2009",
        "jozsa2003",
        "childs2010",
        "grover1996",
        "aaronson2011",
        "arute2019",
        "eisert2010",
        "zhao2025",
        "peruzzo2014",
        "kandala2017",
        "mcardle2020",
        "cao2019",
        "google2025",
        "fowler2012",
        "preskill2018"
      ]
    }
  ],
  "bell": {
    "shots": 1000,
    "seed": 2026,
    "ly_tuong": {
      "10": 0,
      "11": 496,
      "00": 504,
      "01": 0
    },
    "co_nhieu": {
      "10": 26,
      "11": 465,
      "00": 479,
      "01": 30
    },
    "ghz_ly_tuong": {
      "100": 0,
      "101": 0,
      "110": 0,
      "111": 504,
      "000": 496,
      "001": 0,
      "010": 0,
      "011": 0
    },
    "ghi_chu_nhieu": "Mô hình nhiễu minh họa tự đặt: depolarizing 1% (1 qubit), 3% (CNOT), lỗi đọc 2%/qubit; không phải số đo máy thật."
  },
  "palette": {
    "paper": "F8F7F4",
    "card": "EFECE6",
    "line": "D6D0C4",
    "ink": "0F1B33",
    "sub": "475569",
    "qb": "0B5D8A",
    "br": "8A5A12",
    "red": "A83B1E",
    "gold": "E2B455",
    "muted": "94A3B8",
    "white": "FFFFFF",
    "darkLine": "2E436E",
    "darkSub": "C9D3EA"
  },
  "parts": [
    "Rối là gì",
    "Máy tính lượng tử",
    "Thuật toán",
    "Áp dụng"
  ],
  "partOf": {
    "Phần 1 · Rối lượng tử là gì": 0,
    "Phần 2 · Rối trong máy tính lượng tử": 1,
    "Phần 3 · Rối và thuật toán": 2,
    "Phần 4 · Áp dụng vào bài toán": 3
  }
};
