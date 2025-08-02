import React, { useState } from "react";

export default function NumberSystemCalculator() {
    const [currentMode, setCurrentMode] = useState("DEC");

    const [decValue, setDecValue] = useState("");
    const [binValue, setBinValue] = useState("");
    const [hexValue, setHexValue] = useState("");
    const [display, setDisplay] = useState("0");

    // Custom scrollbar styles
    const scrollbarStyle = {
        scrollbarWidth: "thin",
        scrollbarColor: "rgba(156, 163, 175, 0.5) transparent"
    };

    const webkitScrollbarStyle = `
    .custom-scrollbar::-webkit-scrollbar {
      height: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background-color: rgba(156, 163, 175, 0.5);
      border-radius: 2px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background-color: rgba(156, 163, 175, 0.7);
    }
  `;

    // Convert between number systems
    const convertFromDecimal = (decimal) => {
        if (!decimal || decimal === "0") {
            setBinValue("");
            setHexValue("");
            return;
        }
        const num = parseInt(decimal, 10);
        if (!isNaN(num)) {
            setBinValue(num.toString(2));
            setHexValue(num.toString(16).toUpperCase());
        }
    };

    const convertFromBinary = (binary) => {
        if (!binary || binary === "0") {
            setDecValue("");
            setHexValue("");
            return;
        }
        const num = parseInt(binary, 2);
        if (!isNaN(num)) {
            setDecValue(num.toString());
            setHexValue(num.toString(16).toUpperCase());
        }
    };

    const convertFromHex = (hex) => {
        if (!hex || hex === "0") {
            setDecValue("");
            setBinValue("");
            return;
        }
        const num = parseInt(hex, 16);
        if (!isNaN(num)) {
            setDecValue(num.toString());
            setBinValue(num.toString(2));
        }
    };

    const handleNumberInput = (num) => {
        const newValue = display === "0" ? num : display + num;
        setDisplay(newValue);

        if (currentMode === "DEC") {
            setDecValue(newValue);
            convertFromDecimal(newValue);
        } else if (currentMode === "BIN") {
            setBinValue(newValue);
            convertFromBinary(newValue);
        } else if (currentMode === "HEX") {
            setHexValue(newValue);
            convertFromHex(newValue);
        }
    };

    const handleHexInput = (char) => {
        if (currentMode !== "HEX") return;

        const newValue = display === "0" ? char : display + char;
        setDisplay(newValue);
        setHexValue(newValue);
        convertFromHex(newValue);
    };

    const handleClear = () => {
        setDisplay("0");
        setDecValue("");
        setBinValue("");
        setHexValue("");
    };

    const handleDelete = () => {
        if (display.length === 1 || display === "0") {
            setDisplay("0");
            setDecValue("");
            setBinValue("");
            setHexValue("");
        } else {
            const newDisplay = display.slice(0, -1);
            setDisplay(newDisplay);

            if (currentMode === "DEC") {
                setDecValue(newDisplay);
                convertFromDecimal(newDisplay);
            } else if (currentMode === "BIN") {
                setBinValue(newDisplay);
                convertFromBinary(newDisplay);
            } else if (currentMode === "HEX") {
                setHexValue(newDisplay);
                convertFromHex(newDisplay);
            }
        }
    };

    const isButtonDisabled = (button) => {
        if (currentMode === "BIN") {
            return !["0", "1"].includes(button);
        }
        if (currentMode === "DEC") {
            return ["A", "B", "C", "D", "E", "F"].includes(button);
        }
        return false; // HEX mode allows all buttons
    };

    return (
        <div>
            <style dangerouslySetInnerHTML={{ __html: webkitScrollbarStyle }} />
            <h2 className="text-md font-semibold text-center mb-1">Hệ thống số</h2>

            {/* Number System Display */}
            <div className="px-4">
                <div className="flex items-center justify-between mb-4">
                    <button
                        onClick={() => setCurrentMode("DEC")}
                        className={`text-lg font-medium ${
                            currentMode === "DEC" ? "text-gray-900" : "text-gray-400"
                        } flex-shrink-0`}
                    >
                        DEC
                    </button>
                    <div className="flex-1 ml-4 overflow-x-auto custom-scrollbar" style={scrollbarStyle}>
                        <div
                            className={`text-2xl font-light ${
                                currentMode === "DEC" ? "text-orange-500" : "text-gray-900"
                            } whitespace-nowrap text-right min-w-full`}
                        >
                            {decValue || ""}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <button
                        onClick={() => setCurrentMode("BIN")}
                        className={`text-lg font-medium ${
                            currentMode === "BIN" ? "text-gray-900" : "text-gray-400"
                        } flex-shrink-0`}
                    >
                        BIN
                    </button>
                    <div className="flex-1 ml-4 overflow-x-auto custom-scrollbar" style={scrollbarStyle}>
                        <div
                            className={`text-lg font-light ${
                                currentMode === "BIN" ? "text-orange-500" : "text-gray-900"
                            } whitespace-nowrap text-right min-w-full font-mono`}
                        >
                            {binValue || ""}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <button
                        onClick={() => setCurrentMode("HEX")}
                        className={`text-lg font-medium ${
                            currentMode === "HEX" ? "text-gray-900" : "text-gray-400"
                        } flex-shrink-0`}
                    >
                        HEX
                    </button>
                    <div className="flex-1 ml-4 overflow-x-auto custom-scrollbar" style={scrollbarStyle}>
                        <div
                            className={`text-2xl font-light ${
                                currentMode === "HEX" ? "text-orange-500" : "text-gray-900"
                            } whitespace-nowrap text-right min-w-full font-mono`}
                        >
                            {hexValue || ""}
                        </div>
                    </div>
                </div>
            </div>

            {/* Calculator Keypad */}
            <div className="px-4">
                {/* First Row - AC, Delete, F, E */}
                <div className="grid grid-cols-4 gap-3 mb-3">
                    <button
                        onClick={handleClear}
                        className="h-16 bg-white border border-gray-200 rounded-lg text-orange-500 text-lg font-medium active:bg-gray-50"
                    >
                        AC
                    </button>
                    <button
                        onClick={handleDelete}
                        className="h-16 bg-white border border-gray-200 rounded-lg text-orange-500 text-lg font-medium active:bg-gray-50"
                    >
                        DEL
                    </button>
                    <button
                        onClick={() => handleHexInput("F")}
                        disabled={isButtonDisabled("F")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("F") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        F
                    </button>
                    <button
                        onClick={() => handleHexInput("E")}
                        disabled={isButtonDisabled("E")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("E") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        E
                    </button>
                </div>

                {/* Second Row - 7, 8, 9, D */}
                <div className="grid grid-cols-4 gap-3 mb-3">
                    <button
                        onClick={() => handleNumberInput("7")}
                        disabled={isButtonDisabled("7")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("7") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        7
                    </button>
                    <button
                        onClick={() => handleNumberInput("8")}
                        disabled={isButtonDisabled("8")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("8") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        8
                    </button>
                    <button
                        onClick={() => handleNumberInput("9")}
                        disabled={isButtonDisabled("9")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("9") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        9
                    </button>
                    <button
                        onClick={() => handleHexInput("D")}
                        disabled={isButtonDisabled("D")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("D") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        D
                    </button>
                </div>

                {/* Third Row - 4, 5, 6, C */}
                <div className="grid grid-cols-4 gap-3 mb-3">
                    <button
                        onClick={() => handleNumberInput("4")}
                        disabled={isButtonDisabled("4")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("4") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        4
                    </button>
                    <button
                        onClick={() => handleNumberInput("5")}
                        disabled={isButtonDisabled("5")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("5") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        5
                    </button>
                    <button
                        onClick={() => handleNumberInput("6")}
                        disabled={isButtonDisabled("6")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("6") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        6
                    </button>
                    <button
                        onClick={() => handleHexInput("C")}
                        disabled={isButtonDisabled("C")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("C") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        C
                    </button>
                </div>

                {/* Fourth Row - 1, 2, 3, B */}
                <div className="grid grid-cols-4 gap-3 mb-3">
                    <button
                        onClick={() => handleNumberInput("1")}
                        disabled={isButtonDisabled("1")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("1") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        1
                    </button>
                    <button
                        onClick={() => handleNumberInput("2")}
                        disabled={isButtonDisabled("2")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("2") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        2
                    </button>
                    <button
                        onClick={() => handleNumberInput("3")}
                        disabled={isButtonDisabled("3")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("3") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        3
                    </button>
                    <button
                        onClick={() => handleHexInput("B")}
                        disabled={isButtonDisabled("B")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("B") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        B
                    </button>
                </div>

                {/* Fifth Row - 0, comma, A */}
                <div className="grid grid-cols-4 gap-3 mb-3">
                    <button
                        onClick={() => handleNumberInput("0")}
                        className="h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium text-gray-700 active:bg-gray-50"
                    >
                        0
                    </button>
                    <button
                        className="h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium text-gray-300"
                        disabled
                    >
                        ,
                    </button>
                    <div></div>
                    <button
                        onClick={() => handleHexInput("A")}
                        disabled={isButtonDisabled("A")}
                        className={`h-16 bg-white border border-gray-200 rounded-lg text-lg font-medium active:bg-gray-50 ${
                            isButtonDisabled("A") ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        A
                    </button>
                </div>
            </div>
        </div>
    );
}
