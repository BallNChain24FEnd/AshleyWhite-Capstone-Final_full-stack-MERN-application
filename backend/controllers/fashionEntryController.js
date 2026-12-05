// Import the FashionEntry model
import FashionEntry from "../models/FashionEntry.js";

// Retrieve permitted fashion classifications
const validFashionTypes =
    FashionEntry.schema.path("fashionType").enumValues;

// Define the initial featured fashion houses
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

// Select fields returned to the client
const entryFields =
    "_id title description brandSlug fashionType imageUrl status challenge createdAt updatedAt";

// Create a fashion entry within an owned challenge
export const createFashionEntry = async (req, res) => {
    try {
        // Retrieve the authorized parent challenge
        const challenge = req.challenge;

        // Only draft challenges can accept new entries
        if (challenge.status !== "Draft") {
            return res.status(400).json({
                message:
                    "Fashion entries can only be added to draft challenges."
            });
        }

        const {
            title,
            description,
            brandSlug,
            fashionType,
            imageUrl
        } = req.body || {};

        // Validate required fields
        const requiredFields = [
            title,
            description,
            brandSlug,
            fashionType,
            imageUrl
        ];

        if (
            requiredFields.some(
                (field) =>
                    typeof field !== "string" ||
                    !field.trim()
            )
        ) {
            return res.status(400).json({
                message:
                    "Title, description, fashion house, fashion type, and image URL are required."
            });
        }

        // Normalize the fashion house identifier
        const normalizedBrandSlug =
            brandSlug.trim().toLowerCase();

        // Validate the selected fashion house
        if (!featuredBrandSlugs.includes(normalizedBrandSlug)) {
            return res.status(400).json({
                message: "Please select a valid fashion house."
            });
        }

        // Validate the entry classification
        if (!validFashionTypes.includes(fashionType)) {
            return res.status(400).json({
                message: "Please select a valid fashion type."
            });
        }

        // Verify compatibility with the parent challenge
        const parentFashionType = challenge.fashionType;

        if (
            parentFashionType !== "All Fashion" &&
            parentFashionType !== fashionType
        ) {
            return res.status(400).json({
                message:
                    `This challenge only accepts ${parentFashionType} entries.`
            });
        }

        // Create the fashion entry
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
        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            const message = Object.values(error.errors)
                .map((item) => item.message)
                .join(" ");

            return res.status(400).json({
                message
            });
        }

        console.error(
            "Fashion entry creation error:",
            error.name
        );

        return res.status(500).json({
            message: "Unable to create fashion entry."
        });
    }
};

// Retrieve fashion entries belonging to an owned challenge
export const getFashionEntries = async (req, res) => {
    try {
        const { fashionType, brandSlug } = req.query;

        // Restrict retrieval to the authorized challenge
        const filter = {
            challenge: req.challenge._id
        };

        // Apply optional fashion classification filtering
        if (fashionType !== undefined) {
            if (!validFashionTypes.includes(fashionType)) {
                return res.status(400).json({
                    message: "Please select a valid fashion type."
                });
            }

            filter.fashionType = fashionType;
        }

        // Apply optional fashion house filtering
        if (brandSlug !== undefined) {
            if (
                typeof brandSlug !== "string" ||
                !featuredBrandSlugs.includes(
                    brandSlug.trim().toLowerCase()
                )
            ) {
                return res.status(400).json({
                    message: "Please select a valid fashion house."
                });
            }

            filter.brandSlug =
                brandSlug.trim().toLowerCase();
        }

        // Retrieve entries for the selected challenge
        const fashionEntries = await FashionEntry.find(filter)
            .select(entryFields)
            .sort({ createdAt: -1 });

        return res.status(200).json(fashionEntries);
    } catch (error) {
        console.error(
            "Fashion entry retrieval error:",
            error.name
        );

        return res.status(500).json({
            message: "Unable to retrieve fashion entries."
        });
    }
};
