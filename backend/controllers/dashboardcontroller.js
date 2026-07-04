import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import Course from "../models/Course.js";
import Attendance from "../models/Attendance.js";

export const getDashboardController = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const totalTeachers = await Teacher.countDocuments();
        const totalCourses = await Course.countDocuments();
        const totalAttendance = await Attendance.countDocuments();

        res.status(200).json({
            success: true,
            data: {
                totalStudents,
                totalTeachers,
                totalCourses,
                totalAttendance
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};