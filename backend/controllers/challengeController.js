// Import Mongoose ObjectId validation
import { isObjectIdOrHexString } from "mongoose";

// Import the Challenge model
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";

// Retrieve valid categories and fashion classifications
const validCategories =
    Challenge.schema.path("category").enumValues;

const validFashionTypes =
    Challenge.schema.path("fashionType").enumValues;

// Select fields that can be returned to the client
const challengeFields =
    "_id title description category fashionType status owner createdAt updatedAt";

// Define permitted challenge update fields
const allowedUpdateFields = [
    "title",
    "description",
    "category",
    "fashionType"
];

// Create a new fashion challenge
export const createChallenge = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            fashionType = "All Fashion"
        } = req.body || {};

        // Validate required fields
        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string" ||
            !title.trim() ||
            !description.trim() ||
            !category.trim()
        ) {
            return res.status(400).json({
                message:
                    "Title, description, and category are required."
            });
        }

        // Validate the challenge category
        if (!validCategories.includes(category)) {
            return res.status(400).json({
                message: "Please select a valid challenge category."
            });
        }

        // Validate the fashion classification
        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        // Create a private challenge for the authenticated user
        const challenge = await Challenge.create({
            title: title.trim(),
            description: description.trim(),
            category,
            fashionType,
            status: "Draft",
            owner: req.user._id,
            votes: []
        });

        return res.status(201).json({
            message: "Challenge created successfully.",
            challenge: {
                _id: challenge._id,
                title: challenge.title,
                description: challenge.description,
                category: challenge.category,
                fashionType: challenge.fashionType,
                status: challenge.status,
                owner: challenge.owner,
                votes: [],
                createdAt: challenge.createdAt,
                updatedAt: challenge.updatedAt
            }
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid challenge information."
            });
        }

        console.error("Challenge creation error:", error.name);

        return res.status(500).json({
            message: "Unable to create challenge."
        });
    }
};

// Retrieve the authenticated user's challenges
export const getChallenges = async (req, res) => {
    try {
        const { fashionType, category } = req.query;

        // Restrict results to the authenticated owner
        const filter = {
            owner: req.user._id
        };

        // Apply fashion classification filtering
        if (fashionType !== undefined) {
            if (!validFashionTypes.includes(fashionType)) {
                return res.status(400).json({
                    message: "Please select a valid fashion type."
                });
            }

            filter.fashionType = fashionType;
        }

        // Apply competition category filtering
        if (category !== undefined) {
            if (!validCategories.includes(category)) {
                return res.status(400).json({
                    message:
                        "Please select a valid challenge category."
                });
            }

            filter.category = category;
        }

        const challenges = await Challenge.find(filter)
            .select(challengeFields)
            .sort({ createdAt: -1 });

        return res.status(200).json(challenges);
    } catch (error) {
        console.error("Challenge retrieval error:", error.name);

        return res.status(500).json({
            message: "Unable to retrieve challenges."
        });
    }
};

// Retrieve an individual challenge
export const getChallengeById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate the MongoDB ObjectId
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid challenge ID."
            });
        }

        const challenge = await Challenge.findById(id)
            .select(challengeFields);

        if (!challenge) {
            return res.status(404).json({
                message: "Challenge not found."
            });
        }

        // Verify challenge ownership
        if (challenge.owner.toString() !== req.user._id) {
            return res.status(403).json({
                message:
                    "You are not authorized to access this challenge."
            });
        }

        return res.status(200).json(challenge);
    } catch (error) {
        console.error("Challenge detail error:", error.name);

        return res.status(500).json({
            message: "Unable to retrieve challenge."
        });
    }
};

