import { useState } from "react";
import { buttons } from "../shared";
import { mapToJsCode } from "../utils";

function MainCalculator() {
    const [expression, setExpression] = useState([]);
    const [expressionScreen, setExpressionScreen] = useState([]);
    const [result, setResult] = useState("");

    const handleClick = (val) => {
        if (val === "AC") {
            setExpression([]);
            setExpressionScreen([]);
            setResult("");
            return;
        }

        if (val === "DEL") {
            const newExpression = [...expression];
            const newExpressionScreen = [...expressionScreen];

            newExpression.pop();
            newExpressionScreen.pop();

            setExpression(newExpression);
            setExpressionScreen(newExpressionScreen);

            return;
        }

        if (val === "=") {
            calculate();
            return;
        }

        const { input, screenInput } = mapToJsCode(val);

        setExpression([...expression, input]);
        setExpressionScreen([...expressionScreen, screenInput]);
    };

    const calculate = () => {
        try {
            const evaluated = eval(expression.join(""));
            setResult(evaluated);
        } catch {
            setResult("Error");
        }
    };

    return (
        <div className="main-calculator">
            <div className="text-right mb-4 p-2 pt-1 rounded">
                <div className="text-sm text-gray-500 break-all">{expressionScreen.join("") || "0"}</div>
                <div className="text-3xl font-light text-black break-all">{result || "0"}</div>
            </div>

            <div className="grid grid-cols-4 gap-2">
                {buttons.flat().map((btn, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleClick(btn)}
                        className={`py-4 rounded-xl text-lg transition-all ${
                            btn === "="
                                ? "bg-orange-500 text-white hover:bg-orange-600"
                                : btn === "AC" || btn === "DEL"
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

export default MainCalculator;
