export const researchAuthors = {
  scienceTeam: {
    name: "Material Science Division",
    role: "Research & Development",
    avatar: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=100",
    bio: "A dedicated team of material scientists and chemists working to modernize heritage crafts through sustainable innovation."
  },
  ethicalTeam: {
    name: "Ethical Standards Committee",
    role: "Sustainability Auditing",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100",
    bio: "Focused on ensuring all materials and processes meet the highest standards of animal welfare and environmental responsibility."
  },
  innovationLead: {
    name: "Dr. Arsalan Malik",
    role: "Head of Innovation",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100",
    bio: "PhD in Ceramic Engineering with 15 years of experience bridging traditional artisan techniques with modern engineering."
  }
};

export const researchBlogPosts = [
  {
    id: "rb-001",
    slug: "cruelty-free-vegan-product-alternatives",
    title: "Cruelty-Free and Vegan Product Alternatives in Heritage Crafts",
    excerpt: "A comprehensive analysis of sustainable, ethical alternatives to traditional animal-derived materials in pottery and lamp crafting.",
    category: "Materials Science",
    difficulty: "Moderate",
    date: "February 2, 2026",
    readTime: "15 min read",
    authorId: "scienceTeam",
    featuredImage: "https://images.unsplash.com/photo-1642764732251-9dacf60eb423?auto=format&fit=crop&q=80&w=1200",
    toc: [
      { id: "intro", title: "Introduction" },
      { id: "camel-skin", title: "Camel Skin Alternatives" },
      { id: "ivory-bone", title: "Bone & Ivory Alternatives" },
      { id: "binders", title: "Traditional Binders" },
      { id: "conclusion", title: "Future Outlook" }
    ],
    blocks: [
      {
        type: "text",
        id: "intro",
        content: "Traditional craftsmanship often relies on materials passed down through centuries. However, modern ethical standards and sustainability goals necessitate a shift. This research paper explores viable, high-performance vegan alternatives to camel skin, bone, and animal-based glues."
      },
      {
        type: "callout",
        variant: "info",
        title: "Research Objective",
        content: "To identify materials that mimic the translucency, durability, and texture of traditional animal products without the ethical compromise."
      },
      {
        type: "header",
        id: "camel-skin",
        level: 2,
        text: "1. Camel Skin Alternatives for Lamps"
      },
      {
        type: "text",
        content: "The iconic Multani camel skin lamps are prized for their warm, diffused glow. Replacing this material requires a substrate that offers similar light diffusion and structural rigidity."
      },
      {
        type: "comparison_table",
        headers: ["Material", "Translucency", "Durability", "Eco-Impact", "Cost"],
        rows: [
          ["Mycelium (Mushroom Root)", "High (Adjustable)", "Medium-High", "Negative Carbon", "Low (at scale)"],
          ["Translucent Mulberry Paper", "High", "Low-Medium", "Low", "Medium"],
          ["Bio-Resin Composites", "High", "High", "Medium", "High"],
          ["Traditional Camel Skin", "High", "High", "High (Methane)", "High"]
        ]
      },
      {
        type: "expandable_group",
        items: [
          {
            title: "Deep Dive: Mycelium Composites",
            content: "Mycelium, the root structure of fungi, can be grown into specific forms. When compressed and heat-treated, it creates a tough, parchment-like skin that rivals leather. It is hydrophobic, flame-resistant, and 100% biodegradable."
          },
          {
            title: "Deep Dive: Mulberry Paper (Hanji)",
            content: "Sourced from the bark of the Mulberry tree without harming the tree itself. While less structural than skin, when layered with natural starches, it creates a rigid, luminous shell ideal for smaller lamp forms."
          }
        ]
      },
      {
        type: "header",
        id: "ivory-bone",
        level: 2,
        text: "2. Camel Bone & Ivory Alternatives"
      },
      {
        type: "text",
        content: "Intricate inlay work traditionally uses camel bone. We have tested several mineral and plant-based substitutes."
      },
      {
        type: "comparison_table",
        headers: ["Alternative", "Workability", "Finish", "Source"],
        rows: [
          ["Tagua Nut (Vegetable Ivory)", "Excellent (Carvable)", "Ivory-like cream", "Palm Trees"],
          ["Corozo", "Good", "Matte/Polished", "Tropical Palms"],
          ["Reconstituted Stone", "Hard", "Stone-like", "Mineral Waste"],
        ]
      },
      {
        type: "header",
        id: "binders",
        level: 2,
        text: "3. Traditional Binders vs. Vegan Glues"
      },
      {
        type: "text",
        content: "Animal hide glues are reversible and strong, but vegan alternatives are catching up in archival quality."
      },
      {
        type: "expandable_group",
        items: [
          {
            title: "Methyl Cellulose",
            content: "A chemical compound derived from vegetable cellulose. It is fully reversible, pH neutral, and creates a strong bond for paper and light ceramics. Preferred for archival preservation."
          },
          {
            title: "Rice Starch Paste",
            content: "A traditional Japanese adhesive (Sokui). Extremely strong when dried, non-toxic, and made purely from glutinous rice. Requires longer curing times but offers superior longevity."
          }
        ]
      },
      {
        type: "header",
        id: "conclusion",
        level: 2,
        text: "Future Outlook"
      },
      {
        type: "text",
        content: "The transition to these materials is not just ethical but practical. Supply chains for bio-materials are stabilizing, costs are dropping, and the 'story' of sustainability adds value to the final craft product."
      }
    ]
  },
  {
    id: "rb-002",
    slug: "distinguish-animal-vs-vegan-products",
    title: "How to Distinguish Animal vs. Vegan Products: A Field Guide",
    excerpt: "Scientific and practical testing methods to verify material authenticity in heritage crafts.",
    category: "Testing Methods",
    difficulty: "Advanced",
    date: "January 28, 2026",
    readTime: "12 min read",
    authorId: "ethicalTeam",
    featuredImage: "https://images.unsplash.com/photo-1682561477064-44fb2dfd82bf?auto=format&fit=crop&q=80&w=1200",
    toc: [
      { id: "intro", title: "Introduction" },
      { id: "ftir", title: "FTIR Spectroscopy" },
      { id: "hot-pin", title: "Hot Pin Test" },
      { id: "visual", title: "Microscopic Exam" },
      { id: "uv", title: "UV Light Testing" },
      { id: "comparison", title: "Method Comparison" }
    ],
    blocks: [
      {
        type: "text",
        id: "intro",
        content: "As the market for vegan crafts grows, so does the risk of mislabeling. Distinguishing between high-quality synthetic/bio-leathers and real animal hide requires specific testing protocols ranging from simple field tests to advanced spectroscopy."
      },
      {
        type: "callout",
        variant: "warning",
        title: "Safety Warning",
        content: "Some tests involve heat or UV light. Always wear appropriate protective gear (PPE) and conduct destructive tests on hidden areas of the artifact."
      },
      {
        type: "header",
        id: "ftir",
        level: 2,
        text: "1. FTIR Scientific Testing"
      },
      {
        type: "text",
        content: "Fourier Transform Infrared Spectroscopy (FTIR) is the gold standard. It analyzes the chemical bonds in a material by measuring how much light it absorbs at each wavelength."
      },
      {
        type: "comparison_table",
        headers: ["Material Type", "Spectral Signature", "Reliability"],
        rows: [
          ["Protein (Leather/Skin)", "Amide I & II bands (1650/1550 cm⁻¹)", "99.9%"],
          ["Cellulose (Paper/Cotton)", "O-H stretching & C-O bands", "99.9%"],
          ["PVC/PU (Synthetic)", "Carbonyl peaks & C-Cl stretching", "99.9%"]
        ]
      },
      {
        type: "header",
        id: "hot-pin",
        level: 2,
        text: "2. The Hot Pin Test (Destructive)"
      },
      {
        type: "text",
        content: "A simple field test often used by antique dealers. Heat a pin and touch a discreet area. The smell and reaction are tell-tale signs."
      },
      {
        type: "expandable_group",
        items: [
          {
            title: "Reaction: Animal Skin/Bone",
            content: "Smells distinctively like burning hair. It does not melt; instead, it chars or leaves a small ash pit."
          },
          {
            title: "Reaction: Plastic/Synthetic",
            content: "Smells chemically (like burning plastic). The material melts, bubbles, and the pin may stick to the substrate."
          },
          {
            title: "Reaction: Bio-Material (Mycelium)",
            content: "Smells like burnt toast or wood. Chars similar to wood/paper, distinct from the protein smell of skin."
          }
        ]
      },
      {
        type: "header",
        id: "visual",
        level: 2,
        text: "3. Visual & Microscopic Examination"
      },
      {
        type: "text",
        content: "Under 30x magnification, structures reveal themselves. Real skin has irregular pore patterns, while synthetics are uniform."
      },
      {
        type: "comparison_table",
        headers: ["Material", "Pore Structure", "Uniformity"],
        rows: [
          ["Real Leather", "Irregular, random pores", "Natural variations"],
          ["Synthetic", "Perfectly repeating pattern", "Too uniform"],
          ["Mushroom Leather", "Web-like hyphae structure", "Organic but distinct from skin"]
        ]
      },
      {
        type: "header",
        id: "uv",
        level: 2,
        text: "4. UV / Black Light Testing"
      },
      {
        type: "callout",
        variant: "info",
        title: "Fluorescence",
        content: "Many biological materials fluoresce differently than synthetics under UV light (365nm)."
      },
      {
        type: "text",
        content: "Bone and ivory often fluoresce a bright white or blue-white due to organic compounds. Plastics often appear dull or absorb the UV light, though some brighteners in paper can confuse this test."
      },
      {
        type: "header",
        id: "comparison",
        level: 2,
        text: "Method Comparison Matrix"
      },
      {
        type: "comparison_table",
        headers: ["Method", "Cost", "Destructive?", "Accuracy", "Field Use?"],
        rows: [
          ["FTIR Spectroscopy", "High ($15k+)", "No", "99.9%", "No"],
          ["Hot Pin Test", "Negligible", "Yes (Micro)", "85%", "Yes"],
          ["Microscopy (30x)", "Low ($50)", "No", "90%", "Yes"],
          ["UV Light", "Low ($20)", "No", "70%", "Yes"]
        ]
      }
    ]
  },
  {
    id: "rb-003",
    slug: "rd-research-topics-deep-dives",
    title: "R&D Research Topics: Deep Dives into Craft Evolution",
    excerpt: "From optical engineering of glazes to environmental stabilization of clay bodies, we explore the five pillars of our current research.",
    category: "R&D",
    difficulty: "Expert",
    date: "January 15, 2026",
    readTime: "20 min read",
    authorId: "innovationLead",
    featuredImage: "https://images.unsplash.com/photo-1701848055770-effbdb148e15?auto=format&fit=crop&q=80&w=1200",
    toc: [
      { id: "intro", title: "Introduction" },
      { id: "optical", title: "Optical Engineering" },
      { id: "environmental", title: "Environmental Stabilization" },
      { id: "mechanical", title: "Mechanical Reinforcement" },
      { id: "archival", title: "Archival Durability" },
      { id: "fixatives", title: "Pigment Fixatives" },
      { id: "methodology", title: "Research Methodology" }
    ],
    blocks: [
      {
        type: "text",
        id: "intro",
        content: "Our lab focuses on five critical areas to modernize traditional crafts without losing their soul. This report details our current deep-dive projects."
      },
      {
        type: "header",
        id: "optical",
        level: 2,
        text: "1. Optical Engineering of Glazes"
      },
      {
        type: "text",
        content: "Objective: To maximize the refractive index of lead-free glazes. Traditional Multani blue pottery utilized lead for its brilliant shine, which is now banned due to toxicity."
      },
      {
        type: "expandable_group",
        items: [
          {
            title: "Methodology",
            content: "Using nano-crystalline structures to scatter light. We are experimenting with adding microscopic quartz crystals into the boron-flux matrix. We test refractive indices using a refractometer at 20-degree intervals."
          },
          {
            title: "Expected Outcome",
            content: "A depth of color ('chatoyancy') that rivals traditional high-lead glazes, previously thought impossible in food-safe ceramics. Target Refractive Index: >1.65."
          },
          {
            title: "Timeline & Budget",
            content: "Phase: Prototyping (Q1 2026). Budget: $15,000 for materials and firing tests."
          }
        ]
      },
      {
        type: "header",
        id: "environmental",
        level: 2,
        text: "2. Environmental Stabilization"
      },
      {
        type: "text",
        content: "Clay bodies in Multan are salt-rich, leading to efflorescence (white powder on surface). We are testing barium carbonate alternatives to neutralize salts."
      },
      {
        type: "header",
        id: "mechanical",
        level: 2,
        text: "3. Mechanical Reinforcement"
      },
      {
        type: "callout",
        variant: "success",
        title: "Early Success",
        content: "Adding 5% graphene oxide to the clay body has shown a 40% increase in tensile strength in initial firing tests."
      },
      {
        type: "text",
        content: "We are also exploring hybridization techniques using locally sourced jute fibers treated with sodium hydroxide to improve bonding within the clay matrix before firing."
      },
      {
        type: "header",
        id: "archival",
        level: 2,
        text: "4. Archival Durability"
      },
      {
        type: "text",
        content: "Testing the longevity of bio-glues under high humidity conditions. We utilize an accelerated aging chamber to simulate 50 years of environmental exposure in just 2 weeks."
      },
      {
        type: "header",
        id: "fixatives",
        level: 2,
        text: "5. Pigment Fixatives"
      },
      {
        type: "text",
        content: "Developing UV-resistant organic binders for natural pigments (indigo, turmeric) to prevent fading in sunlight. Current focus is on sodium alginate micro-encapsulation."
      },
      {
        type: "header",
        id: "methodology",
        level: 2,
        text: "Research Methodology"
      },
      {
        type: "text",
        content: "All experiments follow a strict double-blind protocol where applicable. Material testing adheres to ASTM standards for ceramics (C373, C674). Sustainability metrics are calculated using the Higg Index framework."
      }
    ]
  }
];

// Helper to attach author data to a post
const attachAuthor = (post) => {
  if (!post) return null;
  const author = researchAuthors[post.authorId] || researchAuthors.scienceTeam;
  return { ...post, author };
};

export const getResearchBlogPostBySlug = (slug) => {
  const post = researchBlogPosts.find(post => post.slug === slug);
  return attachAuthor(post);
};

export const getRelatedResearchPosts = (currentId) => {
  return researchBlogPosts
    .filter(post => post.id !== currentId)
    .map(attachAuthor);
};

export const getResearchBlogPosts = () => {
  return researchBlogPosts.map(attachAuthor);
};