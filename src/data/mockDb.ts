export interface Agent {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviewsCount: number;
  experience: string;
  languages: string[];
  image: string;
  phone: string;
  email: string;
  whatsapp: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  type: 'villa' | 'apartment' | 'land' | 'commercial' | 'farm house' | 'office' | 'warehouse' | 'plot';
  category: string; // e.g. "Buy", "Rent", "Land", "Commercial"
  location: string;
  coordinates: { lat: number; lng: number };
  bedrooms?: number;
  bathrooms?: number;
  area: number; // in sq ft
  pricePerSqFt?: number;
  images: string[];
  virtualTourUrl?: string;
  videoUrl?: string;
  floorPlanUrl?: string;
  description: string;
  amenities: string[];
  nearbyPlaces: { name: string; distance: string; type: string }[];
  agentId: string;
  status: 'available' | 'sold' | 'pending';
  constructionStatus?: 'Ready to Move' | 'Under Construction' | 'Newly Launched';
  featured?: boolean;
  recentlySold?: boolean;
  yearBuilt?: number;
  taxEstimation?: number;
  rentalYield?: number;
  roi?: number; // projected annual return
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
  videoUrl?: string;
}

// -------------------------------------------------------------
// PREMIUM IMAGES (SCANDINAVIAN, BRUTALIST & MINIMALIST ARCHITECTURE)
// -------------------------------------------------------------
const IMAGES = {
  villa1: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  villa2: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  villa3: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  interior1: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  interior2: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  interior3: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  land1: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  land2: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  commercial1: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  commercial2: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  agent1: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  agent2: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  agent3: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  agent4: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
};

