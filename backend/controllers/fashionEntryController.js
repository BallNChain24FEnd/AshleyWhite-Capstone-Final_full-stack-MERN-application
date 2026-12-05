// Import Mongoose and FashionEntry model
import { isObjectIdOrHexString } from "mongoose";
import FashionEntry from "../models/FashionEntry.js";

// Permitted fashion classifications and featured brands
const validFashionTypes = FashionEntry.schema.path("fashionType").enumValues;

const featuredBrandSlugs = [
    "louis-vuitton",
    "chanel",
    "hermes",
    "gucci",
    "dior",
    "prada",
    "saint-laurent",
    "balenciaga",
    "burberry",
    "ralph-lauren"
];

const entryFields =
    "_id title description brandSlug fashionType imageUrl status challenge createdAt updatedAt";

const allowedUpdateFields = [
    "title",
    "description",
    "brandSlug",
    "fashionType",
    "imageUrl"
];

// Check classification compatibility
const isCompatibleFashionType = (parentType, entryType) => {
    return parentType === "All Fashion" || parentType === entryType;
};

// Validate non-empty strings
const isValidString = (value) => {
    return typeof value === "string" && value.trim().length > 0;
};

// Handle controller errors
const handleError = (res, error, message) => {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: Object.values(error.errors)
                .map((item) => item.message)
                .join(" ")
        });
    }

    console.error(message, error.name);
    return res.status(500).json({ message });
};

// CREATE a fashion entry
export const createFashionEntry = async (req, res) => {
    try {
        const challenge = req.challenge;
        const { title, description, brandSlug, fashionType, imageUrl } =
            req.body || {};

        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message: "Fashion entries can only be added to draft challenges."
            });
        }

        if (![title, description, brandSlug, fashionType, imageUrl].every(isValidString)) {
            return res.status(400).json({
                message: "Title, description, fashion house, fashion type, and image URL are required."
            });
        }

        const normalizedBrandSlug = brandSlug.trim().toLowerCase();

        if (!featuredBrandSlugs.includes(normalizedBrandSlug)) {
            return res.status(400).json({
                message: "Please select a valid fashion house."
            });
        }

        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        if (!isCompatibleFashionType(challenge.fashionType, fashionType)) {
            return res.status(400).json({
                message: `This challenge only accepts ${challenge.fashionType} entries.`
            });
        }

        const fashionEntry = await FashionEntry.create({
            title: title.trim(),
            description: description.trim(),
            brandSlug: normalizedBrandSlug,
            fashionType,
            imageUrl: imageUrl.trim(),
            status: "Draft",
            challenge: challenge._id
        });

        return res.status(201).json({
            message: "Fashion entry created successfully.",
            fashionEntry
        });
    } catch (error) {
        return handleError(res, error, "Unable to create fashion entry.");
    }
};

// READ all fashion entries within a challenge
export const getFashionEntries = async (req, res) => {
    try {
        const { fashionType, brandSlug } = req.query;
        const filter = { challenge: req.challenge._id };

        if (fashionType !== undefined) {
            if (!validFashionTypes.includes(fashionType)) {
                return res.status(400).json({
                    message: "Please select a valid fashion type."
                });
            }

            filter.fashionType = fashionType;
        }

        if (brandSlug !== undefined) {
            if (!isValidString(brandSlug) ||
                !featuredBrandSlugs.includes(brandSlug.trim().toLowerCase())) {
                return res.status(400).json({
                    message: "Please select a valid fashion house."
                });
            }

            filter.brandSlug = brandSlug.trim().toLowerCase();
        }

        const fashionEntries = await FashionEntry.find(filter)
            .select(entryFields)
            .sort({ createdAt: -1 });

        return res.status(200).json(fashionEntries);
    } catch (error) {
        return handleError(res, error, "Unable to retrieve fashion entries.");
    }
};

