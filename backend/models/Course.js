import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    code: {
        type: String,
        required: true,
        unique: true
    },
    teacher: {
        type: String,
        required: true,
    },
    semester: {
        type: Number,
        required: true,
    },
    time:{
        type:String,
        required:true
    }
},{timestamps: true});


const Course = mongoose.model("Course", courseSchema);
export default Course;