// Update an owned draft challenge
export const updateChallenge = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate the challenge ID
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid challenge ID."
            });
        }

        // Find the requested challenge
        const challenge = await Challenge.findById(id)
            .select(challengeFields);

        if (!challenge) {
            return res.status(404).json({
                message: "Challenge not found."
            });
        }

        // Verify challenge ownership
        if (challenge.owner.toString() !== req.user._id) {
            return res.status(403).json({
                message:
                    "You are not authorized to update this challenge."
            });
        }

        // Allow updates only while the challenge is a draft
        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message: "Only draft challenges can be updated."
            });
        }

        // Validate the update request body
        const body = req.body;

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body) ||
            Object.keys(body).length === 0
        ) {
            return res.status(400).json({
                message: "Please provide challenge fields to update."
            });
        }

        // Reject unauthorized update fields
        const requestedFields = Object.keys(body);

        const invalidFields = requestedFields.filter(
            (field) => !allowedUpdateFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                message: "One or more update fields are not permitted."
            });
        }

        // Prepare validated updates
        const updates = {};

        if (Object.hasOwn(body, "title")) {
            if (
                typeof body.title !== "string" ||
                !body.title.trim()
            ) {
                return res.status(400).json({
                    message: "Challenge title is required."
                });
            }

            updates.title = body.title.trim();
        }

        if (Object.hasOwn(body, "description")) {
            if (
                typeof body.description !== "string" ||
                !body.description.trim()
            ) {
                return res.status(400).json({
                    message: "Challenge description is required."
                });
            }

            updates.description = body.description.trim();
        }

        // Validate an updated competition category
        if (Object.hasOwn(body, "category")) {
            if (!validCategories.includes(body.category)) {
                return res.status(400).json({
                    message:
                        "Please select a valid challenge category."
                });
            }

            updates.category = body.category;
        }

        // Validate an updated fashion classification
        if (Object.hasOwn(body, "fashionType")) {
            if (!validFashionTypes.includes(body.fashionType)) {
                return res.status(400).json({
                    message: "Please select a valid fashion type."
                });
            }

            // Prevent incompatible classification changes
            if (body.fashionType !== "All Fashion") {
                const incompatibleEntry = await FashionEntry.exists({
                    challenge: id,
                    fashionType: {
                        $ne: body.fashionType
                    }
                });

                if (incompatibleEntry) {
                    return res.status(400).json({
                        message:
                            "Existing fashion entries are incompatible with the requested fashion type."
                    });
                }
            }

updates.fashionType = body.fashionType;
        }

        // Update only an owned challenge that remains a draft
        const updatedChallenge = await Challenge.findOneAndUpdate(
            {
                _id: id,
                owner: req.user._id,
                status: "Draft"
            },
            {
                $set: updates
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        ).select(challengeFields);

        // Handle a challenge changed during the request
        if (!updatedChallenge) {
            return res.status(409).json({
                message:
                    "Challenge changed before the update could be completed."
            });
        }

        return res.status(200).json({
            message: "Challenge updated successfully.",
            challenge: updatedChallenge
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid challenge information."
            });
        }

        console.error("Challenge update error:", error.name);

        return res.status(500).json({
            message: "Unable to update challenge."
        });
    }
};

// Delete an owned draft challenge
export const deleteChallenge = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate the challenge ID
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid challenge ID."
            });
        }

        // Find the requested challenge
        const challenge = await Challenge.findById(id)
            .select("owner status");

        if (!challenge) {
            return res.status(404).json({
                message: "Challenge not found."
            });
        }

        // Verify challenge ownership
        if (challenge.owner.toString() !== req.user._id) {
            return res.status(403).json({
                message:
                    "You are not authorized to delete this challenge."
            });
        }

        // Allow deletion only while the challenge is a draft
        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message: "Only draft challenges can be deleted."
            });
        }

        // Prevent deletion while associated entries exist
        const existingEntry = await FashionEntry.exists({
            challenge: id
        });

        if (existingEntry) {
            return res.status(409).json({
                message:
                    "Delete the associated fashion entries before deleting this challenge."
            });
        }

        // Delete only an owned challenge that remains a draft
        const deletedChallenge = await Challenge.findOneAndDelete({
            _id: id,
            owner: req.user._id,
            status: "Draft"
        });

        if (!deletedChallenge) {
            return res.status(409).json({
                message:
                    "Challenge changed before deletion could be completed."
            });
        }

        return res.status(200).json({
            message: "Challenge deleted successfully."
        });
    } catch (error) {
        console.error("Challenge deletion error:", error.name);

        return res.status(500).json({
            message: "Unable to delete challenge."
        });
    }
};
