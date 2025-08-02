import React, { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";

export default function DiscountCalculator() {
    const [originalPrice, setOriginalPrice] = useState("0");
    const [discountPercent, setDiscountPercent] = useState("0");
    const [finalPrice, setFinalPrice] = useState("0");
    const [savings, setSavings] = useState("0");

    const [currentInput, setCurrentInput] = useState("originalPrice");
    const [display, setDisplay] = useState("100");
    const [hasDecimal, setHasDecimal] = useState(false);

    // Calculate values based on current input
    useEffect(() => {
        const original = parseFloat(originalPrice) || 0;
        const discount = parseFloat(discountPercent) || 0;
        const final = parseFloat(finalPrice) || 0;

        if (currentInput === "originalPrice" && original > 0) {
            const discountAmount = (original * discount) / 100;
            const newFinalPrice = original - discountAmount;
            setFinalPrice(newFinalPrice.toFixed(2));
            setSavings(discountAmount.toFixed(2));
        } else if (currentInput === "discountPercent" && original > 0) {
            const discountAmount = (original * discount) / 100;
            const newFinalPrice = original - discountAmount;
            setFinalPrice(newFinalPrice.toFixed(2));
            setSavings(discountAmount.toFixed(2));
        } else if (currentInput === "finalPrice" && original > 0) {
            const discountAmount = original - final;
            const newDiscountPercent = (discountAmount / original) * 100;
            setDiscountPercent(newDiscountPercent.toFixed(2));
            setSavings(discountAmount.toFixed(2));
        }
    }, [originalPrice, discountPercent, finalPrice, currentInput]);

    const handleNumberInput = (num) => {
        const newValue = display === "0" ? num : display + num;
        setDisplay(newValue);

        if (currentInput === "originalPrice") {
            setOriginalPrice(newValue);
        } else if (currentInput === "discountPercent") {
            setDiscountPercent(newValue);
        } else if (currentInput === "finalPrice") {
            setFinalPrice(newValue);
        }
    };

    const handleDecimal = () => {
        if (!hasDecimal) {
            const newValue = display + ".";
            setDisplay(newValue);
            setHasDecimal(true);

            if (currentInput === "originalPrice") {
                setOriginalPrice(newValue);
            } else if (currentInput === "discountPercent") {
                setDiscountPercent(newValue);
            } else if (currentInput === "finalPrice") {
                setFinalPrice(newValue);
            }
        }
    };

    const handleClear = () => {
        setDisplay("0");
        setOriginalPrice("0");
        setDiscountPercent("0");
        setFinalPrice("0");
        setSavings("0");
        setHasDecimal(false);
    };

    const handleDelete = () => {
        if (display.length === 1 || display === "0") {
            setDisplay("0");
            if (currentInput === "originalPrice") {
                setOriginalPrice("0");
            } else if (currentInput === "discountPercent") {
                setDiscountPercent("0");
            } else if (currentInput === "finalPrice") {
                setFinalPrice("0");
            }
            setHasDecimal(false);
        } else {
            const newDisplay = display.slice(0, -1);
            setDisplay(newDisplay);

            // Check if decimal point was removed
            if (!newDisplay.includes(".")) {
                setHasDecimal(false);
            }

            if (currentInput === "originalPrice") {
                setOriginalPrice(newDisplay);
            } else if (currentInput === "discountPercent") {
                setDiscountPercent(newDisplay);
            } else if (currentInput === "finalPrice") {
                setFinalPrice(newDisplay);
            }
        }
    };

    const handleFieldSelect = (field) => {
        setCurrentInput(field);
        if (field === "originalPrice") {
            setDisplay(originalPrice);
        } else if (field === "discountPercent") {
            setDisplay(discountPercent);
        } else if (field === "finalPrice") {
            setDisplay(finalPrice);
        }
        setHasDecimal(display.includes("."));
    };

    return (
        <div>
            {/* Header */}
            <h2 className="text-md font-semibold text-center mb-1">Giảm giá</h2>

            {/* Price Display */}
            <div className="px-4 space-y-1">
                {/* Original Price */}
                <div
                    className={`flex items-center justify-between cursor-pointer p-2 rounded-lg ${
                        currentInput === "originalPrice" ? "bg-orange-50" : ""
                    }`}
                    onClick={() => handleFieldSelect("originalPrice")}
                >
                    <span className="text-lg font-medium text-gray-900">Giá gốc</span>
                    <div className="text-right">
                        <div
                            className={`text-2xl font-light ${
                                currentInput === "originalPrice" ? "text-orange-500" : "text-gray-900"
                            }`}
                        >
                            {originalPrice}
                        </div>
                    </div>
                </div>

                {/* Discount Percentage */}
                <div
                    className={`flex items-center justify-between cursor-pointer p-2 rounded-lg ${
                        currentInput === "discountPercent" ? "bg-orange-50" : ""
                    }`}
                    onClick={() => handleFieldSelect("discountPercent")}
                >
                    <span className="text-lg font-medium text-gray-900">Giảm giá (giảm %)</span>
                    <div className="text-right">
                        <div
                            className={`text-2xl font-light ${
                                currentInput === "discountPercent" ? "text-orange-500" : "text-gray-900"
                            }`}
                        >
                            {discountPercent}
                        </div>
                    </div>
                </div>

                {/* Final Price */}
                <div
                    className={`flex items-center justify-between cursor-pointer p-2 rounded-lg ${
                        currentInput === "finalPrice" ? "bg-orange-50" : ""
                    }`}
                    onClick={() => handleFieldSelect("finalPrice")}
                >
                    <span className="text-lg font-medium text-gray-900">Giá cuối cùng</span>
                    <div className="text-right">
                        <div
                            className={`text-2xl font-light ${
                                currentInput === "finalPrice" ? "text-orange-500" : "text-gray-900"
                            }`}
                        >
                            {finalPrice}
                        </div>
                    </div>
                </div>

                {/* Savings */}
                <div className="text-center pt-4">
                    <div className="text-gray-400 text-base">Bạn tiết kiệm {savings}</div>
                </div>
            </div>

            {/* Calculator Keypad */}
            <div className="px-4 mt-8">
                {/* First Row - 7, 8, 9, AC */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("7")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        7
                    </button>
                    <button
                        onClick={() => handleNumberInput("8")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        8
                    </button>
                    <button
                        onClick={() => handleNumberInput("9")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        9
                    </button>
                    <button
                        onClick={handleClear}
                        className="h-16 bg-gray-50 text-orange-500 text-lg font-medium rounded-lg active:bg-gray-100"
                    >
                        AC
                    </button>
                </div>

                {/* Second Row - 4, 5, 6 */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("4")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        4
                    </button>
                    <button
                        onClick={() => handleNumberInput("5")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        5
                    </button>
                    <button
                        onClick={() => handleNumberInput("6")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        6
                    </button>
                    <button
                        onClick={handleDelete}
                        className="h-16 bg-gray-50 text-orange-500 text-lg font-medium rounded-lg active:bg-gray-100 "
                    >
                        DEL
                    </button>
                </div>

                {/* Third Row - 1, 2, 3, Delete */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("1")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        1
                    </button>
                    <button
                        onClick={() => handleNumberInput("2")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        2
                    </button>
                    <button
                        onClick={() => handleNumberInput("3")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        3
                    </button>
                </div>

                {/* Fourth Row - 0, decimal */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <button
                        onClick={() => handleNumberInput("0")}
                        className="h-16 bg-gray-50 text-gray-700 text-2xl font-light rounded-lg active:bg-gray-100"
                    >
                        0
                    </button>
                    <button
                        onClick={handleDecimal}
                        disabled={hasDecimal}
                        className={`h-16 bg-gray-50 text-2xl font-light rounded-lg active:bg-gray-100 ${
                            hasDecimal ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                        ,
                    </button>
                    <div className="h-16"></div>
                    <div className="h-16"></div>
                </div>
            </div>
        </div>
    );
}
