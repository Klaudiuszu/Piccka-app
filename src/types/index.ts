export type PizzaTag = "veg" | "spicy" | "classic";

export type PizzaFilter = "all" | PizzaTag;

export interface Pizza {
  id: string;
  name: string;
  image: string;
  ingredients: string;
  tags: PizzaTag[];
}

export interface Package {
  id: string;
  pizzas: number;
  duration: string;
  varieties: string;
  highlight?: boolean;
}

export interface Review {
  id: string;
  author: string;
  event: string;
  text: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  location: string;
  guestCount: string;
  eventType: string;
  message: string;
}

export type ContactStatus = "idle" | "loading" | "success" | "error";
