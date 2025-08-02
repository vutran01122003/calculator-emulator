import { useState } from "react";

const units = {
    m2: 1,
    cm2: 10000,
    ft2: 10.7639,
    in2: 1550
};

export function AreaConverter() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("m2");
    const [to, setTo] = useState("ft2");
    const [result, setResult] = useState("");

    const convert = () => {
        const val = parseFloat(value);
        if (isNaN(val)) return;
        const converted = (val * units[to]) / units[from];
        setResult(converted.toFixed(4));
    };

    return (
        <div className="w-full max-w-sm space-y-5 mt-6">
            <h2 className="text-md font-semibold text-center mb-1">Chuyển đổi diện tích</h2>

            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                type="number"
                placeholder="Nhập giá trị"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
                value={result ? `${result} ${to}` : ""}
                type="text"
                readOnly
                placeholder="Kết quả"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="flex gap-3">
                <select
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    {Object.keys(units).map((unit) => (
                        <option key={unit}>{unit}</option>
                    ))}
                </select>

                <select
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    {Object.keys(units).map((unit) => (
                        <option key={unit}>{unit}</option>
                    ))}
                </select>
            </div>

            <button
                onClick={convert}
                className="w-full bg-orange-500 hover:bg-orange-600 transition-colors text-white font-semibold p-3 rounded-lg"
            >
                Chuyển đổi
            </button>
        </div>
    );
}
