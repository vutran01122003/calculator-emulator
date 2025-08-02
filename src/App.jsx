import { Route, Routes } from "react-router-dom";
import MainCalculator from "./pages/MainCalculator";
import ExtendedCalculator from "./pages/ExtendedCalculator";
import Layout from "./components/Layout";
import AgeCalculator from "./pages/AgeCalculator";
import { AreaConverter } from "./pages/AreaConverter";
import { BMICalculator } from "./pages/BMICalculator";
import { DataConverter } from "./pages/DataConverter";
import VolumeConverter from "./pages/VolumeConverter";
import TimeConverter from "./pages/TimeConverter";
import { WeightConverter } from "./pages/WeightConverter";
import NumberSystemConverter from "./pages/NumberSystemConverter";
import TemperatureConverter from "./pages/TemperatureConverter";
import DiscountCalculator from "./pages/DiscountCalculator";
import LengthConverter from "./pages/LengthConverter";
import FinancialCalculator from "./pages/FinancialCalculator";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<MainCalculator />} />
                <Route path="/extended-calculator" element={<ExtendedCalculator />} />
                <Route path="/age-calculator" element={<AgeCalculator />} />
                <Route path="/area-converter" element={<AreaConverter />} />
                <Route path="/bmi-calculator" element={<BMICalculator />} />
                <Route path="/data-converter" element={<DataConverter />} />
                <Route path="/volume-converter" element={<VolumeConverter />} />
                <Route path="/time-converter" element={<TimeConverter />} />
                <Route path="/weight-converter" element={<WeightConverter />} />
                <Route path="/number-system-converter" element={<NumberSystemConverter />} />
                <Route path="/temperature-converter" element={<TemperatureConverter />} />
                <Route path="/discount-calculator" element={<DiscountCalculator />} />
                <Route path="/length-converter" element={<LengthConverter />} />
                <Route path="/financial-calculator" element={<FinancialCalculator />} />
            </Route>
        </Routes>
    );
};

export default App;
