export const mapToJsCode = (val) => {
    let input = val;
    let screenInput = val;

    switch (val) {
        case "×":
            input = "*";
            break;
        case "÷":
            input = "/";
            break;
        case "−":
            input = "-";
            break;
        case "xʸ":
            input = "**";
            screenInput = "^";
            break;
        case "√x":
            input = "Math.sqrt(";
            screenInput = "√(";
            break;
        case "lg":
            input = "Math.log10(";
            screenInput = "lg(";
            break;
        case "sin":
            input = "Math.sin(";
            screenInput = "sin(";
            break;
        case "cos":
            input = "Math.cos(";
            screenInput = "cos(";
            break;
        case "tan":
            input = "Math.tan(";
            screenInput = "tan(";
            break;
        case "e":
            input = "Math.E";
            screenInput = "e";
            break;
        default:
            break;
    }

    return {
        input,
        screenInput
    };
};
