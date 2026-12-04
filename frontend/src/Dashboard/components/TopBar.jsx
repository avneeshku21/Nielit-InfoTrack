import React from 'react';
import { Menu, Bell, Sun, Moon, Search, ShieldCheck, GraduationCap } from 'lucide-react';
import { useAuth } from "../../context/AuthProvider";
import { useTheme } from "../../context/ThemeContext";

const SECTION_LABELS = {
  Dashboard:        'Dashboard',
  MyCourses:        'My Courses',
  CreateCourse:     'Create Course',
  MyProfile:        'My Profile',
  StudentHome:      'Student Dashboard',
  StudentCourses:   'Browse Courses',
  StudentResults:   'Results',
  StudentContests:  'Coding Contests',
  StudentSchedule:  'Class Schedule',
};

export default function TopBar({ activeSection, onCommandPaletteOpen, onMobileMenuOpen, viewMode, setViewMode }) {
  const { profile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isAdmin = profile?.role === "Admin";

  const avatarUrl =
    profile?.photo?.url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'U')}&background=4f46e5&color=fff`;

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center gap-3 px-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">

      {/* Mobile hamburger */}
      <button
        onClick={onMobileMenuOpen}
        className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-xs text-slate-400 hidden sm:block">Dashboard</span>
        <span className="text-xs text-slate-300 dark:text-slate-600 hidden sm:block">/</span>
        <span className="text-sm font-semibold text-slate-900 dark:text-white">
          {SECTION_LABELS[activeSection] || activeSection}
        </span>
      </div>

      {/* ── View Mode Switcher — Admin only ── */}
      {isAdmin && setViewMode && (
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full p-0.5 ml-1 flex-shrink-0">
          <button
            onClick={() => setViewMode("admin")}
            title="Switch to Admin Dashboard"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              viewMode === "admin"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            <ShieldCheck size={12} />
            <span className="hidden sm:inline">Admin</span>
          </button>
          <button
            onClick={() => setViewMode("student")}
            title="Preview Student Dashboard"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              viewMode === "student"
                ? "bg-emerald-500 text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            <GraduationCap size={12} />
            <span className="hidden sm:inline">Student</span>
          </button>
        </div>
      )}

      {/* Search bar — desktop */}
      <div className="hidden sm:flex flex-1 justify-center max-w-md mx-auto">
        <button
          onClick={onCommandPaletteOpen}
          className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:border-indigo-300 dark:hover:border-indigo-600 hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm"
        >
          <Search size={14} />
          <span className="flex-1 text-left text-slate-400">Search courses, students...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded text-slate-400">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 ml-auto sm:ml-0">
        {/* Mobile search */}
        <button
          onClick={onCommandPaletteOpen}
          className="sm:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          aria-label="Search"
        >
          <Search size={18} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center leading-none">
            3
          </span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Avatar */}
        <img
          src={avatarUrl}
          alt="avatar"
          className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-100 dark:ring-indigo-900 ml-1 cursor-pointer"
        />
      </div>
    </header>
  );
}

