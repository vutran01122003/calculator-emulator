import { useState } from "react";

const units = {
    kg: 1000,
    g: 1,
    mg: 0.001
};

const labels = {
    kg: "Kilôgam",
    g: "Gam",
    mg: "Miligam"
};

const buttons = ["7", "8", "9", "AC", "4", "5", "6", "DEL", "1", "2", "3", ",", "0"];

export function WeightConverter() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("kg");
    const [to, setTo] = useState("g");

    const parseValue = (val) => {
        return parseFloat(val.replaceAll(".", "").replace(",", "."));
    };

    const formatNumber = (num) => {
        return num.toLocaleString("de-DE");
    };

    const getResult = () => {
        const numeric = parseValue(value);
        if (isNaN(numeric)) return "";
        const result = numeric * (units[from] / units[to]);
        return formatNumber(result);
    };

    const handleClick = (btn) => {
        if (btn === "AC") {
            setValue("");
            return;
        }
        if (btn === "DEL") {
            setValue((prev) => prev.slice(0, -1));
            return;
        }
        if (btn === "," && value.includes(",")) return;

        setValue((prev) => prev + btn);
    };

    return (
        <div className="max-w-md mx-auto text-center space-y-4">
            {/* Header */}
            <h1 className="text-xl font-semibold mb-1">Trọng lượng</h1>

            {/* From */}
            <div className="flex justify-between items-center pb-2">
                <select
                    className="text-lg font-medium bg-transparent"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                >
                    {Object.keys(units).map((key) => (
                        <option key={key} value={key}>
                            {key}
                        </option>
                    ))}
                </select>
                <div className="text-orange-600 text-xl">{value || "0"}</div>
            </div>
            <div className="text-left text-sm text-gray-500">{labels[from]}</div>

            {/* To */}
            <div className="flex justify-between items-center pb-2">
                <select
                    className="text-lg font-medium bg-transparent"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                >
                    {Object.keys(units).map((key) => (
                        <option key={key} value={key}>
                            {key}
                        </option>
                    ))}
                </select>
                <div className="text-black text-xl">{getResult()}</div>
            </div>
            <div className="text-left text-sm text-gray-500">{labels[to]}</div>

            {/* Button Grid */}
            <div className="grid grid-cols-4 gap-3 mt-4">
                {buttons.map((btn, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleClick(btn)}
                        className={`py-4 rounded-xl text-lg transition-all ${
                            btn === "AC"
                                ? "bg-orange-100 text-orange-600 hover:bg-orange-200"
                                : btn === "DEL"
                                ? "bg-orange-100 text-orange-600 hover:bg-orange-200"
                                : "bg-gray-100 text-black hover:bg-gray-200"
                        }`}
                    >
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
}
