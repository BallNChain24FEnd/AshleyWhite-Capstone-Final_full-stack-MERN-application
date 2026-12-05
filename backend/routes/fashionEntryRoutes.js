// Import Express Router
import { Router } from "express";

// Import fashion entry controllers
import {
    createFashionEntry,
    getFashionEntries
} from "../controllers/fashionEntryController.js";

// Import challenge ownership middleware
import {
    authorizeChallengeOwner
} from "../middleware/challengeAuth.js";

// Preserve parameters from the parent router
const router = Router({
    mergeParams: true
});

// Require ownership of the parent challenge
router.use(authorizeChallengeOwner);

// Create a fashion entry
router.post("/", createFashionEntry);

// Retrieve fashion entries for the parent challenge
router.get("/", getFashionEntries);

// Export the router
export default router;
