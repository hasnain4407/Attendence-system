import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../api/axios";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await axiosInstance.post("/auth/logout");
        logout();
        navigate("/");
    };

    const isActive = (path) => location.pathname === path;

    const navBtn = (path, label, icon) => (
        <button
            onClick={() => { navigate(path); setMenuOpen(false); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive(path)
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
            }`}
        >
            {icon} {label}
        </button>
    );

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
            <div className="px-6 py-3 flex justify-between items-center">

                {/* Logo */}
                <div
                    onClick={() => navigate(user?.role === "admin" ? "/dashboard" : user?.role === "teacher" ? "/attendance" : "/my-attendance")}
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <span className="text-2xl">🎓</span>
                    <div>
                        <h1 className="text-lg font-bold text-blue-600 leading-none">Attendance</h1>
                        <p className="text-xs text-gray-400">Management System</p>
                    </div>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-1">
                    {user?.role === "admin" && (
                        <>
                            {navBtn("/dashboard", "Dashboard", "📊")}
                            {navBtn("/students", "Students", "👨‍🎓")}
                            {navBtn("/teachers", "Teachers", "👨‍🏫")}
                            {navBtn("/courses", "Courses", "📚")}
                            {navBtn("/attendance", "Attendance", "✅")}
                        </>
                    )}
                    {user?.role === "teacher" && (
                        <>
                            {navBtn("/courses", "Courses", "📚")}
                            {navBtn("/attendance", "Attendance", "✅")}
                            {navBtn("/my-students", "My Students", "👨‍🎓")}
                        </>
                    )}
                    {user?.role === "student" && (
                        <>
                            {navBtn("/my-attendance", "My Attendance", "📋")}
                            {navBtn("/courses", "Courses", "📚")}
                        </>
                    )}
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-3">

                    {/* Role Badge */}
                    <span className={`hidden md:block px-3 py-1 rounded-full text-xs font-bold text-white ${
                        user?.role === "admin" ? "bg-red-500" :
                        user?.role === "teacher" ? "bg-green-500" :
                        "bg-blue-500"
                    }`}>
                        {user?.role?.toUpperCase()}
                    </span>

                    {/* Profile */}
                    <button
                        onClick={() => navigate("/profile")}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all"
                    >
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="hidden md:block text-sm font-medium text-gray-700">{user?.name}</span>
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition-all"
                    >
                        Logout
                    </button>

                    {/* Mobile Menu */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-gray-600 hover:text-gray-800"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-2">
                    {user?.role === "admin" && (
                        <>
                            {navBtn("/dashboard", "Dashboard", "📊")}
                            {navBtn("/students", "Students", "👨‍🎓")}
                            {navBtn("/teachers", "Teachers", "👨‍🏫")}
                            {navBtn("/courses", "Courses", "📚")}
                            {navBtn("/attendance", "Attendance", "✅")}
                        </>
                    )}
                    {user?.role === "teacher" && (
                        <>
                            {navBtn("/courses", "Courses", "📚")}
                            {navBtn("/attendance", "Attendance", "✅")}
                            {navBtn("/my-students", "My Students", "👨‍🎓")}
                        </>
                    )}
                    {user?.role === "student" && (
                        <>
                            {navBtn("/my-attendance", "My Attendance", "📋")}
                            {navBtn("/courses", "Courses", "📚")}
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;