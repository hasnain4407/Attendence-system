import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
    const { user, setUser } = useAuth();
    const [form, setForm] = useState({
        name: user?.name || "",
        email: user?.email || ""
    });
    const [extraInfo, setExtraInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        fetchExtraInfo();//eslint-disable-line
    }, []);//eslint-disable-line

    const fetchExtraInfo = async () => {
        try {
            if (user?.role === "student") {
                const res = await axiosInstance.get("/students");
                const myInfo = res.data.students.find(s => s.email === user.email);
                setExtraInfo(myInfo);
            } else if (user?.role === "teacher") {
                const res = await axiosInstance.get("/teachers");
                const myInfo = res.data.teachers.find(t => t.email === user.email);
                setExtraInfo(myInfo);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        setSuccess("");
        setError("");
        try {
            const res = await axiosInstance.put("/auth/update-profile", form);
            setUser(res.data.user);
            setSuccess("Profile updated successfully!");
        } catch {
            setError("Something went wrong!");
        }
    };

    const roleColor = {
        admin: "from-red-500 to-red-600",
        teacher: "from-green-500 to-green-600",
        student: "from-blue-500 to-blue-600"
    };

    const roleBg = {
        admin: "bg-red-50 text-red-600",
        teacher: "bg-green-50 text-green-600",
        student: "bg-blue-50 text-blue-600"
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-2xl mx-auto">

                {/* Header Card */}
                <div className={`bg-linear-to-r ${roleColor[user?.role]} rounded-2xl p-6 mb-6 text-white shadow-lg`}>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-3xl font-bold">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">{user?.name}</h2>
                            <p className="opacity-80">{user?.email}</p>
                            <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium mt-1 inline-block capitalize">
                                {user?.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Extra Info */}
                {!loading && extraInfo && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                        <h3 className={`font-bold text-lg mb-4 ${roleBg[user?.role]} px-3 py-1 rounded-lg inline-block`}>
                            {user?.role === "student" ? "📋 Student Information" : "📋 Teacher Information"}
                        </h3>

                        {/* Student Info */}
                        {user?.role === "student" && (
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: "Roll No", value: extraInfo.rollNo, icon: "🎫" },
                                    { label: "Semester", value: extraInfo.semester, icon: "📅" },
                                    { label: "Course", value: extraInfo.course, icon: "📚" },
                                    { label: "Contact", value: extraInfo.contact, icon: "📞" },
                                ].map((item, i) => (
                                    <div key={i} className="bg-gray-50 rounded-xl p-4">
                                        <p className="text-gray-400 text-xs mb-1">{item.icon} {item.label}</p>
                                        <p className="font-bold text-gray-800">{item.value}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Teacher Info */}
                        {user?.role === "teacher" && (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-400 text-xs mb-1">📞 Contact</p>
                                    <p className="font-bold text-gray-800">{extraInfo.contact}</p>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-4 col-span-2">
                                    <p className="text-gray-400 text-xs mb-2">📖 Subjects</p>
                                    <div className="flex flex-wrap gap-2">
                                        {extraInfo.subject?.map((sub, i) => (
                                            <span key={i} className="bg-green-50 text-green-600 px-3 py-1 rounded-lg text-sm font-medium">
                                                {sub}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Update Form */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-5">✏️ Update Profile</h3>

                    {success && (
                        <div className="bg-green-50 border border-green-200 text-green-600 p-3 rounded-xl mb-4 text-sm">
                            ✅ {success}
                        </div>
                    )}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-4 text-sm">
                            ❌ {error}
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Email Address</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button
                            onClick={handleSubmit}
                            className={`bg-linear-to-r ${roleColor[user?.role]} text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-all`}
                        >
                            Update Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;