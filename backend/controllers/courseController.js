import Course from "../models/Course.js";
import Student from "../models/Student.js"

export const createCourseController = async (req,res)=>{
    try {
        const {name,code,teacher,semester}=req.body;
     const existCode = await Course.findOne({code});
     if(existCode){
        return res.status(400).json({
            success:false,
            message:"Course is already exist"
        });
     }
     const course = await Course.create({
       name,
       code,
       teacher,
       semester 
     });
     res.status(200).json({
        success:true,
        message:"Course created successfully",
        course
     });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getAllCourseController = async (req,res)=>{
    try {
        const courses = await Course.find();
        res.status(200).json({
            success:true,
            message:"All courses fetch successfully",
            courses
        });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getCourseController = async (req,res)=>{
    try {
        const course = await Course.findById(req.params.id);
        if(!course){
            return res.status(400).json({
                success:false,
                message:"Course not found",
                
            });
        }
        res.status(201).json({
            success:true,
            message:"Course found successfully",
            course
        });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const updateCourseController = async (req,res)=>{
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!course){
            return res.status(400).json({
                success:false,
                message:"Course not found"
            });
        }
        res.status(201).json({
            success:true,
            message:"Course updated successfully",
            course
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const deleteCourseController = async (req,res)=>{
    try {
        const course = await Course.findById(req.params.id);
        if(!course){
            return res.status(400).json({
                success:false,
                message:"Course not found"
            });
        }
        await Course.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success:true,
            message:"Course deleted successfully"
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getTeacherCoursesController = async (req, res) => {
    try {
        const courses = await Course.find({ teacher: req.user.name });
        res.status(200).json({
            success: true,
            courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Student semester wise courses
export const getStudentCoursesController = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        const courses = await Course.find({ semester: student.semester });
        res.status(200).json({
            success: true,
            courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Teacher ke students
export const getTeacherStudentsController = async (req, res) => {
    try {
        const courses = await Course.find({ teacher: req.user.name });
        const semesters = courses.map(c => c.semester);
        const students = await Student.find({ semester: { $in: semesters } });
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