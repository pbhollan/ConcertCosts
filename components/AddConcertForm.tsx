"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { COST_FIELDS, formatCurrency, totalCost } from "@/lib/concert-utils";

const EMPTY_FORM = {
  concert_name: "",
  artist: "",
  venue: "",
  city: "",
  state: "",
  concert_date: "",
  distance_from_home: "",
  hours_at_event: "",
  ticket_cost: "",
  ticket_fees: "",
  parking_cost: "",
  food_drink_cost: "",
  merchandise_cost: "",
  lodging_cost: "",
  travel_cost: "",
  other_cost: "",
  fun_rating: 7,
  notes: "",
};

export function AddConcertForm() {
  const supabase = createClient();
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const liveTotal = useMemo(() => {
    return COST_FIELDS.reduce(
      (sum, { key }) => sum + (Number(form[key as keyof typeof form]) || 0),
      0
    );
  }, [form]);

  function updateField(field: keyof typeof form, value: string | number) {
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
      concert_name: form.concert_name.trim(),
      artist: form.artist.trim(),
      venue: form.venue.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      concert_date: form.concert_date,
      distance_from_home: form.distance_from_home
        ? Number(form.distance_from_home)
        : null,
      hours_at_event: Number(form.hours_at_event),
      ticket_cost: Number(form.ticket_cost) || 0,
      ticket_fees: Number(form.ticket_fees) || 0,
      parking_cost: Number(form.parking_cost) || 0,
      food_drink_cost: Number(form.food_drink_cost) || 0,
      merchandise_cost: Number(form.merchandise_cost) || 0,
      lodging_cost: Number(form.lodging_cost) || 0,
      travel_cost: Number(form.travel_cost) || 0,
      other_cost: Number(form.other_cost) || 0,
      fun_rating: Number(form.fun_rating),
      notes: form.notes.trim() || null,
    });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    setSuccess("Concert saved! Your dashboard and concert list are updated.");
    setForm(EMPTY_FORM);
    setLoading(false);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <div>
            <h2 className="card-title">Concert details</h2>
            <p className="text-sm text-base-content/70">
              Tell us where you went and how long you were there.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              ["concert_name", "Concert name", "text", "Taylor Swift Eras Tour"],
              ["artist", "Artist or band", "text", "Taylor Swift"],
              ["venue", "Venue", "text", "Caesars Superdome"],
              ["city", "City", "text", "New Orleans"],
              ["state", "State", "text", "LA"],
            ].map(([field, label, type, placeholder]) => (
              <div key={field} className="form-row">
                <label htmlFor={field} className="font-medium">
                  {label}
                </label>
                <input
                  id={field}
                  type={type}
                  className="input input-bordered w-full"
                  placeholder={placeholder}
                  value={form[field as keyof typeof form] as string}
                  onChange={(event) =>
                    updateField(field as keyof typeof form, event.target.value)
                  }
                  required
                />
              </div>
            ))}

            <div className="form-row">
              <label htmlFor="concert_date" className="font-medium">
                Concert date
              </label>
              <input
                id="concert_date"
                type="date"
                className="input input-bordered w-full"
                value={form.concert_date}
                onChange={(event) => updateField("concert_date", event.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="distance_from_home" className="font-medium">
                Distance from home (miles)
              </label>
              <input
                id="distance_from_home"
                type="number"
                min="0"
                step="0.1"
                className="input input-bordered w-full"
                placeholder="Optional"
                value={form.distance_from_home}
                onChange={(event) =>
                  updateField("distance_from_home", event.target.value)
                }
              />
            </div>

            <div className="form-row">
              <label htmlFor="hours_at_event" className="font-medium">
                Approximate hours at event
              </label>
              <input
                id="hours_at_event"
                type="number"
                min="0.5"
                step="0.5"
                className="input input-bordered w-full"
                placeholder="4"
                value={form.hours_at_event}
                onChange={(event) => updateField("hours_at_event", event.target.value)}
                required
              />
            </div>

            <div className="form-row items-start">
              <label htmlFor="notes" className="font-medium pt-2">
                Notes
              </label>
              <textarea
                id="notes"
                className="textarea textarea-bordered w-full min-h-24"
                placeholder="Optional memories, setlist highlights, or travel notes"
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <div>
            <h2 className="card-title">Costs</h2>
            <p className="text-sm text-base-content/70">
              Enter what you spent. Leave blank fields at $0.
            </p>
          </div>

          <div className="grid gap-4">
            {COST_FIELDS.map(({ key, label }) => (
              <div key={key} className="form-row">
                <label htmlFor={key} className="font-medium">
                  {label}
                </label>
                <input
                  id={key}
                  type="number"
                  min="0"
                  step="0.01"
                  className="input input-bordered w-full"
                  placeholder="0.00"
                  value={form[key as keyof typeof form] as string}
                  onChange={(event) =>
                    updateField(key as keyof typeof form, event.target.value)
                  }
                />
              </div>
            ))}
          </div>

          <div className="alert alert-info">
            <span>
              Total concert cost: <strong>{formatCurrency(liveTotal)}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <div>
            <h2 className="card-title">Fun rating</h2>
            <p className="text-sm text-base-content/70">
              How much fun was it? 1 means Terrible Time, 10 means Best Time Ever.
            </p>
          </div>

          <div className="form-row items-start">
            <label htmlFor="fun_rating" className="font-medium pt-2">
              Rating
            </label>
            <div className="w-full space-y-3">
              <input
                id="fun_rating"
                type="range"
                min={1}
                max={10}
                step={1}
                className="range range-primary"
                value={form.fun_rating}
                onChange={(event) =>
                  updateField("fun_rating", Number(event.target.value))
                }
              />
              <div className="flex justify-between text-xs px-1">
                <span>1 · Terrible Time</span>
                <span className="font-semibold text-lg">{form.fun_rating}</span>
                <span>10 · Best Time Ever</span>
              </div>
            </div>
          </div>
        </div>
      </div>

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
