// Import Express Router
import { Router } from "express";

// Import user controllers
import {
    registerUser,
    loginUser,
    getCurrentUser
} from "../controllers/userController.js";

// Import JWT authentication middleware
import { authMiddleware } from "../middleware/auth.js";

// Initialize the router
const router = Router();

// Public authentication routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected user profile route
router.get("/me", authMiddleware, getCurrentUser);

// Export the router
export default router;
