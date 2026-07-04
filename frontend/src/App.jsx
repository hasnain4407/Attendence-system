import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import MyAttendance from "./pages/MyAttendance";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
  import TeacherStudents from "./pages/TeacherStudent";


const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            
            {/* Admin only */}
            <Route path="/dashboard" element={
                <ProtectedRoute roles={["admin"]}>
                    <Dashboard />
                </ProtectedRoute>
            } />
            <Route path="/students" element={
                <ProtectedRoute roles={["admin"]}>
                    <Students />
                </ProtectedRoute>
            } />
            <Route path="/teachers" element={
                <ProtectedRoute roles={["admin"]}>
                    <Teachers />
                </ProtectedRoute>
            } />

            {/* Admin + Teacher */}
            <Route path="/courses" element={
                <ProtectedRoute roles={["admin", "teacher"]}>
                    <Courses />
                </ProtectedRoute>
            } />
            <Route path="/attendance" element={
                <ProtectedRoute roles={["admin", "teacher"]}>
                    <Attendance />
                </ProtectedRoute>
            } />

            {/* Sab */}
            <Route path="/my-attendance" element={
                <ProtectedRoute roles={["admin", "teacher", "student"]}>
                    <MyAttendance />
                </ProtectedRoute>
            } />
            <Route path="/profile" element={
                <ProtectedRoute roles={["admin", "teacher", "student"]}>
                    <Profile />
                </ProtectedRoute>
            } />

              <Route path="/my-students" element={
               <ProtectedRoute roles={["teacher"]}>
  <TeacherStudents />
    </ProtectedRoute>
} />
        </Routes>
    );
};

export default App;