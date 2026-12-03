import React, { useState, useRef, useCallback, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Check, ChevronLeft, ChevronRight, Upload, X, AlertCircle } from 'lucide-react';
import { API_URL } from '../config/api.js';

const STEPS = ['Basic Info', 'Course Media', 'Details', 'Review & Publish'];

const CATEGORIES = [
  'Web Development', 'Mobile Development', 'Data Science',
  'Design', 'Marketing', 'O-Level', 'A-Level', 'B-Level', 'CCC', 'Other',
];

const INITIAL_FORM = {
  title: '', category: '', about: '', courseImg: null,
  level: '', language: '', requirements: '', whatYouLearn: '',
};

function FieldError({ message }) {
  return (
    <div className="flex items-center gap-1.5 mt-1.5">
      <AlertCircle size={12} className="text-red-500 flex-shrink-0" />
      <span className="text-xs text-red-500">{message}</span>
    </div>
  );
}

export default function CreateCourse({ setActiveSection }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const draftTimer = useRef(null);
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const setField = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => setDraftSaved(true), 1500);
  }, []);

  useEffect(() => {
    if (draftSaved) {
      const t = setTimeout(() => setDraftSaved(false), 2500);
      return () => clearTimeout(t);
    }
  }, [draftSaved]);

  const validateStep = (s) => {
    const errs = {};
    if (s === 0) {
      if (!form.title.trim()) errs.title = 'Title is required';
      else if (form.title.length > 100) errs.title = 'Maximum 100 characters allowed';
      if (!form.category) errs.category = 'Please select a category';
      if (!form.about.trim()) errs.about = 'Description is required';
    } else if (s === 1) {
      if (!form.courseImg) errs.courseImg = 'Please upload a thumbnail image';
    } else if (s === 2) {
      if (!form.level) errs.level = 'Please select a level';
      if (!form.language) errs.language = 'Please select a language';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => { if (validateStep(step)) setStep((s) => s + 1); };
  const handleBack = () => setStep((s) => s - 1);

  const handleImageFile = (file) => {
    if (!file) return;
    setField('courseImg', file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleImageFile(file);
  };

  const handleSubmit = async () => {
    if (!validateStep(0) || !validateStep(1) || !validateStep(2)) {
      toast.error('Please complete all required fields');
      return;
    }
    setSubmitting(true);
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('category', form.category);
    formData.append('about', form.about);
    formData.append('courseImg', form.courseImg);
    if (form.level) formData.append('level', form.level);
    if (form.language) formData.append('language', form.language);
    if (form.requirements) formData.append('requirements', form.requirements);
    if (form.whatYouLearn) formData.append('whatYouLearn', form.whatYouLearn);
    try {
      const { data } = await axios.post(`${API_URL}/api/courses/create`, formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(data.message || 'Course created successfully!');
      setForm(INITIAL_FORM);
      setPreview(null);
      setStep(0);
      if (setActiveSection) setActiveSection('mycourses');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create course');
    } finally {
      setSubmitting(false);
    }
  };

  const checklist = [
    { label: 'Title',       done: !!form.title.trim() },
    { label: 'Category',    done: !!form.category },
    { label: 'Description', done: !!form.about.trim() },
    { label: 'Thumbnail',   done: !!form.courseImg },
    { label: 'Level',       done: !!form.level },
    { label: 'Language',    done: !!form.language },
  ];

  const inputCls = (err) =>
    `w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900 dark:text-white placeholder:text-slate-400 ${
      err ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'
    }`;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create Course</h1>
          <p className="text-sm text-slate-500 mt-0.5">Step {step + 1} of {STEPS.length}</p>
        </div>
        {draftSaved && (
          <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <Check size={12} /> Draft saved
          </span>
        )}
      </div>

      {/* Step indicators */}
      <div className="flex gap-2">
        {STEPS.map((label, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <div
              className={`w-full h-1.5 rounded-full transition-colors ${
                i <= step ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
            <span
              className={`text-[10px] font-medium hidden sm:block truncate ${
                i === step
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : i < step
                  ? 'text-slate-500'
                  : 'text-slate-400'
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Form card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">

        {/* ── Step 0: Basic Info ── */}
        {step === 0 && (
          <>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Course Title *</label>
                <span className="text-xs text-slate-400">{form.title.length}/100</span>
              </div>
              <input
                type="text" maxLength={100} value={form.title}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="e.g. Complete Web Development Bootcamp"
                className={inputCls(errors.title)}
              />
              {errors.title && <FieldError message={errors.title} />}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setField('category', e.target.value)}
                className={inputCls(errors.category)}
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <FieldError message={errors.category} />}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">Description *</label>
              <textarea
                rows={4} value={form.about}
                onChange={(e) => setField('about', e.target.value)}
                placeholder="Briefly describe what this course covers..."
                className={`${inputCls(errors.about)} resize-none`}
              />
              {form.about.length > 0 && form.about.length < 200 && (
                <p className="text-xs text-amber-500 mt-1">
                  Aim for at least 200 characters for better discoverability ({form.about.length}/200)
                </p>
              )}
              {errors.about && <FieldError message={errors.about} />}
            </div>
          </>
        )}

        {/* ── Step 1: Media ── */}
        {step === 1 && (
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">
              Course Thumbnail *
            </label>
            {!preview ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors ${
                  isDragging
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                    : errors.courseImg
                    ? 'border-red-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <Upload size={22} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Drop image here or{' '}
                    <span className="text-indigo-600 dark:text-indigo-400">click to browse</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Recommended: 1280×720px, JPG/PNG, max 10MB
                  </p>
                </div>
                <input
                  ref={fileInputRef} type="file" accept="image/*" className="hidden"
                  onChange={(e) => handleImageFile(e.target.files[0])}
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <img src={preview} alt="preview" className="w-full h-52 object-cover" />
                <button
                  onClick={() => { setForm((f) => ({ ...f, courseImg: null })); setPreview(null); }}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-md hover:bg-white dark:hover:bg-slate-700 transition-colors"
                >
                  <X size={15} className="text-slate-700 dark:text-slate-300" />
                </button>
              </div>
            )}
            {errors.courseImg && <FieldError message={errors.courseImg} />}
          </div>
        )}

        {/* ── Step 2: Details ── */}
        {step === 2 && (
          <>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">Level *</label>
              <select value={form.level} onChange={(e) => setField('level', e.target.value)} className={inputCls(errors.level)}>
                <option value="">Select level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              {errors.level && <FieldError message={errors.level} />}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">Language *</label>
              <select value={form.language} onChange={(e) => setField('language', e.target.value)} className={inputCls(errors.language)}>
                <option value="">Select language</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Both">Both (English + Hindi)</option>
              </select>
              {errors.language && <FieldError message={errors.language} />}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">
                Requirements <span className="text-slate-400 font-normal">(comma-separated)</span>
              </label>
              <textarea
                rows={3} value={form.requirements}
                onChange={(e) => setField('requirements', e.target.value)}
                placeholder="e.g. Basic HTML knowledge, A computer with internet access"
                className={`${inputCls(false)} resize-none`}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">
                What You&apos;ll Learn
              </label>
              <textarea
                rows={3} value={form.whatYouLearn}
                onChange={(e) => setField('whatYouLearn', e.target.value)}
                placeholder="e.g. Build real-world projects, Understand core concepts"
                className={`${inputCls(false)} resize-none`}
              />
            </div>
          </>
        )}

        {/* ── Step 3: Review & Publish ── */}
        {step === 3 && (
          <div className="space-y-5">
            {/* Preview card */}
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
              {preview && (
                <img src={preview} alt="thumbnail" className="w-full h-40 object-cover" />
              )}
              <div className="p-4">
                {form.category && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400">
                    {form.category}
                  </span>
                )}
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-2">
                  {form.title || 'No title yet'}
                </h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-3">
                  {form.about || 'No description yet'}
                </p>
                <div className="flex gap-3 mt-3">
                  {form.level && (
                    <span className="text-xs text-slate-500">📊 {form.level}</span>
                  )}
                  {form.language && (
                    <span className="text-xs text-slate-500">🌐 {form.language}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Completion Checklist
              </p>
              <div className="space-y-2">
                {checklist.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        item.done
                          ? 'bg-emerald-100 dark:bg-emerald-900/30'
                          : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {item.done ? (
                        <Check size={11} className="text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      )}
                    </div>
                    <span
                      className={`text-sm ${
                        item.done
                          ? 'text-slate-700 dark:text-slate-300'
                          : 'text-slate-400'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <ChevronLeft size={15} /> Back
            </button>
          )}
          <div className="flex-1" />
          {step < STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
            >
              Next <ChevronRight size={15} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              {submitting ? 'Publishing…' : 'Publish Course'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}