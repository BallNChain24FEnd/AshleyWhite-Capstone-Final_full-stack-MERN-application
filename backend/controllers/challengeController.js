// Import Mongoose ObjectId validation
import { isObjectIdOrHexString } from "mongoose";

// Import the Challenge model
import Challenge from "../models/Challenge.js";

// Retrieve valid categories and fashion classifications
const validCategories =
    Challenge.schema.path("category").enumValues;

const validFashionTypes =
    Challenge.schema.path("fashionType").enumValues;

// Select fields that can be returned to the client
const challengeFields =
    "_id title description category fashionType status owner createdAt updatedAt";

// Create a new fashion challenge
export const createChallenge = async (req, res) => {
    try {
        // Extract permitted challenge information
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

        // Return the newly created challenge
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
        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid challenge information."
            });
        }

        // Handle unexpected creation errors
        console.error("Challenge creation error:", error.name);

        return res.status(500).json({
            message: "Unable to create challenge."
        });
    }
};

// Retrieve the authenticated user's challenges
export const getChallenges = async (req, res) => {
    try {
        // Extract optional filtering parameters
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

        // Retrieve matching challenges, newest first
        const challenges = await Challenge.find(filter)
            .select(challengeFields)
            .sort({ createdAt: -1 });

        // Return the matching challenge records
        return res.status(200).json(challenges);
    } catch (error) {
        // Handle unexpected retrieval errors
        console.error("Challenge retrieval error:", error.name);

        return res.status(500).json({
            message: "Unable to retrieve challenges."
        });
    }
};

// Retrieve an individual challenge
export const getChallengeById = async (req, res) => {
    try {
        // Extract the challenge ID
        const { id } = req.params;

        // Validate the MongoDB ObjectId
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid challenge ID."
            });
        }

        // Find the requested challenge
        const challenge = await Challenge.findById(id)
            .select(challengeFields);

        // Verify that the challenge exists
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

        // Return the authorized challenge
        return res.status(200).json(challenge);
    } catch (error) {
        // Handle unexpected retrieval errors
        console.error("Challenge detail error:", error.name);

        return res.status(500).json({
            message: "Unable to retrieve challenge."
        });
    }
};
