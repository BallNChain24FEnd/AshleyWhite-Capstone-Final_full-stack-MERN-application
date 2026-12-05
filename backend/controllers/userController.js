// Import the User model
import User from "../models/User.js";

// Register a new user
export const registerUser = async (req, res) => {
    try {
        // Extract registration information
        const { username, email, password } = req.body;

        // Create a new user
        const user = await User.create({
            username,
            email,
            password
        });

        // Return user information without the password
        return res.status(201).json({
            message: "User registered successfully.",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        // Handle schema validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid registration information."
            });
        }

        // Handle unexpected registration errors
        console.error("Registration error:", error.name);

        return res.status(500).json({
            message: "Unable to register user."
        });
    }
};
