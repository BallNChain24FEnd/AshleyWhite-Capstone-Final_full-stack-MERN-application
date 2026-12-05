// Import Mongoose Schema and model
import { Schema, model } from "mongoose";

// Define the embedded voting schema
const voteSchema = new Schema(
    {
        voter: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        fashionEntry: {
            type: Schema.Types.ObjectId,
            ref: "FashionEntry",
            required: true
        },
        votedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        _id: false
    }
);

// Define the Challenge schema
const challengeSchema = new Schema(
    {
        title: {
            type: String,
            required: [true, "Challenge title is required."],
            trim: true,
            maxlength: [
                120,
                "Challenge title cannot exceed 120 characters."
            ]
        },
        description: {
            type: String,
            required: [true, "Challenge description is required."],
            trim: true,
            maxlength: [
                2000,
                "Description cannot exceed 2000 characters."
            ]
        },
        category: {
            type: String,
            required: [true, "Challenge category is required."],
            enum: {
                values: [
                    "Runway",
                    "Red Carpet",
                    "Street Style",
                    "Haute Couture",
                    "Ready-to-Wear",
                    "Accessories",
                    "Who Wore It Best?",
                    "Other"
                ],
                message: "Please select a valid challenge category."
            }
        },
        fashionType: {
            type: String,
            required: [true, "Fashion type is required."],
            enum: {
                values: [
                    "Womenswear",
                    "Menswear",
                    "Unisex",
                    "All Fashion"
                ],
                message: "Please select a valid fashion type."
            },
            default: "All Fashion"
        },
        status: {
            type: String,
            enum: {
                values: ["Draft", "Active", "Closed"],
                message: "Please select a valid challenge status."
            },
            default: "Draft"
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Challenge owner is required."],
            immutable: true
        },
        votes: {
            type: [voteSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

// Create an index for retrieving a user's challenges
challengeSchema.index({
    owner: 1,
    createdAt: -1
});

// Create an index for public competition queries
challengeSchema.index({
    status: 1,
    createdAt: -1
});

// Create an index for fashion classification filtering
challengeSchema.index({
    status: 1,
    fashionType: 1,
    createdAt: -1
});

// Generate the Challenge model
const Challenge = model("Challenge", challengeSchema);

// Export the model
export default Challenge;
