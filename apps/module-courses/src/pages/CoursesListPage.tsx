import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "@acme/ui";
import { Course } from "../types";
import { courseService } from "../services/courseService";
import CourseCard from "../components/CourseCard";
import SearchFilter from "../components/SearchFilter";

/**
 * Courses List Page
 * Sabhi available courses ki list with search aur filter functionality
 * Create new course ka option bhi hai
 */
export default function CoursesListPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("");

  // Load courses on component mount
  useEffect(() => {
    loadCourses();
  }, []);

  // Filter courses when search or level filter changes
  useEffect(() => {
    filterCourses();
  }, [courses, searchQuery, selectedLevel]);

  const loadCourses = async () => {
    try {
      setIsLoading(true);
      const coursesData = await courseService.getAllCourses();
      setCourses(coursesData);
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query)
      );
    }

    // Level filter
    if (selectedLevel) {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    setFilteredCourses(filtered);
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await courseService.deleteCourse(courseId);
        await loadCourses(); // Reload courses after deletion
      } catch (error) {
        console.error("Error deleting course:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>
            <p className="text-gray-600 mt-2">Manage and explore all available courses</p>
          </div>
          <Link to="/courses/create">
            <Button size="lg">
              + Create New Course
            </Button>
          </Link>
        </div>

        {/* Search and Filters */}
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
        />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600">{courses.length}</div>
            <div className="text-sm text-gray-600">Total Courses</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600">
              {courses.filter(c => c.level === 'Beginner').length}
            </div>
            <div className="text-sm text-gray-600">Beginner Level</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {courses.filter(c => c.level === 'Intermediate').length}
            </div>
            <div className="text-sm text-gray-600">Intermediate</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600">
              {courses.filter(c => c.level === 'Advanced').length}
            </div>
            <div className="text-sm text-gray-600">Advanced Level</div>
          </Card>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedLevel
                ? "Try adjusting your search or filter criteria"
                : "No courses available. Create your first course!"}
            </p>
            {!searchQuery && !selectedLevel && (
              <Link to="/courses/create">
                <Button>Create First Course</Button>
              </Link>
            )}
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onDelete={handleDeleteCourse}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
