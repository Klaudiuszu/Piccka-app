export interface Pizza {
  id: string;
  name: string;
  image: string;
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
  phone: string;
  eventType: string;
  message: string;
}

export type ContactStatus = "idle" | "loading" | "success" | "error";
