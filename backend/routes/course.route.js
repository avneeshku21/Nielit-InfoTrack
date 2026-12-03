import express from 'express';
import { createCourse, deleteCourse, getAllCourses, myCourse, singleCourse, updateCourse } from '../controller/course.controller.js';
import { isAdmin, isAuthenticated } from '../middleware/authUser.js';

const router = express.Router();

router.post('/create', isAuthenticated, isAdmin("Admin"), createCourse);
router.delete('/delete/:id', isAuthenticated, isAdmin("Admin"), deleteCourse);
router.get("/allcourses", getAllCourses);
router.get('/singleCourse/:id', singleCourse);
router.get('/myCourse', isAuthenticated, isAdmin("Admin"), myCourse);
router.put('/update/:id', isAuthenticated, isAdmin("Admin"), updateCourse);

export default router;
