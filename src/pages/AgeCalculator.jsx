import { useState } from "react";

export default function AgeCalculator() {
    const [birthDate, setBirthDate] = useState("");
    const [age, setAge] = useState(null);

    const calculateAge = () => {
        if (!birthDate) return;
        const today = new Date();
        const dob = new Date(birthDate);
        let years = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            years--;
        }
        setAge(years);
    };

    return (
        <div className="p-4 max-w-sm mx-auto space-y-4">
            <h2 className="text-md font-semibold text-center mb-1">Tuổi của bạn</h2>
            <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
                type="text"
                value={age ? `Tuổi của bạn là ${age}` : ""}
                placeholder="Kết quả"
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
                onClick={calculateAge}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded"
            >
                Tính tuổi
            </button>
        </div>
    );
}