// -------------------------------------------------------------
// INITIAL DATABASE SEED DATA
// -------------------------------------------------------------
export const INITIAL_AGENTS: Agent[] = [
  {
    id: "agent-1",
    name: "Elena Rostova",
    role: "Senior Partner & Luxury Advisory",
    rating: 4.9,
    reviewsCount: 142,
    experience: "12 Years",
    languages: ["English", "Swedish", "Russian"],
    image: IMAGES.agent1,
    phone: "+1 (555) 019-2831",
    email: "elena@westwayrealty.com",
    whatsapp: "https://wa.me/15550192831",
  },
  {
    id: "agent-2",
    name: "Marcus Vane",
    role: "Head of Developer Acquisitions",
    rating: 4.8,
    reviewsCount: 98,
    experience: "10 Years",
    languages: ["English", "German", "Danish"],
    image: IMAGES.agent2,
    phone: "+1 (555) 019-2832",
    email: "marcus@westwayrealty.com",
    whatsapp: "https://wa.me/15550192832",
  },
  {
    id: "agent-3",
    name: "Aria Lindqvist",
    role: "Commercial Listings Director",
    rating: 5.0,
    reviewsCount: 67,
    experience: "8 Years",
    languages: ["English", "Swedish", "Finnish"],
    image: IMAGES.agent3,
    phone: "+1 (555) 019-2833",
    email: "aria@westwayrealty.com",
    whatsapp: "https://wa.me/15550192833",
  },
  {
    id: "agent-4",
    name: "Julian Sterling",
    role: "Land & Estate Specialist",
    rating: 4.7,
    reviewsCount: 110,
    experience: "15 Years",
    languages: ["English", "Spanish"],
    image: IMAGES.agent4,
    phone: "+1 (555) 019-2834",
    email: "julian@westwayrealty.com",
    whatsapp: "https://wa.me/15550192834",
  }
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "The Nordbyen Sanctuary",
    price: 4850000,
    type: "villa",
    category: "Buy",
    location: "Bel Air, Los Angeles",
    coordinates: { lat: 34.0837, lng: -118.4485 },
    bedrooms: 5,
    bathrooms: 6,
    area: 6800,
    pricePerSqFt: 713,
    images: [IMAGES.villa1, IMAGES.interior1, IMAGES.interior2],
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktour",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    floorPlanUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    description: "An architectural masterpiece drawing heavy inspiration from Nordic minimalism and raw Japanese design. Features custom textured concrete, expansive wrap-around triple-glazed glass panels, an automated heating/cooling system hidden within architectural shadowlines, and an infinity pool that merges seamlessly with the canyon horizon.",
    amenities: ["Infinity Pool", "Wine Cellar", "Smart Home Integration", "Geothermal Heating", "Private Spa", "Tesla Wall Charger", "24/7 Security System"],
    nearbyPlaces: [
      { name: "West Way Academy", distance: "1.2 miles", type: "School" },
      { name: "St. John's Medical Center", distance: "2.8 miles", type: "Hospital" },
      { name: "The Luminary Restaurant", distance: "0.4 miles", type: "Restaurant" },
      { name: "Metro Terminal 4", distance: "1.5 miles", type: "Metro" }
    ],
    agentId: "agent-1",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: true,
    yearBuilt: 2024,
    taxEstimation: 48500,
    rentalYield: 5.2,
    roi: 7.8
  },
  {
    id: "prop-2",
    title: "Aesop-Inspired Glass Penthouse",
    price: 3200000,
    type: "apartment",
    category: "Buy",
    location: "Tribeca, New York",
    coordinates: { lat: 40.7163, lng: -74.0086 },
    bedrooms: 3,
    bathrooms: 3.5,
    area: 3400,
    pricePerSqFt: 941,
    images: [IMAGES.villa2, IMAGES.interior3, IMAGES.interior1],
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktour2",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    floorPlanUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    description: "Suspended high above Tribeca, this penthouse is designed with custom sand-blasted glass partition columns, oak-paneled ceilings, and brass detailing that ages gracefully. Generates a deep feeling of calm with its acoustic insulation and dynamic lighting schema that mimics natural sunlight circadian rhythm.",
    amenities: ["Private Elevator Access", "Concierge Service", "Circadian Lighting System", "Oak Fireplace", "Terrace", "Steam Room"],
    nearbyPlaces: [
      { name: "Tribeca Preschool", distance: "0.2 miles", type: "School" },
      { name: "New York Downtown Hospital", distance: "1.1 miles", type: "Hospital" },
      { name: "L'Atelier", distance: "0.1 miles", type: "Restaurant" },
      { name: "Franklin St Station", distance: "0.3 miles", type: "Metro" }
    ],
    agentId: "agent-2",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: true,
    yearBuilt: 2023,
    taxEstimation: 32000,
    rentalYield: 4.8,
    roi: 6.9
  },
  {
    id: "prop-3",
    title: "Canyon View Acreage & Plots",
    price: 1950000,
    type: "land",
    category: "Land",
    location: "Malibu Hills, California",
    coordinates: { lat: 34.0259, lng: -118.7798 },
    area: 87120, // 2 acres
    pricePerSqFt: 22.3,
    images: [IMAGES.land1, IMAGES.land2],
    description: "An unblemished architectural canvas sitting on a ridgeline overlooking Malibu canyon and the Pacific ocean. Features pre-approved geological surveys, architectural blueprints for a 7,500 sq ft Scandinavian structure, and fully integrated underground utility connections (water, power, high-speed fiber).",
    amenities: ["Underground Utilities", "Ocean View", "Approved Permits", "Access Road", "Security Gated Entry"],
    nearbyPlaces: [
      { name: "Malibu Elementary", distance: "4.5 miles", type: "School" },
      { name: "Pepperdine Medical Clinic", distance: "3.2 miles", type: "Hospital" },
      { name: "Nobu Malibu", distance: "5.1 miles", type: "Restaurant" }
    ],
    agentId: "agent-4",
    status: "available",
    featured: false,
    yearBuilt: 2025,
    taxEstimation: 15000,
    roi: 12.5
  },
  {
    id: "prop-4",
    title: "Brutalist Concrete Corporate Headquarters",
    price: 12400000,
    type: "commercial",
    category: "Commercial",
    location: "Södermalm, Stockholm",
    coordinates: { lat: 59.3145, lng: 18.0718 },
    area: 22000,
    pricePerSqFt: 563,
    images: [IMAGES.commercial1, IMAGES.commercial2],
    description: "A luxury office and commercial building that blends raw exposed concrete with warm cedar-wood slats. Designed by award-winning architects Studio Grön, the building offers high-ceiling co-working vaults, glass conference pods, solar panel arrays, and an internal courtyard with mature maple trees.",
    amenities: ["BREEAM Excellent Rating", "Rooftop Garden", "Underground Parking", "Central Courtyard", "Solar Roof Integration", "Auditorium"],
    nearbyPlaces: [
      { name: "Stockholm School of Economics", distance: "2.1 miles", type: "School" },
      { name: "Södersjukhuset Hospital", distance: "0.8 miles", type: "Hospital" },
      { name: "Kvarnen Taproom", distance: "0.2 miles", type: "Restaurant" },
      { name: "Skanstull Metro Station", distance: "0.3 miles", type: "Metro" }
    ],
    agentId: "agent-3",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: true,
    yearBuilt: 2022,
    taxEstimation: 124000,
    rentalYield: 6.8,
    roi: 9.1
  },
  {
    id: "prop-5",
    title: "Minimalist Meadow Retreat",
    price: 2250000,
    type: "farm house",
    category: "Buy",
    location: "Gotland, Sweden",
    coordinates: { lat: 57.5000, lng: 18.5000 },
    bedrooms: 4,
    bathrooms: 3,
    area: 4100,
    pricePerSqFt: 548,
    images: [IMAGES.villa3, IMAGES.interior2, IMAGES.land1],
    description: "A modern interpretation of the traditional Gotland farmhouse. Fully clad in charred Kebony wood (Shou Sugi Ban technique) and local limestone, it stands isolated in a wild wildflower meadow, providing ultimate privacy, panoramic sky views, and absolute silence.",
    amenities: ["Limestone Fireplace", "Wood-fired Sauna", "Organic Herb Garden", "Rainwater Harvesting", "Floor-to-ceiling Glass Walls"],
    nearbyPlaces: [
      { name: "Visby Waldorf School", distance: "12.0 miles", type: "School" },
      { name: "Visby Lasarett Hospital", distance: "11.5 miles", type: "Hospital" },
      { name: "Bakfickan Visby", distance: "11.2 miles", type: "Restaurant" }
    ],
    agentId: "agent-1",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: false,
    yearBuilt: 2021,
    taxEstimation: 12000,
    rentalYield: 5.5,
    roi: 6.5
  },
  {
    id: "prop-6",
    title: "Coastal Cliffside Modernist Plot",
    price: 1500000,
    type: "land",
    category: "Land",
    location: "Båstad, Sweden",
    coordinates: { lat: 56.4326, lng: 12.8398 },
    area: 43560, // 1 acre
    images: [IMAGES.land2],
    description: "Perched majestically on the cliffs of Båstad, this pristine plot of coastal land is perfect for custom builders. Features pre-approved zoning laws for dual residential constructions, ready geological soundings, and stunning sunsets over the Kattegat sea.",
    amenities: ["Sea View", "Soil Testing Complete", "Public Water Access", "Asphalt Road Frontage"],
    nearbyPlaces: [
      { name: "Båstad International School", distance: "3.2 miles", type: "School" },
      { name: "Ängelholm Hospital", distance: "14 miles", type: "Hospital" },
      { name: "Sands Bakverk cafe", distance: "0.5 miles", type: "Restaurant" }
    ],
    agentId: "agent-4",
    status: "available",
    featured: false,
    yearBuilt: 2026,
    taxEstimation: 8000,
    roi: 15.0
  },
  {
    id: "prop-7",
    title: "Nordic Atelier & Creative Studio",
    price: 25000,
    type: "office",
    category: "Rent",
    location: "Östermalm, Stockholm",
    coordinates: { lat: 59.3361, lng: 18.0772 },
    bedrooms: 0,
    bathrooms: 2,
    area: 1800,
    pricePerSqFt: 13.8, // monthly rent/sqft
    images: [IMAGES.interior1, IMAGES.commercial2],
    description: "An elegant, light-drenched studio space tailored for creative agencies, design architects, or private luxury family offices. Flooded with natural north-facing light, it boasts 4-meter high ceilings, historical stucco moldings paired with minimalist track lights, and a private copper kitchen.",
    amenities: ["High-speed Fiber", "Acoustic Treatment", "Designer Kitchenette", "Elevator Access", "Showroom Windows"],
    nearbyPlaces: [
      { name: "Royal College of Music", distance: "0.5 miles", type: "School" },
      { name: "Sophiahemmet Hospital", distance: "1.0 miles", type: "Hospital" },
      { name: "Gast Cafe", distance: "0.1 miles", type: "Restaurant" },
      { name: "Stadion Metro Station", distance: "0.2 miles", type: "Metro" }
    ],
    agentId: "agent-3",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: false,
    yearBuilt: 1898,
    taxEstimation: 0,
    rentalYield: 0,
    roi: 0
  },
  {
    id: "prop-8",
    title: "Onyx Industrial Creative Warehouse",
    price: 6400000,
    type: "warehouse",
    category: "Commercial",
    location: "Greenpoint, Brooklyn",
    coordinates: { lat: 40.7300, lng: -73.9540 },
    area: 15000,
    pricePerSqFt: 426,
    images: [IMAGES.commercial1, IMAGES.land1],
    description: "A colossal brick and steel warehouse retrofitted for modern creative manufacturing, virtual film studios, or premium distribution centers. Features heavy floor-load capacity, automated roller steel gates, 3-phase high power supply, and fully insulated glass skylights that illuminate the entire interior.",
    amenities: ["Skylights", "3-Phase Power", "Drive-in Loading Dock", "HVAC Climate Control", "Office Mezzanine"],
    nearbyPlaces: [
      { name: "Greenpoint High School", distance: "0.8 miles", type: "School" },
      { name: "Bellevue Hospital", distance: "3.5 miles", type: "Hospital" },
      { name: "Onyx Cafe & Bistro", distance: "0.1 miles", type: "Restaurant" },
      { name: "Greenpoint Av Subway", distance: "0.4 miles", type: "Metro" }
    ],
    agentId: "agent-3",
    status: "available",
    constructionStatus: "Ready to Move",
    featured: false,
    yearBuilt: 1950,
    taxEstimation: 42000,
    rentalYield: 7.2,
    roi: 8.5
  },
  {
    id: "prop-9",
    title: "The Scandinavian Ridge Villa",
    price: 5200000,
    type: "villa",
    category: "Buy",
    location: "Aspen, Colorado",
    coordinates: { lat: 39.1911, lng: -106.8175 },
    bedrooms: 4,
    bathrooms: 4.5,
    area: 5900,
    pricePerSqFt: 881,
    images: [IMAGES.villa3, IMAGES.interior3, IMAGES.interior1],
    description: "Sold in 2025, this breathtaking retreat sits high on Red Mountain, featuring floor-to-ceiling triple-glazed steel framed windows, heated soapstone floors, a private cedar wood onsen, and ski-in/ski-out connectivity.",
    amenities: ["Ski-in/Ski-out", "Outdoor Cedar Onsen", "Solar-assisted Grid", "Underfloor Heating", "Heated Driveway"],
    nearbyPlaces: [
      { name: "Aspen Community School", distance: "3.5 miles", type: "School" },
      { name: "Aspen Valley Hospital", distance: "2.1 miles", type: "Hospital" },
      { name: "The White House Tavern", distance: "1.8 miles", type: "Restaurant" }
    ],
    agentId: "agent-1",
    status: "sold",
    constructionStatus: "Ready to Move",
    featured: false,
    recentlySold: true,
    yearBuilt: 2023,
    taxEstimation: 52000,
    rentalYield: 6.0,
    roi: 8.0
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Charlotte & Daniel Sterling",
    role: "Founders",
    company: "Studio Sterling Design",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    quote: "West Way Realty acted with absolute discretion and precision. They connected our design studio with an incredible modernist warehouse space off-market in less than two weeks. The entire intermediary process was flawless.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Henrik Lindstrom",
    role: "Managing Director",
    company: "Nordic Property Group",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    quote: "As institutional apartment developers, finding qualified, serious buyers is our main bottleneck. West Way Realty has built a vetting platform that connects us only with pre-approved buyers who understand minimalist architecture. Invaluable.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Amara Okoye",
    role: "Tech Investor",
    company: "Okoye Capital",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    quote: "We were looking for land plots in the Malibu Hills. West Way Realty did not just list plots; they provided legal verification on zoning codes, connected us to Julian Sterling who represents elite land owners, and smoothed out the contract process.",
    rating: 5
  }
];

