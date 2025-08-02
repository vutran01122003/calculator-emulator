import { FaWeight, FaThermometerHalf, FaClock, FaHome, FaBars } from "react-icons/fa";
import { MdOutlineCake, MdGridView, MdOutlineCalendarToday, MdOutlineAttachMoney, MdSpeed } from "react-icons/md";
import { LiaWeightSolid } from "react-icons/lia";

import { IoBarChartOutline, IoTimeOutline } from "react-icons/io5";

import { TbArrowsDiagonal2, TbHealthRecognition, TbRulerMeasure } from "react-icons/tb";
import { BiData } from "react-icons/bi";
import { PiCubeFocusLight } from "react-icons/pi";
import { Link } from "react-router-dom";

const tools = [
    { icon: <TbArrowsDiagonal2 size={24} />, label: "Diện tích", link: "/area-converter" },
    { icon: <TbHealthRecognition size={24} />, label: "BMI", link: "/bmi-calculator" },
    { icon: <BiData size={24} />, label: "Dữ liệu", link: "/data-converter" },
    { icon: <MdOutlineAttachMoney size={24} />, label: "Giảm giá", link: "/discount-calculator" },
    { icon: <TbRulerMeasure size={24} />, label: "Độ dài", link: "/length-converter" },
    { icon: <LiaWeightSolid size={24} />, label: "Trọng lượng", link: "/weight-converter" },
    { icon: <IoBarChartOutline size={24} />, label: "Hệ thống số", link: "/number-system-converter" },
    { icon: <FaThermometerHalf size={24} />, label: "Nhiệt độ", link: "/temperature-converter" },
    { icon: <IoTimeOutline size={24} />, label: "Thời gian", link: "/time-converter" },
    { icon: <PiCubeFocusLight size={24} />, label: "Thể tích", link: "/volume-converter" }
];

function ExtendedCalculator() {
    return (
        <div className="bg-white flex flex-col items-center justify-start space-y-6">
            <div className="grid grid-cols-3 gap-6 max-w-sm w-full text-center text-sm text-gray-700 mt-6">
                {tools.map((tool, index) => (
                    <Link to={tool.link} key={index}>
                        <div className="flex flex-col items-center space-y-1 py-3 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
                            <span>{tool.icon}</span>
                            <span>{tool.label}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default ExtendedCalculator;
