import { useState } from "react";

export function BMICalculator() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [bmi, setBmi] = useState(null);

    const calculateBMI = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height) / 100;
        if (!w || !h) return;
        const result = w / (h * h);
        setBmi(result.toFixed(2));
    };

    return (
        <div className="p-4 max-w-sm mx-auto space-y-4">
            <h2 className="text-md font-semibold text-center mb-1">Chỉ số BMI</h2>
            <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Cân nặng (kg)"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Chiều cao (cm)"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
                type="text"
                value={bmi ? `BMI của bạn là ${bmi}` : ""}
                placeholder="Height (cm)"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                readOnly
            />
            <button onClick={calculateBMI} className="w-full bg-orange-500 text-white p-2 rounded">
                Tính toán
            </button>
        </div>
    );
}
