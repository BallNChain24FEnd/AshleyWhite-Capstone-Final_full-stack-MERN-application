// Import Mongoose Schema and model
import { Schema, model } from "mongoose";

// Define the FashionEntry schema
const fashionEntrySchema = new Schema(
    {
        // Fashion entry title
        title: {
            type: String,
            required: [true, "Fashion entry title is required."],
            trim: true,
            maxlength: [
                120,
                "Fashion entry title cannot exceed 120 characters."
            ]
        },

        // Description of the fashion look
        description: {
            type: String,
            required: [
                true,
                "Fashion entry description is required."
            ],
            trim: true,
            maxlength: [
                2000,
                "Description cannot exceed 2000 characters."
            ]
        },

        // Associate the entry with a luxury fashion house
        brandSlug: {
            type: String,
            required: [true, "Fashion house is required."],
            lowercase: true,
            trim: true,
            maxlength: [
                100,
                "Fashion house identifier is too long."
            ],
            match: [
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Please provide a valid fashion house identifier."
            ]
        },

        // Inclusive fashion classifications
        fashionType: {
            type: String,
            required: [true, "Fashion type is required."],
            enum: {
                values: [
                    "Womenswear",
                    "Menswear",
                    "Unisex"
                ],
                message: "Please select a valid fashion type."
            }
        },

        // Image representing the fashion entry
        imageUrl: {
            type: String,
            required: [true, "Fashion entry image is required."],
            trim: true,
            maxlength: [
                2048,
                "Image URL cannot exceed 2048 characters."
            ],
            validate: {
                validator: function (value) {
                    
                    // Allow our local competition photographs
                    if (/^\/images\/competitions\/[a-z0-9-]+\.jpeg$/.test(value)) {
                        return true;
                    }

                    try {
                        const url = new URL(value);

                        return (
                            ["http:", "https:"].includes(
                                url.protocol
                            ) &&
                            Boolean(url.hostname) &&
                            !url.username &&
                            !url.password
                        );
                    } catch {
                        return false;
                    }
                },
                message: "Please provide a valid image URL or competition image path."
            }
        },

        // Fashion entry publication status
        status: {
            type: String,
            enum: {
                values: [
                    "Draft",
                    "Ready",
                    "Published"
                ],
                message: "Please select a valid fashion entry status."
            },
            default: "Draft"
        },

        // Reference the parent fashion challenge
        challenge: {
            type: Schema.Types.ObjectId,
            ref: "Challenge",
            required: [true, "Parent challenge is required."],
            immutable: true
        }
    },
    {
        timestamps: true
    }
);

// Optimize nested fashion entry retrieval
fashionEntrySchema.index({
    challenge: 1,
    createdAt: -1
});

// Optimize fashion classification filtering
fashionEntrySchema.index({
    challenge: 1,
    fashionType: 1
});

// Optimize fashion house and publication filtering
fashionEntrySchema.index({
    brandSlug: 1,
    status: 1
});

// Generate the FashionEntry model
const FashionEntry = model(
    "FashionEntry",
    fashionEntrySchema
);

// Export the model
export default FashionEntry;
