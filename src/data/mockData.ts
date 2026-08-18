import type { Destination, TourPackage, Testimonial, GalleryItem } from "../types";

export const BRAND_LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/0f603e99-465e-4b9f-b054-f105c2245869/1786793994764_ChatGPT_Image_Aug_15__2026__02_39_34_PM.png";

export const destinations: Destination[] = [
  {
    id: "maasai-mara",
    name: "Maasai Mara",
    tagline: "The Greatest Wildlife Show on Earth",
    category: "safari",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/maasai-mara-safari-f7f18b80-1786793405760.webp",
    description: "Witness the Great Migration, the Big Five, and vast golden savannahs stretching to the horizon. The Maasai Mara is Kenya's crown jewel of wildlife viewing.",
    highlights: ["Great Migration", "Big Five Safaris", "Hot Air Balloon Rides", "Maasai Village Visits", "Night Game Drives"],
    rating: 4.9,
    mapPosition: { x: 38, y: 28 }
  },
  {
    id: "amboseli",
    name: "Amboseli",
    tagline: "Where Giants Roam Beneath Kilimanjaro",
    category: "safari",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/amboseli-elephant-83e862e7-1786793405870.webp",
    description: "Famous for massive elephant herds set against the breathtaking backdrop of Mount Kilimanjaro, Africa's highest peak.",
    highlights: ["Elephant Herds", "Kilimanjaro Views", "Bird Watching", "Photography Safaris", "Swamp Explorations"],
    rating: 4.8,
    mapPosition: { x: 42, y: 52 }
  },
  {
    id: "tsavo",
    name: "Tsavo",
    tagline: "Wilderness Untamed and Untouched",
    category: "safari",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/tsavo-red-elephants-57ddf908-1786793408914.webp",
    description: "Kenya's largest national park, famed for its red elephants, dramatic lava landscapes, and the legendary Maneaters of Tsavo.",
    highlights: ["Red Elephants", "Lava Landscapes", "Maneaters History", "Lugard Falls", "Mudanda Rock"],
    rating: 4.7,
    mapPosition: { x: 48, y: 58 }
  },
  {
    id: "diani",
    name: "Diani Beach",
    tagline: "Paradise Found on the Indian Ocean",
    category: "beach",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp",
    description: "Powder-white beaches fringed by palm trees, crystal-clear turquoise waters, and world-class coral reefs. The ultimate tropical escape.",
    highlights: ["Snorkeling & Diving", "Kite Surfing", "Dhow Cruises", "Sea Turtle Encounters", "Beachfront Dining"],
    rating: 4.9,
    mapPosition: { x: 52, y: 78 }
  },
  {
    id: "mount-kenya",
    name: "Mount Kenya",
    tagline: "Climb to the Roof of Kenya",
    category: "mountain",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/mount-kenya-landscape-8a37d4dd-1786793408011.webp",
    description: "Africa's second-highest peak offers breathtaking alpine scenery, equatorial glaciers, and diverse wildlife on its forested slopes.",
    highlights: ["Peak Climbing", "Equatorial Glaciers", "Alpine Hiking", "Mountain Biking", "Crystal Mountain Lakes"],
    rating: 4.8,
    mapPosition: { x: 44, y: 18 }
  },
  {
    id: "lamu",
    name: "Lamu Island",
    tagline: "Step Back in Time on a Swahili Paradise",
    category: "beach",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/lamu-stone-town-d877947c-1786793409955.webp",
    description: "A UNESCO World Heritage Site, where ancient Swahili culture, winding alleys, and pristine beaches create an unforgettable island escape.",
    highlights: ["Stone Town Tours", "Traditional Dhows", "Swahili Cuisine", "Dhow Safaris", "Mangrove Walks"],
    rating: 4.7,
    mapPosition: { x: 58, y: 38 }
  },
  {
    id: "watamu",
    name: "Watamu",
    tagline: "Where the Forest Meets the Reef",
    category: "beach",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp",
    description: "A marine paradise with pristine coral gardens, turquoise lagoons, and lush coastal forests teeming with life.",
    highlights: ["Coral Reef Snorkeling", "Whale Shark Encounters", "Marine Park Tours", "Crab Fishing", "Forest Walks"],
    rating: 4.6,
    mapPosition: { x: 54, y: 42 }
  }
];

