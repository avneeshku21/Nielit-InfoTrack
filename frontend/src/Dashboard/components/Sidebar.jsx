import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard, BookOpen, PlusCircle, User, LogOut,
  ChevronLeft, ChevronRight, Moon, Sun, ExternalLink,
  Trophy, Calendar, BarChart2,
} from 'lucide-react';
import { useAuth } from "../../context/AuthProvider";
import { useTheme } from "../../context/ThemeContext";
import { API_URL } from "../../config/api.js";
import axios from 'axios';

const ADMIN_NAV_GROUPS = [
  {
    label: 'MAIN',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard',     section: 'Dashboard'    },
      { icon: BookOpen,        label: 'My Courses',    section: 'MyCourses'    },
    ],
  },
  {
    label: 'TEACHING',
    items: [
      { icon: PlusCircle, label: 'Create Course', section: 'CreateCourse' },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { icon: User, label: 'My Profile', section: 'MyProfile' },
    ],
  },
];

const STUDENT_NAV_GROUPS = [
  {
    label: 'MAIN',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', section: 'StudentHome'    },
      { icon: BookOpen,        label: 'Courses',   section: 'StudentCourses' },
    ],
  },
  {
    label: 'ACADEMICS',
    items: [
      { icon: BarChart2, label: 'Results',  section: 'StudentResults'  },
      { icon: Calendar,  label: 'Schedule', section: 'StudentSchedule' },
    ],
  },
  {
    label: 'EXPLORE',
    items: [
      { icon: Trophy, label: 'Contests', section: 'StudentContests' },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { icon: User, label: 'My Profile', section: 'MyProfile' },
    ],
  },
];

function SidebarContent({ isExpanded, collapsed, setCollapsed, activeSection, setActiveSection, setIsMobileOpen, showToggle, viewMode }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const { profile, setIsAuthenticated, setProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navGroups = viewMode === 'student' ? STUDENT_NAV_GROUPS : ADMIN_NAV_GROUPS;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(`${API_URL}/api/users/logout`, { withCredentials: true });
    } catch (_) {}
    setProfile(null);
    setIsAuthenticated(false);
    window.location.href = '/';
  };

  const avatarUrl =
    profile?.photo?.url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'U')}&background=4f46e5&color=fff`;

  return (
    <div
      className={`flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 ${
        isExpanded ? 'w-[240px]' : 'w-[68px]'
      }`}
    >
      {/* Logo + toggle */}
      <div className="flex items-center justify-between h-16 px-3 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm select-none">
            NI
          </div>
          {isExpanded && (
            <span className="font-semibold text-slate-900 dark:text-white truncate text-sm">NIELIT</span>
          )}
        </div>
        {showToggle && (
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        )}
      </div>

      {/* Student view indicator band */}
      {viewMode === 'student' && isExpanded && (
        <div className="mx-3 mt-2 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
          <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
            Student Preview
          </span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-3">
            {isExpanded && (
              <p className="px-4 mb-1 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = activeSection === item.section;
              return (
                <div key={item.section} className="relative group px-2 my-0.5">
                  <button
                    onClick={() => {
                      setActiveSection(item.section);
                      setIsMobileOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                      !isExpanded ? 'justify-center' : ''
                    } ${
                      isActive
                        ? viewMode === 'student'
                          ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                          : 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <item.icon size={18} className="flex-shrink-0" />
                    {isExpanded && <span className="truncate">{item.label}</span>}
                  </button>
                  {!isExpanded && (
                    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-md shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-[60] transition-opacity duration-150">
                      {item.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Profile card */}
      <div
        className="border-t border-slate-200 dark:border-slate-800 p-2 flex-shrink-0"
        ref={profileRef}
      >
        <div className="relative">
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className={`w-full flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
              !isExpanded ? 'justify-center' : ''
            }`}
          >
            <img
              src={avatarUrl}
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-indigo-100 dark:ring-indigo-900"
            />
            {isExpanded && (
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate leading-tight">
                  {profile?.name || 'User'}
                </p>
                <p className="text-xs text-slate-500 truncate leading-tight capitalize">
                  {profile?.role || 'user'}
                </p>
              </div>
            )}
          </button>

          {profileOpen && (
            <div
              className={`absolute bottom-full mb-1 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 min-w-[180px] ${
                !isExpanded ? 'left-full ml-2 bottom-auto' : 'left-0 right-0'
              }`}
            >
              <button
                onClick={() => {
                  setActiveSection('MyProfile');
                  setProfileOpen(false);
                  setIsMobileOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <User size={14} /> Profile
              </button>
              <button
                onClick={() => { toggleTheme(); setProfileOpen(false); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <ExternalLink size={14} /> Go to Website
              </a>
              <div className="border-t border-slate-200 dark:border-slate-700" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ activeSection, setActiveSection, isMobileOpen, setIsMobileOpen, collapsed, setCollapsed, viewMode }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full z-40">
        <SidebarContent
          isExpanded={!collapsed}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          setIsMobileOpen={setIsMobileOpen}
          showToggle={true}
          viewMode={viewMode}
        />
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="relative z-10">
            <SidebarContent
              isExpanded={true}
              collapsed={false}
              setCollapsed={setCollapsed}
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              setIsMobileOpen={setIsMobileOpen}
              showToggle={false}
              viewMode={viewMode}
            />
          </aside>
        </div>
      )}
    </>
  );
}

