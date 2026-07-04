import mongoose, { mongo } from "mongoose";

const attendanceSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    date: {
        type:Date,
        default:Date.now,
        required: true
    },
    status:{
        type: String,
enum:["present", "absent", "late"],
required: true
    },
},{timestamps: true})
const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;