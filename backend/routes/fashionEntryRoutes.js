import { Router } from "express";

import {
    createFashionEntry,
    getFashionEntries,
    getFashionEntryById,
    updateFashionEntry,
    deleteFashionEntry
} from "../controllers/fashionEntryController.js";

import { authorizeChallengeOwner } from "../middleware/challengeAuth.js";

const router = Router({ mergeParams: true });

// Require ownership of the parent challenge
router.use(authorizeChallengeOwner);

// FashionEntry CRUD routes
router.post("/", createFashionEntry);
router.get("/", getFashionEntries);
router.get("/:entryId", getFashionEntryById);
router.put("/:entryId", updateFashionEntry);
router.delete("/:entryId", deleteFashionEntry);

export default router;
