// Configure environment variables
import "dotenv/config";

// Import dependencies
import express from "express";
import cors from "cors";

// Import MongoDB configuration
import connectDB from "./config/db.js";

// Import routes
import userRoutes from "./routes/userRoutes.js";

// Initialize Express
const app = express();

// Configure server port
const PORT = process.env.PORT || 3025;

// Configure Cross-Origin Resource Sharing
const corsOptions = {
    origin: process.env.ORIGIN || "http://localhost:5173"
};

// Global middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Couture Culture: The Global Fashion Experience",
        status: "API is running successfully"
    });
});

// API health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        application: "Couture Culture",
        status: "OK"
    });
});

// User registration routes
app.use("/api/users", userRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

// Connect to MongoDB before starting the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log("Couture Culture API is running!");
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