export const INITIAL_BLOGS: Blog[] = [
  {
    id: "blog-1",
    title: "The Rise of Japandi Architecture in Luxury Custom Builds",
    excerpt: "Exploring the seamless synergy between Japanese calm and Scandinavian functionalism in high-end residential real estate.",
    content: `Architecture is moving away from cold, industrial glass towers toward 'warm minimalism'—specifically the union of Japanese and Scandinavian philosophies, commonly termed Japandi. This movement values raw organic materials, natural acoustic balancing, and soft light.

In this piece, we explore how home builders are integrating these features:
1. **Raw Cedar and Shou Sugi Ban Wood**: Incorporating charred wood panels prevents rotting while presenting a deep, velvet black finish.
2. **Textured Plaster & Concrete**: Eschewing flat drywall in favor of sand-swirled plaster that captures shadows dynamically throughout the day.
3. **Hidden HVAC and Flush Profiles**: Designing spaces where outlets, vents, and lighting fixtures are integrated into shadowlines, providing clear clean visual sights.

Discerning buyers no longer seek more space; they seek higher sensory quality. The Nordbyen Sanctuary is a prime representation of this trend.`,
    category: "Architecture Trends",
    author: "Elena Rostova",
    date: "June 24, 2026",
    image: IMAGES.interior1,
    readTime: "4 min read"
  },
  {
    id: "blog-2",
    title: "Understanding Land Zoning & Development Permitting",
    excerpt: "A guide for property investors acquiring plots for custom luxury projects, highlighting environmental and code restrictions.",
    content: `Acquiring raw land is one of the most profitable investments in luxury real estate, but it is loaded with environmental and municipal hurdles. Before signing contracts, buyers must perform deep geological, sewer, and height restriction assessments.

Key due diligence items:
1. **Geological Soil Vetting**: Ensures the bedrock can support heavy steel-frame cantilevers typical in hillside villas.
2. **Easements and Access Roads**: Verifies that public access exists and there are no overlapping developer rights.
3. **Zoning Constraints**: Checking if the property falls under conservation zones or municipal building envelopes.

West Way Realty ensures that every land listing, like the Canyon View Acreage, comes with pre-verified geological surveys to expedite construction.`,
    category: "Developer Insights",
    author: "Julian Sterling",
    date: "May 18, 2026",
    image: IMAGES.land1,
    readTime: "7 min read"
  },
  {
    id: "blog-3",
    title: "How Inflation affects Luxury Real Estate Yields",
    excerpt: "An analysis of the commercial property market trends, exploring asset inflation and prime commercial leases.",
    content: `Commercial real estate has historically acted as an excellent inflation hedge. When general prices rise, luxury office and retail space leases typically adjust with indexation clauses.

Why investors are allocating capital to prime offices:
1. **Quality of Tenant**: Elite design houses and luxury offices commit to long-term 10-15 year triple net leases.
2. **BREEAM Ratings**: Modern eco-certified buildings like our Brutalist Concrete Headquarters command 15-20% rent premiums over standard spaces.
3. **Scarcity of Prime Locations**: Urban centers like Stockholm and New York have strictly limited zoning caps for new commercial projects.

We analyze these yields dynamically in our Investment Calculator, allowing partners to calculate projected ROI in real-time.`,
    category: "Market Analysis",
    author: "Aria Lindqvist",
    date: "April 12, 2026",
    image: IMAGES.commercial1,
    readTime: "5 min read"
  }
];

