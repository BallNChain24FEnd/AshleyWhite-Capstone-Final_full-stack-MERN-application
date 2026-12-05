import { isObjectIdOrHexString } from "mongoose";
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";
import { publishChallenge } from "../services/competitionService.js";

const publicStatuses = ["Active", "Closed"];
const validFashionTypes = Challenge.schema.path("fashionType").enumValues;
const validCategories = Challenge.schema.path("category").enumValues;

const competitionFields =
    "_id title description category fashionType status createdAt updatedAt";

const entryFields =
    "_id title description brandSlug fashionType imageUrl status challenge";

// Reusable error handler
const handleError = (res, error, message) => {
    if (error.status === 400) {
        return res.status(400).json({ message: error.message });
    }

    console.error(message, error.message);
    return res.status(500).json({ message });
};

// GET all public competitions
export const getCompetitions = async (req, res) => {
    try {
        const { fashionType, category, brandSlug, status } = req.query;
        const filter = { status: { $in: publicStatuses } };

        if (fashionType !== undefined) {
            if (!validFashionTypes.includes(fashionType)) {
                return res.status(400).json({ message: "Please select a valid fashion type." });
            }
            filter.fashionType = fashionType;
        }

        if (category !== undefined) {
            if (!validCategories.includes(category)) {
                return res.status(400).json({ message: "Please select a valid challenge category." });
            }
            filter.category = category;
        }

        if (status !== undefined) {
            if (!publicStatuses.includes(status)) {
                return res.status(400).json({ message: "Please select a valid competition status." });
            }
            filter.status = status;
        }

        if (brandSlug !== undefined) {
            if (typeof brandSlug !== "string" ||
                !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(brandSlug)) {
                return res.status(400).json({ message: "Please provide a valid fashion house identifier." });
            }

            const challengeIds = await FashionEntry.distinct("challenge", {
                brandSlug,
                status: "Published"
            });

            filter._id = { $in: challengeIds };
        }

        const competitions = await Challenge.find(filter)
            .select(competitionFields)
            .sort({ createdAt: -1 });

        return res.status(200).json(competitions);
    } catch (error) {
        return handleError(res, error, "Unable to retrieve competitions.");
    }
};

// GET an individual public competition
export const getCompetitionById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ message: "Invalid competition ID." });
        }

        const competition = await Challenge.findOne({
            _id: id,
            status: { $in: publicStatuses }
        }).select(competitionFields);

        if (!competition) {
            return res.status(404).json({ message: "Competition not found." });
        }

        const fashionEntries = await FashionEntry.find({
            challenge: id,
            status: "Published"
        }).select(entryFields).sort({ createdAt: 1 });

        return res.status(200).json({ competition, fashionEntries });
    } catch (error) {
        return handleError(res, error, "Unable to retrieve competition.");
    }
};

// PUBLISH an authorized competition
export const publishCompetition = async (req, res) => {
    try {
        const challenge = await publishChallenge(
            req.challenge._id,
            req.user._id
        );

        return res.status(200).json({
            message: "Competition published successfully.",
            competition: {
                _id: challenge._id,
                title: challenge.title,
                description: challenge.description,
                category: challenge.category,
                fashionType: challenge.fashionType,
                status: challenge.status
            }
        });
    } catch (error) {
        return handleError(res, error, "Unable to publish competition.");
    }
};

// CLOSE an authorized competition
export const closeCompetition = async (req, res) => {
    try {
        const competition = await Challenge.findOneAndUpdate(
            {
                _id: req.challenge._id,
                owner: req.user._id,
                status: "Active"
            },
            { $set: { status: "Closed" } },
            { returnDocument: "after", runValidators: true }
        ).select(competitionFields);

        if (!competition) {
            return res.status(400).json({ message: "Only active competitions can be closed." });
        }

        return res.status(200).json({
            message: "Competition closed successfully.",
            competition
        });
    } catch (error) {
        return handleError(res, error, "Unable to close competition.");
    }
};
