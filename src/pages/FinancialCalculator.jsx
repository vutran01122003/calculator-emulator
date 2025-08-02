import { useState } from "react";

export default function FinancialApp() {
    const [activeTab, setActiveTab] = useState("currency");
    const [amount, setAmount] = useState("");
    const [interestRate, setInterestRate] = useState("");
    const [investmentType, setInvestmentType] = useState("one-time");
    const [loanTermYears, setLoanTermYears] = useState(12);
    const [investmentTermYears, setInvestmentTermYears] = useState(3);
    const [convertedAmount, setConvertedAmount] = useState(null);
    const [fromCurrency, setFromCurrency] = useState("VND");
    const [toCurrency, setToCurrency] = useState("USD");

    // Exchange rates (as of August 2, 2025 from Webull)
    const exchangeRates = {
        VND: {
            USD: 3.8e-5,
            EUR: 3.3e-5
        },
        USD: {
            VND: 1 / 3.8e-5,
            EUR: 3.3e-5 / 3.8e-5
        },
        EUR: {
            VND: 1 / 3.3e-5,
            USD: 3.8e-5 / 3.3e-5
        }
    };

    // Handle number input
    const handleNumberInput = (num) => {
        if (num === "x") {
            setAmount(amount.slice(0, -1));
        } else {
            setAmount(amount + num);
        }
    };

    // Calculate currency conversion
    const calculateConversion = () => {
        if (!amount || isNaN(amount)) return;
        const rate = exchangeRates[fromCurrency][toCurrency];
        setConvertedAmount(parseFloat(amount) * rate);
    };

    // Calculate investment
    const calculateInvestment = () => {
        if (!amount || !interestRate || isNaN(amount) || isNaN(interestRate)) return;

        const principal = parseFloat(amount);
        const rate = parseFloat(interestRate) / 100;
        const years = investmentTermYears;

        if (investmentType === "one-time") {
            return principal * Math.pow(1 + rate, years);
        } else {
            // For periodic investment (assuming annual contributions)
            let futureValue = 0;
            for (let i = 0; i < years; i++) {
                futureValue = (futureValue + principal) * (1 + rate);
            }
            return futureValue;
        }
    };

    // Calculate loan payment
    const calculateLoanPayment = () => {
        if (!amount || !interestRate || isNaN(amount) || isNaN(interestRate)) return;

        const principal = parseFloat(amount);
        const monthlyRate = parseFloat(interestRate) / 100 / 12;
        const months = loanTermYears * 12;

        if (monthlyRate === 0) {
            return principal / months;
        }

        return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    };

    return (
        <div>
            <div>
                {/* Header Tabs */}
                <div className="flex border-b border-gray-100 mt-2">
                    <button
                        className={`flex-1 py-3 px-4 font-medium ${
                            activeTab === "currency" ? "bg-orange-500 text-white" : "bg-gray-50 hover:bg-gray-100"
                        }`}
                        onClick={() => setActiveTab("currency")}
                    >
                        Ngoại tệ
                    </button>
                    <button
                        className={`flex-1 py-3 px-4 font-medium ${
                            activeTab === "investment" ? "bg-orange-500 text-white" : "bg-gray-50 hover:bg-gray-100"
                        }`}
                        onClick={() => setActiveTab("investment")}
                    >
                        Đầu tư
                    </button>
                    <button
                        className={`flex-1 py-3 px-4 font-medium ${
                            activeTab === "loan" ? "bg-orange-500 text-white" : "bg-gray-50 hover:bg-gray-100"
                        }`}
                        onClick={() => setActiveTab("loan")}
                    >
                        Khoản vay
                    </button>
                </div>

                {/* Currency Exchange Tab */}
                {activeTab === "currency" && (
                    <div className="p-4">
                        <div className="mb-6">
                            <div className="flex items-center mb-4 justify-between">
                                <select
                                    className="border border-gray-300 rounded p-2 mr-2"
                                    value={fromCurrency}
                                    onChange={(e) => setFromCurrency(e.target.value)}
                                >
                                    <option value="VND">Đồng (VND)</option>
                                    <option value="USD">Đô la (USD)</option>
                                    <option value="EUR">Euro (EUR)</option>
                                </select>
                                <span className="text-gray-600">→</span>
                                <select
                                    className="border border-gray-300 rounded p-2 ml-2"
                                    value={toCurrency}
                                    onChange={(e) => setToCurrency(e.target.value)}
                                >
                                    <option value="USD">Đô la (USD)</option>
                                    <option value="VND">Đồng (VND)</option>
                                    <option value="EUR">Euro (EUR)</option>
                                </select>
                            </div>

                            <div className="border border-gray-300 rounded p-2 mb-4">
                                <div className="text-sm text-gray-500">Tỷ giá</div>
                                <div className="text-lg font-semibold">
                                    1 {fromCurrency} = {exchangeRates[fromCurrency][toCurrency]} {toCurrency}
                                </div>
                            </div>

                            <div className="mb-2">
                                <div className="border border-gray-300 rounded p-3 text-xl font-semibold">
                                    <span>
                                        {amount || "0"} {fromCurrency}
                                    </span>

                                    {convertedAmount !== null && amount != 0 && (
                                        <span className="ml-2">
                                            <span className="text-gray-600">→</span>
                                            <span className="text-xl font-semibold ml-2">
                                                {convertedAmount.toFixed(6)} {toCurrency}
                                            </span>
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="text-xs text-gray-500 mb-4">
                                Tỷ giá được cung cấp bởi Webull (2 tháng 8, 2025)
                            </div>
                        </div>

                        {/* Number pad */}
                        <div className="grid grid-cols-3 gap-2">
                            {[7, 8, 9, 4, 5, 6, 1, 2, 3, 0, "x"].map((num) => (
                                <button
                                    key={num}
                                    className="py-3 bg-gray-100 rounded-lg font-medium text-lg hover:bg-gray-200 border border-gray-300"
                                    onClick={() => handleNumberInput(num)}
                                >
                                    {num}
                                </button>
                            ))}
                            <button
                                className="py-3 bg-orange-500 text-white rounded-lg font-medium text-lg hover:bg-orange-600"
                                onClick={calculateConversion}
                            >
                                Tính
                            </button>
                        </div>
                    </div>
                )}

                {/* Investment Tab */}
                {activeTab === "investment" && (
                    <div className="p-4 mt-4">
                        <div className="flex mb-4">
                            <button
                                className={`flex-1 py-2 mr-2 rounded border ${
                                    investmentType === "one-time"
                                        ? "bg-orange-500 text-white border-orange-500"
                                        : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                                }`}
                                onClick={() => setInvestmentType("one-time")}
                            >
                                Một lần
                            </button>
                            <button
                                className={`flex-1 py-2 ml-2 rounded border ${
                                    investmentType === "periodic"
                                        ? "bg-orange-500 text-white border-orange-500"
                                        : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                                }`}
                                onClick={() => setInvestmentType("periodic")}
                            >
                                Định kỳ
                            </button>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Tổng mức đầu tư</label>
                            <input
                                type="number"
                                className="w-full border border-gray-300 rounded p-2"
                                placeholder="Nhập số tiền"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Lãi suất (phần trăm)</label>
                            <input
                                type="number"
                                className="w-full border border-gray-300 rounded p-2"
                                placeholder="Nhập lãi suất hàng năm"
                                value={interestRate}
                                onChange={(e) => setInterestRate(e.target.value)}
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-1">Thời gian</label>
                            <div className="flex items-center">
                                <input
                                    type="number"
                                    className="w-16 border border-gray-300 rounded p-2"
                                    value={investmentTermYears}
                                    onChange={(e) => setInvestmentTermYears(parseInt(e.target.value) || 0)}
                                />
                                <span className="ml-2">năm và 0 tháng</span>
                            </div>
                        </div>

                        <button
                            className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600"
                            onClick={() => {
                                const result = calculateInvestment();
                                if (result) {
                                    setConvertedAmount(result);
                                }
                            }}
                        >
                            Tính
                        </button>

                        {convertedAmount !== null && (
                            <div className="mt-4 p-3 bg-gray-50 rounded border border-gray-300">
                                <div className="text-sm text-gray-500">Giá trị tương lai</div>
                                <div className="text-xl font-semibold">
                                    {convertedAmount.toFixed(2)} {fromCurrency}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Loan Tab */}
                {activeTab === "loan" && (
                    <div className="p-4 mt-4">
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Tiền gốc</label>
                            <input
                                type="number"
                                className="w-full border border-gray-300 rounded p-2"
                                placeholder="Nhập số tiền"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Lãi suất (phần trăm)</label>
                            <input
                                type="number"
                                className="w-full border border-gray-300 rounded p-2"
                                placeholder="Nhập lãi suất hàng năm"
                                value={interestRate}
                                onChange={(e) => setInterestRate(e.target.value)}
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-1">Thời hạn cho vay</label>
                            <div className="flex items-center">
                                <input
                                    type="number"
                                    className="w-16 border border-gray-300 rounded p-2"
                                    value={loanTermYears}
                                    onChange={(e) => setLoanTermYears(parseInt(e.target.value) || 0)}
                                />
                                <span className="ml-2">năm và 0 tháng</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-300 pt-4">
                            <button
                                className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600"
                                onClick={() => {
                                    const result = calculateLoanPayment();
                                    if (result) {
                                        setConvertedAmount(result);
                                    }
                                }}
                            >
                                Tính
                            </button>
                        </div>

                        {convertedAmount !== null && (
                            <div className="mt-4 p-3 bg-gray-50 rounded border border-gray-300">
                                <div className="text-sm text-gray-500">Thanh toán hàng tháng</div>
                                <div className="text-xl font-semibold">
                                    {convertedAmount.toFixed(2)} {fromCurrency}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
