import type { Package } from "../../types";

interface Props {
  pkg: Package;
}

export default function PackageCard({ pkg }: Props) {
  return (
    <div
      style={{ transition: 'border-color 0.4s ease' }}
      className={`relative flex flex-col gap-3 py-8 px-6 border-b-2 hover:border-orange-brand/60 group ${
        pkg.highlight
          ? "border-orange-brand"
          : "border-dark/10"
      }`}
    >
      {pkg.highlight && (
        <span className="absolute -top-3.5 left-0 bg-orange-brand text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase whitespace-nowrap">
          Najpopularniejszy
        </span>
      )}

      {/* Pizza count */}
      <p className={`text-6xl font-black leading-none transition-colors duration-300 ${pkg.highlight ? "text-orange-brand" : "text-dark group-hover:text-orange-brand"}`}>
        {pkg.pizzas}
        <span className="text-2xl font-black ml-1 tracking-tight">pizz</span>
      </p>

      {/* Details */}
      <div className="flex flex-col gap-1.5">
        <p className={`text-sm font-black uppercase tracking-wide ${pkg.highlight ? "text-dark" : "text-dark"}`}>
          {pkg.duration}
        </p>
        <p className={`text-sm font-semibold uppercase tracking-wide text-dark/50`}>
          {pkg.varieties}
        </p>
      </div>
    </div>
  );
}
