import "dotenv/config";
import mongoose from "mongoose";
import { existsSync } from "node:fs";

import connectDB from "../config/db.js";
import User from "../models/User.js";
import Challenge from "../models/Challenge.js";
import FashionEntry from "../models/FashionEntry.js";
import { publishChallenge } from "../services/competitionService.js";

// Define our initial fashion competitions
const competitions = [
    [
        "Red Carpet Royalty: Chanel vs. Dior",
        "Red Carpet", "Womenswear",
        ["chanel", "red-carpet-chanel"],
        ["dior", "red-carpet-dior"]
    ],
    [
        "Kings of the Runway",
        "Runway", "Menswear",
        ["saint-laurent", "runway-saint-laurent"],
        ["balenciaga", "runway-balenciaga"]
    ],
    [
        "Denim Without Limits",
        "Street Style", "Womenswear",
        ["gucci", "street-style-gucci"],
        ["burberry", "street-style-burberry"]
    ],
    [
        "The Art of Haute Couture",
        "Haute Couture", "Womenswear",
        ["balenciaga", "haute-couture-balenciaga"],
        ["dior", "haute-couture-dior"]
    ],
    [
        "Runway Royalty",
        "Runway", "Womenswear",
        ["chanel", "runway-womens-chanel"],
        ["gucci", "runway-womens-gucci"]
    ],
    [
        "Battle of the Statement Bags",
        "Accessories", "Unisex",
        ["louis-vuitton", "accessories-louis-vuitton"],
        ["hermes", "accessories-hermes"]
    ],
    [
        "Beyond the Boundaries",
        "Other", "All Fashion",
        ["balenciaga", "other-balenciaga", "Womenswear"],
        ["gucci", "other-gucci", "Womenswear"]
    ],
    [
        "Modern Ready-to-Wear",
        "Ready-to-Wear", "Menswear",
        ["prada", "ready-to-wear-prada"],
        ["ralph-lauren", "ready-to-wear-ralph-lauren"]
    ],
    [
        "Fashion Without Rules",
        "Who Wore It Best?", "Unisex",
        ["gucci", "who-wore-it-best-gucci"],
        ["saint-laurent", "who-wore-it-best-saint-laurent"]
    ],
    [
        "The Gentleman's Choice",
        "Accessories", "Menswear",
        ["gucci", "accessories-mens-gucci"],
        ["louis-vuitton", "accessories-mens-louis-vuitton"]
    ],
    [
        "Couture Reinvented",
        "Other", "Womenswear",
        ["chanel", "haute-couture-chanel"],
        ["prada", "other-prada"]
    ]
];

// Format our fashion house names
const brandName = slug =>
    slug === "hermes"
        ? "Hermès"
        : slug.split("-")
            .map(word => word[0].toUpperCase() + word.slice(1))
            .join(" ");

// Verify our photographs before creating records
function verifyImages() {
    for (const [, , , ...entries] of competitions) {
        for (const [, filename] of entries) {
            const image = new URL(
                `../../frontend/public/images/competitions/${filename}.jpeg`,
                import.meta.url
            );

            if (!existsSync(image)) {
                throw new Error(`Missing image: ${filename}.jpeg`);
            }
        }
    }
}

// Create and publish our initial competitions
async function seedCompetitions() {
    verifyImages();
    await connectDB();

    if (mongoose.connection.name !== "couture_culture") {
        throw new Error("Unexpected database. Seeding cancelled.");
    }

    const owner = await User.findOne({
        email: "curator@example.com"
    });

    if (!owner) {
        throw new Error("Competition owner not found.");
    }

    for (const [title, category, fashionType, ...entries] of competitions) {
        const existing = await Challenge.findOne({
            title,
            owner: owner._id
        });

        if (existing) {
            console.log(`Skipped existing: ${title}`);
            continue;
        }

        const session = await mongoose.startSession();
        let challenge;

        try {
            await session.withTransaction(async () => {
                [challenge] = await Challenge.create([{
                    title,
                    description: `Compare two luxury fashion houses in ${title}.`,
                    category,
                    fashionType,
                    owner: owner._id,
                    status: "Draft"
                }], { session });

                await FashionEntry.create(
                    entries.map(([brandSlug, filename, entryType]) => ({
                        title: `${brandName(brandSlug)} — ${title}`,
                        description: `Explore the distinctive style of ${brandName(brandSlug)}.`,
                        brandSlug,
                        fashionType: entryType || fashionType,
                        imageUrl: `/images/competitions/${filename}.jpeg`,
                        challenge: challenge._id,
                        status: "Draft"
                    })),
                    { session, ordered: true }
                );
            });
        } finally {
            await session.endSession();
        }

        await publishChallenge(challenge._id, owner._id);

        console.log(`Published: ${title}`);
    }

    console.log("Competition setup complete!");
}

try {
    await seedCompetitions();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}