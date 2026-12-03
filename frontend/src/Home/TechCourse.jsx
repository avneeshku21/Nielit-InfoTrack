// src/Home/TechCourse.jsx
import React from "react";
import { useAuth } from "../context/AuthProvider";
import { CourseCarouselBlock } from "./CourseCarousel";

function TechCourse() {
  const { courses, loading } = useAuth();

  return (
    <CourseCarouselBlock
      title="Technical"
      courses={courses || []}
      loading={loading}
      accent="linear-gradient(180deg, #6366f1, #4f46e5)"
    />
  );
}

export default TechCourse;