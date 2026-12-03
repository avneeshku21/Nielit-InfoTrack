import mongoose from "mongoose";
import { Course } from "../models/course.model.js";
import { v2 as cloudinary } from "cloudinary";

export const createCourse = async (req, res) => {
  try {
    if (!req.files || !req.files.courseImg) {
      return res.status(400).json({ message: "Course Image is required!" });
    }
    const { courseImg } = req.files;
    const allowedFormats = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedFormats.includes(courseImg.mimetype)) {
      return res.status(400).json({ message: "Invalid photo format. Only JPG, PNG, and WEBP are allowed." });
    }
    const { title, category, about } = req.body;
    if (!title || !category || !about) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }
    const cloudinaryResponse = await cloudinary.uploader.upload(courseImg.tempFilePath);
    if (!cloudinaryResponse || cloudinaryResponse.error) {
      return res.status(500).json({ message: "Failed to upload course image." });
    }
    const courseData = {
      title, about, category,
      adminName: req?.user?.name || "Unknown Admin",
      adminPhoto: req?.user?.photo?.url || "",
      createdBy: req?.user?._id,
      courseImg: { public_id: cloudinaryResponse.public_id, url: cloudinaryResponse.secure_url },
    };
    const course = await Course.create(courseData);
    res.status(201).json({ message: "Course created successfully!", course });
  } catch (error) {
    console.error("Create Course Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    await course.deleteOne();
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Delete Course Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const allCourses = await Course.find();
    res.status(200).json(allCourses);
  } catch (error) {
    console.error("Get All Courses Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const singleCourse = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid course id" });
    }
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.status(200).json(course);
  } catch (error) {
    console.error("Single Course Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const myCourse = async (req, res) => {
  try {
    let myCourses;
    if (req.user.role === "Admin") {
      myCourses = await Course.find();
    } else {
      myCourses = await Course.find({ createdBy: req.user._id });
    }
    res.status(200).json(myCourses);
  } catch (error) {
    console.error("My Course Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ─── updateCourse — handles both text fields AND optional new image ───────────
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Course id" });
    }

    const { title, category, about } = req.body;
    const allowedUpdates = {};
    if (title)    allowedUpdates.title    = title;
    if (category) allowedUpdates.category = category;
    if (about)    allowedUpdates.about    = about;

    // ── Handle new image upload (only if a file was actually sent) ──────────
    if (req.files && req.files.courseImg) {
      const { courseImg } = req.files;
      const allowedFormats = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedFormats.includes(courseImg.mimetype)) {
        return res.status(400).json({ message: "Invalid image format. Use JPG, PNG, or WEBP." });
      }

      // Delete the old image from Cloudinary (best-effort)
      const existing = await Course.findById(id).select("courseImg");
      if (existing?.courseImg?.public_id) {
        await cloudinary.uploader.destroy(existing.courseImg.public_id).catch(() => {});
      }

      // Upload new image
      const uploaded = await cloudinary.uploader.upload(courseImg.tempFilePath);
      if (!uploaded || uploaded.error) {
        return res.status(500).json({ message: "Image upload failed." });
      }

      allowedUpdates.courseImg = {
        public_id: uploaded.public_id,
        url:       uploaded.secure_url,
      };
    }

    if (Object.keys(allowedUpdates).length === 0) {
      return res.status(400).json({ message: "No fields provided to update." });
    }

    const updated = await Course.findByIdAndUpdate(
      id,
      allowedUpdates,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Course not found" });
    res.status(200).json({ message: "Course updated successfully!", course: updated });
  } catch (error) {
    console.error("Update Course Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
