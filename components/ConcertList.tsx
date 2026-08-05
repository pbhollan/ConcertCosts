"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import type { Concert } from "@/lib/database.types";
import {
  CONCERT_SORT_OPTIONS,
  sortConcerts,
  type ConcertSortOption,
} from "@/lib/concert-sort";
import { ConcertCard } from "@/components/ConcertCard";
import { EmptyState } from "@/components/EmptyState";

type ConcertListProps = {
  concerts: Concert[];
};

export function ConcertList({ concerts }: ConcertListProps) {
  const [sortBy, setSortBy] = useState<ConcertSortOption>("date-desc");

  const sortedConcerts = useMemo(
    () => sortConcerts(concerts, sortBy),
    [concerts, sortBy]
  );

  if (concerts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-sm text-base-content/70">
          Showing {concerts.length} concert{concerts.length === 1 ? "" : "s"}
        </p>

        <label className="form-control w-full max-w-xs">
          <div className="label py-0">
            <span className="label-text font-medium flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4" />
              Sort by
            </span>
          </div>
          <select
            className="select select-bordered w-full"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as ConcertSortOption)
            }
            aria-label="Sort concerts"
          >
            {CONCERT_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sortedConcerts.map((concert) => (
          <ConcertCard key={concert.id} concert={concert} />
        ))}
      </div>
    </div>
  );
}
