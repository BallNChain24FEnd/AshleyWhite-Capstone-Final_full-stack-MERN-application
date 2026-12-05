import mongoose from "mongoose";
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";

// Create a publishing validation error
const publishingError = (message) => {
    const error = new Error(message);
    error.status = 400;
    throw error;
};

// Publish a challenge and its fashion entries together
export const publishChallenge = async (challengeId, userId) => {
    const session = await mongoose.startSession();

    try {
        return await session.withTransaction(async () => {
            const challenge = await Challenge.findOne({
                _id: challengeId,
                owner: userId,
                status: "Draft"
            }).session(session);

            if (!challenge) {
                publishingError("Only draft challenges can be published.");
            }

            const entries = await FashionEntry.find({
                challenge: challengeId
            }).session(session);

            if (entries.length < 2) {
                publishingError("A competition requires at least two fashion entries.");
            }

            const brands = new Set(entries.map(entry => entry.brandSlug));

            if (brands.size < 2) {
                publishingError("A competition requires at least two different fashion houses.");
            }

            const invalidEntry = entries.some(entry =>
                !["Draft", "Ready"].includes(entry.status) ||
                (challenge.fashionType !== "All Fashion" &&
                    entry.fashionType !== challenge.fashionType)
            );

            if (invalidEntry) {
                publishingError("All fashion entries must be eligible and compatible with the challenge.");
            }

            await FashionEntry.updateMany(
                { challenge: challengeId },
                { $set: { status: "Published" } },
                { session, runValidators: true }
            );

            challenge.status = "Active";
            await challenge.save({ session });

            return challenge;
        });
    } finally {
        await session.endSession();
    }
};
