// Import Express Router
import { Router } from "express";

// Import the registration controller
import { registerUser } from "../controllers/userController.js";

// Initialize the router
const router = Router();

// Public user registration route
router.post("/register", registerUser);

// Export the router
export default router;
