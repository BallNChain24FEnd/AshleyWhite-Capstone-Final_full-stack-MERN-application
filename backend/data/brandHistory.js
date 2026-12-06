// Couture Culture — Fashion House History
// Educational profiles of influential luxury fashion houses

const brandHistory = [
    {
        id: 1,
        slug: "louis-vuitton",
        name: "Louis Vuitton",
        founder: "Louis Vuitton",
        founded: 1854,
        country: "France",
        headquarters: "Paris, France",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Louis Vuitton began as a Parisian trunk-making business that transformed luxury travel through practical and innovative luggage. Its distinctive canvas patterns and craftsmanship established an internationally recognizable identity. Over time, the house expanded into clothing, handbags, footwear, jewelry and accessories, becoming an influential name in contemporary luxury fashion.",

        signatureStyles: [
            "LV Monogram",
            "Damier canvas",
            "Luxury travel trunks",
            "Structured leather handbags",
            "Contemporary streetwear"
        ],

        milestones: [
            { year: 1854, event: "Louis Vuitton establishes his business in Paris." },
            { year: 1888, event: "The Damier canvas pattern is introduced." },
            { year: 1896, event: "Georges Vuitton introduces the LV Monogram." },
            { year: 1987, event: "Louis Vuitton becomes part of the newly formed LVMH group." },
            { year: 1997, event: "Marc Jacobs is appointed artistic director, marking an expansion into ready-to-wear fashion." },
            { year: 2023, event: "Pharrell Williams presents his debut menswear collection." }
        ],

        culturalInfluence: "Louis Vuitton connects traditional European craftsmanship with contemporary art, music, celebrity culture and streetwear. Its creative collaborations have helped redefine the relationship between luxury fashion and popular culture.",

        societalImpact: "The Fondation Louis Vuitton, established through LVMH's cultural philanthropy, opened in 2014 and provides a public platform for modern and contemporary art.",

        currentFacts: [
            "Louis Vuitton operates within the LVMH luxury group.",
            "Its collections extend across fashion, travel, accessories and jewelry.",
            "The house combines heritage craftsmanship with contemporary artistic collaborations."
        ],

        creativeLeadership: "Notable creative leaders include Marc Jacobs, Nicolas Ghesquière, Virgil Abloh and Pharrell Williams.",

        sustainability: "Product longevity, repair services and responsible material sourcing are important areas for evaluating the house's environmental approach.",

        imageUrl: "https://placehold.co/800x1000/211C18/D8C4A0?text=Louis+Vuitton",

        sources: [
            "https://www.lvmh.com/our-maisons/fashion-leather-good/louis-vuitton",
            "https://www.lvmh.com/en/our-group/history/",
            "https://www.louisvuitton.com/",
            "https://www.fondationlouisvuitton.fr/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 2,
        slug: "chanel",
        name: "Chanel",
        founder: "Gabrielle Coco Chanel",
        founded: 1910,
        country: "France",
        headquarters: "London, United Kingdom",
        category: "featured",
        fashionTypes: ["Womenswear"],

        history: "Gabrielle Chanel established her fashion business through a Parisian hat boutique. Her approach challenged restrictive clothing conventions by introducing simpler silhouettes and practical fabrics into women's wardrobes. Chanel developed a distinctive aesthetic centered on elegance, comfort and independence.",

        signatureStyles: [
            "Tweed jackets",
            "Little black dress",
            "Quilted handbags",
            "Pearl accessories",
            "Two-tone shoes"
        ],

        milestones: [
            { year: 1910, event: "Chanel opens her independent hat boutique in Paris." },
            { year: 1921, event: "Chanel No. 5 fragrance is introduced." },
            { year: 1926, event: "The little black dress becomes associated with Chanel's design philosophy." },
            { year: 1955, event: "The 2.55 quilted handbag is introduced." },
            { year: 1983, event: "Karl Lagerfeld begins his influential tenure at Chanel." },
            { year: 2021, event: "The Chanel Culture Fund is launched." }
        ],

        culturalInfluence: "Chanel helped transform modern womenswear by emphasizing movement, simplicity and understated sophistication. Its designs remain influential in professional fashion, eveningwear and luxury accessories.",

        societalImpact: "The Chanel Culture Fund supports cultural institutions, artistic innovation and broader representation within creative industries.",

        currentFacts: [
            "Chanel remains a privately held luxury fashion company.",
            "The house maintains its historical association with Parisian haute couture.",
            "Its business includes fashion, fragrance, beauty, watches and fine jewelry."
        ],

        creativeLeadership: "The house's creative legacy includes Gabrielle Chanel, Karl Lagerfeld, Virginie Viard and Matthieu Blazy.",

        sustainability: "Preserving specialist craftsmanship, improving material traceability and addressing environmental impacts are relevant areas of the company's sustainability work.",

        imageUrl: "https://placehold.co/800x1000/161616/F5F0E8?text=Chanel",

        sources: [
            "https://www.chanel.com/gb/about-chanel/the-house-of-chanel/",
            "https://www.chanel.com/us/chanel-culture-fund/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 3,
        slug: "hermes",
        name: "Hermès",
        founder: "Thierry Hermès",
        founded: 1837,
        country: "France",
        headquarters: "Paris, France",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Hermès originated as a workshop specializing in equestrian harnesses. Its expertise in leatherworking eventually expanded into saddles, travel accessories, handbags, silk scarves and clothing. The house became internationally recognized for its emphasis on artisan skills, durable construction and carefully developed products.",

        signatureStyles: [
            "Birkin handbag",
            "Kelly handbag",
            "Silk scarves",
            "Equestrian-inspired accessories",
            "Handcrafted leather goods"
        ],

        milestones: [
            { year: 1837, event: "Thierry Hermès establishes his harness-making workshop." },
            { year: 1880, event: "The business moves to Rue du Faubourg Saint-Honoré." },
            { year: 1937, event: "Hermès introduces its silk scarf." },
            { year: 1984, event: "The Birkin handbag is introduced." },
            { year: 2008, event: "The Fondation d'entreprise Hermès is established." }
        ],

        culturalInfluence: "Hermès represents a tradition of luxury built around specialist craftsmanship and enduring design rather than rapidly changing fashion trends.",

        societalImpact: "The Hermès Foundation supports artistic creation and craftsmanship education. Its Skills Academy brings together practitioners to explore materials and develop specialist knowledge.",

        currentFacts: [
            "Hermès continues to operate as a publicly listed, family-controlled luxury company.",
            "Leather goods and silk products remain central to its identity.",
            "The Skills Academy explored paper in 2025 and has announced a leather-focused edition for 2027."
        ],

        creativeLeadership: "Jean-Paul Gaultier, Nadège Vanhee and Véronique Nichanian are among the designers associated with the house's modern fashion history.",

        sustainability: "Repairability, product longevity and artisan training are central considerations, alongside responsible sourcing and the environmental impacts of animal-derived materials.",

        imageUrl: "https://placehold.co/800x1000/C86C28/FFFFFF?text=Hermes",

        sources: [
            "https://www.hermes.com/us/en/content/235056-six-generations-of-artisans/",
            "https://www.fondationdentreprisehermes.org/en/program/skills-academy"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 4,
        slug: "gucci",
        name: "Gucci",
        founder: "Guccio Gucci",
        founded: 1921,
        country: "Italy",
        headquarters: "Florence, Italy",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Gucci began as a leather goods business in Florence, drawing inspiration from travel and equestrian traditions. Its recognizable accessories developed into an international fashion identity. Through successive creative eras, Gucci has combined Italian craftsmanship with bold imagery, experimentation and popular culture.",

        signatureStyles: [
            "Double G logo",
            "Green and red Web stripe",
            "Bamboo handbags",
            "Horsebit loafers",
            "Maximalist fashion"
        ],

        milestones: [
            { year: 1921, event: "Guccio Gucci establishes the fashion house in Florence." },
            { year: 1947, event: "The Bamboo handbag is introduced." },
            { year: 1953, event: "The Horsebit loafer becomes part of Gucci's design heritage." },
            { year: 1994, event: "Tom Ford becomes creative director." },
            { year: 1999, event: "The group now known as Kering acquires a major stake in Gucci." },
            { year: 2015, event: "Alessandro Michele begins a new creative era." }
        ],

        culturalInfluence: "Gucci has influenced celebrity fashion, music, gender expression and the revival of vintage-inspired luxury aesthetics.",

        societalImpact: "Gucci's Chime for Change initiative has supported advocacy and projects focused on gender equality.",

        currentFacts: [
            "Gucci is part of the Kering luxury group.",
            "The house produces clothing, leather goods, footwear and accessories.",
            "Its heritage combines equestrian references with changing contemporary design identities."
        ],

        creativeLeadership: "Notable creative eras include those of Tom Ford, Frida Giannini, Alessandro Michele and Sabato De Sarno.",

        sustainability: "Material sourcing, supply-chain transparency and the environmental footprint of luxury production remain important areas of evaluation.",

        imageUrl: "https://placehold.co/800x1000/234B35/E7D9BA?text=Gucci",

        sources: [
            "https://www.kering.com/en/group/culture-and-heritage/group-history/",
            "https://www.kering.com/en/houses/fashion-and-leather-goods/",
            "https://www.gucci.com/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 5,
        slug: "dior",
        name: "Dior",
        founder: "Christian Dior",
        founded: 1946,
        country: "France",
        headquarters: "Paris, France",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Christian Dior founded his fashion house in 1946 and presented his groundbreaking first collection in 1947. Known as the New Look, its structured jackets, defined waists and generous skirts introduced a dramatic departure from wartime clothing. Dior subsequently became an influential institution in French couture and international luxury fashion.",

        signatureStyles: [
            "The New Look",
            "Bar jacket",
            "Lady Dior handbag",
            "Architectural silhouettes",
            "Haute couture embroidery"
        ],

        milestones: [
            { year: 1946, event: "Christian Dior establishes his fashion house." },
            { year: 1947, event: "Dior presents the New Look collection." },
            { year: 1957, event: "Yves Saint Laurent succeeds Christian Dior." },
            { year: 1995, event: "The handbag later known as Lady Dior gains international attention." },
            { year: 2016, event: "Maria Grazia Chiuri becomes Dior's first female artistic director for womenswear." }
        ],

        culturalInfluence: "Dior reshaped postwar fashion and helped establish Paris as a leading center of haute couture. Its designs continue to influence formalwear, red carpet fashion and contemporary tailoring.",

        societalImpact: "Dior has supported the development of fashion craftsmanship and creative careers through its ateliers, educational partnerships and mentoring initiatives.",

        currentFacts: [
            "Christian Dior Couture operates within the LVMH group.",
            "The house offers haute couture, ready-to-wear, menswear and luxury accessories.",
            "Its historic Avenue Montaigne location remains an important part of its identity."
        ],

        creativeLeadership: "Dior's creative history includes Yves Saint Laurent, Marc Bohan, John Galliano, Raf Simons, Maria Grazia Chiuri and Jonathan Anderson.",

        sustainability: "Responsible sourcing, textile innovation and the preservation of specialist production skills are important considerations in Dior's contemporary development.",

        imageUrl: "https://placehold.co/800x1000/E5DED4/292929?text=Dior",

        sources: [
            "https://www.lvmh.com/en/our-maisons/fashion-leather-good/christian-dior",
            "https://www.lvmh.com/en/our-maisons/perfumes-cosmetics/parfums-christian-dior/",
            "https://www.dior.com/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 6,
        slug: "prada",
        name: "Prada",
        founder: "Mario Prada",
        founded: 1913,
        country: "Italy",
        headquarters: "Milan, Italy",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Prada originated as a luxury leather goods retailer in Milan. Under Miuccia Prada and Patrizio Bertelli, the company developed into an influential international fashion business. Its experimental approach to materials and unconventional interpretations of beauty helped distinguish Prada from traditional luxury design.",

        signatureStyles: [
            "Nylon handbags",
            "Minimalist tailoring",
            "Triangle logo",
            "Experimental textiles",
            "Intellectual fashion aesthetics"
        ],

        milestones: [
            { year: 1913, event: "The first Prada store opens in Milan." },
            { year: 1919, event: "Prada becomes an official supplier to the Italian Royal Family." },
            { year: 1988, event: "Prada launches its first women's clothing collection." },
            { year: 1993, event: "Prada introduces menswear and establishes Miu Miu." },
            { year: 2019, event: "The Re-Nylon initiative is introduced." },
            { year: 2020, event: "Raf Simons joins Miuccia Prada as co-creative director." }
        ],

        culturalInfluence: "Prada challenges conventional definitions of luxury through intellectual design, unconventional combinations and experimentation with utilitarian materials.",

        societalImpact: "Fondazione Prada supports contemporary art, cinema, architecture and cultural education through exhibitions and public programming.",

        currentFacts: [
            "Prada is a principal fashion house within the Prada Group.",
            "Its contemporary identity includes both traditional luxury and experimental design.",
            "The Re-Nylon initiative explores alternatives to conventional virgin nylon."
        ],

        creativeLeadership: "Miuccia Prada and Raf Simons began their collaborative creative direction in 2020.",

        sustainability: "Prada's Re-Nylon initiative incorporates regenerated nylon. Its wider environmental performance also depends on production methods, sourcing and product lifecycles.",

        imageUrl: "https://placehold.co/800x1000/182820/E8EDE5?text=Prada",

        sources: [
            "https://www.pradagroup.com/",
            "https://www.prada.com/",
            "https://www.fondazioneprada.org/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 7,
        slug: "saint-laurent",
        name: "Saint Laurent",
        founder: "Yves Saint Laurent and Pierre Bergé",
        founded: 1961,
        country: "France",
        headquarters: "Paris, France",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Yves Saint Laurent and Pierre Bergé established their fashion house in Paris. The designer became known for adapting elements of menswear into women's fashion and expanding access to designer clothing through luxury ready-to-wear collections. Saint Laurent developed a reputation for sophisticated tailoring and expressive, sometimes provocative imagery.",

        signatureStyles: [
            "Le Smoking tuxedo",
            "Mondrian-inspired dresses",
            "Sharp tailoring",
            "Monochromatic fashion",
            "Rock-inspired leather pieces"
        ],

        milestones: [
            { year: 1961, event: "Yves Saint Laurent and Pierre Bergé establish the house." },
            { year: 1965, event: "The Mondrian dress collection is presented." },
            { year: 1966, event: "Le Smoking and Saint Laurent Rive Gauche redefine luxury fashion." },
            { year: 1999, event: "Saint Laurent joins the group now known as Kering." },
            { year: 2016, event: "Anthony Vaccarello is appointed creative director." },
            { year: 2023, event: "Saint Laurent Productions is launched." }
        ],

        culturalInfluence: "Saint Laurent helped challenge traditional gender expectations in clothing, particularly through women's tuxedos and tailored silhouettes.",

        societalImpact: "The house's influence extends into photography, cinema and artistic expression. Museums dedicated to Yves Saint Laurent also preserve and interpret his design legacy.",

        currentFacts: [
            "Saint Laurent is part of the Kering group.",
            "The house maintains a strong identity in luxury tailoring and leather goods.",
            "Saint Laurent Productions extends its creative activity into filmmaking."
        ],

        creativeLeadership: "Notable designers include Yves Saint Laurent, Tom Ford, Hedi Slimane and Anthony Vaccarello.",

        sustainability: "Kering's group-wide environmental policies apply to Saint Laurent, while individual product impacts depend on materials and manufacturing practices.",

        imageUrl: "https://placehold.co/800x1000/111111/D8C5A0?text=Saint+Laurent",

        sources: [
            "https://www.kering.com/en/houses/fashion-and-leather-goods/saint-laurent/",
            "https://www.kering.com/en/group/culture-and-heritage/group-history/",
            "https://www.ysl.com/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 8,
        slug: "balenciaga",
        name: "Balenciaga",
        founder: "Cristóbal Balenciaga",
        founded: 1917,
        country: "Spain",
        headquarters: "Paris, France",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Cristóbal Balenciaga established his fashion house in Spain before opening in Paris in 1937. His technical expertise and architectural approach to garment construction challenged conventional silhouettes. Later creative generations expanded the house's identity through experimental streetwear, oversized proportions and contemporary luxury design.",

        signatureStyles: [
            "Sculptural couture",
            "Oversized silhouettes",
            "Architectural coats",
            "Statement sneakers",
            "Experimental streetwear"
        ],

        milestones: [
            { year: 1917, event: "Cristóbal Balenciaga establishes his fashion house in Spain." },
            { year: 1937, event: "Balenciaga opens its Paris fashion house." },
            { year: 1968, event: "Cristóbal Balenciaga closes his couture operations." },
            { year: 2001, event: "Balenciaga joins the group now known as Kering." },
            { year: 2015, event: "Demna begins his creative leadership." },
            { year: 2021, event: "Balenciaga returns to haute couture." }
        ],

        culturalInfluence: "Balenciaga has influenced both couture construction and contemporary streetwear, using unusual proportions and unexpected references to question conventional luxury aesthetics.",

        societalImpact: "The Cristóbal Balenciaga Museum in Spain preserves the founder's work and provides educational resources about garment construction and fashion history.",

        currentFacts: [
            "Balenciaga operates within the Kering luxury group.",
            "Its fashion identity combines couture heritage with contemporary experimentation.",
            "The house's public controversies demonstrate the importance of accountability in fashion advertising."
        ],

        creativeLeadership: "The house's creative history includes Cristóbal Balenciaga, Nicolas Ghesquière, Alexander Wang, Demna and Pierpaolo Piccioli.",

        sustainability: "Material selection, production transparency and responsible product development are important areas for assessing Balenciaga's environmental practices.",

        imageUrl: "https://placehold.co/800x1000/303030/FFFFFF?text=Balenciaga",

        sources: [
            "https://www.kering.com/en/group/culture-and-heritage/group-history/",
            "https://www.kering.com/en/houses/fashion-and-leather-goods/",
            "https://www.balenciaga.com/",
            "https://www.cristobalbalenciagamuseoa.com/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 9,
        slug: "burberry",
        name: "Burberry",
        founder: "Thomas Burberry",
        founded: 1856,
        country: "United Kingdom",
        headquarters: "London, United Kingdom",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Thomas Burberry established his clothing business in England with an emphasis on protection from the weather. His development of gabardine helped transform practical outerwear. Burberry subsequently became internationally recognized for trench coats, distinctive check patterns and British-inspired luxury fashion.",

        signatureStyles: [
            "Trench coats",
            "Burberry Check",
            "Gabardine fabric",
            "British heritage tailoring",
            "Equestrian Knight Design"
        ],

        milestones: [
            { year: 1856, event: "Thomas Burberry establishes his clothing business." },
            { year: 1879, event: "Burberry develops gabardine fabric." },
            { year: 2008, event: "The Burberry Foundation is launched." },
            { year: 2010, event: "Burberry livestreams its Autumn/Winter runway show." },
            { year: 2022, event: "Daniel Lee is appointed chief creative officer." },
            { year: 2026, event: "Burberry celebrates its 170th anniversary." }
        ],

        culturalInfluence: "Burberry connects British heritage with modern luxury and helped expand the fashion industry's use of digital runway presentations and online customer engagement.",

        societalImpact: "The Burberry Foundation supports youth development through creative opportunities. In 2020, the company also redirected manufacturing resources toward protective equipment for healthcare workers.",

        currentFacts: [
            "Burberry celebrates 170 years of fashion heritage in 2026.",
            "Trench coats and British outerwear remain central to its identity.",
            "A partnership with the Victoria and Albert Museum was announced in 2025."
        ],

        creativeLeadership: "Modern creative leaders have included Christopher Bailey, Riccardo Tisci and Daniel Lee.",

        sustainability: "Burberry has introduced collections incorporating organic or recycled materials. Its broader environmental impact requires consideration of sourcing, manufacturing and product longevity.",

        imageUrl: "https://placehold.co/800x1000/C6AA83/30251A?text=Burberry",

        sources: [
            "https://www.burberryplc.com/company/history",
            "https://www.burberry.com/"
        ],

        lastUpdated: "2026-12-06"
    },

    {
        id: 10,
        slug: "ralph-lauren",
        name: "Ralph Lauren",
        founder: "Ralph Lauren",
        founded: 1967,
        country: "United States",
        headquarters: "New York City, United States",
        category: "featured",
        fashionTypes: ["Womenswear", "Menswear", "Unisex"],

        history: "Ralph Lauren began his fashion business with a collection of men's neckties. His designs developed into a broader lifestyle identity inspired by American sportswear, traditional tailoring, equestrian culture and classic Hollywood imagery. The company expanded into womenswear, luxury clothing, accessories, fragrance and home furnishings.",

        signatureStyles: [
            "Polo shirts",
            "American preppy fashion",
            "Equestrian-inspired clothing",
            "Classic menswear tailoring",
            "American heritage sportswear"
        ],

        milestones: [
            { year: 1967, event: "Ralph Lauren introduces his necktie business." },
            { year: 1971, event: "The company expands into womenswear." },
            { year: 1972, event: "The signature Polo shirt is introduced." },
            { year: 1997, event: "The company becomes publicly traded." },
            { year: 2000, event: "The Pink Pony cancer initiative is launched." },
            { year: 2022, event: "The Ralph Lauren Corporate Foundation announces a major commitment to expanding cancer care." }
        ],

        culturalInfluence: "Ralph Lauren helped establish American lifestyle fashion as an internationally recognized luxury aesthetic, connecting clothing with sports, cinema, heritage and interior design.",

        societalImpact: "The Pink Pony initiative supports cancer research, education, screening and access to treatment. The Ralph Lauren Corporate Foundation has also committed funding to expand cancer care services.",

        currentFacts: [
            "Ralph Lauren operates as a publicly traded American fashion company.",
            "Its portfolio includes Polo Ralph Lauren, Purple Label and Ralph Lauren Collection.",
            "Its cancer-related philanthropic programs remain an important part of its corporate citizenship work."
        ],

        creativeLeadership: "Founder Ralph Lauren established the company's enduring creative identity and lifestyle-oriented design philosophy.",

        sustainability: "Responsible materials, product durability and supply-chain improvements are relevant areas of the company's environmental strategy.",

        imageUrl: "https://placehold.co/800x1000/192B43/E8DCC5?text=Ralph+Lauren",

        sources: [
            "https://corporate.ralphlauren.com/",
            "https://corporate.ralphlauren.com/citizenship-and-sustainability",
            "https://www.ralphlauren.com/"
        ],

        lastUpdated: "2026-12-06"
    }
];

export default brandHistory;
