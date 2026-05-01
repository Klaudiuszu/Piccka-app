import type { PizzaFilter as FilterType } from '../../types';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { setFilter } from '../../features/pizzas/pizzasSlice';

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Wszystkie' },
  { value: 'veg', label: '🌿 Wegetariańskie' },
  { value: 'spicy', label: '🌶️ Pikantne' },
];

export default function PizzaFilter() {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector((state) => state.pizzas.activeFilter);

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => dispatch(setFilter(f.value))}
          className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide border-2 transition-all duration-200 ${
            activeFilter === f.value
              ? 'bg-orange-brand border-orange-brand text-white'
              : 'bg-transparent border-orange-brand/40 text-orange-brand hover:border-orange-brand'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}