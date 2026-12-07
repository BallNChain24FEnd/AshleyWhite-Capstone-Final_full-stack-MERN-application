import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import challengeRoutes from "./routes/challengeRoutes.js";
import competitionRoutes from "./routes/competitionRoutes.js";
import brandRoutes from "./routes/brandRoutes.js";

const app = express();

const PORT = process.env.PORT || 3025;

// Configure middleware
app.use(cors({
    origin: process.env.ORIGIN || "http://localhost:5191"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the Couture Culture API!",
        status: "success"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Couture Culture API is healthy.",
        status: "success"
    });
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/competitions", competitionRoutes);
app.use("/api/brands", brandRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

// Connect to MongoDB and start the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log("Couture Culture API is running!");
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
