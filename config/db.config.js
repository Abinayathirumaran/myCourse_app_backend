const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Atlas Database connected");
    }
    catch (err) {
        console.log(err.message);
        process.exit(1);
    }
};

module.exports =  dbConnection ;