export const tourPackages: TourPackage[] = [
  {
    id: "mara-classic",
    title: "Mara Classic Safari",
    destination: "Maasai Mara",
    days: 5,
    price: "$2,450",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/maasai-mara-safari-f7f18b80-1786793405760.webp",
    description: "An immersive 5-day safari through the heart of Maasai Mara, featuring game drives, cultural visits, and luxury tented accommodation.",
    includes: ["Full-board accommodation", "Game drives", "Park fees", "Professional guide", "Airport transfers"]
  },
  {
    id: "amboseli-escape",
    title: "Amboseli Photography Escape",
    destination: "Amboseli",
    days: 4,
    price: "$1,980",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/amboseli-elephant-83e862e7-1786793405870.webp",
    description: "Capture stunning elephant silhouettes against Kilimanjaro with expert photography guides and premium safari lodges.",
    includes: ["Photography guide", "Lodge accommodation", "Meals & drinks", "Park fees", "4x4 transport"]
  },
  {
    id: "diani-luxury",
    title: "Diani Beach Luxury Retreat",
    destination: "Diani Beach",
    days: 7,
    price: "$3,200",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp",
    description: "Seven days of pure indulgence on Kenya's finest beach, with ocean-view villas, spa treatments, and water sports.",
    includes: ["Beachfront villa", "Spa treatments", "All meals", "Water sports", "Dhow cruise"]
  },
  {
    id: "kenya-grand",
    title: "Grand Kenya Safari & Beach",
    destination: "Maasai Mara & Diani",
    days: 10,
    price: "$5,800",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/kenya-adventure-collage-d3c8358d-1786793411111.webp",
    description: "The ultimate Kenya experience combining world-class safari in the Mara with pure relaxation on the Diani coast.",
    includes: ["Domestic flights", "Luxury lodges", "All meals & drinks", "Safari & beach activities", "Private guide"]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    location: "London, UK",
    avatar: "",
    text: "Joe's team crafted the most incredible honeymoon. From watching lions at sunrise in the Mara to sunset dhow cruises in Diani, every moment was magical. The attention to detail was extraordinary.",
    rating: 5
  },
  {
    id: "t2",
    name: "Marcus Chen",
    location: "Sydney, Australia",
    avatar: "",
    text: "As a solo traveler, I was nervous about my first safari. Joe made it effortless. The guides were knowledgeable, the lodges stunning, and I left with friends for life. Already planning my return.",
    rating: 5
  },
  {
    id: "t3",
    name: "Elena Vasquez",
    location: "Barcelona, Spain",
    avatar: "",
    text: "The photography safari in Amboseli exceeded all expectations. Our guide knew exactly where to find the elephants at golden hour. The images I captured are lifelong treasures.",
    rating: 5
  },
  {
    id: "t4",
    name: "James & Rebecca Wong",
    location: "Toronto, Canada",
    avatar: "",
    text: "Our family safari was the trip of a lifetime. The kids loved every game drive, and the cultural visit to a Maasai village was educational and moving. Joe handled everything seamlessly.",
    rating: 5
  },
  {
    id: "t5",
    name: "Olivia Peterson",
    location: "Cape Town, South Africa",
    avatar: "",
    text: "I have traveled across Africa, but Kenya with JOE Tour Guide was something special. The personalized service, the hidden gems they showed us, the warmth of the people - unmatched.",
    rating: 5
  }
];

export const galleryItems: GalleryItem[] = [
  { id: "g1", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/maasai-mara-safari-f7f18b80-1786793405760.webp", alt: "Maasai Mara Sunset", category: "safari" },
  { id: "g2", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/amboseli-elephant-83e862e7-1786793405870.webp", alt: "Amboseli Elephants", category: "safari" },
  { id: "g3", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp", alt: "Diani Beach Paradise", category: "beach" },
  { id: "g4", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/mount-kenya-landscape-8a37d4dd-1786793408011.webp", alt: "Mount Kenya Majesty", category: "mountain" },
  { id: "g5", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/kenyan-lion-04ddb1c8-1786793405612.webp", alt: "Lion in Savannah", category: "safari" },
  { id: "g6", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/tsavo-red-elephants-57ddf908-1786793408914.webp", alt: "Tsavo Red Elephants", category: "safari" },
  { id: "g7", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/safari-guide-78f4c9e1-1786793410028.webp", alt: "Safari Guide", category: "cultural" },
  { id: "g8", src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/lamu-stone-town-d877947c-1786793409955.webp", alt: "Lamu Stone Town", category: "cultural" }
];

export const experiences = [
  { id: "e1", icon: "Safari", label: "Game Drives" },
  { id: "e2", icon: "Balloon", label: "Balloon Safaris" },
  { id: "e3", icon: "Snorkel", label: "Snorkeling" },
  { id: "e4", icon: "Hike", label: "Mountain Hiking" },
  { id: "e5", icon: "Culture", label: "Cultural Tours" },
  { id: "e6", icon: "Photo", label: "Photography" },
  { id: "e7", icon: "Dhow", label: "Dhow Cruises" },
  { id: "e8", icon: "Dive", label: "Scuba Diving" }
];

export const quickExperiences = [
  "Wildlife Safaris",
  "Beach Holidays",
  "Mountain Treks",
  "Cultural Tours",
  "Hot Air Balloons",
  "Snorkeling & Diving",
  "Photography Safaris",
  "Luxury Lodges",
  "Dhow Cruises",
  "Bird Watching"
];