import { isObjectIdOrHexString } from "mongoose";
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";

// POST a vote for an active competition
export const castVote = async (req, res) => {
    try {
        const { id } = req.params;
        const { fashionEntryId } = req.body || {};
        const userId = req.user._id;

        // Validate the competition and fashion entry IDs
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid competition ID."
            });
        }

        if (!isObjectIdOrHexString(fashionEntryId)) {
            return res.status(400).json({
                message: "A valid fashion entry ID is required."
            });
        }

        // Find the competition
        const competition = await Challenge.findById(id);

        if (!competition || competition.status === "Draft") {
            return res.status(404).json({
                message: "Competition not found."
            });
        }

        if (competition.status !== "Active") {
            return res.status(400).json({
                message: "Voting is only allowed in active competitions."
            });
        }

        // Verify the selected fashion entry
        const fashionEntry = await FashionEntry.findOne({
            _id: fashionEntryId,
            challenge: id,
            status: "Published"
        });

        if (!fashionEntry) {
            return res.status(404).json({
                message: "Published fashion entry not found in this competition."
            });
        }

        // Record one vote per user
        const updatedCompetition = await Challenge.findOneAndUpdate(
            {
                _id: id,
                status: "Active",
                "votes.voter": { $ne: userId }
            },
            {
                $push: {
                    votes: {
                        voter: userId,
                        fashionEntry: fashionEntryId,
                        votedAt: new Date()
                    }
                }
            },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedCompetition) {
            return res.status(409).json({
                message: "You have already voted or this competition is no longer active."
            });
        }

        return res.status(201).json({
            message: "Vote recorded successfully.",
            competitionId: id,
            fashionEntryId
        });
        
    } catch (error) {
        console.error("Voting error:", error.message);

        return res.status(500).json({
            message: "Unable to record vote."
        });
    }
};
