import { Router } from "express";

import {
    getCompetitions,
    getCompetitionById,
    publishCompetition,
    closeCompetition
} from "../controllers/competitionController.js";

import { authMiddleware } from "../middleware/auth.js";
import { authorizeChallengeOwner } from "../middleware/challengeAuth.js";

const router = Router();

// Public competition routes
router.get("/", getCompetitions);
router.get("/:id", getCompetitionById);

// Protected competition management routes
router.patch(
    "/:id/publish",
    authMiddleware,
    authorizeChallengeOwner,
    publishCompetition
);

router.patch(
    "/:id/close",
    authMiddleware,
    authorizeChallengeOwner,
    closeCompetition
);

export default router;
