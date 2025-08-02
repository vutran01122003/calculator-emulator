import { useState } from "react";

const units = {
    B: 1,
    KB: 1024,
    MB: 1024 * 1024,
    GB: 1024 * 1024 * 1024
};

export function DataConverter() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("MB");
    const [to, setTo] = useState("GB");
    const [result, setResult] = useState("");

    const convert = () => {
        const val = parseFloat(value);
        if (isNaN(val)) return;
        const converted = (val * units[from]) / units[to];
        setResult(converted.toFixed(4));
    };

    return (
        <div className="p-4 max-w-sm mx-auto space-y-4">
            <h2 className="text-md font-semibold text-center mb-1">Chuyển đổi dữ liệu</h2>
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
            <div className="flex gap-2">
                <select
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="flex-1 p-2 border border-gray-300 rounded"
                >
                    {Object.keys(units).map((unit) => (
                        <option key={unit}>{unit}</option>
                    ))}
                </select>
                <select
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="flex-1 p-2 border border-gray-300 rounded"
                >
                    {Object.keys(units).map((unit) => (
                        <option key={unit}>{unit}</option>
                    ))}
                </select>
            </div>

            <button onClick={convert} className="w-full bg-orange-500 cursor-pointer text-white p-2 rounded">
                Chuyển đổi
            </button>
        </div>
    );
}
