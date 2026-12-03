import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  BookOpen, PlusCircle, Search, Grid3X3, List,
  Pencil, Trash2, Eye, Calendar,
} from "lucide-react";
import { API_URL } from "../config/api.js";
import EmptyState   from "./components/EmptyState";
import SkeletonCard from "./components/SkeletonCard";
import ConfirmModal from "./components/ConfirmModal";

// ── Course Card (Grid) ───────────────────────────────────────────────────────
function CourseCard({ course, onDelete }) {
  const dateLabel = course.createdAt
    ? new Date(course.createdAt).toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric",
      })
    : null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                    rounded-xl overflow-hidden flex flex-col
                    hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800
                    transition-all duration-200 group">

      {/* ── Thumbnail ── */}
      <div className="relative h-40 bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
        {course.courseImg?.url ? (
          <img
            src={course.courseImg.url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <BookOpen size={28} className="text-slate-300 dark:text-slate-600" />
            <span className="text-xs text-slate-400">No image</span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold
                           bg-indigo-600/90 backdrop-blur-sm text-white shadow-sm">
            {course.category || "General"}
          </span>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-col flex-1 px-4 pt-3 pb-4 gap-2">

        {/* Title */}
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 flex-1">
          {course.title}
        </h3>

        {/* Date */}
        {dateLabel && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <Calendar size={12} />
            <span>{dateLabel}</span>
          </div>
        )}

        {/* ── Action buttons — always visible, never hidden ── */}
        <div className="flex items-center gap-2 mt-1 pt-3 border-t border-slate-100 dark:border-slate-800">

          {/* Edit */}
          <Link
            to={`/courses/update/${course._id}`}
            className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg
                       border border-indigo-200 dark:border-indigo-800
                       bg-indigo-50 dark:bg-indigo-900/20
                       text-indigo-700 dark:text-indigo-400
                       text-xs font-semibold
                       hover:bg-indigo-100 dark:hover:bg-indigo-900/40
                       transition-colors duration-150"
          >
            <Pencil size={13} />
            Edit
          </Link>

          {/* Preview */}
          <Link
            to={`/courses/${course._id}`}
            className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg
                       border border-slate-200 dark:border-slate-700
                       bg-slate-50 dark:bg-slate-800
                       text-slate-600 dark:text-slate-400
                       text-xs font-semibold
                       hover:bg-slate-100 dark:hover:bg-slate-700
                       transition-colors duration-150"
          >
            <Eye size={13} />
            View
          </Link>

          {/* Delete */}
          <button
            onClick={onDelete}
            className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg
                       border border-red-200 dark:border-red-900
                       bg-red-50 dark:bg-red-900/20
                       text-red-600 dark:text-red-400
                       text-xs font-semibold
                       hover:bg-red-100 dark:hover:bg-red-900/40
                       transition-colors duration-150"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function MyCourses({ setActiveSection }) {
  const [courses,      setCourses]      = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [search,       setSearch]       = useState("");
  const [viewMode,     setViewMode]     = useState("grid");
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/courses/myCourse`, { withCredentials: true })
      .then(r  => setCourses(r.data))
      .catch(() => toast.error("Failed to load courses"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      courses.filter(
        c =>
          c.title?.toLowerCase().includes(search.toLowerCase()) ||
          c.category?.toLowerCase().includes(search.toLowerCase())
      ),
    [courses, search]
  );

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/courses/delete/${id}`, { withCredentials: true });
      setCourses(c => c.filter(x => x._id !== id));
      toast.success("Course deleted successfully");
    } catch {
      toast.error("Failed to delete course");
    }
  };

  return (
    <div className="space-y-5">

      {/* ── Page header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Courses</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading ? "Loading…" : `${courses.length} course${courses.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:ml-auto flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search courses…"
              className="input pl-9 h-9 w-52 text-sm"
            />
          </div>
          {/* Grid / List toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 gap-1">
            <button onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "grid"
                ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"}`}>
              <Grid3X3 size={16} />
            </button>
            <button onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "list"
                ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"}`}>
              <List size={16} />
            </button>
          </div>
          <button
            onClick={() => setActiveSection("CreateCourse")}
            className="btn-primary h-9 text-sm"
          >
            <PlusCircle size={15} /> New Course
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <SkeletonCard count={6} />
        </div>

      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={BookOpen}
            title={search ? "No courses match your search" : "No courses yet"}
            description={
              search
                ? "Try a different search term."
                : "Create your first course and start teaching students."
            }
            actionLabel={search ? undefined : "Create your first course"}
            onAction={search ? undefined : () => setActiveSection("CreateCourse")}
            secondaryLabel={search ? "Clear search" : undefined}
            onSecondary={search ? () => setSearch("") : undefined}
          />
        </div>

      ) : viewMode === "grid" ? (
        /* ── Grid view ── */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(course => (
            <CourseCard
              key={course._id}
              course={course}
              onDelete={() => setDeleteTarget(course._id)}
            />
          ))}
        </div>

      ) : (
        /* ── List view ── */
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left px-5 py-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Course</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide hidden md:table-cell">Category</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide hidden lg:table-cell">Created</th>
                  <th className="px-5 py-3 text-right font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map(course => (
                  <tr key={course._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 border border-slate-200 dark:border-slate-700">
                          {course.courseImg?.url ? (
                            <img src={course.courseImg.url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen size={14} className="text-slate-400" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px] text-sm">
                            {course.title}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="badge-indigo">{course.category}</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400 hidden lg:table-cell">
                      {course.createdAt
                        ? new Date(course.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                        : "—"}
                    </td>
                    {/* Always-visible action buttons in list view too */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/courses/update/${course._id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors">
                          <Pencil size={12} /> Edit
                        </Link>
                        <Link to={`/courses/${course._id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                          <Eye size={12} /> View
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(course._id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Confirm Delete Modal ── */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => handleDelete(deleteTarget)}
        title="Delete course?"
        message="This action cannot be undone. The course and its data will be permanently removed."
        confirmLabel="Delete Course"
        confirmVariant="danger"
      />
    </div>
  );
}
