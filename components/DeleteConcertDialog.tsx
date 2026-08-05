"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Concert } from "@/lib/database.types";

type DeleteConcertDialogProps = {
  concert: Concert | null;
  open: boolean;
  onClose: () => void;
};

export function DeleteConcertDialog({
  concert,
  open,
  onClose,
}: DeleteConcertDialogProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (!concert) return;

    setLoading(true);
    setError(null);

    const { error: deleteError } = await supabase
      .from("concerts")
      .delete()
      .eq("id", concert.id);

    setLoading(false);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    onClose();
    router.refresh();
  }

  if (!open || !concert) return null;

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="text-xl font-bold">Delete concert?</h3>
        <p className="py-4 text-base-content/80">
          Are you sure you want to delete{" "}
          <strong>{concert.concert_name}</strong>? This cannot be undone.
        </p>

        {error ? (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        ) : null}

        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-error"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
