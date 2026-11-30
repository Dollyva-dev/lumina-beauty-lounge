export interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  category: string;
  description?: string;
}

export type ServiceItem = Service;

export interface BridalPackage {
  id: string;
  name: string;
  price: string;
  includes: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export type TestimonialItem = Testimonial;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}