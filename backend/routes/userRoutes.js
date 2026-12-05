// Import Express Router
import { Router } from "express";

// Import user controllers
import {
    registerUser,
    loginUser
} from "../controllers/userController.js";

// Initialize the router
const router = Router();

// Public authentication routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Export the router
export default router;
