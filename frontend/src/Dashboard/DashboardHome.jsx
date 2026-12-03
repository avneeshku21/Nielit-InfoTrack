import React, { useMemo } from "react";
import {
  BookOpen, Users, TrendingUp, Star, PlusCircle, ArrowRight, ExternalLink,
  Layers, User, BarChart2,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useAuth } from "../context/AuthProvider";
import KPICard from "./components/KPICard";

// ── Mock chart data ──────────────────────────────────────────────────────────
const enrollmentData = [
  { day: "Mon", enrollments: 12 },
  { day: "Tue", enrollments: 19 },
  { day: "Wed", enrollments: 15 },
  { day: "Thu", enrollments: 27 },
  { day: "Fri", enrollments: 22 },
  { day: "Sat", enrollments: 35 },
  { day: "Sun", enrollments: 28 },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const dateStr = new Date().toLocaleDateString("en-IN", {
  weekday: "long", year: "numeric", month: "long", day: "numeric",
});

// ── Custom Tooltip for chart ─────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 dark:bg-slate-800 text-white px-3 py-2 rounded-lg shadow-xl text-xs">
      <p className="font-semibold mb-0.5">{label}</p>
      <p className="text-indigo-300">{payload[0].value} enrollments</p>
    </div>
  );
}

export default function DashboardHome({ setActiveSection }) {
  const { profile, courses } = useAuth();
  const courseCount = Array.isArray(courses) ? courses.length : 0;
  const firstName = profile?.name?.split(" ")[0] || "Admin";

  const recentCourses = useMemo(
    () => (Array.isArray(courses) ? courses.slice(0, 4) : []),
    [courses]
  );

  // ── KPI data ─────────────────────────────────────────────────────────────
  const kpis = [
    { title: "Total Courses",     value: courseCount, icon: BookOpen,   trend: "+2 this month", trendUp: true,  color: "indigo"  },
    { title: "Total Students",    value: "1,240",      icon: Users,      trend: "+12%",          trendUp: true,  color: "emerald" },
    { title: "Total Enrollments", value: "3,892",      icon: TrendingUp, trend: "+8%",           trendUp: true,  color: "violet"  },
    { title: "Avg Rating",        value: "4.7 ★",     icon: Star,       trend: "+0.2",          trendUp: true,  color: "amber"   },
  ];

  // ── Quick Actions — NOTE: section names MUST match Dashboard.jsx switch ──
  const quickActions = [
    {
      label:       "Create Course",
      description: "Add a new course",
      icon:        PlusCircle,
      section:     "CreateCourse",   // ← PascalCase to match Dashboard.jsx
      iconBg:      "bg-indigo-100 dark:bg-indigo-900/40",
      iconColor:   "text-indigo-600 dark:text-indigo-400",
    },
    {
      label:       "My Courses",
      description: "Manage your courses",
      icon:        Layers,
      section:     "MyCourses",      // ← PascalCase
      iconBg:      "bg-emerald-100 dark:bg-emerald-900/40",
      iconColor:   "text-emerald-600 dark:text-emerald-400",
    },
    {
      label:       "My Profile",
      description: "Edit profile info",
      icon:        User,
      section:     "MyProfile",      // ← PascalCase
      iconBg:      "bg-violet-100 dark:bg-violet-900/40",
      iconColor:   "text-violet-600 dark:text-violet-400",
    },
    {
      label:       "Public Website",
      description: "View live site",
      icon:        ExternalLink,
      href:        "/",
      iconBg:      "bg-slate-100 dark:bg-slate-800",
      iconColor:   "text-slate-600 dark:text-slate-400",
    },
  ];

  return (
    <div className="space-y-5">

      {/* ── Welcome Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{dateStr}</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {greeting()}, {firstName}! 👋
          </h1>
        </div>
        <button
          onClick={() => setActiveSection("CreateCourse")}
          className="btn-primary self-start sm:self-auto shadow-sm shadow-indigo-200 dark:shadow-none"
        >
          <PlusCircle size={16} /> Create Course
        </button>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <KPICard key={k.title} {...k} />
        ))}
      </div>

      {/* ── Chart + Quick Actions ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Area Chart */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Enrollment Trends</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Last 7 days</p>
            </div>
            <span className="badge-green text-xs font-semibold">+18% ↑</span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}   />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="enrollments"
                  stroke="#6366f1" strokeWidth={2.5}
                  fill="url(#enrollGrad)" dot={false}
                  activeDot={{ r: 5, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Quick Actions — REDESIGNED ── */}
        <div className="card p-5">
          <h2 className="font-semibold text-slate-900 dark:text-white text-sm mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((a) => {
              const Icon = a.icon;
              const handleClick = () => {
                if (a.href) window.location.href = a.href;
                else setActiveSection(a.section); // ← uses correct PascalCase
              };
              return (
                <button
                  key={a.label}
                  onClick={handleClick}
                  className="flex flex-col items-start gap-3 p-3.5 rounded-xl border border-slate-200
                             dark:border-slate-700 bg-white dark:bg-slate-900
                             hover:border-indigo-300 dark:hover:border-indigo-700
                             hover:shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50
                             transition-all duration-150 group text-left"
                >
                  {/* Icon badge */}
                  <span className={`flex items-center justify-center w-9 h-9 rounded-xl ${a.iconBg}`}>
                    <Icon size={18} className={a.iconColor} />
                  </span>
                  {/* Label */}
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-tight">
                      {a.label}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">
                      {a.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Recent Courses ── */}
      <div className="card">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Recent Courses</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {courseCount} course{courseCount !== 1 ? "s" : ""} total
            </p>
          </div>
          <button
            onClick={() => setActiveSection("MyCourses")}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>

        {recentCourses.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentCourses.map((course) => (
              <div
                key={course._id}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700">
                  {course.courseImg?.url ? (
                    <img src={course.courseImg.url} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen size={16} className="text-slate-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{course.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{course.category}</p>
                </div>
                <span className="badge-indigo hidden sm:inline-flex">{course.category}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 mx-auto mb-4">
              <BookOpen size={22} className="text-indigo-500" />
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">No courses yet</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Create your first course to get started</p>
            <button onClick={() => setActiveSection("CreateCourse")} className="btn-primary text-xs">
              <PlusCircle size={14} /> Create Course
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
