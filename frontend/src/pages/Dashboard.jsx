import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await axiosInstance.get("/dashboard");
                setData(res.data.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    const cards = [
        {
            title: "Total Students",
            value: data?.totalStudents,
            icon: "👨‍🎓",
            color: "from-blue-500 to-blue-600",
            bg: "bg-blue-50",
            text: "text-blue-600",
            path: "/students"
        },
        {
            title: "Total Teachers",
            value: data?.totalTeachers,
            icon: "👨‍🏫",
            color: "from-green-500 to-green-600",
            bg: "bg-green-50",
            text: "text-green-600",
            path: "/teachers"
        },
        {
            title: "Total Courses",
            value: data?.totalCourses,
            icon: "📚",
            color: "from-purple-500 to-purple-600",
            bg: "bg-purple-50",
            text: "text-purple-600",
            path: "/courses"
        },
        {
            title: "Total Attendance",
            value: data?.totalAttendance,
            icon: "✅",
            color: "from-orange-500 to-orange-600",
            bg: "bg-orange-50",
            text: "text-orange-600",
            path: "/attendance"
        },
    ];

    const quickActions = [
        {
            title: "Manage Students",
            desc: "Add, edit, delete students",
            icon: "👨‍🎓",
            color: "from-blue-500 to-blue-600",
            path: "/students"
        },
        {
            title: "Manage Teachers",
            desc: "Add, edit, delete teachers",
            icon: "👨‍🏫",
            color: "from-green-500 to-green-600",
            path: "/teachers"
        },
        {
            title: "Manage Courses",
            desc: "Add, edit, delete courses",
            icon: "📚",
            color: "from-purple-500 to-purple-600",
            path: "/courses"
        },
        {
            title: "Mark Attendance",
            desc: "Take today's attendance",
            icon: "✅",
            color: "from-orange-500 to-orange-600",
            path: "/attendance"
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="p-6 max-w-7xl mx-auto">

                {/* Welcome */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Welcome back, {user?.name}! 👋
                    </h2>
                    <p className="text-gray-500 mt-1">
                        Here's what's happening in your institution today.
                    </p>
                </div>

                {/* Stats Cards */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {[1,2,3,4].map((i) => (
                            <div key={i} className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
                                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                                <div className="h-8 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                onClick={() => navigate(card.path)}
                                className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-all duration-200 border border-gray-100"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`${card.bg} p-3 rounded-xl`}>
                                        <span className="text-2xl">{card.icon}</span>
                                    </div>
                                    <span className={`text-xs font-semibold ${card.text} ${card.bg} px-2 py-1 rounded-full`}>
                                        View All →
                                    </span>
                                </div>
                                <p className="text-gray-500 text-sm">{card.title}</p>
                                <p className="text-3xl font-bold text-gray-800 mt-1">{card.value}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Quick Actions */}
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {quickActions.map((action, index) => (
                            <button
                                key={index}
                                onClick={() => navigate(action.path)}
                                className={`bg-linear-to-br ${action.color} text-white p-5 rounded-2xl hover:opacity-90 transition-all duration-200 text-left shadow-sm`}
                            >
                                <span className="text-3xl">{action.icon}</span>
                                <p className="font-bold mt-3">{action.title}</p>
                                <p className="text-sm opacity-80 mt-1">{action.desc}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center text-gray-400 text-sm mt-8">
                    © 2026 Attendance Management System
                </div>
            </div>
        </div>
    );
};

export default Dashboard;