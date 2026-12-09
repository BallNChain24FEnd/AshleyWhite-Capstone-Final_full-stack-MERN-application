// store our main fashion experiences
export const experiences = [
    {
        number: "01",
        title: "The Archives",
        image: "/images/home/archives.jpeg",
        description:
            "Explore the history, heritage, craftsmanship, and contemporary influence of the world's most iconic fashion houses.",
        linkText: "Explore the Archives",
        path: "/brands"
    },
    {
        number: "02",
        title: "The Runway",
        image: "/images/home/runway.jpeg",
        description:
            "Discover fashion competitions, compare iconic looks, and celebrate creativity through our Who Wore It Best? experience.",
        linkText: "Enter the Runway",
        path: "/challenges"
    },
    {
        number: "03",
        title: "The Atelier",
        image: "/images/home/atelier.jpeg",
        description:
            "Express your creative vision by designing fashion challenges, curating entries, and sharing your competitions.",
        linkText: "Visit the Atelier",
        path: "/dashboard"
    }
];

// store our featured fashion house links
export const featuredBrands = [
    { name: "Louis Vuitton", slug: "louis-vuitton" },
    { name: "Chanel", slug: "chanel" },
    { name: "Hermès", slug: "hermes" },
    { name: "Gucci", slug: "gucci" },
    { name: "Dior", slug: "dior" },
    { name: "Prada", slug: "prada" },
    { name: "Saint Laurent", slug: "saint-laurent" },
    { name: "Balenciaga", slug: "balenciaga" },
    { name: "Burberry", slug: "burberry" },
    { name: "Ralph Lauren", slug: "ralph-lauren" }
];

// store our inclusive fashion classifications
export const fashionTypes = [
    "Womenswear",
    "Menswear",
    "Unisex",
    "All Fashion"
];
