// src/App.jsx
import React, { useState, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// ── Eagerly loaded (always needed) ──
import Navbar  from "./Components/Navbar.jsx";
import Footer  from "./Components/Footer.jsx";
import Home    from "./Components/Home.jsx";
import Intro   from "./Components/Intro.jsx";

// ── Lazy-loaded pages (code-split per route) ──
const Courses        = lazy(() => import("./pages/Courses.jsx"));
const About          = lazy(() => import("./pages/About.jsx"));
const Contact        = lazy(() => import("./pages/Contact.jsx"));
const Login          = lazy(() => import("./pages/Login.jsx"));
const Register       = lazy(() => import("./pages/Register.jsx"));
const Dashboard      = lazy(() => import("./pages/Dashboard.jsx"));
const Detail         = lazy(() => import("./pages/Details.jsx"));
const Results        = lazy(() => import("./pages/Results.jsx"));
const AllContests    = lazy(() => import("./pages/AllContests.jsx"));
const UserProfile    = lazy(() => import("./pages/UserProfile.jsx"));
const EditProfile    = lazy(() => import("./pages/EditProfile.jsx"));
const CourseSchedule = lazy(() => import("./pages/CourseSchedule.jsx"));
const NotFound       = lazy(() => import("./pages/NotFound.jsx"));
const Update         = lazy(() => import("./Dashboard/Update.jsx"));
const Creator        = lazy(() => import("./Home/Creator.jsx"));

// ── Route loading fallback ───────────────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#050508",
    }}>
      <div style={{
        width: "36px", height: "36px", borderRadius: "50%",
        border: "3px solid rgba(99,102,241,0.2)",
        borderTopColor: "#6366f1",
        animation: "spin 0.7s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function AppContent({ introDone }) {
  const location = useLocation();

  const hideNavbarFooter = ["/dashboard", "/login", "/register"].includes(
    location.pathname
  );

  return (
    <div
      style={{
        opacity: introDone ? 1 : 0,
        transition: introDone ? "opacity 0.6s ease" : "none",
        pointerEvents: introDone ? "auto" : "none",
        minHeight: "100vh",
        background: "#05050c",
      }}
    >
      {!hideNavbarFooter && <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/courses"            element={<Courses />} />
          <Route path="/courses/:id"        element={<Detail />} />
          <Route path="/creators"           element={<Creator />} />
          <Route path="/about"              element={<About />} />
          <Route path="/contact"            element={<Contact />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/register"           element={<Register />} />
          <Route path="/dashboard"          element={<Dashboard />} />
          <Route path="/courses/update/:id" element={<Update />} />
          <Route path="/edit-profile/:id"   element={<EditProfile />} />
          <Route path="/myProfile"          element={<UserProfile />} />
          <Route path="/results"            element={<Results />} />
          <Route path="/contests"           element={<AllContests />} />
          <Route path="/schedule"           element={<CourseSchedule />} />
          <Route path="*"                   element={<NotFound />} />
        </Routes>
      </Suspense>

      {!hideNavbarFooter && <Footer />}
    </div>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = () => {
    setIntroDone(true);
    setTimeout(() => setShowIntro(false), 100);
  };

  return (
    <>
      {showIntro && <Intro onComplete={handleIntroComplete} />}
      <AppContent introDone={introDone} />
    </>
  );
}

export default App;