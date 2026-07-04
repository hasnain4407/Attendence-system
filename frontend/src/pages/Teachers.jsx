import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";

const Teachers = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editTeacher, setEditTeacher] = useState(null);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        name: "", email: "", password: "", contact: "", subject: ""
    });

    useEffect(() => {
        fetchTeachers();//eslint-disable-line
    }, []);

    const fetchTeachers = async () => {
        try {
            const res = await axiosInstance.get("/teachers");
            setTeachers(res.data.teachers);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        setError("");
        try {
            if (editTeacher) {
                await axiosInstance.put(`/teachers/${editTeacher._id}`, form);
            } else {
                await axiosInstance.post("/teachers", form);
            }
            setShowForm(false);
            setEditTeacher(null);
            setForm({ name: "", email: "", password: "", contact: "", subject: "" });
            fetchTeachers();
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong!");
        }
    };

    const handleEdit = (teacher) => {
        setEditTeacher(teacher);
        setForm({
            name: teacher.name,
            email: teacher.email,
            password: "",
            contact: teacher.contact,
            subject: teacher.subject?.join(", ")
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this teacher?")) {
            await axiosInstance.delete(`/teachers/${id}`);
            fetchTeachers();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">👨‍🏫 Teachers</h2>
                        <p className="text-gray-500 mt-1">Manage all teachers</p>
                    </div>
                    <button
                        onClick={() => { setShowForm(true); setEditTeacher(null); setForm({ name: "", email: "", password: "", contact: "", subject: "" }); }}
                        className="bg-linear-to-r from-green-500 to-green-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-all font-medium shadow-sm"
                    >
                        + Add Teacher
                    </button>
                </div>

                {/* Form Modal */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
                            <h3 className="text-xl font-bold text-gray-800 mb-5">
                                {editTeacher ? "✏️ Edit Teacher" : "➕ Add New Teacher"}
                            </h3>

                            {error && (
                                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                                    ❌ {error}
                                </div>
                            )}

                            <div className="flex flex-col gap-3">
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Full Name</label>
                                    <input
                                        placeholder="Enter full name"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Email</label>
                                    <input
                                        placeholder="Enter email"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Password</label>
                                    <input
                                        placeholder="Enter password"
                                        type="password"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Contact</label>
                                    <input
                                        placeholder="e.g. 03001234567"
                                        value={form.contact}
                                        onChange={(e) => setForm({ ...form, contact: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Subjects (comma separated)</label>
                                    <input
                                        placeholder="e.g. Math, Physics, OOP"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-linear-to-r from-green-500 to-green-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 flex-1 font-medium"
                                >
                                    {editTeacher ? "Update Teacher" : "Add Teacher"}
                                </button>
                                <button
                                    onClick={() => { setShowForm(false); setEditTeacher(null); setError(""); }}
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
                        <p className="text-gray-400">Loading teachers...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100">
                            <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-800">{teachers?.length}</span> teachers</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">#</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Name</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Email</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Contact</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Subjects</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teachers?.map((teacher, index) => (
                                        <tr key={teacher._id} className="border-t border-gray-50 hover:bg-gray-50 transition-all">
                                            <td className="p-4 text-gray-400 text-sm">{index + 1}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">
                                                        {teacher.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">{teacher.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{teacher.email}</td>
                                            <td className="p-4 text-gray-500 text-sm">{teacher.contact}</td>
                                            <td className="p-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {teacher.subject?.map((sub, i) => (
                                                        <span key={i} className="bg-green-50 text-green-600 px-2 py-1 rounded-lg text-xs font-medium">
                                                            {sub}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(teacher)}
                                                        className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-all"
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(teacher._id)}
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

                            {teachers?.length === 0 && (
                                <div className="p-12 text-center">
                                    <p className="text-4xl mb-3">👨‍🏫</p>
                                    <p className="text-gray-500">No teachers found!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Teachers;