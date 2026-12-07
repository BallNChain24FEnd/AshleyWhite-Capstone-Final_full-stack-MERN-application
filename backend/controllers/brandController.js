import brandHistory from "../data/brandHistory.js";

const validFashionTypes = [
    "Womenswear",
    "Menswear",
    "Unisex",
    "All Fashion"
];

const validCategories = [
    "featured",
    "honorable-mention"
];

// GET all fashion houses with optional filters
export const getBrands = (req, res) => {
    try {
        const {
            fashionType,
            category,
            country,
            search
        } = req.query;

        let brands = [...brandHistory];

        // Validate query parameter types
        const filters = [fashionType, category, country, search];

        if (filters.some(value =>
            value !== undefined && typeof value !== "string"
        )) {
            return res.status(400).json({
                message: "Invalid brand filter."
            });
        }

        // Filter by fashion classification
        if (fashionType !== undefined) {
            if (!validFashionTypes.includes(fashionType)) {
                return res.status(400).json({
                    message: "Please select a valid fashion type."
                });
            }

            if (fashionType !== "All Fashion") {
                brands = brands.filter(brand =>
                    brand.fashionTypes.includes(fashionType)
                );
            }
        }

        // Filter by featured or honorable mention
        if (category !== undefined) {
            if (!validCategories.includes(category)) {
                return res.status(400).json({
                    message: "Please select a valid brand category."
                });
            }

            brands = brands.filter(brand =>
                brand.category === category
            );
        }

        // Filter by country of origin
        if (country !== undefined) {
            brands = brands.filter(brand =>
                brand.country.toLowerCase() ===
                country.trim().toLowerCase()
            );
        }

        // Search by fashion house name
        if (search !== undefined) {
            brands = brands.filter(brand =>
                brand.name.toLowerCase().includes(
                    search.trim().toLowerCase()
                )
            );
        }

        return res.status(200).json(brands);

    } catch (error) {
        console.error("Brand retrieval error:", error.message);

        return res.status(500).json({
            message: "Unable to retrieve fashion houses."
        });
    }
};

// GET an individual fashion house by slug
export const getBrandBySlug = (req, res) => {
    try {
        const slug = req.params.slug.toLowerCase();

        const brand = brandHistory.find(item =>
            item.slug === slug
        );

        if (!brand) {
            return res.status(404).json({
                message: "Fashion house not found."
            });
        }

        return res.status(200).json(brand);

    } catch (error) {
        console.error("Brand history error:", error.message);

        return res.status(500).json({
            message: "Unable to retrieve fashion house history."
        });
    }
};
