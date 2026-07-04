import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const MyAttendance = () => {
    const [attendances, setAttendances] = useState([]);
    const [filteredAttendances, setFilteredAttendances] = useState([]);
    const [percentage, setPercentage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedRange, setSelectedRange] = useState("all");
    const { user } = useAuth();

    useEffect(() => {
        fetchMyAttendance(); //eslint-disable-line
    }, []);//eslint-disable-line

    const fetchMyAttendance = async () => {
        try {
            const stuRes = await axiosInstance.get("/students");
            const myStudent = stuRes.data.students.find(
                (s) => s.email === user.email
            );
            if (myStudent) {
                const attRes = await axiosInstance.get(`/attendance/${myStudent._id}`);
                const perRes = await axiosInstance.get(`/attendance/percentage/${myStudent._id}`);
                setAttendances(attRes.data.attendance);
                setFilteredAttendances(attRes.data.attendance);
                setPercentage(perRes.data.data);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleRangeFilter = (range) => {
        setSelectedRange(range);
        const now = new Date();
        let startDate;

        if (range === "week") {
            startDate = new Date(now.setDate(now.getDate() - 7));
        } else if (range === "month") {
            startDate = new Date(now.setMonth(now.getMonth() - 1));
        } else if (range === "3months") {
            startDate = new Date(now.setMonth(now.getMonth() - 3));
        } else {
            setFilteredAttendances(attendances);
            calculatePercentage(attendances);
            return;
        }

        const filtered = attendances.filter(
            (att) => new Date(att.date) >= startDate
        );
        setFilteredAttendances(filtered);
        calculatePercentage(filtered);
    };

    const calculatePercentage = (data) => {
        const total = data.length;
        const present = data.filter((att) => att.status === "present").length;
        const percent = total === 0 ? 0 : ((present / total) * 100).toFixed(2);
        setPercentage({
            totalAttendance: total,
            presentAttendance: present,
            percentage: `${percent}%`
        });
    };

    const statusColor = (status) => {
        if (status === "present") return "bg-green-50 text-green-600";
        if (status === "absent") return "bg-red-50 text-red-600";
        return "bg-yellow-50 text-yellow-600";
    };

    const statusIcon = (status) => {
        if (status === "present") return "✅";
        if (status === "absent") return "❌";
        return "⏰";
    };

    const percentValue = parseFloat(percentage?.percentage);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">📋 My Attendance</h2>
                    <p className="text-gray-500 mt-1">Track your attendance and performance</p>
                </div>

                {/* Range Filter */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                    <p className="text-sm font-semibold text-gray-600 mb-3">📅 Filter by Period:</p>
                    <div className="flex gap-2 flex-wrap">
                        {[
                            { label: "All Time", value: "all" },
                            { label: "1 Week", value: "week" },
                            { label: "1 Month", value: "month" },
                            { label: "3 Months", value: "3months" },
                        ].map((range) => (
                            <button
                                key={range.value}
                                onClick={() => handleRangeFilter(range.value)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                    selectedRange === range.value
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                            >
                                {range.label}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                        <p className="text-gray-400">Loading your attendance...</p>
                    </div>
                ) : (
                    <>
                        {/* Stats Cards */}
                        {percentage && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">📚</div>
                                    <p className="text-gray-500 text-sm">Total Classes</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-1">{percentage.totalAttendance}</p>
                                </div>
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">✅</div>
                                    <p className="text-gray-500 text-sm">Present</p>
                                    <p className="text-3xl font-bold text-green-600 mt-1">{percentage.presentAttendance}</p>
                                </div>
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                                    <div className={`w-12 h-12 ${percentValue >= 75 ? "bg-green-100" : "bg-red-100"} rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}>
                                        {percentValue >= 75 ? "🎯" : "⚠️"}
                                    </div>
                                    <p className="text-gray-500 text-sm">Attendance %</p>
                                    <p className={`text-3xl font-bold mt-1 ${percentValue >= 75 ? "text-green-600" : "text-red-600"}`}>
                                        {percentage.percentage}
                                    </p>
                                    {percentValue < 75 && (
                                        <p className="text-red-500 text-xs mt-2 font-medium">
                                            ⚠️ Below 75% — Attendance Low!
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Progress Bar */}
                        {percentage && (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <p className="text-sm font-semibold text-gray-600">Attendance Progress</p>
                                    <p className={`text-sm font-bold ${percentValue >= 75 ? "text-green-600" : "text-red-600"}`}>
                                        {percentage.percentage}
                                    </p>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-3">
                                    <div
                                        className={`h-3 rounded-full transition-all duration-500 ${percentValue >= 75 ? "bg-green-500" : "bg-red-500"}`}
                                        style={{ width: `${Math.min(percentValue, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between mt-2">
                                    <p className="text-xs text-gray-400">0%</p>
                                    <p className="text-xs text-orange-500 font-medium">75% Required</p>
                                    <p className="text-xs text-gray-400">100%</p>
                                </div>
                            </div>
                        )}

                        {/* Table */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-4 border-b border-gray-100">
                                <p className="text-sm font-semibold text-gray-600">
                                    Attendance Records ({filteredAttendances?.length})
                                </p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="p-4 text-left text-sm font-semibold text-gray-600">#</th>
                                            <th className="p-4 text-left text-sm font-semibold text-gray-600">Course</th>
                                            <th className="p-4 text-left text-sm font-semibold text-gray-600">Date</th>
                                            <th className="p-4 text-left text-sm font-semibold text-gray-600">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredAttendances?.map((att, index) => (
                                            <tr key={att._id} className="border-t border-gray-50 hover:bg-gray-50 transition-all">
                                                <td className="p-4 text-gray-400 text-sm">{index + 1}</td>
                                                <td className="p-4 font-medium text-gray-800">{att.course?.name}</td>
                                                <td className="p-4 text-gray-500 text-sm">
                                                    📅 {new Date(att.date).toLocaleDateString()}
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-lg text-sm font-medium ${statusColor(att.status)}`}>
                                                        {statusIcon(att.status)} {att.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {filteredAttendances?.length === 0 && (
                                    <div className="p-12 text-center">
                                        <p className="text-4xl mb-3">📋</p>
                                        <p className="text-gray-500">No attendance records found!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MyAttendance;