
import { Link, useNavigate } from "@tanstack/react-router";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext.jsx";

const NavBar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();

        navigate({
            to: "/login",
        });
    };

    return (
        <nav className="bg-gray-800 text-white px-6 py-4 shadow-md">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link
                    to="/"
                    className="text-lg font-medium hover:text-blue-300 transition"
                >
                    Home
                </Link>

                <div className="flex items-center gap-6">
                    {user?.role === "admin" && (
                        <Link
                            to="/users"
                            className="text-lg font-medium hover:text-blue-300 transition"
                        >
                            Users
                        </Link>
                    )}

                    {!user ? (
                        <Link
                            to="/login"
                            className="text-lg font-medium hover:text-blue-300 transition"
                        >
                            Login
                        </Link>
                    ) : (
                        <>
                            <span className="text-sm text-gray-300">
                                {user?.email}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium transition"
                            >
                                Cerrar sesión
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default NavBar;