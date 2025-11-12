export interface NavLink {
  href: string;
  label: string;
}

export interface Product {
  icon: string;
  title: string;
  description: string;
  price: string;
}

export interface AboutItem {
  icon: string;
  title: string;
  description: string;
}

export interface ContactItem {
  icon: string;
  title: string;
  value: string;
}

export interface Testimonial {
  avatar: string;
  name: string;
  title: string;
  rating: number;
  quote: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}