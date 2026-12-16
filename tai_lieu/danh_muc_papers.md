# Danh mục 22 PDF trong `tai_lieu/papers/` (chỉ lưu ở máy, không đưa lên git)

Tải từ thư mục Drive `20261216_192158/papers` của chủ nhân ngày 16/12/2026.
PDF paper không đưa lên repo (bản quyền của nhà xuất bản); tra theo thông tin trích dẫn ở slide A4.

Đã kiểm nội dung từng file bằng `pdftotext` (đối chiếu tiêu đề trang đầu với tên file).

| File | Nội dung thật | Ghi chú |
|---|---|---|
| horodecki-2009-quantum-entanglement-rmp.pdf | Horodecki et al., Quantum entanglement (arXiv quant-ph/0702225) | khớp |
| hensen-2015-loophole-free-bell-nature.pdf | Hensen et al. (arXiv 1508.05949) | khớp |
| bennett-1993-quantum-teleportation-prl.pdf | Bennett et al., PRL 70, 1895 | khớp |
| **bouwmeester-1997-experimental-teleportation-nature.pdf** | **Cleve, van Dam, Nielsen & Tapp, "Quantum entanglement and the communication complexity of the inner product function" (arXiv quant-ph/9708019)** | **SAI FILE — cần thay bằng bài Bouwmeester et al., Nature 390, 575 (1997)** |
| **amico-2008-entanglement-many-body-rmp.pdf** | **Swanepoel, "Unit distances and diameters in Euclidean spaces" (arXiv 0707.0213) — bài toán học, không liên quan** | **SAI FILE — cần thay bằng Amico et al., RMP 80, 517 (2008)** (slide không dùng) |
| **arute-2019-quantum-supremacy-nature.pdf** | **Chỉ là Supplementary information của Arute et al. (arXiv 1910.11333)** | **Thiếu bài chính** (slide chỉ dùng con số 53 qubit, có trong file này) |
| gisin-2002-quantum-cryptography-rmp.pdf | Gisin et al. (arXiv quant-ph/0101098) | khớp |
| scarani-2009-security-qkd-rmp.pdf | Scarani et al. (arXiv 0802.4155) | khớp |
| jozsa-linden-2003-entanglement-speedup.pdf | Jozsa & Linden (arXiv quant-ph/0201143) | khớp |
| childs-vandam-2010-quantum-algorithms-rmp.pdf | Childs & van Dam (arXiv 0812.0380) | khớp |
| grover-1996-quantum-search-stoc-astar.pdf | Grover, STOC 1996 | khớp |
| aaronson-arkhipov-2011-boson-sampling-stoc-astar.pdf | Aaronson & Arkhipov (arXiv 1011.3245) | khớp |
| eisert-2010-area-laws-entanglement-rmp.pdf | Eisert, Cramer & Plenio (arXiv 0808.3773) | khớp |
| zhao-2025-entanglement-accelerates-simulation-nature-physics.pdf | Zhao, Zhou & Childs (arXiv 2406.02379) | khớp |
| mcardle-2020-quantum-computational-chemistry-rmp.pdf | McArdle et al. (arXiv 1808.10402) | khớp |
| cao-2019-quantum-chemistry-quantum-computing-chemrev.pdf | Cao et al. (arXiv 1812.09976) | khớp |
| peruzzo-2014-vqe-nature-communications.pdf | Peruzzo et al. (arXiv 1304.3061) | khớp |
| kandala-2017-hardware-efficient-vqe-nature.pdf | Kandala et al. (arXiv 1704.05018) | khớp |
| terhal-2015-qec-quantum-memories-nature.pdf | Terhal (arXiv 1302.3428) | khớp |
| fowler-2012-surface-codes-pra.pdf | Fowler et al., Surface codes (PRA 86, 032324) | khớp |
| google-2025-qec-below-threshold-nature.pdf | Google Quantum AI (arXiv 2408.13687) | khớp |
| preskill-2018-quantum-computing-nisq-era.pdf | Preskill (arXiv 1801.00862) | khớp |

## Con số trên slide và chỗ đối chiếu

| Con số | Nguồn (file, vị trí) |
|---|---|
| S = 2,42 ± 0,20; 1,3 km; 245 lần thử; p = 0,039 | hensen-2015, tóm tắt |
| Mức tối đa lượng tử 2√2 (giới hạn Tsirelson) | horodecki-2009, mục CHSH |
| Willow: distance-7, 101 qubit, 0,143% ± 0,003%/chu kỳ, Λ = 2,14 ± 0,02, vượt hòa vốn 2,4 ± 0,3 lần | google-2025, tóm tắt |
| Lỗi cổng hai qubit > 0,1%, mạch NISQ ≈ 1000 cổng; máy 50–100 qubit | preskill-2018, tr. 1 và mục 4 |
| Qubit logic chịu lỗi tốt cần cỡ 10³–10⁴ qubit vật lý; mã bề mặt chỉ cần tương tác lân cận 2D | fowler-2012, mục I |
| Grover O(√N) bước | grover-1996, tóm tắt |
| Chip 53 qubit | arute-2019 (file Supplementary) |
| VQE: He-H⁺ (Peruzzo 2014); H₂, LiH, BeH₂, tối đa 6 qubit (Kandala 2017) | peruzzo-2014, kandala-2017 |
| Số đếm Bell/GHZ | demo/ket_qua_bell.json (chạy demo/bell_state.py) |
| Mạch chỉ gồm H và CNOT tạo rối nhiều hạt mà vẫn mô phỏng cổ điển được (Gottesman–Knill) | jozsa-linden-2003, mục về stabiliser formalism |
| Viễn tải cổng là khối dựng của máy tính lượng tử chịu lỗi | google-2025, mục giải mã thời gian thực ("gate teleportation") |
| "Không gian hoạt động" (active space) khi đưa phân tử lên máy lượng tử | cao-2019; mcardle-2020 |
| Shor đe dọa mật mã RSA | childs-vandam-2010, mục phân tích thừa số |
| Area law → mô phỏng cổ điển hiệu quả | eisert-2010, mục VI "Connection to simulatability" |

Lưu ý: dàn ý gốc ghi "máy NISQ 50–1000+ qubit"; Preskill 2018 viết "50-100 qubits", slide dùng con số của Preskill.

Kiến thức chung (không lấy từ PDF trong thư mục, ghi rõ để khỏi nhầm là trích dẫn): giải Nobel Vật lý 2022 (Aspect, Clauser, Zeilinger); trạng thái không rối của n qubit chỉ cần 2n số; bỏ cổng tạo rối trong VQE thì mạch chỉ tạo trạng thái tích.
