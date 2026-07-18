import { use } from "react";
import { getCurrentUser, logout } from "../../services/authServices"
import { useNavigate } from "react-router-dom";

export default function Header ({btnToggle}) {
    const user = getCurrentUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }

    return (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 sm:justify-between sm:content-center my-2 sm:mx-2 lg:mx-6">
            <h1 className="text-3xl md:text-5xl font-bold">
                Welcome back, {user.name}!
            </h1>

            <button 
                onClick={() => handleLogout()}
                className="max-w-xs px-5 py-3 bg-[#ad0000] text-white font-semibold text-md md:text-xl rounded-md hover:cursor-pointer"
            >
                {user && "Log Out"}
            </button>
        </div>
    )
}