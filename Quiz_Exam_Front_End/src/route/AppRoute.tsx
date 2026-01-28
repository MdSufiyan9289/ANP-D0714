import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Layout from "../components/admin/Layout";
import Exam from "../components/admin/Exam";
import Question from "../components/admin/Question";
import Student from "../components/admin/Student";
import Dashbaord from "../components/admin/Dashbaord";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import Result from "../components/admin/Result";
import StudentLayout from "../components/student/StudentLayout";
import StudentExams from "../components/student/StudentExams";
import StudentResults from "../components/student/StudentResults";
import About from "../components/student/About";
import Home from "../components/student/Home";
import ExamScreen from "../components/exam/ExamScreen";
import ResultScreen from "../components/exam/ResultScreen";
import Profile from "../components/student/Profile";
import ExamLayout from "../components/exam/ExamLayout";
import ExamInstruction from "../components/exam/ExamInstruction";
const AppRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/admin" element={<ProtectedRoute><Layout/></ProtectedRoute>}>
          <Route path="home" element={<Dashbaord/>}/>
          <Route path="exams" element={<Exam/>}/>
          <Route path="results" element={<Result/>}/>
          <Route path="questions" element={<Question/>}/>
          <Route path="students" element={<Student/>}/>
        {/* </Route><Route path="/student" element={<StudentLayout/>}> */}
        </Route><Route path="/student" element={<ProtectedRoute><StudentLayout/></ProtectedRoute>}>
          <Route path="home" element={<Home/>}/>
          <Route path="exams" element={<StudentExams/>}/>
          <Route path="results" element={<StudentResults/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="about" element={<About/>}/>
        </Route>
        <Route path="/exam" element={<ProtectedRoute><ExamLayout/></ProtectedRoute>}>
           <Route path="instructions/:id" element={<ExamInstruction/>}/>
           <Route path="result/:resultId" element={<ResultScreen/>}/>
           <Route path="screen/:examId" element={<ExamScreen/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoute;
