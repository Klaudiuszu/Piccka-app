import type { Package } from "../types";

export const packages: Array<Package & { price: number }> = [
  {
    id: "pkg-20",
    pizzas: 20,
    duration: "ok. 2,5h serwowania",
    varieties: "3 rodzaje pizzy do wyboru",
    price: 2800,
  },
  {
    id: "pkg-30",
    pizzas: 30,
    duration: "ok. 2,5h serwowania",
    varieties: "4 rodzaje pizzy do wyboru",
    price: 3600,
  },
  {
    id: "pkg-40",
    pizzas: 40,
    duration: "ok. 3h serwowania",
    varieties: "5 rodzajów pizzy do wyboru",
    price: 4500,
    highlight: true,
  },
  {
    id: "pkg-50",
    pizzas: 50,
    duration: "ok. 3,5h serwowania",
    varieties: "Wszystkie pizze dostępne w menu",
    price: 5600,
  },
  {
    id: "pkg-60",
    pizzas: 60,
    duration: "ok. 4h serwowania",
    varieties: "Wszystkie pizze dostępne w menu",
    price: 6100,
  },
];
