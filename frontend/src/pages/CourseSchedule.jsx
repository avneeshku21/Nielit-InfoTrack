import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import { API_URL } from "../config/api.js";

const CourseSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [description, setDescription] = useState("");
  const { profile, courses: allCourses } = useAuth();
  const isAdmin = profile?.role === "Admin";

  const courseOptions = allCourses && allCourses.length > 0
    ? allCourses.map((c) => ({ id: c._id, name: c.title }))
    : [];

  useEffect(() => {
    if (selectedCourse) {
      axios
        .get(`${API_URL}/api/courseSchedule/course/${selectedCourse}`, { withCredentials: true })
        .then((res) => setSchedules(Array.isArray(res.data) ? res.data : []))
        .catch(() => setSchedules([]));
    }
  }, [selectedCourse]);

  const handleCreateSchedule = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API_URL}/api/courseSchedule/create`,
        { courseId: selectedCourse, date, startTime, endTime, description },
        { withCredentials: true, headers: { "Content-Type": "application/json" } }
      );
      alert("Schedule Created Successfully!");
      setSchedules((prev) => [...prev, res.data.schedule]);
      setDate(""); setStartTime(""); setEndTime(""); setDescription("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create schedule.");
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Course Schedule Management</h2>

      {/* Select Course */}
      <div className="mb-4">
        <label className="block font-medium">Select Class:</label>
        <select
          className="border p-2 w-full"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="">-- Select a Class --</option>
          {courseOptions.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
      </div>

      {/* Add Schedule Form — Admin only */}
      {isAdmin && (
      <form onSubmit={handleCreateSchedule} className="bg-white p-4 shadow rounded-lg mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Date:</label>
            <input
              type="date"
              className="border p-2 w-full"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block font-medium">Start Time:</label>
            <input
              type="time"
              className="border p-2 w-full"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div>
            <label className="block font-medium">End Time:</label>
            <input
              type="time"
              className="border p-2 w-full"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
          <div>
            <label className="block font-medium">Description:</label>
            <input
              type="text"
              className="border p-2 w-full"
              placeholder="Class details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
          Add Schedule
        </button>
      </form>
      )}

      {/* Schedule List */}
      <h3 className="text-xl font-semibold mb-2">Scheduled Classes</h3>
      <ul className="border rounded-lg p-4">
        {schedules.length > 0 ? (
          schedules.map((schedule) => (
            <li key={schedule._id} className="border-b py-2">
              <strong>Date:</strong> {new Date(schedule.date).toLocaleDateString()} | 
              <strong> Time:</strong> {schedule.startTime} - {schedule.endTime} |
              <strong> Details:</strong> {schedule.description}
            </li>
          ))
        ) : (
          <p>No schedule found for this class.</p>
        )}
      </ul>
    </div>
  );
};

export default CourseSchedule;
