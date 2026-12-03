import mongoose from "mongoose";

const courseScheduleSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    coursename: { type: String, required: false, default: "" },
    date: { type: Date, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const CourseSchedule = mongoose.model("CourseSchedule", courseScheduleSchema);