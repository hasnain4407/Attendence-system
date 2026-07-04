import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const daysOptions = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday",
    "Mon/Wed", "Tue/Thu", "Mon/Wed/Fri"
];

const timeOptions = [
    "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM",
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM"
];

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editCourse, setEditCourse] = useState(null);
    const [form, setForm] = useState({
        name: "", code: "", teacher: "", semester: "", time: ""
    });
    const [timeForm, setTimeForm] = useState({
        days: "", startTime: "", endTime: ""
    });

    const { user } = useAuth();

    useEffect(() => {
        fetchCourses();//eslint-disable-line
    }, []);//eslint-disable-line

    const fetchCourses = async () => {
        try {
            const url = user?.role === "teacher"
                ? "/courses/my-courses"
                : user?.role === "student"
                ? "/courses/student-courses"
                : "/courses";
            const res = await axiosInstance.get(url);
            setCourses(res.data.courses);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleTimeChange = (field, value) => {
        const updated = { ...timeForm, [field]: value };
        setTimeForm(updated);
        setForm({
            ...form,
            time: `${updated.days} ${updated.startTime} - ${updated.endTime}`
        });
    };

    const handleSubmit = async () => {
        try {
            if (editCourse) {
                await axiosInstance.put(`/courses/${editCourse._id}`, form);
            } else {
                await axiosInstance.post("/courses", form);
            }
            setShowForm(false);
            setEditCourse(null);
            setForm({ name: "", code: "", teacher: "", semester: "", time: "" });
            setTimeForm({ days: "", startTime: "", endTime: "" });
            fetchCourses();
        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (course) => {
        setEditCourse(course);
        setForm({
            name: course.name,
            code: course.code,
            teacher: course.teacher,
            semester: course.semester,
            time: course.time
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await axiosInstance.delete(`/courses/${id}`);
            fetchCourses();
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-700">📚 Courses</h2>
                    {user?.role === "admin" && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
                        >
                            + Add Course
                        </button>
                    )}
                </div>

                {/* Form Modal */}
                {showForm && user?.role === "admin" && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 w-96 max-h-screen overflow-y-auto">
                            <h3 className="text-xl font-bold mb-4">
                                {editCourse ? "Edit Course" : "Add Course"}
                            </h3>
                            <div className="flex flex-col gap-3">
                                <input
                                    placeholder="Course Name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="border rounded px-3 py-2"
                                />
                                <input
                                    placeholder="Course Code"
                                    value={form.code}
                                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                                    className="border rounded px-3 py-2"
                                />
                                <input
                                    placeholder="Teacher Name"
                                    value={form.teacher}
                                    onChange={(e) => setForm({ ...form, teacher: e.target.value })}
                                    className="border rounded px-3 py-2"
                                />
                                <input
                                    placeholder="Semester"
                                    type="number"
                                    value={form.semester}
                                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                                    className="border rounded px-3 py-2"
                                />

                                {/* Days */}
                                <select
                                    value={timeForm.days}
                                    onChange={(e) => handleTimeChange("days", e.target.value)}
                                    className="border rounded px-3 py-2"
                                >
                                    <option value="">Select Days</option>
                                    {daysOptions.map((day) => (
                                        <option key={day} value={day}>{day}</option>
                                    ))}
                                </select>

                                {/* Start Time */}
                                <select
                                    value={timeForm.startTime}
                                    onChange={(e) => handleTimeChange("startTime", e.target.value)}
                                    className="border rounded px-3 py-2"
                                >
                                    <option value="">Start Time</option>
                                    {timeOptions.map((time) => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>

                                {/* End Time */}
                                <select
                                    value={timeForm.endTime}
                                    onChange={(e) => handleTimeChange("endTime", e.target.value)}
                                    className="border rounded px-3 py-2"
                                >
                                    <option value="">End Time</option>
                                    {timeOptions.map((time) => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>

                                {/* Preview */}
                                {form.time && (
                                    <p className="text-sm text-gray-500">
                                        🕐 {form.time}
                                    </p>
                                )}
                            </div>
                            <div className="flex gap-3 mt-4">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 flex-1"
                                >
                                    {editCourse ? "Update" : "Add"}
                                </button>
                                <button
                                    onClick={() => { setShowForm(false); setEditCourse(null); }}
                                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 flex-1"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Table */}
                {loading ? (
                    <p className="text-gray-500">Loading...</p>
                ) : (
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-purple-500 text-white">
                                <tr>
                                    <th className="p-3 text-left">Course Name</th>
                                    <th className="p-3 text-left">Code</th>
                                    <th className="p-3 text-left">Teacher</th>
                                    <th className="p-3 text-left">Semester</th>
                                    <th className="p-3 text-left">Class Time</th>
                                    {user?.role === "admin" && (
                                        <th className="p-3 text-left">Actions</th>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {courses?.map((course) => (
                                    <tr key={course._id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{course.name}</td>
                                        <td className="p-3">{course.code}</td>
                                        <td className="p-3">{course.teacher}</td>
                                        <td className="p-3">{course.semester}</td>
                                        <td className="p-3">🕐 {course.time}</td>
                                        {user?.role === "admin" && (
                                            <td className="p-3 flex gap-2">
                                                <button onClick={() => handleEdit(course)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500">Edit</button>
                                                <button onClick={() => handleDelete(course._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {courses?.length === 0 && (
                            <p className="text-center text-gray-500 p-6">No courses found!</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Courses;