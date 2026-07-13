const jwt = require("jsonwebtoken");
const User = require("../model/user.model"); // 

const authMiddleware = async (req, res, next) => {
    try {
        const authHeaders = req.headers.authorization || req.headers.Authorization;

        if (!authHeaders || !authHeaders.startsWith("Bearer")) {
            return res.status(401).json({ message: "Token not Found" });
        }

        const token = authHeaders.split(" ")[1];
        
        // Verify the token using the environment secret code
        const decoded = jwt.verify(token, process.env.jwt_secret);

        // Safely capture the ID (checks both 'userId' and 'id')
        const targetId = decoded.userId || decoded.id; 

        if (!targetId) {
            return res.status(401).json({ message: "Unauthorized: Token is missing user ID" });
        }

        // fetch from DB
        const user = await User.findById(targetId);
        if (!user) {
            return res.status(404).json({ message: "User account not found" });
        }

        // Attach the needed details to request object
        req.userId = targetId;                             //user id
        req.userRole = user.role;                          //user role
        req.user = user;                                   //about user

        next();
    }
    catch (err) {
       
        console.error("Auth Middleware Error:", err.message);
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
};

module.exports = authMiddleware;