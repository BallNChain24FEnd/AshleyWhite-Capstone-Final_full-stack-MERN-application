// Import the User model
import User from "../models/User.js";

// Register a new user
export const registerUser = async (req, res) => {
    try {
        // Extract registration information
        const { username, email, password } = req.body || {};

        // Validate required fields
        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Username, email, and password are required."
            });
        }

        // Normalize registration information
        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        // Validate minimum password length
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        // Enforce bcrypt's maximum password length
        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                message: "Password must not exceed 72 bytes."
            });
        }

        // Check for an existing username or email
        const existingUser = await User.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Username or email is already registered."
            });
        }

        // Create a new user
        const user = await User.create({
            username: normalizedUsername,
            email: normalizedEmail,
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
        // Handle duplicate database entries
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username or email is already registered."
            });
        }

        // Handle Mongoose validation errors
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
