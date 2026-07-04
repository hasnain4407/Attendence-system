import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editStudent, setEditStudent] = useState(null);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        name: "", email: "", password: "", rollNo: "",
        contact: "", course: "", semester: ""
    });

    useEffect(() => {
        fetchStudents();//eslint-disable-line
    }, []);

    const fetchStudents = async () => {
        try {
            const res = await axiosInstance.get("/students");
            setStudents(res.data.students);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        setSearch(e.target.value);
        if (e.target.value === "") {
            fetchStudents();
            return;
        }
        try {
            const res = await axiosInstance.get(`/students/search?search=${e.target.value}`);
            setStudents(res.data.students);
        } catch {
            fetchStudents();
        }
    };

    const handleSubmit = async () => {
        setError("");
        try {
            if (editStudent) {
                await axiosInstance.put(`/students/${editStudent._id}`, form);
            } else {
                await axiosInstance.post("/students", form);
            }
            setShowForm(false);
            setEditStudent(null);
            setForm({ name: "", email: "", password: "", rollNo: "", contact: "", course: "", semester: "" });
            fetchStudents();
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong!");
        }
    };

    const handleEdit = (student) => {
        setEditStudent(student);
        setForm({
            name: student.name,
            email: student.email,
            password: "",
            rollNo: student.rollNo,
            contact: student.contact,
            course: student.course,
            semester: student.semester
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            await axiosInstance.delete(`/students/${id}`);
            fetchStudents();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">👨‍🎓 Students</h2>
                        <p className="text-gray-500 mt-1">Manage all students</p>
                    </div>
                    <button
                        onClick={() => { setShowForm(true); setEditStudent(null); setForm({ name: "", email: "", password: "", rollNo: "", contact: "", course: "", semester: "" }); }}
                        className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-all font-medium shadow-sm"
                    >
                        + Add Student
                    </button>
                </div>

                {/* Search */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search by name or course..."
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Form Modal */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
                            <h3 className="text-xl font-bold text-gray-800 mb-5">
                                {editStudent ? "✏️ Edit Student" : "➕ Add New Student"}
                            </h3>

                            {error && (
                                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                                    ❌ {error}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Full Name</label>
                                    <input
                                        placeholder="Enter full name"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Email</label>
                                    <input
                                        placeholder="Enter email"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Password</label>
                                    <input
                                        placeholder="Enter password"
                                        type="password"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Roll No</label>
                                    <input
                                        placeholder="Roll No"
                                        type="number"
                                        value={form.rollNo}
                                        onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Semester</label>
                                    <input
                                        placeholder="Semester"
                                        type="number"
                                        value={form.semester}
                                        onChange={(e) => setForm({ ...form, semester: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Course</label>
                                    <input
                                        placeholder="e.g. BSCS"
                                        value={form.course}
                                        onChange={(e) => setForm({ ...form, course: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-gray-600 mb-1 block">Contact</label>
                                    <input
                                        placeholder="e.g. 03001234567"
                                        value={form.contact}
                                        onChange={(e) => setForm({ ...form, contact: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 flex-1 font-medium"
                                >
                                    {editStudent ? "Update Student" : "Add Student"}
                                </button>
                                <button
                                    onClick={() => { setShowForm(false); setEditStudent(null); setError(""); }}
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
                        <p className="text-gray-400">Loading students...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-800">{students?.length}</span> students</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">#</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Name</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Email</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Roll No</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Course</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Semester</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Contact</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students?.map((student, index) => (
                                        <tr key={student._id} className="border-t border-gray-50 hover:bg-gray-50 transition-all">
                                            <td className="p-4 text-gray-400 text-sm">{index + 1}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                                                        {student.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">{student.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{student.email}</td>
                                            <td className="p-4">
                                                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-sm font-medium">
                                                    {student.rollNo}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-600">{student.course}</td>
                                            <td className="p-4">
                                                <span className="bg-purple-50 text-purple-600 px-2 py-1 rounded-lg text-sm font-medium">
                                                    Sem {student.semester}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{student.contact}</td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(student)}
                                                        className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-all"
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(student._id)}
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

                            {students?.length === 0 && (
                                <div className="p-12 text-center">
                                    <p className="text-4xl mb-3">👨‍🎓</p>
                                    <p className="text-gray-500">No students found!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Students;