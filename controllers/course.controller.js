const Course = require("../model/course.model");

// POST API - Create Course (Admin Only)
const createCourse = async (req, res) => {
    try {
        // Enforce role check if not handled in middleware
        if (req.userRole !== "admin") {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }   

        const { title, description, price } = req.body;

        const newCourse = await Course.create({
            title,
            description,
            price,
            adminId: req.userId //  ownership 
        });

        res.status(201).json({ message: "Course created successfully!", course: newCourse });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET API - View all available courses (common or user focused)
const getAllCourses = async (req, res) => {
    try {
        // Fetch all courses so users can browse them
        const courses = await Course.find().populate("adminId", "username");
        res.status(200).json(courses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE API - Edit course (Admin Only)
const updateCourse = async (req, res) => {
    try {
        if (req.userRole !== "admin") {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }

        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        //strict ownership check
        if (course.adminId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You can only edit your own courses" });
        }

        const updatedCourse = await Course.findByIdAndUpdate(id, req.body, { returnDocument: 'after' });
        res.status(200).json({ message: "Course updated successfully!", course: updatedCourse });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE API - delete course (Admin only)
const deleteCourse = async (req, res) => {
    try {
        if (req.userRole !== "admin") {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }

        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        // strict ownership check
        //unique id of a person who created a course ===id of the person currently loggedin 
        if (course.adminId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You can only delete your own courses" });
        }

        await Course.findByIdAndDelete(id);
        res.status(200).json({ message: "Course deleted successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET COURSE BY ID API
const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id).populate("adminId", "username");
        
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.status(200).json(course);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ENROLL  (user only)
const enrollInCourse = async (req, res) => {
    try {
        if (req.userRole !== "user") {
            return res.status(403).json({ message: "Access denied. Only users can purchase courses." });
        }

        const { id } = req.params;
        const course = await Course.findById(id);
        
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        // Fixed key alignment: changed from course.instructor to course.adminId
        if (course.adminId.toString() === req.userId.toString()) {
            return res.status(400).json({ message: "You cannot purchase your own course" });
        }

        if (course.studentsEnrolled.includes(req.userId)) {
            return res.status(400).json({ message: "You are already enrolled in this course" });
        }

        course.studentsEnrolled.push(req.userId);
        await course.save();

        res.status(200).json({ message: "Successfully purchased the course!", course });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET USER'S OWN PURCHASES API (User Only)
const getMyPurchasedCourses = async (req, res) => {
    try {
        if (req.userRole !== "user") {
            return res.status(403).json({ message: "Access denied." });
        }

        // Find all courses where the studentsEnrolled array contains this user's ID
        const myCourses = await Course.find({ studentsEnrolled: req.userId }).populate("adminId", "username");
        res.status(200).json(myCourses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { 
    createCourse, 
    getAllCourses, 
    updateCourse, 
    deleteCourse, 
    getCourseById, 
    enrollInCourse,
    getMyPurchasedCourses 
};