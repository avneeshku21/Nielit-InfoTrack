import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import DashboardLayout from "../Dashboard/components/DashboardLayout";
import DashboardHome   from "../Dashboard/DashboardHome";
import MyCourses       from "../Dashboard/MyCourses";
import CreateCourse    from "../Dashboard/CreateCourse";
import MyProfile       from "../Dashboard/MyProfile";

export default function Dashboard() {
  const [section, setSection] = useState("Dashboard");
  const { profile, isAuthenticated, loading } = useAuth();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
      </div>
    </div>
  );

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const renderSection = () => {
    switch (section) {
      case "Dashboard":    return <DashboardHome setActiveSection={setSection} />;
      case "MyCourses":    return <MyCourses setActiveSection={setSection} />;
      case "CreateCourse":
        return profile?.role === "Admin"
          ? <CreateCourse onComplete={() => setSection("MyCourses")} />
          : <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <p className="text-slate-500 dark:text-slate-400 mb-3">Only administrators can create courses.</p>
                <button onClick={() => setSection("Dashboard")} className="btn-secondary text-sm">Go to Dashboard</button>
              </div>
            </div>;
      case "MyProfile":    return <MyProfile />;
      default:             return <DashboardHome setActiveSection={setSection} />;
    }
  };

  return (
    <DashboardLayout activeSection={section} setActiveSection={setSection}>
      {renderSection()}
    </DashboardLayout>
  );
}
