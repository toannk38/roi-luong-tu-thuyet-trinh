# Demo Qiskit — tạo trạng thái Bell (cho slide 3)

Mạch Hadamard + CNOT tạo trạng thái rối |Φ⁺⟩ = (|00⟩ + |11⟩)/√2.
Kết quả kỳ vọng: khoảng 50% `00`, 50% `11`; gần như không có `01`/`10` (trên máy thật sẽ có một ít do nhiễu — điểm hay để nói về decoherence ở slide 10).

```python
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 2)
qc.h(0)        # chồng chập qubit 0
qc.cx(0, 1)    # CNOT: tạo rối giữa qubit 0 và 1
qc.measure([0, 1], [0, 1])

sim = AerSimulator()
result = sim.run(qc, shots=1000).result()
print(result.get_counts())
# Kỳ vọng dạng: {'00': ~500, '11': ~500}
```

Chạy trên máy IBM thật: tạo tài khoản IBM Quantum Platform (miễn phí), dùng `QiskitRuntimeService` + `Sampler` theo hướng dẫn trong bài "Bits, gates, and circuits" của IBM Quantum Learning:
https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits

Mở rộng nếu còn thời gian:
- GHZ 3 qubit: `h(0)`, `cx(0,1)`, `cx(0,2)` → chỉ ra `000` và `111`.
- Teleportation: thêm qubit thứ ba làm trạng thái cần truyền, đo Bell ở phía Alice, áp cổng sửa X/Z có điều kiện theo 2 bit cổ điển.
