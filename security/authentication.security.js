const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


//REGISTER API
const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        const emailCheck = await userModel.findOne({ email });
        if (emailCheck) {
            return res.status(400).json({ message: "User account already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await userModel.create({ username, email, password: hashedPassword, role: role || "user" });
        res.status(201).json({ message: "User account created" })
    }
    catch (err) {
        res.status(500).json(err.message);
    }
};

//LOGIN API

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "Account not registered" })
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { userId: user._id, username: user.username, email: user.email, role: user.role },
            process.env.jwt_secret,
            { expiresIn: '24h' }
        );

        res.status(200).json({ message: "Login successful", token })
    }
    catch (err) {
        res.status(500).json(err.message);
    }
};

//checking the role (Admin access gate)

const adminCheck = (req, res, next) => {
    //  Ensure the user details exist from the authMiddleware
    if (!req.user || !req.user.role) {
        return res.status(401).json({ message: "Access denied. No user role detected." });
    }

    // If they are not an admin, block them completely
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied. Only administrators can perform this action." });
    }

    // If they are an admin, proceed to the controller
    next();
};

module.exports = { registerUser, loginUser, adminCheck };


