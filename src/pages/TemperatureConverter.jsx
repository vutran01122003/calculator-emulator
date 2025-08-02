import React, { useState } from "react";

export default function TemperatureConverter() {
    const [currentMode, setCurrentMode] = useState("C");
    const [celsiusValue, setCelsiusValue] = useState("");
    const [fahrenheitValue, setFahrenheitValue] = useState("");
    const [display, setDisplay] = useState("0");
    const [hasDecimal, setHasDecimal] = useState(false);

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

    // Convert between temperature units
    const convertFromCelsius = (celsius) => {
        if (!celsius || celsius === "0" || celsius === "") {
            setFahrenheitValue("");
            return;
        }
        const c = parseFloat(celsius);
        if (!isNaN(c)) {
            const f = (c * 9) / 5 + 32;
            setFahrenheitValue(f.toFixed(1));
        }
    };

    const convertFromFahrenheit = (fahrenheit) => {
        if (!fahrenheit || fahrenheit === "0" || fahrenheit === "") {
            setCelsiusValue("");
            return;
        }
        const f = parseFloat(fahrenheit);
        if (!isNaN(f)) {
            const c = ((f - 32) * 5) / 9;
            setCelsiusValue(c.toFixed(1));
        }
    };

    const handleModeChange = (newMode) => {
        setCurrentMode(newMode);
        setDisplay("0");
        setCelsiusValue("");
        setFahrenheitValue("");
        setHasDecimal(false);
    };

    const handleNumberInput = (num) => {
        const newValue = display === "0" ? num : display + num;
        setDisplay(newValue);

        if (currentMode === "C") {
            setCelsiusValue(newValue);
            convertFromCelsius(newValue);
        } else if (currentMode === "F") {
            setFahrenheitValue(newValue);
            convertFromFahrenheit(newValue);
        }
    };

    const handleDecimal = () => {
        if (!hasDecimal) {
            const newValue = display + ".";
            setDisplay(newValue);
            setHasDecimal(true);

            if (currentMode === "C") {
                setCelsiusValue(newValue);
            } else if (currentMode === "F") {
                setFahrenheitValue(newValue);
            }
        }
    };

    const handleClear = () => {
        setDisplay("0");
        setCelsiusValue("");
        setFahrenheitValue("");
        setHasDecimal(false);
    };

    const handleDelete = () => {
        if (display.length === 1 || display === "0") {
            setDisplay("0");
            setCelsiusValue("");
            setFahrenheitValue("");
            setHasDecimal(false);
        } else {
            const newDisplay = display.slice(0, -1);
            setDisplay(newDisplay);

            // Check if decimal point was removed
            if (!newDisplay.includes(".")) {
                setHasDecimal(false);
            }

            if (currentMode === "C") {
                setCelsiusValue(newDisplay);
                convertFromCelsius(newDisplay);
            } else if (currentMode === "F") {
                setFahrenheitValue(newDisplay);
                convertFromFahrenheit(newDisplay);
            }
        }
    };

    const handleAddSubtract = (operation) => {
        let currentValue = parseFloat(display) || 0;
        let newValue;

        if (operation === "+") {
            newValue = currentValue + 1;
        } else {
            newValue = currentValue - 1;
        }

        const newDisplay = newValue.toString();
        setDisplay(newDisplay);

        if (currentMode === "C") {
            setCelsiusValue(newDisplay);
            convertFromCelsius(newDisplay);
        } else if (currentMode === "F") {
            setFahrenheitValue(newDisplay);
            convertFromFahrenheit(newDisplay);
        }
    };

    return (
        <div>
            <style dangerouslySetInnerHTML={{ __html: webkitScrollbarStyle }} />

            {/* Header */}
            <h2 className="text-md font-semibold text-center mb-1">Nhiệt độ</h2>

            {/* Temperature Display */}
            <div className="px-4 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={() => handleModeChange("C")}
                            className={`text-lg font-medium ${
                                currentMode === "C" ? "text-gray-900" : "text-gray-400"
                            } mr-2`}
                        >
                            °C
                        </button>
                    </div>
                    <div className="flex-1 ml-4 overflow-x-auto custom-scrollbar" style={scrollbarStyle}>
                        <div className="text-right">
                            <div
                                className={`text-3xl font-light ${
                                    currentMode === "C" ? "text-orange-500" : "text-gray-900"
                                } whitespace-nowrap`}
                            >
                                {celsiusValue || (currentMode === "C" ? display : "")}
                            </div>
                            <div className="text-sm text-gray-400 mt-1">Độ C</div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={() => handleModeChange("F")}
                            className={`text-lg font-medium ${
                                currentMode === "F" ? "text-gray-900" : "text-gray-400"
                            } mr-2`}
                        >
                            °F
                        </button>
                    </div>
                    <div className="flex-1 ml-4 overflow-x-auto custom-scrollbar" style={scrollbarStyle}>
                        <div className="text-right">
                            <div
                                className={`text-3xl font-light ${
                                    currentMode === "F" ? "text-orange-500" : "text-gray-900"
                                } whitespace-nowrap`}
                            >
                                {fahrenheitValue || (currentMode === "F" ? display : "")}
                            </div>
                            <div className="text-sm text-gray-400 mt-1">Độ F</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Calculator Keypad */}
            <div className="px-4 mt-8">
                {/* First Row - 7, 8, 9, AC */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("7")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        7
                    </button>
                    <button
                        onClick={() => handleNumberInput("8")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        8
                    </button>
                    <button
                        onClick={() => handleNumberInput("9")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        9
                    </button>
                    <button
                        onClick={handleClear}
                        className="h-16 bg-white text-orange-500 text-lg font-medium active:bg-gray-50"
                    >
                        AC
                    </button>
                </div>

                {/* Second Row - 4, 5, 6, Delete */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("4")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        4
                    </button>
                    <button
                        onClick={() => handleNumberInput("5")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        5
                    </button>
                    <button
                        onClick={() => handleNumberInput("6")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        6
                    </button>
                    <button
                        onClick={handleDelete}
                        className="h-16 bg-white text-orange-500 text-lg font-medium active:bg-gray-50"
                    >
                        DEL
                    </button>
                </div>

                {/* Third Row - 1, 2, 3, +/- */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("1")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        1
                    </button>
                    <button
                        onClick={() => handleNumberInput("2")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        2
                    </button>
                    <button
                        onClick={() => handleNumberInput("3")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        3
                    </button>
                    <div className="h-16 flex flex-col">
                        <button
                            onClick={() => handleAddSubtract("+")}
                            className="flex-1 bg-white text-orange-500 text-lg font-medium active:bg-gray-50 border-b border-gray-200"
                        >
                            +
                        </button>
                        <button
                            onClick={() => handleAddSubtract("-")}
                            className="flex-1 bg-white text-orange-500 text-lg font-medium active:bg-gray-50"
                        >
                            −
                        </button>
                    </div>
                </div>

                {/* Fourth Row - 0, decimal */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("0")}
                        className="h-16 bg-white text-gray-700 text-2xl font-light active:bg-gray-50"
                    >
                        0
                    </button>
                    <button
                        onClick={handleDecimal}
                        disabled={hasDecimal}
                        className={`h-16 bg-white text-2xl font-light active:bg-gray-50 ${
                            hasDecimal ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        ,
                    </button>
                    <div></div>
                    <div></div>
                </div>
            </div>
        </div>
    );
}
