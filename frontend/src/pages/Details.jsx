import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeft, Pencil, Trash2, BookOpen, Calendar, Tag,
  User, ChevronRight, AlertCircle, RefreshCw, Share2,
} from "lucide-react";
import { useAuth } from "../context/AuthProvider";
import { API_URL } from "../config/api.js";
import ConfirmModal from "../Dashboard/components/ConfirmModal";

// ── Helpers ──────────────────────────────────────────────────────────────────
const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : null;

// ── Loading Skeleton ──────────────────────────────────────────────────────────
function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 animate-pulse">
      {/* Top bar skeleton */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-14" />

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Hero image */}
        <div className="w-full h-72 bg-slate-200 dark:bg-slate-800 rounded-2xl" />

        {/* Title + badge */}
        <div className="space-y-3">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-full w-2/3" />
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-1/2" />
        </div>

        {/* Content */}
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full" style={{ width: `${90 - i * 10}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Error / Empty states ──────────────────────────────────────────────────────
function ErrorState({ type, onRetry, navigate }) {
  const configs = {
    invalid: {
      icon:  <AlertCircle size={40} className="text-amber-500" />,
      title: "Invalid Course ID",
      desc:  "The URL contains an invalid course identifier.",
      action: null,
    },
    notfound: {
      icon:  <BookOpen size={40} className="text-slate-400" />,
      title: "Course Not Found",
      desc:  "This course may have been deleted or the link is broken.",
      action: null,
    },
    error: {
      icon:  <AlertCircle size={40} className="text-red-500" />,
      title: "Something went wrong",
      desc:  "We couldn't load this course. Please try again.",
      action: (
        <button onClick={onRetry} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors">
          <RefreshCw size={15} /> Try Again
        </button>
      ),
    },
  };
  const cfg = configs[type] || configs.error;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-5 px-4">
      <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        {cfg.icon}
      </div>
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{cfg.title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">{cfg.desc}</p>
      </div>
      <div className="flex items-center gap-3">
        {cfg.action}
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft size={15} /> Go Home
        </button>
      </div>
    </div>
  );
}

