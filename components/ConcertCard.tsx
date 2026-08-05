"use client";

import { useState } from "react";
import { MapPin, Pencil, Star, Trash2 } from "lucide-react";
import type { Concert } from "@/lib/database.types";
import {
  costPerHour,
  formatCurrency,
  formatDate,
  funPointsPer100,
  getTopCostCategories,
  totalCost,
} from "@/lib/concert-utils";
import { DeleteConcertDialog } from "@/components/DeleteConcertDialog";
import { EditConcertModal } from "@/components/EditConcertModal";

type ConcertCardProps = {
  concert: Concert;
};

export function ConcertCard({ concert }: ConcertCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const total = totalCost(concert);
  const categories = getTopCostCategories(concert);

  return (
    <>
      <div className="card bg-base-100 border border-base-300 shadow-sm h-full">
        <div className="card-body gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="card-title text-lg">{concert.concert_name}</h3>
              <p className="text-base-content/80">{concert.artist}</p>
            </div>
            <div className="badge badge-primary gap-1">
              <Star className="h-3 w-3" />
              {concert.fun_rating}/10
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm text-base-content/70">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
            <span>
              {concert.venue} · {concert.city}, {concert.state}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-base-content/60">Date</p>
              <p className="font-medium">{formatDate(concert.concert_date)}</p>
            </div>
            <div>
              <p className="text-base-content/60">Total cost</p>
              <p className="font-medium">{formatCurrency(total)}</p>
            </div>
            <div>
              <p className="text-base-content/60">Cost per hour</p>
              <p className="font-medium">{formatCurrency(costPerHour(concert))}</p>
            </div>
            <div>
              <p className="text-base-content/60">Fun Points per $100</p>
              <p className="font-medium">{funPointsPer100(concert).toFixed(2)}</p>
            </div>
          </div>

          {categories.length > 0 ? (
            <div>
              <p className="text-sm text-base-content/60 mb-2">Main cost categories</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span key={category.key} className="badge badge-outline">
                    {category.label}: {formatCurrency(category.amount)}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {concert.notes ? (
            <div className="rounded-box bg-base-200/70 p-3 text-sm">
              <p className="font-medium mb-1">Notes</p>
              <p className="text-base-content/80 whitespace-pre-wrap">{concert.notes}</p>
            </div>
          ) : null}

          <div className="card-actions justify-end pt-2">
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="h-4 w-4" />
              Edit
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline btn-error"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      <EditConcertModal
        concert={concert}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />
      <DeleteConcertDialog
        concert={concert}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
}
