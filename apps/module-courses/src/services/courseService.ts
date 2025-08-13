import { Course, CreateCourseData } from "../types";

// Mock API service for course management
class CourseService {
  private courses: Course[] = [
    {
      id: "1",
      title: "React Fundamentals",
      description: "Learn the basics of React including components, state, and props. Perfect for beginners who want to start their React journey.",
      instructor: "John Doe",
      duration: "8 hours",
      level: "Beginner",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      tags: ["React", "JavaScript", "Frontend"],
      rating: 4.5,
      studentsEnrolled: 1250,
      createdAt: "2024-01-15",
      updatedAt: "2024-01-15"
    },
    {
      id: "2",
      title: "Advanced JavaScript",
      description: "Deep dive into advanced JavaScript concepts including closures, prototypes, async/await, and modern ES6+ features.",
      instructor: "Jane Smith",
      duration: "12 hours",
      level: "Advanced",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=300&h=200&fit=crop",
      tags: ["JavaScript", "Programming", "Advanced"],
      rating: 4.8,
      studentsEnrolled: 850,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-10"
    },
    {
      id: "3",
      title: "Node.js Backend Development",
      description: "Build scalable backend applications with Node.js, Express, and MongoDB. Learn REST APIs and authentication.",
      instructor: "Mike Johnson",
      duration: "15 hours",
      level: "Intermediate",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop",
      tags: ["Node.js", "Backend", "API"],
      rating: 4.6,
      studentsEnrolled: 920,
      createdAt: "2024-01-05",
      updatedAt: "2024-01-05"
    },
    {
      id: "4",
      title: "TypeScript Mastery",
      description: "Master TypeScript from basics to advanced concepts. Learn type systems, generics, and how to use TypeScript with React.",
      instructor: "Sarah Wilson",
      duration: "10 hours",
      level: "Intermediate",
      price: 69.99,
      image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=300&h=200&fit=crop",
      tags: ["TypeScript", "JavaScript", "Types"],
      rating: 4.7,
      studentsEnrolled: 680,
      createdAt: "2024-01-20",
      updatedAt: "2024-01-20"
    }
  ];

  // Get all courses with optional filtering
  async getAllCourses(): Promise<Course[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...this.courses];
  }

  // Get single course by ID
  async getCourseById(id: string): Promise<Course | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.courses.find(course => course.id === id) || null;
  }

  // Create new course
  async createCourse(courseData: CreateCourseData): Promise<Course> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newCourse: Course = {
      ...courseData,
      id: Date.now().toString(),
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop",
      rating: 0,
      studentsEnrolled: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  // Update existing course
  async updateCourse(id: string, courseData: Partial<CreateCourseData>): Promise<Course | null> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const courseIndex = this.courses.findIndex(course => course.id === id);
    if (courseIndex === -1) return null;

    this.courses[courseIndex] = {
      ...this.courses[courseIndex],
      ...courseData,
      updatedAt: new Date().toISOString().split('T')[0]
    };

    return this.courses[courseIndex];
  }

  // Delete course
  async deleteCourse(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const courseIndex = this.courses.findIndex(course => course.id === id);
    if (courseIndex === -1) return false;

    this.courses.splice(courseIndex, 1);
    return true;
  }

  // Search courses
  async searchCourses(query: string): Promise<Course[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const lowerQuery = query.toLowerCase();
    return this.courses.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.instructor.toLowerCase().includes(lowerQuery) ||
      course.tags.some((tag: string) => tag.toLowerCase().includes(lowerQuery))
    );
  }
}

// Export singleton instance
export const courseService = new CourseService();
