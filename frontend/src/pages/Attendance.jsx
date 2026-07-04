import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";

const Attendance = () => {
    const [attendances, setAttendances] = useState([]);
    const [filteredAttendances, setFilteredAttendances] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editAttendance, setEditAttendance] = useState(null);
    const [filterDate, setFilterDate] = useState("");
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
        student: "", course: "", status: "present"
    });

    useEffect(() => {
        fetchAll();//eslint-disable-line
    }, []);

    const fetchAll = async () => {
        try {
            const [attRes, stuRes, courRes] = await Promise.all([
                axiosInstance.get("/attendance"),
                axiosInstance.get("/students"),
                axiosInstance.get("/courses")
            ]);
            setAttendances(attRes.data.attendances);
            setFilteredAttendances(attRes.data.attendances);
            setStudents(stuRes.data.students);
            setCourses(courRes.data.courses);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        const filtered = attendances.filter((att) =>
            att.student?.name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredAttendances(filtered);
    };

    const handleSubmit = async () => {
        try {
            if (editAttendance) {
                await axiosInstance.put(`/attendance/${editAttendance._id}`, { status: form.status });
            } else {
                await axiosInstance.post("/attendance", form);
            }
            setShowForm(false);
            setEditAttendance(null);
            setForm({ student: "", course: "", status: "present" });
            fetchAll();
        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (att) => {
        setEditAttendance(att);
        setForm({
            student: att.student?._id,
            course: att.course?._id,
            status: att.status
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await axiosInstance.delete(`/attendance/${id}`);
            fetchAll();
        }
    };

    const handleFilterDate = async (e) => {
        setFilterDate(e.target.value);
        try {
            const res = await axiosInstance.get(`/attendance/date?date=${e.target.value}`);
            setAttendances(res.data.attendances);
            setFilteredAttendances(res.data.attendances);
        } catch {
            fetchAll();
        }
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

    // Stats
    const total = filteredAttendances?.length;
    const present = filteredAttendances?.filter(a => a.status === "present").length;
    const absent = filteredAttendances?.filter(a => a.status === "absent").length;
    const late = filteredAttendances?.filter(a => a.status === "late").length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">✅ Attendance</h2>
                        <p className="text-gray-500 mt-1">Track and manage attendance</p>
                    </div>
                    <button
                        onClick={() => { setShowForm(true); setEditAttendance(null); setForm({ student: "", course: "", status: "present" }); }}
                        className="bg-linear-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-all font-medium shadow-sm"
                    >
                        + Mark Attendance
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: "Total", value: total, color: "bg-blue-50 text-blue-600" },
                        { label: "Present", value: present, color: "bg-green-50 text-green-600" },
                        { label: "Absent", value: absent, color: "bg-red-50 text-red-600" },
                        { label: "Late", value: late, color: "bg-yellow-50 text-yellow-600" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
                            <p className="text-gray-500 text-sm">{stat.label}</p>
                            <p className={`text-2xl font-bold mt-1 ${stat.color} px-3 py-1 rounded-lg inline-block`}>
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Search + Filter */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6 flex gap-4 flex-wrap">
                    <div className="relative flex-1 min-w-48">
                        <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search by student name..."
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="text-gray-600 font-medium text-sm">📅 Date:</label>
                        <input
                            type="date"
                            value={filterDate}
                            onChange={handleFilterDate}
                            className="border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                        {filterDate && (
                            <button
                                onClick={() => { setFilterDate(""); fetchAll(); }}
                                className="text-red-500 hover:text-red-600 text-sm font-medium"
                            >
                                Clear ✕
                            </button>
                        )}
                    </div>
                </div>

                {/* Form Modal */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
                            <h3 className="text-xl font-bold text-gray-800 mb-5">
                                {editAttendance ? "✏️ Edit Attendance" : "✅ Mark Attendance"}
                            </h3>
                            <div className="flex flex-col gap-3">

                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Student</label>
                                    <select
                                        value={form.student}
                                        onChange={(e) => setForm({ ...form, student: e.target.value })}
                                        disabled={editAttendance}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-50"
                                    >
                                        <option value="">Select Student</option>
                                        {students?.map((s) => (
                                            <option key={s._id} value={s._id}>
                                                {s.name} - {s.rollNo}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Course</label>
                                    <select
                                        value={form.course}
                                        onChange={(e) => setForm({ ...form, course: e.target.value })}
                                        disabled={editAttendance}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-50"
                                    >
                                        <option value="">Select Course</option>
                                        {courses?.map((c) => (
                                            <option key={c._id} value={c._id}>
                                                {c.name} - {c.code}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Status</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["present", "absent", "late"].map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => setForm({ ...form, status: s })}
                                                className={`py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                                                    form.status === s
                                                        ? s === "present" ? "bg-green-500 text-white" :
                                                          s === "absent" ? "bg-red-500 text-white" :
                                                          "bg-yellow-500 text-white"
                                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                            >
                                                {statusIcon(s)} {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-linear-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 flex-1 font-medium"
                                >
                                    {editAttendance ? "Update" : "Mark"}
                                </button>
                                <button
                                    onClick={() => { setShowForm(false); setEditAttendance(null); }}
                                    className="bg-gray-100 text-gray-600 px-5 py-2.5 rounded-xl hover:bg-gray-200 flex-1 font-medium"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Table */}
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                        <p className="text-gray-400">Loading attendance...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">#</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Student</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Roll No</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Course</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Date</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Status</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredAttendances?.map((att, index) => (
                                        <tr key={att._id} className="border-t border-gray-50 hover:bg-gray-50 transition-all">
                                            <td className="p-4 text-gray-400 text-sm">{index + 1}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                                                        {att.student?.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">{att.student?.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-sm font-medium">
                                                    {att.student?.rollNo}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-600">{att.course?.name}</td>
                                            <td className="p-4 text-gray-500 text-sm">
                                                📅 {new Date(att.date).toLocaleDateString()}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${statusColor(att.status)}`}>
                                                    {statusIcon(att.status)} {att.status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(att)}
                                                        className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-all"
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(att._id)}
                                                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-100 transition-all"
                                                    >
                                                        🗑️ Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {filteredAttendances?.length === 0 && (
                                <div className="p-12 text-center">
                                    <p className="text-4xl mb-3">✅</p>
                                    <p className="text-gray-500">No attendance records found!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Attendance;