// READ an individual fashion entry
export const getFashionEntryById = async (req, res) => {
    try {
        const { entryId } = req.params;

        if (!isObjectIdOrHexString(entryId)) {
            return res.status(400).json({ message: "Invalid fashion entry ID." });
        }

        const fashionEntry = await FashionEntry.findOne({
            _id: entryId,
            challenge: req.challenge._id
        }).select(entryFields);

        if (!fashionEntry) {
            return res.status(404).json({ message: "Fashion entry not found." });
        }

        return res.status(200).json(fashionEntry);
    } catch (error) {
        return handleError(res, error, "Unable to retrieve fashion entry.");
    }
};

// UPDATE a fashion entry
export const updateFashionEntry = async (req, res) => {
    try {
        const { entryId } = req.params;
        const challenge = req.challenge;
        const body = req.body;

        if (!isObjectIdOrHexString(entryId)) {
            return res.status(400).json({ message: "Invalid fashion entry ID." });
        }

        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message: "Fashion entries can only be updated within draft challenges."
            });
        }

        const filter = { _id: entryId, challenge: challenge._id };
        const fashionEntry = await FashionEntry.findOne(filter);

        if (!fashionEntry) {
            return res.status(404).json({ message: "Fashion entry not found." });
        }

        if (fashionEntry.status === "Published") {
            return res.status(400).json({
                message: "Published fashion entries cannot be updated."
            });
        }

        if (!body || typeof body !== "object" || Array.isArray(body) ||
            !Object.keys(body).length) {
            return res.status(400).json({
                message: "Please provide fashion entry fields to update."
            });
        }

        const updates = {};

        for (const field of Object.keys(body)) {
            if (!allowedUpdateFields.includes(field)) {
                return res.status(400).json({
                    message: "One or more update fields are not permitted."
                });
            }

            if (!isValidString(body[field])) {
                return res.status(400).json({
                    message: `${field} must be a non-empty string.`
                });
            }

            updates[field] = body[field].trim();
        }

        if (Object.hasOwn(updates, "brandSlug")) {
            updates.brandSlug = updates.brandSlug.toLowerCase();

            if (!featuredBrandSlugs.includes(updates.brandSlug)) {
                return res.status(400).json({
                    message: "Please select a valid fashion house."
                });
            }
        }

        const fashionType = updates.fashionType ?? fashionEntry.fashionType;

        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        if (!isCompatibleFashionType(challenge.fashionType, fashionType)) {
            return res.status(400).json({
                message: `This challenge only accepts ${challenge.fashionType} entries.`
            });
        }

        const updatedFashionEntry = await FashionEntry.findOneAndUpdate(
            { ...filter, status: { $in: ["Draft", "Ready"] } },
            { $set: updates },
            { returnDocument: "after", runValidators: true }
        ).select(entryFields);

        if (!updatedFashionEntry) {
            return res.status(409).json({
                message: "Fashion entry changed before the update could be completed."
            });
        }

        return res.status(200).json({
            message: "Fashion entry updated successfully.",
            fashionEntry: updatedFashionEntry
        });
    } catch (error) {
        return handleError(res, error, "Unable to update fashion entry.");
    }
};

// DELETE a fashion entry
export const deleteFashionEntry = async (req, res) => {
    try {
        const { entryId } = req.params;
        const challenge = req.challenge;

        if (!isObjectIdOrHexString(entryId)) {
            return res.status(400).json({ message: "Invalid fashion entry ID." });
        }

        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message: "Fashion entries can only be deleted within draft challenges."
            });
        }

        const filter = { _id: entryId, challenge: challenge._id };
        const fashionEntry = await FashionEntry.findOne(filter);

        if (!fashionEntry) {
            return res.status(404).json({ message: "Fashion entry not found." });
        }

        if (fashionEntry.status === "Published") {
            return res.status(400).json({
                message: "Published fashion entries cannot be deleted."
            });
        }

        const deletedFashionEntry = await FashionEntry.findOneAndDelete({
            ...filter,
            status: { $in: ["Draft", "Ready"] }
        });

        if (!deletedFashionEntry) {
            return res.status(409).json({
                message: "Fashion entry changed before deletion could be completed."
            });
        }

        return res.status(200).json({
            message: "Fashion entry deleted successfully."
        });
    } catch (error) {
        return handleError(res, error, "Unable to delete fashion entry.");
    }
};
