import { Routes, Route } from "react-router-dom";
import CoursesListPage from "./pages/CoursesListPage";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import CreateCoursePage from "./pages/CreateCoursePage";
import EditCoursePage from "./pages/EditCoursePage";

/**
 * Courses Module - Complete course management system
 * Yeh module courses ke liye CRUD operations provide karta hai
 * Features: List, View, Create, Edit, Delete courses
 */
export default function CoursesModule() {
  return (
    <div className="courses-module">
      <Routes>
        <Route path="/" element={<CoursesListPage />} />
        <Route path="/course/:id" element={<CourseDetailsPage />} />
        <Route path="/create" element={<CreateCoursePage />} />
        <Route path="/edit/:id" element={<EditCoursePage />} />
      </Routes>
    </div>
  );
}
