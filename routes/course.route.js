const express = require("express");
const router = express.Router();

const courseController = require("../controllers/course.controller");
const authMiddleware = require("../middleware/authz.middleware");
const authSecurity = require("../security/authentication.security");


// 1. PUBLIC ROUTES (Anyone can access)

// Public - view all courses
router.get("/", courseController.getAllCourses);

// Public - View a single course by ID
router.get("/:id", courseController.getCourseById);

// 2. USER / STUDENT ROUTES (Requires Login)

// User - View their own purchased courses
router.get("/my-purchased/all", authMiddleware, courseController.getMyPurchasedCourses);

// Student - Enroll in a course
router.post("/:id/enroll", authMiddleware, courseController.enrollInCourse);

// 3. ADMIN ROUTES (Requires Admin Role)

// Admin - create a course
router.post("/create", authMiddleware, authSecurity.adminCheck, courseController.createCourse);

// Admin/Owner - Update a course
router.put("/:id", authMiddleware, authSecurity.adminCheck, courseController.updateCourse);

// Admin/Owner - Delete a course
router.delete("/:id", authMiddleware, authSecurity.adminCheck, courseController.deleteCourse);


module.exports = router;