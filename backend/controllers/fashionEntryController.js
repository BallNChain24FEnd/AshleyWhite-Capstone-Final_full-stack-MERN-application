import FashionEntry from "../models/FashionEntry.js";
import brandHistory from "../data/brandHistory.js";

const validFashionTypes =
    FashionEntry.schema.path("fashionType").enumValues;

// Retrieve approved brand slugs from the shared dataset
const validBrandSlugs = brandHistory.map(brand => brand.slug);

const entryFields =
    "_id title description brandSlug fashionType imageUrl status challenge createdAt updatedAt";

const allowedUpdateFields = [
    "title",
    "description",
    "brandSlug",
    "fashionType",
    "imageUrl"
];

const isValidString = value =>
    typeof value === "string" && value.trim().length > 0;

const isCompatibleFashionType = (parentType, entryType) =>
    parentType === "All Fashion" || parentType === entryType;

const handleError = (res, error, message) => {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: Object.values(error.errors)
                .map(item => item.message)
                .join(" ")
        });
    }

    console.error(message, error.name);

    return res.status(500).json({ message });
};

// POST a fashion entry
export const createFashionEntry = async (req, res) => {
    try {
        const challenge = req.challenge;

        const {
            title,
            description,
            brandSlug,
            fashionType,
            imageUrl
        } = req.body || {};

        if (![title, description, brandSlug, fashionType, imageUrl]
            .every(isValidString)) {
            return res.status(400).json({
                message: "Title, description, fashion house, fashion type, and image URL are required."
            });
        }

        const normalizedBrandSlug = brandSlug.trim().toLowerCase();

        if (!validBrandSlugs.includes(normalizedBrandSlug)) {
            return res.status(400).json({
                message: "Please select a valid fashion house."
            });
        }

        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        if (!isCompatibleFashionType(
            challenge.fashionType,
            fashionType
        )) {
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
        return handleError(
            res, error, "Unable to create fashion entry."
        );
    }
};

// GET all fashion entries for a challenge
export const getFashionEntries = async (req, res) => {
    try {
        const { fashionType, brandSlug } = req.query;

        const filter = {
            challenge: req.challenge._id
        };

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
                !validBrandSlugs.includes(
                    brandSlug.trim().toLowerCase()
                )) {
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
        return handleError(
            res, error, "Unable to retrieve fashion entries."
        );
    }
};

// GET an individual fashion entry
export const getFashionEntryById = (req, res) => {
    const fashionEntry = req.fashionEntry.toObject();

    delete fashionEntry.__v;

    return res.status(200).json(fashionEntry);
};

// PUT an existing fashion entry
export const updateFashionEntry = async (req, res) => {
    try {
        const challenge = req.challenge;
        const fashionEntry = req.fashionEntry;
        const body = req.body;

        if (!body || typeof body !== "object" ||
            Array.isArray(body) || !Object.keys(body).length) {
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

            if (!validBrandSlugs.includes(updates.brandSlug)) {
                return res.status(400).json({
                    message: "Please select a valid fashion house."
                });
            }
        }

        const fashionType =
            updates.fashionType ?? fashionEntry.fashionType;

        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        if (!isCompatibleFashionType(
            challenge.fashionType,
            fashionType
        )) {
            return res.status(400).json({
                message: `This challenge only accepts ${challenge.fashionType} entries.`
            });
        }

        const updatedFashionEntry =
            await FashionEntry.findOneAndUpdate(
                {
                    _id: fashionEntry._id,
                    challenge: challenge._id,
                    status: { $in: ["Draft", "Ready"] }
                },
                { $set: updates },
                {
                    returnDocument: "after",
                    runValidators: true
                }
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
        return handleError(
            res, error, "Unable to update fashion entry."
        );
    }
};

// DELETE a fashion entry
export const deleteFashionEntry = async (req, res) => {
    try {
        const deletedFashionEntry =
            await FashionEntry.findOneAndDelete({
                _id: req.fashionEntry._id,
                challenge: req.challenge._id,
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
        return handleError(
            res, error, "Unable to delete fashion entry."
        );
    }
};
