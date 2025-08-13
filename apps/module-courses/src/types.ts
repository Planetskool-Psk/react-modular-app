// Course related types and interfaces
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  image: string;
  tags: string[];
  rating: number;
  studentsEnrolled: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseData {
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  tags: string[];
}

export interface CourseFilters {
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  priceRange?: [number, number];
  tags?: string[];
  search?: string;
}
