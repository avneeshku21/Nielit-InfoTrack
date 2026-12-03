import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { ArrowLeft, Save, FileText, Image as ImageIcon, Info } from "lucide-react";
import { API_URL } from "../config/api.js";
import { useAuth } from "../context/AuthProvider";

const SECTIONS = [
  { id: "basic",   label: "Basic Info", icon: FileText },
  { id: "media",   label: "Media",      icon: ImageIcon },
  { id: "details", label: "Details",    icon: Info },
];

const CATEGORIES = [
  "Web Development", "Mobile Development", "Data Science",
  "Artificial Intelligence", "Design", "Marketing",
  "O-Level", "A-Level", "B-Level", "CCC", "Other",
];

function FieldLabel({ children }) {
  return (
    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
      {children}
    </label>
  );
}

function ErrorMsg({ msg }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-500">{msg}</p>;
}

function LoadingSkeleton() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-16">
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm h-16" />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 animate-pulse"
          >
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-4" />
            <div className="space-y-3">
              <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
              <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BasicInfoSection({ title, setTitle, category, setCategory, about, setAbout, errors, markDirty }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
      <h2 className="text-base font-semibold text-slate-900 dark:text-white">Basic Information</h2>

      {/* Title */}
      <div>
        <FieldLabel>
          Course Title <span className="text-red-400 normal-case font-normal">*</span>
        </FieldLabel>
        <input
          type="text"
          value={title}
          maxLength={100}
          onChange={(e) => { setTitle(e.target.value); markDirty(); }}
          placeholder="e.g. Complete Web Development Bootcamp"
          className={`input${errors.title ? " border-red-400 focus:ring-red-400" : ""}`}
        />
        <div className="flex justify-between mt-1">
          <ErrorMsg msg={errors.title} />
          <span className="text-xs text-slate-400 ml-auto">{title.length}/100</span>
        </div>
      </div>

      {/* Category */}
      <div>
        <FieldLabel>
          Category <span className="text-red-400 normal-case font-normal">*</span>
        </FieldLabel>
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); markDirty(); }}
          className={`input appearance-none${errors.category ? " border-red-400 focus:ring-red-400" : ""}`}
        >
          <option value="">Select a category…</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <ErrorMsg msg={errors.category} />
      </div>

      {/* Description */}
      <div>
        <FieldLabel>
          Description <span className="text-red-400 normal-case font-normal">*</span>
        </FieldLabel>
        <textarea
          value={about}
          rows={8}
          onChange={(e) => { setAbout(e.target.value); markDirty(); }}
          placeholder="Describe what students will learn from this course"
          className={`input resize-none${errors.about ? " border-red-400 focus:ring-red-400" : ""}`}
        />
        <div className="flex justify-between mt-1">
          <ErrorMsg msg={errors.about} />
          <span className="text-xs text-slate-400 ml-auto">{about.length} chars</span>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Describe what students will learn from this course
        </p>
      </div>
    </div>
  );
}

function MediaSection({ courseImg, setCourseImg, imagePreview, setImagePreview, markDirty }) {
  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCourseImg(file);
    setImagePreview(URL.createObjectURL(file));
    markDirty();
  };

  const removeNewImage = () => {
    setCourseImg(typeof courseImg === "string" ? courseImg : "");
    setImagePreview("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const existingUrl = typeof courseImg === "string" ? courseImg : null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
      <h2 className="text-base font-semibold text-slate-900 dark:text-white">Course Media</h2>

      <div>
        <FieldLabel>Course Thumbnail</FieldLabel>
        <div className="flex items-start gap-4">
          {/* Preview */}
          <div className="flex-shrink-0">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="New thumbnail"
                className="w-32 h-20 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
              />
            ) : existingUrl ? (
              <img
                src={existingUrl}
                alt="Current thumbnail"
                className="w-32 h-20 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className="w-32 h-20 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center bg-slate-50 dark:bg-slate-800">
                <ImageIcon size={24} className="text-slate-400" />
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-2">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileRef}
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-ghost text-xs"
            >
              <ImageIcon size={14} /> Change Thumbnail
            </button>
            {imagePreview && (
              <button
                type="button"
                onClick={removeNewImage}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Remove new image
              </button>
            )}
            <p className="text-xs text-slate-400 mt-1">
              JPG, PNG, WebP · Max 10MB · 1280×720px recommended
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailsSection({
  level, setLevel,
  language, setLanguage,
  requirements, setRequirements,
  whatYoullLearn, setWhatYoullLearn,
  markDirty,
}) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
      <h2 className="text-base font-semibold text-slate-900 dark:text-white">Course Details</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Level */}
        <div>
          <FieldLabel>Level</FieldLabel>
          <select
            value={level}
            onChange={(e) => { setLevel(e.target.value); markDirty(); }}
            className="input appearance-none"
          >
            {["Beginner", "Intermediate", "Advanced", "All Levels"].map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Language */}
        <div>
          <FieldLabel>Language</FieldLabel>
          <select
            value={language}
            onChange={(e) => { setLanguage(e.target.value); markDirty(); }}
            className="input appearance-none"
          >
            {["English", "Hindi", "Both (English & Hindi)"].map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Requirements */}
      <div>
        <FieldLabel>Requirements</FieldLabel>
        <textarea
          value={requirements}
          rows={3}
          onChange={(e) => { setRequirements(e.target.value); markDirty(); }}
          placeholder="What should students know before taking this course?"
          className="input resize-none"
        />
      </div>

      {/* What you'll learn */}
      <div>
        <FieldLabel>What You'll Learn</FieldLabel>
        <textarea
          value={whatYoullLearn}
          rows={3}
          onChange={(e) => { setWhatYoullLearn(e.target.value); markDirty(); }}
          placeholder="List the key skills students will gain"
          className="input resize-none"
        />
      </div>
    </div>
  );
}

