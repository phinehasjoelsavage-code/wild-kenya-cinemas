export interface Destination {
  id: string;
  name: string;
  tagline: string;
  category: 'safari' | 'beach' | 'cultural' | 'mountain';
  image: string;
  description: string;
  highlights: string[];
  rating: number;
  mapPosition: { x: number; y: number };
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  days: number;
  price: string;
  image: string;
  description: string;
  includes: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface TripPlannerForm {
  name: string;
  email: string;
  phone: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  experience: string[];
  message: string;
}