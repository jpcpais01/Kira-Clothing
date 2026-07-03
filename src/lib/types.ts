export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  color: string;
  sizes: string[];
  image: string;
  gallery: string[];
  description: string;
  details: string[];
  care: string;
  isNew?: boolean;
  isBestseller?: boolean;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
};
