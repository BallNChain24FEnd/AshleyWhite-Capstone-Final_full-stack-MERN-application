// Configure environment variables
import "dotenv/config";

// Import Express
import express from "express";

// Import Cross-Origin Resource Sharing
import cors from "cors";

// Import MongoDB connection
import connectDB from "./config/db.js";

// Import application routes
import userRoutes from "./routes/userRoutes.js";
import challengeRoutes from "./routes/challengeRoutes.js";

// Initialize Express
const app = express();

// Configure the server port
const PORT = process.env.PORT || 3025;

// Configure allowed frontend origins
const corsOptions = {
    origin: process.env.ORIGIN || "http://localhost:5173"
};

// Configure middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        message:
            "Welcome to Couture Culture: The Global Fashion Experience",
        status: "API is running successfully"
    });
});

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({
        application: "Couture Culture",
        status: "OK"
    });
});

// Mount user authentication routes
app.use("/api/users", userRoutes);

// Mount private fashion challenge routes
app.use("/api/challenges", challengeRoutes);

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
        console.log(
            `Server running on http://localhost:${PORT}`
        );
    });
};

startServer();
