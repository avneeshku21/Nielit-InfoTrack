import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Camera, User, Mail, Phone, GraduationCap,
  Building2, BookOpen, Award, Link2, Globe,
  Lock, Eye, EyeOff, Save, CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthProvider";
import { API_URL } from "../config/api.js";

// ── Reusable section card ────────────────────────────────────────────────────
function Section({ title, icon: Icon, children }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2.5 mb-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
          <Icon size={16} className="text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="font-semibold text-slate-900 dark:text-white text-sm">{title}</h2>
      </div>
      {children}
    </div>
  );
}

// ── Reusable labelled field ──────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function MyProfile() {
  const { profile, setProfile } = useAuth();
  const fileRef = useRef(null);

  const [saving,       setSaving]       = useState(false);
  const [showPass,     setShowPass]     = useState(false);
  const [photoFile,    setPhotoFile]    = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [errors,       setErrors]       = useState({});

  const [form, setForm] = useState({
    name: "", email: "", phone: "", education: "",
    college: "", currentCourse: "", cgpa: "",
    linkedin: "", github: "", portfolio: "",
    password: "", confirmPassword: "",
  });

  // Pre-fill form from profile context
  useEffect(() => {
    if (!profile) return;
    setForm(prev => ({
      ...prev,
      name:          profile.name          || "",
      email:         profile.email         || "",
      phone:         profile.phone         || "",
      education:     profile.education     || "",
      college:       profile.college       || "",
      currentCourse: profile.currentCourse || "",
      cgpa:          profile.cgpa != null ? String(profile.cgpa) : "",
      linkedin:      profile.socialLinks?.linkedin  || "",
      github:        profile.socialLinks?.github    || "",
      portfolio:     profile.socialLinks?.portfolio || "",
    }));
  }, [profile]);

  const setField = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: "" }));
  };

  // Photo file selection
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed"); return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be under 10 MB"); return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  // Client-side validation
  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (form.password && form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password && form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);

    // Build FormData — only include non-empty fields
    const fd = new FormData();
    if (form.name)          fd.append("name",          form.name);
    if (form.email)         fd.append("email",         form.email);
    if (form.phone)         fd.append("phone",         form.phone);
    if (form.education)     fd.append("education",     form.education);
    if (form.college)       fd.append("college",       form.college);
    if (form.currentCourse) fd.append("currentCourse", form.currentCourse);
    if (form.cgpa)          fd.append("cgpa",          form.cgpa);
    if (form.linkedin)      fd.append("linkedin",      form.linkedin);
    if (form.github)        fd.append("github",        form.github);
    if (form.portfolio)     fd.append("portfolio",     form.portfolio);
    if (form.password)      fd.append("password",      form.password);
    if (photoFile)          fd.append("photo",         photoFile);

    try {
      const { data } = await axios.put(
        `${API_URL}/api/users/myProfile`,
        fd,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // Update global profile context
      setProfile(data.user || data);
      toast.success("Profile updated successfully!");

      // Reset sensitive fields
      setForm(prev => ({ ...prev, password: "", confirmPassword: "" }));
      setPhotoFile(null);
      setPhotoPreview("");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const avatarSrc =
    photoPreview ||
    profile?.photo?.url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || "U")}&background=4f46e5&color=fff&size=200`;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-10">

      {/* Page heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Profile</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Update your personal information and preferences
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">

        {/* ── Avatar card ── */}
        <div className="card p-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

            {/* Avatar with hover overlay */}
            <div className="relative group flex-shrink-0">
              <img
                src={avatarSrc}
                alt={profile?.name || "Profile"}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-100 dark:ring-indigo-900/40"
                onError={e => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || "U")}&background=4f46e5&color=fff&size=200`;
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/50
                           opacity-0 group-hover:opacity-100 transition-opacity text-white"
                aria-label="Change profile photo"
              >
                <Camera size={20} />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </div>

            {/* Name / role info */}
            <div className="flex-1 text-center sm:text-left">
              <p className="font-semibold text-slate-900 dark:text-white text-base">
                {profile?.name || "—"}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {profile?.email || "—"}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <span className="badge-indigo">{profile?.role || "User"}</span>
                {photoPreview && (
                  <span className="badge-amber flex items-center gap-1">
                    <Camera size={11} /> Photo pending save
                  </span>
                )}
              </div>
            </div>

            {/* Change photo button (desktop) */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-secondary text-xs self-start hidden sm:flex"
            >
              <Camera size={14} /> Change Photo
            </button>
          </div>
        </div>

        {/* ── Personal Information ── */}
        <Section title="Personal Information" icon={User}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Field label="Full Name" error={errors.name}>
              <input
                value={form.name}
                onChange={e => setField("name", e.target.value)}
                placeholder="Your full name"
                className={`input ${errors.name ? "border-red-400 focus:ring-red-500" : ""}`}
              />
            </Field>

            <Field label="Email Address" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={e => setField("email", e.target.value)}
                placeholder="your@email.com"
                className={`input ${errors.email ? "border-red-400 focus:ring-red-500" : ""}`}
              />
            </Field>

            <Field label="Phone Number">
              <input
                value={form.phone}
                onChange={e => setField("phone", e.target.value)}
                placeholder="+91 99999 99999"
                className="input"
              />
            </Field>

            <Field label="Education">
              <input
                value={form.education}
                onChange={e => setField("education", e.target.value)}
                placeholder="BCA / MCA / B.Tech…"
                className="input"
              />
            </Field>
          </div>
        </Section>

        {/* ── Academic Information ── */}
        <Section title="Academic Information" icon={GraduationCap}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Field label="College / Institute">
              <div className="relative">
                <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  value={form.college}
                  onChange={e => setField("college", e.target.value)}
                  placeholder="NIELIT Delhi"
                  className="input pl-9"
                />
              </div>
            </Field>

            <Field label="Current Course">
              <div className="relative">
                <BookOpen size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  value={form.currentCourse}
                  onChange={e => setField("currentCourse", e.target.value)}
                  placeholder="Full Stack Development"
                  className="input pl-9"
                />
              </div>
            </Field>

            <Field label="CGPA / Percentage">
              <div className="relative">
                <Award size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  value={form.cgpa}
                  onChange={e => setField("cgpa", e.target.value)}
                  placeholder="8.5 or 85%"
                  className="input pl-9"
                />
              </div>
            </Field>
          </div>
        </Section>

        {/* ── Social Links ── */}
        <Section title="Social Links" icon={Globe}>
          <div className="space-y-3">

            <Field label="LinkedIn Profile URL">
              <div className="relative">
                <Link2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="url"
                  value={form.linkedin}
                  onChange={e => setField("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/yourname"
                  className="input pl-9"
                />
              </div>
            </Field>

            <Field label="GitHub Profile URL">
              <div className="relative">
                <Link2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="url"
                  value={form.github}
                  onChange={e => setField("github", e.target.value)}
                  placeholder="https://github.com/yourname"
                  className="input pl-9"
                />
              </div>
            </Field>

            <Field label="Portfolio Website">
              <div className="relative">
                <Globe size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="url"
                  value={form.portfolio}
                  onChange={e => setField("portfolio", e.target.value)}
                  placeholder="https://yourportfolio.com"
                  className="input pl-9"
                />
              </div>
            </Field>
          </div>
        </Section>

        {/* ── Change Password ── */}
        <Section title="Change Password" icon={Lock}>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Leave blank to keep your current password unchanged.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Field label="New Password" error={errors.password}>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={e => setField("password", e.target.value)}
                  placeholder="Enter new password"
                  className={`input pr-10 ${errors.password ? "border-red-400 focus:ring-red-500" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </Field>

            <Field label="Confirm Password" error={errors.confirmPassword}>
              <input
                type={showPass ? "text" : "password"}
                value={form.confirmPassword}
                onChange={e => setField("confirmPassword", e.target.value)}
                placeholder="Confirm new password"
                className={`input ${errors.confirmPassword ? "border-red-400 focus:ring-red-500" : ""}`}
              />
            </Field>
          </div>
        </Section>

        {/* ── Save button ── */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              if (profile) {
                setForm(prev => ({
                  ...prev,
                  name:          profile.name          || "",
                  email:         profile.email         || "",
                  phone:         profile.phone         || "",
                  education:     profile.education     || "",
                  college:       profile.college       || "",
                  currentCourse: profile.currentCourse || "",
                  cgpa:          profile.cgpa != null ? String(profile.cgpa) : "",
                  linkedin:      profile.socialLinks?.linkedin  || "",
                  github:        profile.socialLinks?.github    || "",
                  portfolio:     profile.socialLinks?.portfolio || "",
                  password: "", confirmPassword: "",
                }));
                setErrors({});
                setPhotoPreview("");
                setPhotoFile(null);
                toast("Changes discarded", { icon: "↩" });
              }
            }}
            className="btn-ghost"
          >
            Discard
          </button>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary min-w-[150px] justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save size={15} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
