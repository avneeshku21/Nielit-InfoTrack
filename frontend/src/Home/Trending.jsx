// src/Home/Trending.jsx
import React from "react";
import { useAuth } from "../context/AuthProvider";
import { CourseCarouselBlock } from "./CourseCarousel";

function Trending() {
  const { courses, loading } = useAuth();

  return (
    <CourseCarouselBlock
      title="Trending"
      courses={courses || []}
      loading={loading}
      accent="linear-gradient(180deg, #a78bfa, #818cf8)"
    />
  );
}

export default Trending;