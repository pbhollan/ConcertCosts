import type { Concert } from "@/lib/database.types";
import { costPerHour, totalCost } from "@/lib/concert-utils";

export const CONCERT_SORT_OPTIONS = [
  { value: "date-desc", label: "Date (newest first)" },
  { value: "cost-desc", label: "Cost (highest first)" },
  { value: "fun-desc", label: "Fun Rating (highest first)" },
  { value: "cost-per-hour-desc", label: "Cost per Hour (highest first)" },
] as const;

export type ConcertSortOption = (typeof CONCERT_SORT_OPTIONS)[number]["value"];

export function sortConcerts(concerts: Concert[], sortBy: ConcertSortOption) {
  const sorted = [...concerts];

  switch (sortBy) {
    case "date-desc":
      return sorted.sort(
        (a, b) =>
          new Date(b.concert_date).getTime() - new Date(a.concert_date).getTime()
      );
    case "cost-desc":
      return sorted.sort((a, b) => totalCost(b) - totalCost(a));
    case "fun-desc":
      return sorted.sort((a, b) => b.fun_rating - a.fun_rating);
    case "cost-per-hour-desc":
      return sorted.sort((a, b) => costPerHour(b) - costPerHour(a));
    default:
      return sorted;
  }
}
