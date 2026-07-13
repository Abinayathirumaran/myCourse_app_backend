const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const dbConnection = require("./config/db.config");
const authRoutes = require("./routes/authentication.route");
const courseRoutes = require("./routes/course.route");

app.use(cors());
app.use(express.json());


//mount the authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);


dbConnection();

app.listen(process.env.port, () => {
    console.log(`Server is running on ${process.env.port}`)
});
