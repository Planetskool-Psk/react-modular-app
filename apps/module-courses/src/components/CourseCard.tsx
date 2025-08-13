import { Link } from "react-router-dom";
import { Card, Button } from "@acme/ui";
import { Course } from "../types";

interface CourseCardProps {
  course: Course;
  onDelete: (courseId: string) => void;
}

/**
 * Course Card Component
 * Individual course ka card with image, details aur action buttons
 * View, Edit, Delete options ke saath
 */
export default function CourseCard({ course, onDelete }: CourseCardProps) {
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

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Course Image */}
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
            {course.level}
          </span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Title and Rating */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {course.title}
          </h3>
          <div className="flex items-center text-sm text-yellow-600 ml-2">
            ⭐ {course.rating}
          </div>
        </div>

        {/* Instructor */}
        <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>

        {/* Description */}
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Course Meta */}
        <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
          <span>⏱️ {course.duration}</span>
          <span>👥 {course.studentsEnrolled} students</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {course.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
          {course.tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{course.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-bold text-green-600">
            ${course.price}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Link to={`/courses/course/${course.id}`} className="flex-1">
            <Button variant="primary" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
          <Link to={`/courses/edit/${course.id}`}>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </Link>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(course.id)}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}
