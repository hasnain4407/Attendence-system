import User from "../models/User.js";
import Teacher from "../models/Teacher.js";

// Create Teacher
export const createTeacherController = async (req, res) => {
    try {
        const { name, email, password, contact, subject } = req.body;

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
            role: "teacher"
        });

        const teacher = await Teacher.create({
            name,
            email,
            contact,
            subject,
            user: user._id
        });

        res.status(201).json({
            success: true,
            message: "Teacher created successfully",
            teacher
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Get All Teachers
export const getAllTeachersController = async (req, res) => {
    try {
        const teachers = await Teacher.find().populate("user", "-password");
        res.status(200).json({
            success: true,
            message: "All teachers fetch successfully",
            teachers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Get Teacher By Id
export const getTeacherController = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id).populate("user", "-password");
        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Teacher found successfully",
            teacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Update Teacher
export const updateTeacherController = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Teacher updated successfully",
            teacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Delete Teacher
export const deleteTeacherController = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });
        }

        await User.findByIdAndDelete(teacher.user);
        await Teacher.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Teacher deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};