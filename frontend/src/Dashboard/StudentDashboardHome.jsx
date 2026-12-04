import React, { useMemo } from "react";
import {
  BookOpen, Trophy, Calendar, BarChart2,
  ArrowRight, ExternalLink, GraduationCap,
} from "lucide-react";
import { useAuth } from "../context/AuthProvider";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const dateStr = new Date().toLocaleDateString("en-IN", {
  weekday: "long", year: "numeric", month: "long", day: "numeric",
});

const QUICK_ACTIONS = [
  {
    label:       "Browse Courses",
    description: "Explore all courses",
    icon:        BookOpen,
    section:     "StudentCourses",
    iconBg:      "bg-indigo-100 dark:bg-indigo-900/40",
    iconColor:   "text-indigo-600 dark:text-indigo-400",
  },
  {
    label:       "My Results",
    description: "View grade reports",
    icon:        BarChart2,
    section:     "StudentResults",
    iconBg:      "bg-emerald-100 dark:bg-emerald-900/40",
    iconColor:   "text-emerald-600 dark:text-emerald-400",
  },
  {
    label:       "Coding Contests",
    description: "Live & upcoming",
    icon:        Trophy,
    section:     "StudentContests",
    iconBg:      "bg-amber-100 dark:bg-amber-900/40",
    iconColor:   "text-amber-600 dark:text-amber-400",
  },
  {
    label:       "Class Schedule",
    description: "View timetable",
    icon:        Calendar,
    section:     "StudentSchedule",
    iconBg:      "bg-violet-100 dark:bg-violet-900/40",
    iconColor:   "text-violet-600 dark:text-violet-400",
  },
];

const STATS = [
  { label: "Available Courses", key: "courses",  colorClass: "text-indigo-600 dark:text-indigo-400" },
  { label: "Active Batches",    value: 4,         colorClass: "text-emerald-600 dark:text-emerald-400" },
  { label: "Live Contests",     value: "12+",     colorClass: "text-amber-600 dark:text-amber-400" },
  { label: "Avg. Grade",        value: "—",       colorClass: "text-violet-600 dark:text-violet-400" },
];

export default function StudentDashboardHome({ setActiveSection }) {
  const { profile, courses } = useAuth();
  const courseCount = Array.isArray(courses) ? courses.length : 0;
  const firstName   = profile?.name?.split(" ")[0] || "Student";

  const recentCourses = useMemo(
    () => (Array.isArray(courses) ? courses.slice(0, 6) : []),
    [courses]
  );

  return (
    <div className="space-y-5">

      {/* ── Welcome banner ── */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 p-5">
        <div className="relative z-10">
          <p className="text-sm text-emerald-100">{dateStr}</p>
          <h1 className="text-2xl font-bold text-white mt-0.5">
            {greeting()}, {firstName}! 🎓
          </h1>
          <p className="text-sm text-emerald-100 mt-1 opacity-90">
            {courseCount} course{courseCount !== 1 ? "s" : ""} available to explore.
          </p>
        </div>
        <GraduationCap
          size={120}
          className="absolute -right-4 -bottom-4 text-white opacity-10 pointer-events-none"
        />
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.colorClass}`}>
              {s.key === "courses" ? courseCount : s.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Quick access ── */}
      <div className="card p-5">
        <h2 className="font-semibold text-slate-900 dark:text-white text-sm mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.label}
                onClick={() => setActiveSection(a.section)}
                className="flex flex-col items-start gap-3 p-3.5 rounded-xl border border-slate-200
                           dark:border-slate-700 bg-white dark:bg-slate-900
                           hover:border-indigo-300 dark:hover:border-indigo-700
                           hover:shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50
                           transition-all duration-150 text-left"
              >
                <span className={`flex items-center justify-center w-9 h-9 rounded-xl ${a.iconBg}`}>
                  <Icon size={18} className={a.iconColor} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-tight">
                    {a.label}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{a.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Available courses ── */}
      <div className="card">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Available Courses</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Showing {recentCourses.length} of {courseCount}
            </p>
          </div>
          <button
            onClick={() => setActiveSection("StudentCourses")}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>

        {recentCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
            {recentCourses.map((course) => (
              <button
                key={course._id}
                onClick={() => window.open(`/courses/${course._id}`, "_blank")}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800
                           hover:border-indigo-200 dark:hover:border-indigo-800
                           hover:shadow-md transition-all duration-200 bg-white dark:bg-slate-900
                           text-left w-full"
              >
                <div className="h-32 bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                  {course.courseImg?.url ? (
                    <img
                      src={course.courseImg.url}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen size={24} className="text-slate-300 dark:text-slate-600" />
                    </div>
                  )}
                  <div className="absolute top-2 left-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-600/90 text-white">
                      {course.category || "General"}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm line-clamp-1">
                    {course.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <ExternalLink size={10} /> Click to view details
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 mx-auto mb-4">
              <BookOpen size={22} className="text-indigo-500" />
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No courses available yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
