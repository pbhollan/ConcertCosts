import { AddConcertForm } from "@/components/AddConcertForm";

export default function AddConcertPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Concert</h1>
        <p className="text-base-content/70 mt-1">
          Save a new show with its costs and your fun rating.
        </p>
      </div>

      <AddConcertForm />
    </div>
  );
}
