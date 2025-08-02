import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

export default function LengthConverter() {
    const [meterValue, setMeterValue] = useState("1");
    const [cmValue, setCmValue] = useState("100");
    const [activeField, setActiveField] = useState(null); // 'meters' or 'cm'
    const [inputValue, setInputValue] = useState("");

    const handleNumberClick = (num) => {
        if (!activeField) return;

        if (inputValue === "0" && num !== ".") {
            setInputValue(num.toString());
        } else {
            setInputValue((prev) => prev + num);
        }

        // Auto-convert as user types
        const newValue = parseFloat(inputValue + num) || 0;
        if (activeField === "meters") {
            setMeterValue(inputValue + num);
            setCmValue((newValue * 100).toString());
        } else if (activeField === "cm") {
            setCmValue(inputValue + num);
            setMeterValue((newValue / 100).toString());
        }
    };

    const handleClear = () => {
        setInputValue("0");
        if (activeField === "meters") {
            setMeterValue("0");
            setCmValue("0");
        } else if (activeField === "cm") {
            setCmValue("0");
            setMeterValue("0");
        }
    };

    const handleDelete = () => {
        if (!activeField) return;

        let newInput;
        if (inputValue.length <= 1) {
            newInput = "0";
        } else {
            newInput = inputValue.slice(0, -1);
        }

        setInputValue(newInput);

        const newValue = parseFloat(newInput) || 0;
        if (activeField === "meters") {
            setMeterValue(newInput);
            setCmValue((newValue * 100).toString());
        } else if (activeField === "cm") {
            setCmValue(newInput);
            setMeterValue((newValue / 100).toString());
        }
    };

    const handleFieldClick = (field) => {
        setActiveField(field);
        if (field === "meters") {
            setInputValue(meterValue);
        } else {
            setInputValue(cmValue);
        }
    };

    const getCurrentDisplayValue = (field) => {
        if (activeField === field) {
            return inputValue || "0";
        }
        return field === "meters" ? meterValue : cmValue;
    };

    return (
        <div>
            {/* Header */}
            <h2 className="text-md font-semibold text-center mb-1">Độ dài</h2>

            {/* Conversion Display */}
            <div className="px-4 space-y-2">
                {/* Meters */}
                <div
                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                        activeField === "meters"
                            ? "bg-orange-50 border-2 border-orange-400"
                            : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    onClick={() => handleFieldClick("meters")}
                >
                    <div className="flex items-center space-x-2">
                        <span className="text-lg font-medium">m</span>
                    </div>
                    <div className="text-right">
                        <span
                            className={`text-2xl font-light ${
                                activeField === "meters" ? "text-orange-600" : "text-black"
                            }`}
                        >
                            {getCurrentDisplayValue("meters")}
                        </span>
                        <div className="text-sm text-gray-500">Mét</div>
                    </div>
                </div>

                {/* Centimeters */}
                <div
                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                        activeField === "cm"
                            ? "bg-orange-50 border-2 border-orange-400"
                            : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    onClick={() => handleFieldClick("cm")}
                >
                    <div className="flex items-center space-x-2">
                        <span className="text-lg font-medium">cm</span>
                    </div>
                    <div className="text-right">
                        <span
                            className={`text-2xl font-light ${activeField === "cm" ? "text-orange-600" : "text-black"}`}
                        >
                            {getCurrentDisplayValue("cm")}
                        </span>
                        <div className="text-sm text-gray-500">Xentimét</div>
                    </div>
                </div>
            </div>

            {/* Calculator Keypad */}
            <div className="px-4 pb-24 pt-2">
                <div className="grid grid-cols-3 gap-4">
                    {/* Row 1 */}
                    <button
                        onClick={() => handleNumberClick("7")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        7
                    </button>
                    <button
                        onClick={() => handleNumberClick("8")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        8
                    </button>
                    <button
                        onClick={() => handleNumberClick("9")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        9
                    </button>

                    {/* Row 2 */}
                    <button
                        onClick={() => handleNumberClick("4")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        4
                    </button>
                    <button
                        onClick={() => handleNumberClick("5")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        5
                    </button>
                    <button
                        onClick={() => handleNumberClick("6")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        6
                    </button>

                    {/* Row 3 */}
                    <button
                        onClick={() => handleNumberClick("1")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        1
                    </button>
                    <button
                        onClick={() => handleNumberClick("2")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        2
                    </button>
                    <button
                        onClick={() => handleNumberClick("3")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        3
                    </button>

                    {/* Row 4 */}
                    <button
                        onClick={() => handleNumberClick("0")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        0
                    </button>
                    <button
                        onClick={() => handleNumberClick(".")}
                        className="h-16 text-2xl font-light bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        .
                    </button>
                    <button
                        onClick={handleDelete}
                        className="h-16 text-orange-500 text-xl font-medium bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        DEL
                    </button>

                    <button
                        onClick={handleClear}
                        className="h-16 text-orange-500 text-xl font-medium bg-gray-100 rounded-xl active:bg-gray-200 transition-colors"
                        disabled={!activeField}
                    >
                        AC
                    </button>
                </div>
            </div>
        </div>
    );
}
