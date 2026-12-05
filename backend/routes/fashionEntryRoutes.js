import { Router } from "express";

import {
    createFashionEntry,
    getFashionEntries,
    getFashionEntryById,
    updateFashionEntry,
    deleteFashionEntry
} from "../controllers/fashionEntryController.js";

import { authorizeChallengeOwner } from "../middleware/challengeAuth.js";

import {
    authorizeFashionEntry,
    draftChallengeOnly,
    editableEntryOnly
} from "../middleware/fashionEntryAuth.js";

const router = Router({ mergeParams: true });

// Verify parent challenge ownership
router.use(authorizeChallengeOwner);

// FashionEntry CRUD routes
router.post("/", draftChallengeOnly, createFashionEntry);
router.get("/", getFashionEntries);
router.get("/:entryId", authorizeFashionEntry, getFashionEntryById);

router.put(
    "/:entryId",
    draftChallengeOnly,
    authorizeFashionEntry,
    editableEntryOnly,
    updateFashionEntry
);

router.delete(
    "/:entryId",
    draftChallengeOnly,
    authorizeFashionEntry,
    editableEntryOnly,
    deleteFashionEntry
);

export default router;
