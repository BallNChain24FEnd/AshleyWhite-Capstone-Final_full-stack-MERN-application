import { isObjectIdOrHexString } from "mongoose";
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";

// Calculate the percentage of votes for an entry
const calculatePercentage = (voteCount, totalVotes) => {
    if (totalVotes === 0) {
        return 0;
    }

    return Number(((voteCount / totalVotes) * 100).toFixed(1));
};

// GET public competition results
export const getCompetitionResults = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid competition ID."
            });
        }

        // Retrieve an active or closed competition
        const competition = await Challenge.findOne({
            _id: id,
            status: { $in: ["Active", "Closed"] }
        }).select("title status votes");

        if (!competition) {
            return res.status(404).json({
                message: "Competition not found."
            });
        }

        // Retrieve published fashion entries
        const fashionEntries = await FashionEntry.find({
            challenge: id,
            status: "Published"
        }).select("title brandSlug imageUrl");

        const totalVotes = competition.votes.length;

        const showVoteCounts =
            process.env.SHOW_PUBLIC_VOTE_COUNTS === "true";

        // Calculate results for each fashion entry
        const results = fashionEntries.map(entry => {
            const voteCount = competition.votes.filter(vote =>
                vote.fashionEntry.toString() === entry._id.toString()
            ).length;

            const result = {
                fashionEntryId: entry._id,
                title: entry.title,
                brandSlug: entry.brandSlug,
                imageUrl: entry.imageUrl,
                percentage: calculatePercentage(voteCount, totalVotes)
            };

            // Reveal counts only when explicitly enabled
            if (showVoteCounts) {
                result.voteCount = voteCount;
            }

            return result;
        });

        const response = {
            competitionId: competition._id,
            title: competition.title,
            status: competition.status,
            results
        };

        if (showVoteCounts) {
            response.totalVotes = totalVotes;
        }

        return res.status(200).json(response);
    } catch (error) {
        console.error("Competition results error:", error.message);

        return res.status(500).json({
            message: "Unable to retrieve competition results."
        });
    }
};
