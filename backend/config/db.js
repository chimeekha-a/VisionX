const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // process.env.MONGO_URI pulls the connection string from your .env file
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // If the URI is wrong or undefined, this will catch the error
        console.error(`❌ Database Connection Error: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;