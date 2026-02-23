const authors = {
  research: {
    name: "Research Team",
    role: "Social Impact Division",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a36925aa0b8?auto=format&fit=crop&q=80&w=200",
    bio: "A multidisciplinary team dedicated to exploring the intersection of tradition, technology, and sustainability in Multani pottery."
  },
  innovation: {
    name: "Multani Pottery Research Team",
    role: "Innovation Division",
    avatar: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=200",
    bio: "Pushing the boundaries of what's possible with clay, from parametric design to circular economy frameworks."
  },
  sarah: {
    name: "Dr. Sarah Ahmed",
    role: "Head of Material Innovation",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    bio: "Leading the charge in bio-materials and sustainable manufacturing processes for the next generation of ceramics."
  },
  ali: {
    name: "Ali Raza",
    role: "Digital Heritage Lead",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    bio: "Specializing in photogrammetry and digital archiving to preserve cultural heritage for future generations."
  },
  fatima: {
    name: "Fatima Khan",
    role: "Chemical Engineer",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    bio: "Expert in ceramic chemistry, focusing on developing non-toxic, lead-free glazes that maintain traditional vibrancy."
  }
};

export const blogPosts = [
  {
    id: 9,
    slug: "empowering-hands-women-artisans-community-initiatives",
    title: "Empowering Hands: Women Artisans and Community Initiatives Transforming Multani Pottery",
    excerpt: "Behind every piece of Multani pottery stands a story of skill, dedication, and often, remarkable resilience. Discover how women artisans are being empowered through NGO initiatives.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        The story of Multani pottery has traditionally been told through the lens of male master craftsmen—the <em>Kashigars</em>. Yet, behind the scenes, in the courtyards of workshop homes, women have always been the invisible backbone of this industry. Today, a quiet revolution is taking place. Through targeted community initiatives and digital empowerment, the women of Multan are stepping out of the shadows, transforming from silent contributors into celebrated artisans and entrepreneurs.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Invisible Backbone</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        For generations, the preparation of clay, the grinding of glaze materials, and the meticulous filling of colors (a technique known as <em>bharai</em>) were tasks relegated to the women of the household. Despite their crucial role, their labor was often unpaid and unrecognized, viewed merely as "domestic help" rather than skilled artistry.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        Recognizing this disparity, our latest community impact study highlighted that over 60% of the production time for a standard blue pottery vase is contributed by women. It became clear that empowering the industry meant, first and foremost, empowering these women.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b" alt="Women artisans working together" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Women artisans collaborating in a modern, inclusive workshop environment.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Breaking Barriers: NGO Initiatives</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Partnering with local NGOs like the <em>Heritage Foundation of Pakistan</em> and international bodies, we have established women-only cooperatives. These spaces provide safe, culturally respectful environments where women can work, learn, and—crucially—receive direct payment for their work.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        These initiatives go beyond wages. They include:
      </p>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li><strong>Skill Certification:</strong> Formalizing their years of informal experience with recognized trade certificates.</li>
        <li><strong>Health & Safety Training:</strong> Educating artisans on the dangers of silica dust and toxic materials, aligning with our <a href="/blog/future-lead-free-protecting-artisans" class="text-purple-600 hover:underline">Lead-Free Initiative</a>.</li>
        <li><strong>Leadership Workshops:</strong> Training women to manage production lines and negotiate fair prices.</li>
      </ul>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">From Clay to Click: Digital Literacy</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Economic independence in the modern world requires digital access. Our "Digital Artisan" program has equipped over 200 women with smartphones and training in digital marketing.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        The results have been astounding. Women who once relied on middlemen are now showcasing their work directly to global audiences via Instagram and Etsy. They are using WhatsApp Business to coordinate orders and mobile banking apps to manage their finances, bypassing traditional barriers that kept them financially dependent.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21" alt="Digital literacy training session" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Bridging the digital divide: Training sessions on e-commerce and digital marketing.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Ripple Effect</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        When you empower a woman, you empower a community. Studies from our pilot villages show that income earned by female artisans is reinvested directly into the family—primarily in children's education and nutrition.
      </p>
      <p class="text-slate-700 leading-loose">
        This initiative serves as the social heart of our broader mission. While <a href="/blog/ar-heritage-storytelling-pottery-preservation" class="text-purple-600 hover:underline">Augmented Reality</a> preserves our past and <a href="/blog/beyond-the-hide-bio-material-skins" class="text-purple-600 hover:underline">Bio-Materials</a> secure our environmental future, it is the empowered hands of these women that will shape the soul of Multani pottery for the next century.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.research,
    readTime: "18 min read",
    category: "Women Empowerment",
    featuredImage: "https://images.unsplash.com/photo-1590611936760-eeb9f5922d19",
    tags: ["Innovation", "Sustainability", "Research", "Craftsmanship", "Women Empowerment", "Community Development", "Social Impact", "NGO Initiatives"],
    relatedPostIds: [8, 7, 6, 5, 4, 1, 2, 3]
  },
  {
    id: 8,
    slug: "ar-heritage-storytelling-pottery-preservation",
    title: "Living Heritage: How Augmented Reality Preserves 5,000 Years of Multani Pottery",
    excerpt: "Discover how augmented reality is transforming pottery preservation, connecting artisans to global audiences, and ensuring 5,000 years of heritage doesn't disappear.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        For five millennia, the artisans of Multan have spun the clay of the Indus Valley into forms of breathtaking beauty. But in the digital age, physical objects alone often fail to convey the rich tapestry of history, struggle, and skill woven into every curve. To ensure this heritage doesn't just survive but thrives, we are turning to a new tool: Augmented Reality (AR).
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Beyond the Physical Object</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        When a collector in London or New York holds a piece of Multani pottery, they see the finished product. What they miss is the story: the rhythm of the potter's wheel, the heat of the kiln, and the generations of knowledge passed down through hands. Our "Living Heritage" AR initiative bridges this gap.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        By scanning a subtle QR code embedded in the base of our new collections, users can unlock a holographic overlay via their smartphones. This digital layer reveals the artisan behind the pot, playing a short, immersive video of its creation. It transforms a static object into a portal to the workshop floor in Multan.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1633511090164-b43840ea49c7" alt="Augmented reality overlay on smartphone" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Bridging the physical and digital worlds to tell the artisan's story.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Digital Archiving: The Forever Kiln</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Preservation is a race against time. Physical artifacts can break, fade, or be lost. As part of our commitment to <a href="/blog/preserving-blue-history-digital-archiving" class="text-purple-600 hover:underline">digital archiving</a>, we are creating high-fidelity 3D "twins" of masterworks.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        These digital twins are not just for museum catalogs. They are interactive assets that can be studied by students worldwide, dissected to understand glaze layering, and even 3D printed if the original is lost. This "Forever Kiln" ensures that the precise geometry and artistic intent of today's masters are safeguarded for eternity.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Educating the Next Generation</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        The most critical aspect of preservation is inspiration. If the youth do not value the craft, it will die with the current generation. AR brings pottery into the language of digital natives.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        We have launched pilot programs in local schools where students use AR headsets to "throw" virtual pots on a digital wheel, learning the physics of clay without the mess. This gamified approach sparks interest and respect for the manual skills required in the real world, fostering a new appreciation for the artisan's labor.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f" alt="Future technology interface" class="w-full h-auto object-cover" />
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">An Integrated Ecosystem</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        This AR initiative is not an isolated gimmick; it is the final layer of our integrated innovation ecosystem. It visualizes the data from our <a href="/blog/circular-economy-multani-pottery" class="text-purple-600 hover:underline">circular economy</a> efforts, displaying the carbon footprint saved by each piece. It highlights the <a href="/blog/future-lead-free-protecting-artisans" class="text-purple-600 hover:underline">lead-free safety</a> of our glazes.
      </p>
      <p class="text-slate-700 leading-loose">
        By making the invisible visible—whether it's the sustainability metrics or the artisan's smile—Augmented Reality turns every piece of Multani pottery into a storyteller, ensuring our heritage speaks loudly to the future.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.research,
    readTime: "12 min read",
    category: "Innovation",
    featuredImage: "https://images.unsplash.com/photo-1626379953822-baec19c3accd",
    tags: ["Innovation", "Sustainability", "Research", "Craftsmanship", "Cultural Heritage", "Digital Transformation", "AR Technology", "Storytelling"],
    relatedPostIds: [9, 7, 6, 5, 4, 1, 2, 3]
  },
  {
    id: 7,
    slug: "circular-economy-multani-pottery",
    title: "Closing the Loop: The Circular Economy of Multani Pottery",
    excerpt: "Discover how Multani pottery is pioneering a circular economy approach that transforms waste into resource, integrating bio-materials and lead-free glazes.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        In a world grappling with resource scarcity, the linear "take-make-waste" model is no longer viable. For the pottery industry of Multan, sustainability is not just a trend but a survival strategy. By adopting a Circular Economy framework, we are reimagining waste as a resource, creating a closed-loop system that honors the earth from which our clay comes.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Redefining Waste: The Ash Glaze Initiative</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Multan is surrounded by rich agricultural land, producing vast amounts of wheat, cotton, and rice. Traditionally, crop residue is burned, contributing to the region's smog crisis. Our "Waste to Glaze" project turns this problem on its head.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        By collecting agricultural ash, we harvest rich deposits of silica, calcium, and potassium—key ingredients for pottery glazes. Instead of mining new minerals, we formulate distinct, earthy glazes entirely from local biomass waste. This not only reduces our carbon footprint but provides farmers with an eco-friendly alternative to open burning.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1623945205562-b911762e5b56" alt="Natural textures and clay materials" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Transforming agricultural byproducts into beautiful ceramic finishes.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Cycle of Clay: Grog and Rebirth</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Ceramic production inevitably produces "seconds"—pieces that crack during drying or firing. In a linear model, these are discarded. In our circular model, they are the foundation of the next batch.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        We grind fired ceramic waste into "grog" (chamotte), which is then mixed back into fresh clay bodies. This adds structural integrity, reduces shrinkage, and makes the clay more thermal-shock resistant. Every broken pot essentially helps build a stronger new one, achieving a zero-waste production floor.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Synergy with Technology</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Circularity is amplified by the technologies we've discussed in previous journals. <a href="/blog/digital-artisan-parametric-design" class="text-purple-600 hover:underline">Parametric design</a> minimizes material usage by optimizing wall thickness before a single ounce of clay is touched. Meanwhile, our <a href="/blog/beyond-the-hide-bio-material-skins" class="text-purple-600 hover:underline">bio-material skins</a> utilize organic waste that returns to the earth harmlessly at the end of the product's life.
      </p>
      
      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1461360370896-922624d12aa1" alt="Sustainable production cycle" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">A holistic view of the sustainable production cycle.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">A Holistic Ecosystem</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        "Closing the Loop" is about connecting the dots. It links the farmer's field to the potter's wheel, and the digital lab to the traditional kiln. It proves that the future of Multani pottery lies not in extracting more from the earth, but in valuing what we already have.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.innovation,
    readTime: "12 min read",
    category: "Innovation",
    featuredImage: "https://images.unsplash.com/photo-1578320422524-748956898d9e",
    tags: ["Innovation", "Sustainability", "Research", "Craftsmanship", "Circular Economy", "Environmental Impact", "Zero Waste"],
    relatedPostIds: [9, 8, 6, 5, 1]
  },
  {
    id: 6,
    slug: "digital-artisan-parametric-design",
    title: "The Digital Artisan: How Parametric Design is Amplifying Multani Pottery",
    excerpt: "Discover how parametric design, bio-materials, lead-free glazes, and digital co-creation platforms are revolutionizing Multani pottery while preserving ancient craftsmanship.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        The ancient art of Multani pottery, with its distinct blue glazes and intricate forms, is undergoing a profound transformation. Far from being relegated to history, this traditional craft is embracing cutting-edge technology—specifically parametric design—to amplify its reach, efficiency, and artistic expression. This fusion of heritage and innovation isn't just about modernization; it's about safeguarding cultural legacy for future generations.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">What is Parametric Design in Pottery?</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Parametric design involves using algorithms and software to define geometric relationships and design rules, rather than specifying static forms. For pottery, this means artisans can define parameters like curvature, thickness, perforation patterns, and even glaze flow, allowing the software to generate countless variations. This empowers designers to explore complex forms that would be impossible or incredibly time-consuming to create by hand, while maintaining precise control over the final product.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1578500494198-246f612d03b3" alt="Digital pottery design on screen" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Conceptualizing intricate designs using parametric software.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Bridging the Analog and Digital Divide</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        The application of parametric design to Multani pottery isn't about replacing the artisan's touch but enhancing it. Here's how it works:
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">1. Digital Co-Creation:</h3>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li>Artisans can input traditional motifs and patterns, which are then digitized and manipulated parametrically.</li>
        <li>Designers globally can collaborate in real-time, sending precise digital models to local workshops for execution. This significantly reduces lead times for bespoke orders.</li>
      </ul>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">2. Precision and Repeatability:</h3>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li>Parametric models can be translated into molds for slip-casting or guides for traditional wheel-throwing, ensuring consistency across a product line—a key factor for scaling production.</li>
        <li>Complex geometric patterns, characteristic of Islamic art, can be reproduced with unparalleled accuracy.</li>
      </ul>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">3. Material Optimization:</h3>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li>By simulating material behavior, designers can optimize forms to reduce clay usage, minimize warping during firing, and even predict glaze coverage, leading to less waste and higher quality.</li>
        <li>This ties directly into our efforts with <a href="/blog/beyond-the-hide-bio-material-skins" class="text-purple-600 hover:underline">bio-materials</a> and <a href="/blog/future-lead-free-protecting-artisans" class="text-purple-600 hover:underline">lead-free glazes</a>, ensuring these innovations are integrated efficiently.</li>
      </ul>
      
      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1510427901768-d069b2b2b1a8" alt="Potter working on a wheel with a modern design" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Artisans bringing digital designs to life with their expert hands.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Implications for Sustainability and Global Goals</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        This digital shift aligns perfectly with several UN Sustainable Development Goals:
      </p>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li><strong>SDG 9: Industry, Innovation, and Infrastructure:</strong> By investing in technological upgrades, we are fostering resilient infrastructure and promoting inclusive and sustainable industrialization.</li>
        <li><strong>SDG 8: Decent Work and Economic Growth:</strong> Parametric design opens new market opportunities, increases efficiency, and creates demand for digitally skilled artisans, thereby promoting sustained, inclusive, and sustainable economic growth.</li>
        <li><strong>SDG 12: Responsible Consumption and Production:</strong> Reduced material waste, optimized production processes, and longer-lasting, higher-quality products contribute to sustainable consumption patterns.</li>
      </ul>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Future is a Hybrid: Handcrafted, Digitally Enhanced</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        The integration of parametric design ensures that Multani pottery remains vibrant and competitive in a global marketplace. It empowers artisans to innovate within their traditional framework, creating pieces that speak to both ancient heritage and contemporary aesthetics. This hybrid approach—handcrafted with a digital edge—is the blueprint for the next chapter of this cherished art form.
      </p>
      <p class="text-slate-700 leading-loose">
        We believe this synthesis of past and future will not only preserve Multani pottery but also elevate it, making it a model for how traditional crafts can flourish in the digital age.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.innovation,
    readTime: "12 min read",
    category: "Innovation",
    featuredImage: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=800&h=400&fit=crop",
    tags: ["Innovation", "Sustainability", "Research", "Craftsmanship", "Digital Transformation", "Technology"],
    relatedPostIds: [9, 8, 7, 5, 4]
  },
  {
    id: 5,
    slug: "transforming-tradition-innovation-sustainability-multani-pottery",
    title: "Transforming Tradition: Innovation & Sustainability Reshaping Multani Pottery",
    excerpt: "Discover how Multani pottery is pioneering a holistic transformation that honors centuries of artisanal heritage while embracing sustainable innovation through bio-materials and lead-free glazes.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        The pottery industry stands at a crossroads, balancing the weight of tradition with the urgent demands of a rapidly changing world. In Multan, this balance is not just a theoretical challenge but a lived reality. Our latest initiative, "Transforming Tradition," represents a bold step forward—a comprehensive reimagining of how artisanal pottery can thrive in the 21st century without losing its soul.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Honoring Heritage Through Innovation</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        For centuries, the blue pottery of Multan has been a symbol of cultural identity. However, relying solely on methods from the past has led to stagnation. Innovation is not about erasing history; it is about providing the tools for history to continue. By integrating modern material science with ancient techniques, we are ensuring that the craft remains relevant, durable, and economically viable for future generations of artisans.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9" alt="Artisan working on pottery wheel" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Blending ancient skills with modern sustainable practices.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Three Pillars of Transformation</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Our approach is built on three core pillars that address environmental impact, health safety, and economic sustainability:
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">1. Sustainable Bio-Materials</h3>
      <p class="mb-6 text-slate-700 leading-loose">
        We are moving beyond finite clay resources by exploring bio-composites. From agricultural waste to mycelium-based structures, we are testing materials that reduce the carbon footprint of production while offering new aesthetic possibilities. These materials are not just eco-friendly; they offer lighter weight and improved insulation properties, expanding the functional range of Multani ceramics.
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">2. Lead-Free Glaze Formulation</h3>
      <p class="mb-6 text-slate-700 leading-loose">
        As discussed in our previous research findings, the elimination of lead is non-negotiable. Our new formulations utilize boron and alkali-based fluxes to achieve the signature high-gloss finish and vibrant turquoise hues without the toxicity. This shift protects our artisans from chronic health issues and opens international markets that demand strict safety standards.
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">3. Digital Co-Creation</h3>
      <p class="mb-6 text-slate-700 leading-loose">
        The digital realm offers a new frontier for traditional crafts. We are piloting digital platforms that allow global designers to collaborate directly with local artisans. Through 3D modeling and virtual prototyping, we can reduce material waste from physical sampling and create bespoke designs that merge global trends with local craftsmanship.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1565193566173-7a-0ee3dbe261" alt="Pottery workshop tools and materials" class="w-full h-auto object-cover" />
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">A Commitment to the Future</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        "Transforming Tradition" is more than a project; it is a promise. A promise to the artisans that their health matters. A promise to the planet that we will tread lightly. And a promise to the world that the beauty of Multani pottery will endure, evolved and strengthened by the union of heritage and responsibility.
      </p>
      <p class="text-slate-700 leading-loose">
        Join us as we continue to push the boundaries of what is possible, proving that the oldest crafts can lead the newest revolutions in sustainability.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.innovation,
    readTime: "8 min read",
    category: "Innovation",
    featuredImage: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
    tags: ["Innovation", "Sustainability", "Research", "Craftsmanship"],
    relatedPostIds: [9, 8, 7, 6, 4]
  },
  {
    id: 4,
    slug: "future-lead-free-protecting-artisans",
    title: "The Future is Lead-Free: Protecting Our Artisans",
    excerpt: "Transitioning traditional Blue Pottery glazes away from toxic lead compounds without sacrificing the vibrant turquoise hues that define Multan's heritage.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        For generations, the brilliant turquoise and cobalt blues of Multani Kashigari have been achieved using lead-based glazes. While these glazes offer unmatched vibrancy and low firing temperatures, they come at a hidden cost: the health of the artisans who breathe life into this craft.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Invisible Danger</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Lead poisoning is a silent crisis in traditional pottery communities. Artisans handling raw lead oxides often suffer from chronic health issues, ranging from neurological damage to respiratory problems. The dust from grinding glaze materials settles in workshops, homes, and even water sources.
      </p>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261" alt="Pottery workshop environment" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Traditional workshops often lack modern safety equipment, making material safety crucial.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Engineering a Safer Blue</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Our research team has spent the last 18 months analyzing the molecular structure of historical glazes to reverse-engineer a safe alternative. The challenge was twofold: removing lead while maintaining the "melt" (how the glaze flows) and the "color response" (how the copper oxide turns turquoise).
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        By substituting lead with a complex matrix of boron and alkali metals, we have successfully developed a glaze base that melts at similar temperatures (950°C) but is completely non-toxic.
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">Key Breakthroughs</h3>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li><strong>Food Safe:</strong> The new glazes pass international food safety standards, opening up export markets for functional dinnerware.</li>
        <li><strong>Vibrant Hues:</strong> We've achieved a 98% color match to the traditional "Multani Blue" spectrum.</li>
        <li><strong>Artisan Health:</strong> Zero exposure to heavy metals during the mixing and application process.</li>
      </ul>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa" alt="Vibrant blue pottery samples" class="w-full h-auto object-cover" />
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">A New Standard for Heritage</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        This isn't just a chemical substitution; it's a moral imperative. We are currently rolling out free workshops to teach local kilns how to mix and fire these new glazes. The transition is slow, as old habits run deep, but the promise of a healthier future for the next generation of potters is a powerful motivator.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.research,
    readTime: "5 min read",
    category: "Materials Science",
    featuredImage: "https://images.unsplash.com/photo-1590880795696-20c7dfadacde",
    tags: ["Safety", "Chemistry", "Sustainability", "Health"],
    relatedPostIds: [9, 8, 7, 6, 5]
  },
  {
    id: 1,
    slug: "beyond-the-hide-bio-material-skins",
    title: "Beyond the Hide: The Rise of Bio-Material 'Skins'",
    excerpt: "Exploring how lab-grown mycelium composites are revolutionizing sustainable lamp production, offering a cruelty-free alternative to traditional camel skin.",
    content: `
      <p class="lead text-xl text-slate-600 mb-8 font-light leading-relaxed">
        For centuries, the translucent glow of Multani camel skin lamps has captivated the world. Yet, as we step into a future defined by sustainability and ethical consumption, the question arises: can we preserve this ancient aesthetic while eliminating animal reliance? The answer lies in the microscopic threads of fungi—mycelium.
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Challenge of Tradition</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Traditional camel skin craft, or <em>Naqashi</em>, is an art form deeply rooted in the heritage of Multan. It involves a painstaking process of cleaning, tanning, and molding camel skin over clay molds to create lightweight, durable, and beautifully translucent lamp shades. While iconic, this process has inherent limitations: reliance on livestock byproducts, water-intensive tanning processes, and ethical concerns from a growing global audience.
      </p>
      
      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1700517908716-9c1ed13bb6a5" alt="Traditional craft texture vs bio-material" class="w-full h-auto object-cover" />
        <p class="text-sm text-slate-500 mt-2 italic text-center">Comparing traditional textures with new bio-fabricated surfaces.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">Enter Mycelium: Nature's Architect</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        Our research division has been experimenting with mycelium—the root structure of mushrooms. By growing mycelium on agricultural waste substrates (like cotton stalks abundant in Punjab), we can "grow" a material that mimics the properties of animal hide.
      </p>
      <p class="mb-6 text-slate-700 leading-loose">
        The process is fascinatingly simple yet technologically profound. We create a mold, fill it with the substrate inoculated with fungal spores, and let nature take its course. Over a few days, the mycelium binds the organic matter together into a solid, lightweight form.
      </p>

      <h3 class="text-2xl font-bold text-slate-800 mb-4 mt-8">Why Bio-Skins?</h3>
      <ul class="list-disc pl-6 space-y-3 mb-8 text-slate-700">
        <li><strong>Cruelty-Free:</strong> Zero animal products involved, opening up the vegan luxury market.</li>
        <li><strong>Biodegradable:</strong> Unlike synthetic alternatives or chemically treated leather, mycelium products are 100% home compostable at the end of their life.</li>
        <li><strong>Customizable Translucency:</strong> By adjusting the density of the growth and the pressing process, we can control exactly how much light passes through, achieving that signature warm glow.</li>
      </ul>

      <div class="my-10 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://images.unsplash.com/photo-1699205157752-4235ed2720b0" alt="Sustainable material research" class="w-full h-auto object-cover" />
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mb-6 mt-12">The Future is Grown, Not Made</h2>
      <p class="mb-6 text-slate-700 leading-loose">
        This isn't just about replacing a material; it's about evolving a craft. We are currently in the beta testing phase, working with master artisans to ensure these new bio-skins can be painted upon using traditional natural pigments. The initial results are promising—the material holds pigment beautifully and offers a unique, organic texture that tells a new story of harmony between heritage and innovation.
      </p>
      <p class="text-slate-700 leading-loose">
        As we refine our bio-fabrication protocols, we envision a future where Multani lamps are not just artifacts of the past, but beacons of a sustainable future.
      </p>
    `,
    date: "January 31, 2026",
    author: authors.sarah,
    readTime: "5 min read",
    category: "Innovation",
    featuredImage: "https://images.unsplash.com/photo-1571829604981-ea159f94e5ad",
    tags: ["Sustainability", "Material Science", "Craft Innovation"],
    relatedPostIds: [9, 8, 7, 6, 5]
  },
  {
    id: 2,
    slug: "preserving-blue-history-digital-archiving",
    title: "Preserving Blue History: The Digital Archiving Project",
    excerpt: "How we are using photogrammetry and 3D scanning to preserve the intricate patterns and forms of centuries-old Kashigari masterpieces before they are lost to time.",
    content: "<p>Content coming soon...</p>",
    date: "December 15, 2025",
    author: authors.ali,
    readTime: "4 min read",
    category: "Heritage",
    featuredImage: "https://images.unsplash.com/photo-1678811116814-26372fcf383b",
    tags: ["Digital Preservation", "History", "Technology"],
    relatedPostIds: [9, 8, 1, 4]
  },
  {
    id: 3,
    slug: "the-chemistry-of-turquoise",
    title: "The Chemistry of Turquoise: Reviving Lost Glazes",
    excerpt: "A deep dive into the chemical composition of ancient glazes and our quest to recreate the legendary 'Multani Blue' without toxic heavy metals.",
    content: "<p>Content coming soon...</p>",
    date: "November 28, 2025",
    author: authors.fatima,
    readTime: "6 min read",
    category: "Science",
    featuredImage: "https://images.unsplash.com/photo-1610701596007-11502861dcfa",
    tags: ["Chemistry", "Ceramics", "Safety"],
    relatedPostIds: [9, 8, 1, 4]
  }
];

export const getBlogPostBySlug = (slug) => {
  return blogPosts.find(post => post.slug === slug);
};

export const getRelatedPosts = (currentPostId) => {
  const currentPost = blogPosts.find(post => post.id === currentPostId);
  if (!currentPost || !currentPost.relatedPostIds) return [];

  const related = blogPosts.filter(post => currentPost.relatedPostIds.includes(post.id));
  const uniqueRelated = Array.from(new Set(related));
  return uniqueRelated.slice(0, 3);
};

export const getAdjacentPosts = (currentPostId) => {
  const currentIndex = blogPosts.findIndex(post => post.id === currentPostId);
  if (currentIndex === -1) return { prev: null, next: null };
  
  // Note: blogPosts is usually sorted Newest -> Oldest. 
  // "Previous" in time means a HIGHER index. "Next" in time means LOWER index.
  // However, UI "Previous Post" usually means "Older Post" (higher index) 
  // and "Next Post" means "Newer Post" (lower index).
  const nextPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null; // Newer
  const prevPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null; // Older
  
  return { prev: prevPost, next: nextPost };
};