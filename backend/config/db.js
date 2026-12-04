// Import Mongoose for MongoDB integration
import mongoose from "mongoose";

// Establish a connection to MongoDB Atlas
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Successfully connected to MongoDB!");
        console.log(`Database: ${mongoose.connection.name}`);
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
};

export default connectDB;
