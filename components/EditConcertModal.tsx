"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Concert } from "@/lib/database.types";
import {
  concertToFormState,
  formStateToPayload,
  type ConcertFormState,
} from "@/lib/concert-form";
import { ConcertFormFields } from "@/components/ConcertFormFields";

type EditConcertModalProps = {
  concert: Concert | null;
  open: boolean;
  onClose: () => void;
};

export function EditConcertModal({ concert, open, onClose }: EditConcertModalProps) {
  const router = useRouter();
  const supabase = createClient();
  const [form, setForm] = useState<ConcertFormState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (concert && open) {
      setForm(concertToFormState(concert));
      setError(null);
    }
  }, [concert, open]);

  function updateField(field: keyof ConcertFormState, value: string | number) {
    setForm((current) => (current ? { ...current, [field]: value } : current));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!concert || !form) return;

    setLoading(true);
    setError(null);

    const { error: updateError } = await supabase
      .from("concerts")
      .update(formStateToPayload(form))
      .eq("id", concert.id);

    setLoading(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    onClose();
    router.refresh();
  }

  if (!open || !concert || !form) return null;

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Edit Concert</h3>
              <p className="text-sm text-base-content/70 mt-1">
                Update the details for {concert.concert_name}.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={onClose}
              aria-label="Close edit form"
            >
              ✕
            </button>
          </div>

          <ConcertFormFields
            form={form}
            idPrefix={`edit-${concert.id}`}
            onChange={updateField}
          />

          {error ? (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          ) : null}

          <div className="modal-action mt-2">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