// LocalStorage helpers to simulate database operations
export const db = {
  getProperties: (): Property[] => {
    const data = localStorage.getItem('wsr_properties');
    if (!data) {
      localStorage.setItem('wsr_properties', JSON.stringify(INITIAL_PROPERTIES));
      return INITIAL_PROPERTIES;
    }
    return JSON.parse(data);
  },
  
  saveProperties: (properties: Property[]) => {
    localStorage.setItem('wsr_properties', JSON.stringify(properties));
  },

  getAgents: (): Agent[] => {
    const data = localStorage.getItem('wsr_agents');
    if (!data) {
      localStorage.setItem('wsr_agents', JSON.stringify(INITIAL_AGENTS));
      return INITIAL_AGENTS;
    }
    return JSON.parse(data);
  },

  getBlogs: (): Blog[] => {
    const data = localStorage.getItem('wsr_blogs');
    if (!data) {
      localStorage.setItem('wsr_blogs', JSON.stringify(INITIAL_BLOGS));
      return INITIAL_BLOGS;
    }
    return JSON.parse(data);
  },

  saveBlogs: (blogs: Blog[]) => {
    localStorage.setItem('wsr_blogs', JSON.stringify(blogs));
  },

  getTestimonials: (): Testimonial[] => {
    const data = localStorage.getItem('wsr_testimonials');
    if (!data) {
      localStorage.setItem('wsr_testimonials', JSON.stringify(INITIAL_TESTIMONIALS));
      return INITIAL_TESTIMONIALS;
    }
    return JSON.parse(data);
  },

  saveTestimonials: (testimonials: Testimonial[]) => {
    localStorage.setItem('wsr_testimonials', JSON.stringify(testimonials));
  },

  // Leads & Contact Inquiries
  getInquiries: (): any[] => {
    const data = localStorage.getItem('wsr_inquiries');
    return data ? JSON.parse(data) : [];
  },

  addInquiry: (inquiry: any) => {
    const inquiries = db.getInquiries();
    const newInquiry = { ...inquiry, id: `inq-${Date.now()}`, date: new Date().toLocaleDateString() };
    inquiries.push(newInquiry);
    localStorage.setItem('wsr_inquiries', JSON.stringify(inquiries));
    return newInquiry;
  },

  // Property Post submissions (Sell Your Property page)
  addProperty: (property: Omit<Property, 'id' | 'status'>) => {
    const properties = db.getProperties();
    const newProperty: Property = {
      ...property,
      id: `prop-${Date.now()}`,
      status: 'pending',
    };
    properties.push(newProperty);
    db.saveProperties(properties);
    return newProperty;
  }
};
