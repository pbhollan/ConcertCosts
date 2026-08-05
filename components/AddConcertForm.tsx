"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { EMPTY_CONCERT_FORM, formStateToPayload } from "@/lib/concert-form";
import type { ConcertFormState } from "@/lib/concert-form";
import { ConcertFormFields } from "@/components/ConcertFormFields";

export function AddConcertForm() {
  const supabase = createClient();
  const [form, setForm] = useState<ConcertFormState>(EMPTY_CONCERT_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function updateField(field: keyof ConcertFormState, value: string | number) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in to save a concert.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("concerts").insert({
      user_id: user.id,
      ...formStateToPayload(form),
    });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    setSuccess("Concert saved! Your dashboard and concert list are updated.");
    setForm(EMPTY_CONCERT_FORM);
    setLoading(false);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <ConcertFormFields form={form} onChange={updateField} />

      {error ? (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      ) : null}

      {success ? (
        <div className="alert alert-success">
          <span>{success}</span>
        </div>
      ) : null}

      <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
        {loading ? "Saving..." : "Save Concert"}
      </button>
    </form>
  );
}
