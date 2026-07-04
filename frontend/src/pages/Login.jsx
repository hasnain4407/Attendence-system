import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await axiosInstance.post("/auth/login", {
                email,
                password
            });

            login(res.data.user);

            if (res.data.user.role === "admin") {
                navigate("/dashboard");
            } else if (res.data.user.role === "teacher") {
                navigate("/attendance");
            } else {
                navigate("/my-attendance");
            }

        } catch {
            setError("Invalid email or password!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="text-6xl mb-4">🎓</div>
                    <h1 className="text-3xl font-bold text-white">Attendance System</h1>
                    <p className="text-blue-200 mt-2">Sign in to your account</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">

                    {/* Error */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg mb-6 text-sm flex items-center gap-2">
                            ❌ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-400">📧</span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-400">🔒</span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? "🙈" : "👁️"}
                                </button>
                            </div>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50"
                        >
                            {loading ? "Signing in..." : "Sign In →"}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                        <p className="text-gray-400 text-xs">
                            © 2026 Attendance System. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Roles hint */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                        { role: "Admin", icon: "👨‍💼", color: "bg-red-500" },
                        { role: "Teacher", icon: "👨‍🏫", color: "bg-green-500" },
                        { role: "Student", icon: "👨‍🎓", color: "bg-blue-500" },
                    ].map((item) => (
                        <div key={item.role} className={`${item.color} bg-opacity-20 backdrop-blur rounded-lg p-3 text-center`}>
                            <p className="text-2xl">{item.icon}</p>
                            <p className="text-white text-xs font-semibold mt-1">{item.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Login;