export default function Update() {
  const { id } = useParams();
  const navigateTo = useNavigate();
  const [authUser] = useAuth();

  const [title,          setTitle]          = useState("");
  const [category,       setCategory]       = useState("");
  const [about,          setAbout]          = useState("");
  const [courseImg,      setCourseImg]      = useState("");
  const [imagePreview,   setImagePreview]   = useState("");
  const [level,          setLevel]          = useState("Beginner");
  const [language,       setLanguage]       = useState("English");
  const [requirements,   setRequirements]   = useState("");
  const [whatYoullLearn, setWhatYoullLearn] = useState("");
  const [saving,         setSaving]         = useState(false);
  const [isDirty,        setIsDirty]        = useState(false);
  const [activeSection,  setActiveSection]  = useState("basic");
  const [errors,         setErrors]         = useState({});
  const [loading,        setLoading]        = useState(true);

  const markDirty = () => setIsDirty(true);

  useEffect(() => {
    if (!authUser || authUser.role !== "Admin") {
      navigateTo("/");
      return;
    }
    const fetchCourse = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/courses/singleCourse/${id}`, {
          withCredentials: true,
        });
        const course = data.course || data;
        setTitle(course.title || "");
        setCategory(course.category || "");
        setAbout(course.about || "");
        setCourseImg(course.courseImg || "");
        setLevel(course.level || "Beginner");
        setLanguage(course.language || "English");
        setRequirements(course.requirements || "");
        setWhatYoullLearn(course.whatYoullLearn || "");
      } catch {
        toast.error("Failed to load course data");
        navigateTo("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const errs = {};
    if (!title.trim())            errs.title    = "Title is required";
    if (!category)                errs.category = "Please select a category";
    if (about.trim().length < 10) errs.about    = "Description must be at least 10 characters";
    if (Object.keys(errs).length) {
      setErrors(errs);
      setActiveSection("basic");
      return;
    }

    setSaving(true);
    const fd = new FormData();
    fd.append("title",    title);
    fd.append("category", category);
    fd.append("about",    about);
    if (level)    fd.append("level",    level);
    if (language) fd.append("language", language);
    if (courseImg instanceof File) fd.append("courseImg", courseImg);

    try {
      await axios.put(`${API_URL}/api/courses/update/${id}`, fd, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Course updated successfully!");
      setIsDirty(false);
      navigateTo(`/courses/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update course");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (isDirty && !window.confirm("You have unsaved changes. Leave without saving?")) return;
    navigateTo(`/courses/${id}`);
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-16">
      {/* Sticky top bar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-4">
          {/* Back */}
          <button onClick={handleCancel} className="btn-ghost gap-1.5">
            <ArrowLeft size={16} /> Back
          </button>

          {/* Title */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Edit Course
              </span>
              {isDirty && (
                <span className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Unsaved
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 truncate">{title || "Loading…"}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={handleCancel} className="btn-ghost">Cancel</button>
            <button onClick={handleUpdate} disabled={saving} className="btn-primary">
              {saving ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save size={15} /> Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar nav */}
          <aside className="hidden lg:block w-44 flex-shrink-0">
            <div className="sticky top-24 space-y-1">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    activeSection === s.id
                      ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <s.icon size={16} />
                  {s.label}
                  {s.id === "basic" && Object.keys(errors).length > 0 && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-red-500" />
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Mobile section tabs */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === s.id
                      ? "bg-indigo-600 text-white"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {activeSection === "basic" && (
              <BasicInfoSection
                title={title}
                setTitle={setTitle}
                category={category}
                setCategory={setCategory}
                about={about}
                setAbout={setAbout}
                errors={errors}
                markDirty={markDirty}
              />
            )}

            {activeSection === "media" && (
              <MediaSection
                courseImg={courseImg}
                setCourseImg={setCourseImg}
                imagePreview={imagePreview}
                setImagePreview={setImagePreview}
                markDirty={markDirty}
              />
            )}

            {activeSection === "details" && (
              <DetailsSection
                level={level}
                setLevel={setLevel}
                language={language}
                setLanguage={setLanguage}
                requirements={requirements}
                setRequirements={setRequirements}
                whatYoullLearn={whatYoullLearn}
                setWhatYoullLearn={setWhatYoullLearn}
                markDirty={markDirty}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
