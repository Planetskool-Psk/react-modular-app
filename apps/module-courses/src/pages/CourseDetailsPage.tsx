import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, Button } from "@acme/ui";
import { Course } from "../types";
import { courseService } from "../services/courseService";

/**
 * Course Details Page
 * Individual course ki complete details
 * Full description, instructor info, enrollment options
 */
export default function CourseDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    if (id) {
      loadCourse(id);
    }
  }, [id]);

  const loadCourse = async (courseId: string) => {
    try {
      setIsLoading(true);
      const courseData = await courseService.getCourseById(courseId);
      setCourse(courseData);
    } catch (error) {
      console.error("Error loading course:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnroll = () => {
    // Mock enrollment logic
    setIsEnrolled(true);
    alert("Successfully enrolled in the course! 🎉");
  };

  const handleDelete = async () => {
    if (!course) return;
    
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await courseService.deleteCourse(course.id);
        navigate("/courses");
      } catch (error) {
        console.error("Error deleting course:", error);
      }
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h2>
          <p className="text-gray-600 mb-4">
            The course you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/courses">
            <Button>← Back to Courses</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <div className="mb-6">
          <Link to="/courses" className="text-blue-600 hover:text-blue-800">
            ← Back to Courses
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <Card className="p-8">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
                <div className="flex items-center text-yellow-600">
                  ⭐ {course.rating} ({course.studentsEnrolled} students)
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>

              <p className="text-lg text-gray-600 mb-6">
                {course.description}
              </p>

              {/* Course Meta */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">⏱️</div>
                  <div className="text-sm text-gray-600">Duration</div>
                  <div className="font-semibold">{course.duration}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">👥</div>
                  <div className="text-sm text-gray-600">Students</div>
                  <div className="font-semibold">{course.studentsEnrolled}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">📅</div>
                  <div className="text-sm text-gray-600">Created</div>
                  <div className="font-semibold">{course.createdAt}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">📝</div>
                  <div className="text-sm text-gray-600">Updated</div>
                  <div className="font-semibold">{course.updatedAt}</div>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Topics Covered:</h3>
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            {/* Course Content Preview */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                What you'll learn
              </h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="text-green-600 text-xl">✓</div>
                  <p className="text-gray-700">Fundamental concepts and best practices</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-green-600 text-xl">✓</div>
                  <p className="text-gray-700">Hands-on projects and real-world examples</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-green-600 text-xl">✓</div>
                  <p className="text-gray-700">Industry-standard tools and techniques</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-green-600 text-xl">✓</div>
                  <p className="text-gray-700">Certificate of completion</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Image */}
            <Card className="overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
            </Card>

            {/* Instructor Info */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Instructor
              </h3>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`}
                  alt={course.instructor}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="font-semibold text-gray-900">{course.instructor}</div>
                  <div className="text-sm text-gray-600">Course Instructor</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Expert instructor with years of experience in the field.
              </p>
            </Card>

            {/* Pricing and Actions */}
            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  ${course.price}
                </div>
                <div className="text-sm text-gray-600">One-time payment</div>
              </div>

              <div className="space-y-3">
                {!isEnrolled ? (
                  <Button
                    onClick={handleEnroll}
                    size="lg"
                    className="w-full"
                  >
                    Enroll Now
                  </Button>
                ) : (
                  <div className="text-center p-4 bg-green-50 text-green-800 rounded-lg">
                    ✓ You are enrolled in this course
                  </div>
                )}
                
                <Link to={`/courses/edit/${course.id}`} className="block">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                  >
                    Edit Course
                  </Button>
                </Link>
                
                <Button
                  variant="danger"
                  size="lg"
                  className="w-full"
                  onClick={handleDelete}
                >
                  Delete Course
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
