import type { Pizza } from '../types';

export const pizzas: Pizza[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    image: '/images/margherieta.png',
    ingredients: 'Sos pomidorowy / parmezan / mozarella / bazylia',
    tags: ['veg', 'classic'],
  },
  {
    id: 'diavola',
    name: 'Diavola',
    image: '/images/salamipicante.png',
    ingredients: 'Sos pomidorowy / parmezan / salami piccante / kapary / bazylia',
    tags: ['spicy'],
  },
  {
    id: 'burrata',
    name: 'Di Burrata',
    image: '/images/burrata.png',
    ingredients: 'Sos pomidorowy / parmezan / salami piccante / kapary / burrata / bazylia',
    tags: ['spicy'],
  },
  {
    id: 'parma',
    name: 'Parma',
    image: '/images/parma.png',
    ingredients: 'Sos pomidorowy / parmezan / prosciutto / mozarella / rukola / sos balsamiczny / bazylia',
    tags: ['classic'],
  },
  {
    id: 'cotto',
    name: 'Prosciutto Cotto e Pomodoro Fresco',
    image: '/images/cotto.png',
    ingredients: 'Sos pomidorowy / parmezan / mozarella / gotowana szynka / pomidory koktajlowe / bazylia',
    tags: ['classic'],
  },
  {
    id: 'quattro',
    name: 'Quattro Formaggi',
    image: '/images/cheese.png',
    ingredients: 'Sos pomidorowy / parmezan / mozarella / ricotta / ser pleśniowy',
    tags: ['veg'],
  },
];