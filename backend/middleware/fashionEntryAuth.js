import { isObjectIdOrHexString } from "mongoose";
import FashionEntry from "../models/FashionEntry.js";

// Verify the entry belongs to the authorized challenge
export const authorizeFashionEntry = async (req, res, next) => {
    try {
        const { entryId } = req.params;

        if (!isObjectIdOrHexString(entryId)) {
            return res.status(400).json({
                message: "Invalid fashion entry ID."
            });
        }

        const fashionEntry = await FashionEntry.findOne({
            _id: entryId,
            challenge: req.challenge._id
        });

        if (!fashionEntry) {
            return res.status(404).json({
                message: "Fashion entry not found."
            });
        }

        req.fashionEntry = fashionEntry;
        next();
    } catch (error) {
        console.error("Fashion entry authorization error:", error.message);

        return res.status(500).json({
            message: "Unable to verify fashion entry."
        });
    }
};

// Allow modifications only within draft challenges
export const draftChallengeOnly = (req, res, next) => {
    if (req.challenge.status !== "Draft") {
        return res.status(400).json({
            message: "Fashion entries can only be modified within draft challenges."
        });
    }

    next();
};

// Prevent modifications to published entries
export const editableEntryOnly = (req, res, next) => {
    if (req.fashionEntry.status === "Published") {
        return res.status(400).json({
            message: "Published fashion entries cannot be modified."
        });
    }

    next();
};
