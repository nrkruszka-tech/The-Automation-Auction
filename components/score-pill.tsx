import { FitRating } from "@/lib/types";
import { getRatingClass } from "@/lib/scoring";

type ScorePillProps = {
  rating: FitRating;
};

export const ScorePill = ({ rating }: ScorePillProps) => {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${getRatingClass(
        rating
      )}`}
    >
      {rating}
    </span>
  );
};
