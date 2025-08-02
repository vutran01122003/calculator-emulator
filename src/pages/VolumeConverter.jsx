import { useState } from "react";
import { volumeUnitLabels, volumeUnits } from "../shared";

export default function VolumeConverter() {
    const [fromUnit, setFromUnit] = useState("m³");
    const [toUnit, setToUnit] = useState("cm³");
    const [input, setInput] = useState("1");

    const handleButtonClick = (val) => {
        if (val === "AC") {
            setInput("0");
        } else if (val === "DEL") {
            setInput((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
        } else if (val === "." && input.includes(".")) {
            return;
        } else {
            setInput((prev) => (prev === "0" ? val : prev + val));
        }
    };

    const convert = (value) => {
        const number = parseFloat(value);
        if (isNaN(number)) return "0";

        const inCubicMeters = number / volumeUnits[fromUnit];
        const result = inCubicMeters * volumeUnits[toUnit];

        return formatNumber(result);
    };

    const formatNumber = (num) => {
        const [intPart, decPart] = num.toFixed(8).split(".");
        const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return decPart && parseInt(decPart) !== 0 ? `${intFormatted}.${decPart.replace(/0+$/, "")}` : intFormatted;
    };

    return (
        <div>
            <h1 className="text-center text-lg font-semibold mb-6 mb-1">Thể tích</h1>

            {/* Input */}
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                    <select
                        className="text-lg font-medium"
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value)}
                    >
                        {Object.keys(volumeUnits).map((unit) => (
                            <option key={unit} value={unit}>
                                {unit}
                            </option>
                        ))}
                    </select>
                    <div className="text-orange-500 text-xl font-semibold">{input}</div>
                </div>
                <p className="text-sm text-gray-500">{volumeUnitLabels[fromUnit]}</p>
            </div>

            {/* Output */}
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                    <select className="text-lg font-medium" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
                        {Object.keys(volumeUnits).map((unit) => (
                            <option key={unit} value={unit}>
                                {unit}
                            </option>
                        ))}
                    </select>
                    <div className="text-black text-xl font-semibold">{convert(input)}</div>
                </div>
                <p className="text-sm text-gray-500">{volumeUnitLabels[toUnit]}</p>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-4 gap-4 mt-8">
                {["7", "8", "9", "AC", "4", "5", "6", "DEL", "1", "2", "3", "", "0", ".", "", ""].map((btn, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleButtonClick(btn)}
                        disabled={!btn}
                        className={`py-4 rounded-xl text-lg transition-all ${
                            btn === "="
                                ? "bg-orange-500 text-white hover:bg-orange-600"
                                : btn === "AC" || btn === "DEL"
                                ? "bg-orange-100 text-orange-600 hover:bg-orange-200"
                                : !btn
                                ? ""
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
