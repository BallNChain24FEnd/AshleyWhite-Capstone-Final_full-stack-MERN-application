// Import Express Router
import { Router } from "express";

// Import challenge controllers
import {
    createChallenge,
    getChallenges,
    getChallengeById,
    updateChallenge,
    deleteChallenge
} from "../controllers/challengeController.js";

// Import JWT authentication middleware
import { authMiddleware } from "../middleware/auth.js";

// Import challenge ownership middleware
import {
    authorizeChallengeOwner
} from "../middleware/challengeAuth.js";

// Import nested fashion entry routes
import fashionEntryRoutes from "./fashionEntryRoutes.js";

// Initialize the router
const router = Router();

// Require authentication for all private challenge routes
router.use(authMiddleware);

// Create a new challenge
router.post("/", createChallenge);

// Retrieve the authenticated user's challenges
router.get("/", getChallenges);

// Mount nested fashion entry routes
router.use(
    "/:challengeId/entries",
    fashionEntryRoutes
);

// Retrieve an individual owned challenge
router.get(
    "/:id",
    authorizeChallengeOwner,
    getChallengeById
);

// Update an owned draft challenge
router.put(
    "/:id",
    authorizeChallengeOwner,
    updateChallenge
);

// Delete an owned draft challenge
router.delete(
    "/:id",
    authorizeChallengeOwner,
    deleteChallenge
);

// Export the router
export default router;
