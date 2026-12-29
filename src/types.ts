export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  categoryId: number | null;
  categoryName: string;
  location: string;
  year: string;
  areaSqm: string;
  client: string;
  shortDescription: string;
  concept: string;
  materials: string;
  coverImage: string;
  galleryImages: string[];
  featured: boolean;
  status: 'published' | 'draft';
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Enquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  estimatedBudget: string;
  projectLocation: string;
  message: string;
  status: 'new' | 'reviewed' | 'replied' | 'archived';
  createdAt: string;
}

export interface Consultation {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  meetingType: 'Studio Visit' | 'Video Call' | 'Site Walkthrough';
  preferredDate: string;
  timeSlot: string;
  projectBrief: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface StudioSettings {
  id?: number;
  studioName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  instagramUrl: string;
  linkedinUrl: string;
  pinterestUrl: string;
  foundedYear: string;
  completedProjects: string;
  awardsWon: string;
  countriesServed: string;
}

export interface AdminProfile {
  id?: number;
  email: string;
  name: string;
  role: string;
  token: string;
  source: 'firebase' | 'session';
}

export interface PressPublication {
  id: string;
  kind: 'cover' | 'review' | 'award';
  publication: string;
  mastheadStyle: 'serif' | 'tracked' | 'italic';
  issue: string;
  date: string;
  year: string;
  title: string;
  subtitle: string;
  author: string;
  excerpt: string;
  body: string[];
  quote: string;
  featuredProject: string;
  projectSlug?: string;
  image: string;
}

export type RoutePath =
  | '/'
  | '/projects'
  | '/about'
  | '/services'
  | '/philosophy'
  | '/press'
  | '/contact'
  | '/book-consultation'
  | '/admin'
  | `/projects/${string}`;
