import User from "../models/User.js";
import Student from "../models/Student.js";

// Create Student
export const createStudentController = async (req, res) => {
    try {
        const { name, email, password, rollNo, contact, course, semester } = req.body;


        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({
                success: false,
                message: "User already exist"
            });
        }

        
        const user = await User.create({
            name,
            email,
            password,
            role: "student"
        });

        
        const student = await Student.create({
            name,
            rollNo,
            email,
            contact,
            course,
            semester,
            user: user._id
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
// get all students
export const getAllStudentsController = async (req, res) => {
    try {
        const students = await Student.find().populate("user", "-password");
        res.status(200).json({
            success: true,
            students
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
// get student
export const getStudentController = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).populate("user", "-password");
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        res.status(200).json({
            success: true,
            student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
// update Student
export const updateStudentController = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
// delete Student
export const deleteStudentController = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        
        await User.findByIdAndDelete(student.user);
        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const searchStudentController = async (req, res) => {
    try {
        const { search } = req.query;

        const students = await Student.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { course: { $regex: search, $options: "i" } }
            ]
        }).populate("user", "-password");

        if (students.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No student found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Students found successfully",
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};