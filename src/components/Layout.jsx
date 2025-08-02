import { MdFormatListBulleted } from "react-icons/md";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import { GoArrowSwitch } from "react-icons/go";

import { Link, Outlet } from "react-router-dom";

function Layout() {
    return (
        <div
            className="min-h-screen flex items-center justify-center"
            style={{
                backgroundImage: "linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)"
            }}
        >
            <div className="w-[360px] h-[620px] bg-white border border-gray-200 shadow-lg rounded-2xl p-4">
                <div className="flex-row gap-2 items-center">
                    <button className="cursor-pointer">
                        <Link to="/">
                            <MdFormatListBulleted color="#F0701A" size={20} />
                        </Link>
                    </button>

                    <button className="cursor-pointer ml-2">
                        <Link to="/extended-calculator">
                            <GoArrowSwitch color="#F0701A" size={20} />
                        </Link>
                    </button>

                    <button className="cursor-pointer ml-2">
                        <Link to="/financial-calculator">
                            <RiMoneyDollarBoxLine color="#F0701A" size={20} />
                        </Link>
                    </button>
                </div>
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;
