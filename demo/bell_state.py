"""Demo slide 9–10: tạo trạng thái Bell |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 bằng H + CNOT.

Chạy (từ thư mục gốc repo):
    uv run --with qiskit --with qiskit-aer python demo/bell_state.py

In ra số đếm 1000 lần đo cho hai trường hợp và ghi ket_qua_bell.json để
build slide dùng:
  - "ly_tuong": máy mô phỏng không nhiễu -> chỉ có 00 và 11.
  - "co_nhieu": máy mô phỏng có mô hình nhiễu MINH HỌA (tự đặt, không phải
    số đo của máy thật nào): lỗi khử phân cực 1% trên cổng 1 qubit, 3% trên
    CNOT, lỗi đọc 2% mỗi qubit. Dùng để cho thấy 01/10 xuất hiện khi có nhiễu.
"""

import json
from pathlib import Path

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, ReadoutError, depolarizing_error

SHOTS = 1000
SEED = 2026
OUT = Path(__file__).with_name("ket_qua_bell.json")


def bell_circuit() -> QuantumCircuit:
    qc = QuantumCircuit(2, 2)
    qc.h(0)  # chồng chập qubit 0
    qc.cx(0, 1)  # CNOT: tạo rối giữa qubit 0 và 1
    qc.measure([0, 1], [0, 1])
    return qc


def ghz_circuit() -> QuantumCircuit:
    qc = QuantumCircuit(3, 3)
    qc.h(0)
    qc.cx(0, 1)
    qc.cx(0, 2)  # GHZ: (|000⟩ + |111⟩)/√2
    qc.measure([0, 1, 2], [0, 1, 2])
    return qc


def illustrative_noise() -> NoiseModel:
    noise = NoiseModel()
    noise.add_all_qubit_quantum_error(depolarizing_error(0.01, 1), ["h", "x", "sx", "rz"])
    noise.add_all_qubit_quantum_error(depolarizing_error(0.03, 2), ["cx"])
    noise.add_all_qubit_readout_error(ReadoutError([[0.98, 0.02], [0.02, 0.98]]))
    return noise


def run(sim: AerSimulator, qc: QuantumCircuit) -> dict[str, int]:
    counts = sim.run(transpile(qc, sim), shots=SHOTS, seed_simulator=SEED).result().get_counts()
    n = qc.num_clbits
    return {format(i, f"0{n}b"): counts.get(format(i, f"0{n}b"), 0) for i in range(2**n)}


def main() -> None:
    qc = bell_circuit()
    print(qc.draw(output="text"))
    result = {
        "shots": SHOTS,
        "seed": SEED,
        "ly_tuong": run(AerSimulator(), qc),
        "co_nhieu": run(AerSimulator(noise_model=illustrative_noise()), qc),
        "ghz_ly_tuong": run(AerSimulator(), ghz_circuit()),
        "ghi_chu_nhieu": "Mô hình nhiễu minh họa tự đặt: depolarizing 1% (1 qubit), 3% (CNOT), lỗi đọc 2%/qubit; không phải số đo máy thật.",
    }
    print("Lý tưởng :", result["ly_tuong"])
    print("Có nhiễu :", result["co_nhieu"])
    print("GHZ      :", result["ghz_ly_tuong"])
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Đã ghi", OUT)


if __name__ == "__main__":
    main()