// ── Main Detail Page ──────────────────────────────────────────────────────────
export default function Detail() {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const { profile, isAuthenticated } = useAuth();

  const [course,      setCourse]      = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [errorType,   setErrorType]   = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting,    setDeleting]    = useState(false);
  const [activeTab,   setActiveTab]   = useState("overview");

  const isAdmin = isAuthenticated && profile?.role === "Admin";

  const fetchCourse = useCallback(async () => {
    if (!isValidObjectId(id)) { setErrorType("invalid"); setLoading(false); return; }
    setLoading(true); setErrorType(null);
    try {
      const { data } = await axios.get(`${API_URL}/api/courses/singleCourse/${id}`, {
        withCredentials: true,
      });
      setCourse(data);
    } catch (err) {
      setErrorType(err.response?.status === 404 ? "notfound" : "error");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchCourse(); }, [fetchCourse]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await axios.delete(`${API_URL}/api/courses/delete/${id}`, { withCredentials: true });
      toast.success("Course deleted successfully");
      navigate("/dashboard");
    } catch {
      toast.error("Failed to delete course");
    } finally {
      setDeleting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  // ── Loading / Error ───────────────────────────────────────────────────────
  if (loading)             return <DetailSkeleton />;
  if (errorType)           return <ErrorState type={errorType} onRetry={fetchCourse} navigate={navigate} />;
  if (!course)             return <ErrorState type="notfound" navigate={navigate} />;

  const updatedLabel = formatDate(course.updatedAt || course.createdAt);

  const TABS = [
    { id: "overview",   label: "Overview"   },
    { id: "instructor", label: "Instructor" },
  ];

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">

      {/* ── Sticky top bar ── */}
      <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-3">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm flex-1 min-w-0">
            <Link to="/courses" className="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap">
              Courses
            </Link>
            <ChevronRight size={14} className="text-slate-300 dark:text-slate-600 flex-shrink-0" />
            <span className="font-semibold text-slate-900 dark:text-white truncate">{course.title}</span>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Copy link"
              aria-label="Share course link"
            >
              <Share2 size={16} />
            </button>

            {isAdmin && (
              <>
                <Link
                  to={`/courses/update/${id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  <Pencil size={14} /> Edit
                </Link>
                <button
                  onClick={() => setDeleteModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                  aria-label="Delete course"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Hero thumbnail ── */}
      <div className="relative w-full bg-slate-900 overflow-hidden" style={{ maxHeight: "420px" }}>
        {course.courseImg?.url ? (
          <img
            src={course.courseImg.url}
            alt={course.title}
            className="w-full object-cover"
            style={{ maxHeight: "420px", width: "100%", objectPosition: "center" }}
          />
        ) : (
          <div className="w-full h-64 flex items-center justify-center bg-gradient-to-br from-indigo-900 to-slate-900">
            <BookOpen size={48} className="text-indigo-300" />
          </div>
        )}
        {/* Gradient overlay at bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(2,6,23,0.85) 0%, transparent 50%)" }}
        />
        {/* Category badge over image */}
        <div className="absolute bottom-5 left-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white shadow-lg">
            <Tag size={11} /> {course.category}
          </span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Left: Title + Tabs ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Title block */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight mb-3">
                {course.title}
              </h1>
              {updatedLabel && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar size={13} />
                  <span>Last updated {updatedLabel}</span>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 dark:border-slate-800">
              <div className="flex gap-0">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? "border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400"
                        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Tab: Overview ── */}
            {activeTab === "overview" && (
              <div className="space-y-6">

                {/* Description */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                  <h2 className="font-semibold text-slate-900 dark:text-white text-base mb-3 flex items-center gap-2">
                    <BookOpen size={18} className="text-indigo-500" />
                    Course Description
                  </h2>
                  {course.about ? (
                    <div
                      className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{ __html: course.about }}
                    />
                  ) : (
                    <p className="text-sm text-slate-400 italic">No description provided.</p>
                  )}
                </div>

                {/* What you will gain */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-100 dark:border-indigo-900/50 rounded-xl p-6">
                  <h2 className="font-semibold text-slate-900 dark:text-white text-base mb-4">
                    What You'll Learn
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Master core concepts from scratch",
                      "Build real-world projects",
                      "Industry best practices",
                      "Hands-on exercises included",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mt-0.5">
                          <span className="text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">✓</span>
                        </span>
                        <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Tab: Instructor ── */}
            {activeTab === "instructor" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                <h2 className="font-semibold text-slate-900 dark:text-white text-base mb-5 flex items-center gap-2">
                  <User size={18} className="text-indigo-500" />
                  About the Instructor
                </h2>
                <div className="flex items-start gap-5">
                  <img
                    src={
                      course.adminPhoto ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(course.adminName || "I")}&background=4f46e5&color=fff&size=100`
                    }
                    alt={course.adminName || "Instructor"}
                    className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-100 dark:ring-indigo-900/40 flex-shrink-0"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(course.adminName || "I")}&background=4f46e5&color=fff&size=100`;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                      {course.adminName || "Instructor"}
                    </h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                      Course Instructor
                    </span>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                      Expert instructor at NIELIT Delhi, dedicated to delivering high-quality educational content.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── Right: Summary card (sticky on desktop) ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">

                {/* Thumbnail in card */}
                <div className="h-44 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {course.courseImg?.url ? (
                    <img src={course.courseImg.url} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen size={28} className="text-slate-400" />
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Category</p>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                      {course.category}
                    </span>
                  </div>

                  {updatedLabel && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Last Updated</p>
                      <p className="text-sm text-slate-900 dark:text-white font-medium">{updatedLabel}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Instructor</p>
                    <div className="flex items-center gap-2">
                      <img
                        src={
                          course.adminPhoto ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(course.adminName || "I")}&background=4f46e5&color=fff`
                        }
                        alt={course.adminName || "Instructor"}
                        className="w-7 h-7 rounded-full object-cover"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(course.adminName || "I")}&background=4f46e5&color=fff`;
                        }}
                      />
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{course.adminName || "Instructor"}</span>
                    </div>
                  </div>

                  {/* Admin CTA */}
                  {isAdmin && (
                    <div className="pt-2 space-y-2">
                      <Link
                        to={`/courses/update/${id}`}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                      >
                        <Pencil size={15} /> Edit This Course
                      </Link>
                      <button
                        onClick={() => setDeleteModal(true)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <Trash2 size={15} /> Delete Course
                      </button>
                    </div>
                  )}

                  {/* Non-admin: Back to courses */}
                  {!isAdmin && (
                    <Link
                      to="/courses"
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <ArrowLeft size={15} /> Browse All Courses
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Confirm Delete Modal ── */}
      <ConfirmModal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete this course?"
        message={`"${course.title}" will be permanently deleted. This action cannot be undone.`}
        confirmLabel={deleting ? "Deleting…" : "Delete Course"}
        confirmVariant="danger"
      />
    </div>
  );
}
