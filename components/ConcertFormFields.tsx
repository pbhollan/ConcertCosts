"use client";

import { useMemo } from "react";
import { COST_FIELDS, formatCurrency } from "@/lib/concert-utils";
import type { ConcertFormState } from "@/lib/concert-form";

type ConcertFormFieldsProps = {
  form: ConcertFormState;
  idPrefix?: string;
  onChange: (field: keyof ConcertFormState, value: string | number) => void;
};

export function ConcertFormFields({
  form,
  idPrefix = "",
  onChange,
}: ConcertFormFieldsProps) {
  const fieldId = (name: string) => (idPrefix ? `${idPrefix}-${name}` : name);

  const liveTotal = useMemo(() => {
    return COST_FIELDS.reduce(
      (sum, { key }) => sum + (Number(form[key]) || 0),
      0
    );
  }, [form]);

  return (
    <div className="space-y-6">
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
                <label htmlFor={fieldId(field)} className="font-medium">
                  {label}
                </label>
                <input
                  id={fieldId(field)}
                  type={type}
                  className="input input-bordered w-full"
                  placeholder={placeholder}
                  value={form[field as keyof ConcertFormState] as string}
                  onChange={(event) =>
                    onChange(field as keyof ConcertFormState, event.target.value)
                  }
                  required
                />
              </div>
            ))}

            <div className="form-row">
              <label htmlFor={fieldId("concert_date")} className="font-medium">
                Concert date
              </label>
              <input
                id={fieldId("concert_date")}
                type="date"
                className="input input-bordered w-full"
                value={form.concert_date}
                onChange={(event) => onChange("concert_date", event.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor={fieldId("distance_from_home")} className="font-medium">
                Distance from home (miles)
              </label>
              <input
                id={fieldId("distance_from_home")}
                type="number"
                min="0"
                step="0.1"
                className="input input-bordered w-full"
                placeholder="Optional"
                value={form.distance_from_home}
                onChange={(event) =>
                  onChange("distance_from_home", event.target.value)
                }
              />
            </div>

            <div className="form-row">
              <label htmlFor={fieldId("hours_at_event")} className="font-medium">
                Approximate hours at event
              </label>
              <input
                id={fieldId("hours_at_event")}
                type="number"
                min="0.5"
                step="0.5"
                className="input input-bordered w-full"
                placeholder="4"
                value={form.hours_at_event}
                onChange={(event) => onChange("hours_at_event", event.target.value)}
                required
              />
            </div>

            <div className="form-row items-start">
              <label htmlFor={fieldId("notes")} className="font-medium pt-2">
                Notes
              </label>
              <textarea
                id={fieldId("notes")}
                className="textarea textarea-bordered w-full min-h-24"
                placeholder="Optional memories, setlist highlights, or travel notes"
                value={form.notes}
                onChange={(event) => onChange("notes", event.target.value)}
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
                <label htmlFor={fieldId(key)} className="font-medium">
                  {label}
                </label>
                <input
                  id={fieldId(key)}
                  type="number"
                  min="0"
                  step="0.01"
                  className="input input-bordered w-full"
                  placeholder="0.00"
                  value={form[key]}
                  onChange={(event) => onChange(key, event.target.value)}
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
            <label htmlFor={fieldId("fun_rating")} className="font-medium pt-2">
              Rating
            </label>
            <div className="w-full space-y-3">
              <input
                id={fieldId("fun_rating")}
                type="range"
                min={1}
                max={10}
                step={1}
                className="range range-primary"
                value={form.fun_rating}
                onChange={(event) =>
                  onChange("fun_rating", Number(event.target.value))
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
    </div>
  );
}
