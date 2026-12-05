// Import Mongoose ObjectId validation
import { isObjectIdOrHexString } from "mongoose";

// Import the Challenge model
import Challenge from "../models/Challenge.js";

// Verify ownership of a private fashion challenge
export const authorizeChallengeOwner = async (
    req,
    res,
    next
) => {
    try {
        // Retrieve the authenticated user ID
        const userId = req.user?._id;

        // Require an authenticated user
        if (!userId) {
            return res.status(401).json({
                message: "You must be logged in to do that."
            });
        }

        // Support individual and nested challenge routes
        const challengeId =
            req.params.challengeId || req.params.id;

        // Validate the challenge ID
        if (!isObjectIdOrHexString(challengeId)) {
            return res.status(400).json({
                message: "Invalid challenge ID."
            });
        }

        // Retrieve ownership, status and fashion classification
        const challenge = await Challenge.findById(
            challengeId
        ).select("owner status fashionType");

        // Verify that the challenge exists
        if (!challenge) {
            return res.status(404).json({
                message: "Challenge not found."
            });
        }

        // Verify that the authenticated user owns the challenge
        if (challenge.owner.toString() !== userId) {
            return res.status(403).json({
                message:
                    "You are not authorized to access this challenge."
            });
        }

        // Attach authorized challenge information
        req.challenge = challenge;

        // Continue to the requested controller
        next();
    } catch (error) {
        console.error(
            "Challenge authorization error:",
            error.name
        );

        return res.status(500).json({
            message: "Unable to verify challenge ownership."
        });
    }
};
