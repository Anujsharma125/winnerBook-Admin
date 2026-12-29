import { useMemo, useState } from "react";
import { ADMIN_COURSES } from "../../data/dashboardData";
import { CourseFormModal } from "./components/CourseFormModal";
import { CoursesTable } from "./components/CoursesTable";
import { CoursesToolbar } from "./components/CoursesToolbar";
const CATEGORY_TONES = {
  SSC: "amber",
  Railways: "blue",
  UPSC: "navy",
  Banking: "green",
  "State Exams": "purple"
};
function buildThumbnailCode(name, category) {
  if (category.trim().length > 0 && category.trim().length <= 8) {
    return category.trim().toUpperCase();
  }
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0].slice(0, 3)} ${words[1].slice(0, 3)}`.toUpperCase();
  }
  return (words[0] ?? "CRS").slice(0, 6).toUpperCase();
}
function CoursesPage() {
  const [courses, setCourses] = useState(ADMIN_COURSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((course) => course.name.toLowerCase().includes(q));
  }, [courses, searchQuery]);
  const handleOpenCreateModal = () => {
    setEditingCourse(null);
    setIsModalOpen(true);
  };
  const handleOpenEditModal = (course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCourse(null);
  };
  const handleFormSubmit = (values) => {
    if (editingCourse) {
      setCourses(
        (prev) => prev.map(
          (course) => course.id === editingCourse.id ? {
            ...course,
            ...values,
            thumbnailTone: CATEGORY_TONES[values.category] ?? course.thumbnailTone
          } : course
        )
      );
    } else {
      const newCourse = {
        id: `course-${Date.now()}`,
        ...values,
        thumbnailCode: buildThumbnailCode(values.name, values.category),
        thumbnailTone: CATEGORY_TONES[values.category] ?? "blue"
      };
      setCourses((prev) => [newCourse, ...prev]);
    }
    handleCloseModal();
  };
  return <main className="flex-1 px-5 py-6 sm:px-7" aria-label="Courses management">
      <CoursesToolbar
    searchQuery={searchQuery}
    onSearchChange={setSearchQuery}
    onCreateCourseClick={handleOpenCreateModal}
    totalCount={filteredCourses.length}
  />

      <CoursesTable
    courses={filteredCourses}
    onEditCourse={handleOpenEditModal}
  />

      <CourseFormModal
    isOpen={isModalOpen}
    initialCourse={editingCourse}
    onClose={handleCloseModal}
    onSubmit={handleFormSubmit}
  />
    </main>;
}
export {
  CoursesPage
};
