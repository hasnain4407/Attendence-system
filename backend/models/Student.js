import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    user:{
      type : mongoose.Schema.Types.ObjectId,
     ref:"User",
     required: true
    },
    rollNo: {
        type: Number,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    course: {
        type: String,
        required: true,
    },
    semester: {
        type: Number,
        required: true,
    }
},{timestamps: true});

studentSchema.index({ rollNo: 1, semester: 1 }, { unique: true });

const Student = mongoose.model("Student", studentSchema);
export default Student;