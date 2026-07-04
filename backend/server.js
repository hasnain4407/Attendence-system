import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import Connection from "./db/Conn.js";
import cookieParser from "cookie-parser";
import router from "./routes/authRoutes.js";
import studentRouter from "./routes/studentRoutes.js";
import teacherRouter from "./routes/teacherRoutes.js";
import attendanceRouter from "./routes/attendanceRoutes.js";
import courseRouter from "./routes/courseRoutes.js";
import dashboardRouter from "./routes/dashboardRoutes.js";
dotenv.config()
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
Connection();
app.use(cookieParser());


app.use("/api/auth",router);
app.use("/api/students",studentRouter);
app.use("/api/teachers",teacherRouter);
app.use("/api/attendance",attendanceRouter);
app.use("/api/courses",courseRouter);
app.use("/api/dashboard",dashboardRouter);

const port= process.env.PORT;

app.listen(port,()=>{
    console.log(`Server is listening on ${port}`);
    
})
