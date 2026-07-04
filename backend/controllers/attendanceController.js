import Attendance from "../models/Attendance.js"

export const markAttendanceController = async (req,res)=>{
    try {
        const {student,course,date,status}=req.body;
        const existAttendance = await Attendance.findOne({
            student,
            course,
            date
        });
        if(existAttendance){
            return res.status(400).json({
                success:false,
                message:"Attendance already marked"
            });
        }
        const attendance = await Attendance.create({
            student,
            course,
            date,
            status
        });
        res.status(200).json({
            success : true,
            message:"Attendance marked successfully",
            attendance
        });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getAllAttendanceController = async (req,res)=>{
    try {
        const attendances = await Attendance.find().populate("student","name rollNo").populate("course", "name code ");
        res.status(200).json({
            success:true,
            message:"All attendance fetch successfully",
            attendances
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getAttendanceController = async (req,res)=>{
    try {
        const attendance = await Attendance.find({
            student : req.params.id
        }).populate("course","name code");
        if(!attendance){
            return res.status(400).json({
                success:false,
                message:"Attendance not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"Student attendance fetch successfully",
            attendance
        });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const updateAttendanceController = async (req,res)=>{
    try {
     const attendance = await Attendance.findByIdAndUpdate(
        req.params.id,
        {status: req.body.status},
        {new:true}
     );
     if(!attendance){
        return res.status(400).json({
            success:false,
            message:"Attendance not found"
        });
     }
     res.status(200).json({
        success:true,
        message:"Attendance updated successfully",
        attendance
     });
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const deleteAttendanceController = async (req,res)=>{
    try {
       const attendance = await Attendance.findById(req.params.id);
       if(!attendance){
        return res.status(400).json({
            success:false,
            message:"Attendance not found"
        });
     }
     await Attendance.findByIdAndDelete(req.params.id);
     res.status(200).json({
        success:true,
        message:"Attendance deleted successfully"
     })
    } catch (error) {
         res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getAttendancePercentageController = async (req, res) => {
    try {
        const totalAttendance = await Attendance.countDocuments({
            student: req.params.id
        });

        const presentAttendance = await Attendance.countDocuments({
            student: req.params.id,
            status: "present"
        });

        const percentage = totalAttendance === 0 ? 0 : 
            ((presentAttendance / totalAttendance) * 100).toFixed(2);

        res.status(200).json({
            success: true,
            data: {
                totalAttendance,
                presentAttendance,
                percentage: `${percentage}%`
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getAttendanceByDateController = async (req, res) => {
    try {
        const { date } = req.query;

        const attendances = await Attendance.find({
            date: {
                $gte: new Date(date),
                $lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1))
            }
        })
        .populate("student", "name rollNo")
        .populate("course", "name code");

        if (attendances.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No attendance found for this date"
            });
        }

        res.status(200).json({
            success: true,
            message: "Attendance fetch successfully",
            attendances
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getLowAttendanceController = async (req, res) => {
    try {
        const students = await Student.find();
        const lowAttendanceStudents = [];

        for (const student of students) {
            const totalAttendance = await Attendance.countDocuments({
                student: student._id
            });

            const presentAttendance = await Attendance.countDocuments({
                student: student._id,
                status: "present"
            });

            const percentage = totalAttendance === 0 ? 0 :
                ((presentAttendance / totalAttendance) * 100).toFixed(2);

            if (percentage < 75) {
                lowAttendanceStudents.push({
                    student,
                    totalAttendance,
                    presentAttendance,
                    percentage: `${percentage}%`
                });
            }
        }

        res.status(200).json({
            success: true,
            message: "Low attendance students fetch successfully",
            lowAttendanceStudents
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

