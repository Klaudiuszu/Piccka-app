import type { Pizza } from "../../types";

interface Props {
  pizza: Pizza;
}

const tagLabels: Record<string, string> = {
  veg: "Wegetariańska",
  spicy: "Pikantna",
  classic: "Klasyczna",
};

const tagColors: Record<string, string> = {
  veg: "bg-green-100 text-green-800",
  spicy: "bg-red-100 text-red-800",
  classic: "bg-cream-dark text-orange-dark",
};

export default function PizzaCard({ pizza }: Props) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-square bg-cream-dark">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {pizza.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColors[tag]}`}
            >
              {tagLabels[tag]}
            </span>
          ))}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-dark-section font-bold text-lg mb-2">{pizza.name}</h3>
        <p className="text-dark-soft/60 text-sm leading-relaxed">
          {pizza.ingredients}
        </p>
      </div>
    </div>
  );
}
