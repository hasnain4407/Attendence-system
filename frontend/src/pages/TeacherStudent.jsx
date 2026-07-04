import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";

const TeacherStudents = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchStudents();//eslint-disable-line
    }, []);

    const fetchStudents = async () => {
        try {
            const res = await axiosInstance.get("/courses/teacher-students");
            setStudents(res.data.students);
            setFilteredStudents(res.data.students);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        const filtered = students.filter((s) =>
            s.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
            s.rollNo.toString().includes(e.target.value)
        );
        setFilteredStudents(filtered);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">👨‍🎓 My Students</h2>
                        <p className="text-gray-500 mt-1">Students enrolled in your courses</p>
                    </div>
                    <div className="bg-green-50 text-green-600 px-4 py-2 rounded-xl font-bold">
                        Total: {students.length}
                    </div>
                </div>

                {/* Search */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search by name or roll no..."
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>

                {/* Table */}
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                        <p className="text-gray-400">Loading students...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">#</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Name</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Roll No</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Email</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Course</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Semester</th>
                                        <th className="p-4 text-left text-sm font-semibold text-gray-600">Contact</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents?.map((student, index) => (
                                        <tr key={student._id} className="border-t border-gray-50 hover:bg-gray-50 transition-all">
                                            <td className="p-4 text-gray-400 text-sm">{index + 1}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">
                                                        {student.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">{student.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-sm font-medium">
                                                    {student.rollNo}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{student.email}</td>
                                            <td className="p-4 text-gray-600">{student.course}</td>
                                            <td className="p-4">
                                                <span className="bg-purple-50 text-purple-600 px-2 py-1 rounded-lg text-sm font-medium">
                                                    Sem {student.semester}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{student.contact}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {filteredStudents?.length === 0 && (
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

export default TeacherStudents;