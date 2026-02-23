import React from 'react';
import ResearchDomainCard from './ResearchDomainCard';
import SectionHeading from './SectionHeading';
import { FlaskConical } from 'lucide-react';

const researchData = [
  {
    id: 1,
    title: "Bio-Material Alternatives",
    category: "Material Science",
    status: "Active",
    objective: "Replacing animal-derived camel skin with lab-grown mycelium composites for sustainable lamp production.",
    focus: "Developing a robust bio-fabrication process using local agricultural waste substrates to grow mycelium structures that mimic the translucency and strength of traditional camel skin.",
    benefits: [
      "Cruelty-free production eliminating animal reliance",
      "100% biodegradable end-of-life cycle",
      "Reduced water consumption compared to leather tanning",
      "Scalable production regardless of livestock availability"
    ],
    sdgs: [
      { id: 12, label: "Responsible Consumption" },
      { id: 15, label: "Life on Land" },
      { id: 9, label: "Industry & Innovation" }
    ],
    impactStatement: "This transition could reduce the craft's carbon footprint by 85% while opening up the vegan luxury market for Multani crafts."
  },
  {
    id: 2,
    title: "Eco-Glaze Formulations",
    category: "Chemical Engineering",
    status: "Ongoing",
    objective: "Eliminating toxic lead and heavy metals from traditional blue pottery glazes while maintaining vibrant hues.",
    focus: "Synthesizing low-temperature, lead-free frit compositions that match the thermal expansion of indigenous Multani clay bodies to prevent crazing.",
    benefits: [
      "Elimination of health risks for artisans",
      "Food-safe certification for international exports",
      "Reduction in soil and water contamination",
      "Compliance with EU and US safety standards"
    ],
    sdgs: [
      { id: 3, label: "Good Health & Well-being" },
      { id: 12, label: "Responsible Consumption" },
      { id: 6, label: "Clean Water" }
    ],
    impactStatement: "Protecting the health of our master artisans and their families is paramount to the sustainability of this lineage."
  },
  {
    id: 3,
    title: "Collaborative Design Labs",
    category: "Design Innovation",
    status: "Active",
    objective: "Merging traditional craft techniques with contemporary global design aesthetics through cross-cultural partnerships.",
    focus: "Hosting residency programs where international designers work alongside master artisans to co-create products that respect tradition but speak a modern design language.",
    benefits: [
      "Higher value perception in global markets",
      "Knowledge transfer of modern design thinking",
      "New revenue streams for artisan communities",
      "Cultural diplomacy through object narratives"
    ],
    sdgs: [
      { id: 8, label: "Decent Work" },
      { id: 17, label: "Partnerships for Goals" },
      { id: 10, label: "Reduced Inequalities" }
    ],
    impactStatement: "Moving beyond 'souvenirs' to 'collectible design' ensures the economic viability of the craft for future generations."
  },
  {
    id: 4,
    title: "Circular Clay Economy",
    category: "Sustainability",
    status: "Concept",
    objective: "Achieving zero-waste production by developing systems to recycle fired shards and unfired scrap clay.",
    focus: "Researching grog production from fired pottery waste to be reintroduced into fresh clay bodies, improving structural integrity and reducing raw material extraction.",
    benefits: [
      "Reduction in landfill waste",
      "Lower raw material procurement costs",
      "Decreased energy required for mining",
      "Improved thermal shock resistance in products"
    ],
    sdgs: [
      { id: 11, label: "Sustainable Cities" },
      { id: 12, label: "Responsible Consumption" },
      { id: 13, label: "Climate Action" }
    ],
    impactStatement: "Transforming 'waste' into a valuable resource creates a closed-loop system that respects the finite nature of our earth."
  },
  {
    id: 5,
    title: "AR Heritage Storytelling",
    category: "Digital Integration",
    status: "Beta",
    objective: "Embedding digital narratives into physical pottery using Augmented Reality markers to preserve oral histories.",
    focus: "Creating an app-based interface where scanning a pattern on a pot reveals videos of its making, the artisan's story, and the historical significance of the motif.",
    benefits: [
      "Digital preservation of intangible heritage",
      "Enhanced customer engagement and education",
      "Provenance tracking and authenticity verification",
      "Bridge between ancient craft and youth culture"
    ],
    sdgs: [
      { id: 4, label: "Quality Education" },
      { id: 9, label: "Industry & Innovation" }
    ],
    impactStatement: "Technology doesn't replace the craft; it amplifies its voice, letting every pot tell the thousand-year story of its origin."
  }
];

const ResearchDomains = () => {
  return (
    <section id="research-domains" className="py-24 bg-gradient-to-b from-white to-purple-50/50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
      <div className="absolute -left-64 top-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-64 bottom-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-bold mb-4 border border-purple-200">
            <FlaskConical size={16} /> R&D Division
          </div>
          <SectionHeading 
            title="Research & Innovation Domains" 
            subtitle="We are pioneering the scientific evolution of heritage crafts, moving from static tradition to dynamic innovation."
            gradient={true}
          />
        </div>

        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          {researchData.map((domain, index) => (
            <ResearchDomainCard key={domain.id} domain={domain} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchDomains;