import type { Review } from "../../types";

interface Props {
  review: Review;
}

export default function ReviewCard({ review }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col gap-4">
      <div className="flex gap-0.5">
        {Array.from({ length: review.rating }).map((_, i) => (
          <span key={i} className="text-orange-brand text-lg">
            ★
          </span>
        ))}
      </div>
      <p className="text-dark-soft/70 text-sm leading-relaxed italic">
        "{review.text}"
      </p>
      <div className="mt-auto pt-4 border-t border-cream-dark">
        <p className="font-bold text-dark-section text-sm">{review.author}</p>
        <p className="text-orange-brand text-xs mt-0.5">{review.event}</p>
      </div>
    </div>
  );
}