import { CourseSchedule } from "../models/courseSchedule.model.js";
import { Course } from "../models/course.model.js";

export const createSchedule = async (req, res) => {
  try {
    const { courseId, coursename, date, startTime, endTime, description } = req.body;
    if (!courseId || !date || !startTime || !endTime || !description) {
      return res.status(400).json({ message: "All fields are required." });
    }
    // Derive coursename from DB if not provided
    let resolvedCourseName = coursename;
    if (!resolvedCourseName) {
      const course = await Course.findById(courseId);
      resolvedCourseName = course ? course.title : "Unknown Course";
    }
    const schedule = await CourseSchedule.create({ courseId, coursename: resolvedCourseName, date, startTime, endTime, description });
    res.status(201).json({ message: "Schedule created successfully!", schedule });
  } catch (error) {
    console.error("Create Schedule Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getScheduleByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const schedules = await CourseSchedule.find({ courseId });
    res.status(200).json(schedules);
  } catch (error) {
    console.error("Get Schedule Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
