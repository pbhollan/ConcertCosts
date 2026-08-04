import { ConcertCard } from "@/components/ConcertCard";
import { EmptyState } from "@/components/EmptyState";
import { createClient } from "@/lib/supabase/server";

export default async function MyConcertsPage() {
  const supabase = await createClient();
  const { data: concerts, error } = await supabase
    .from("concerts")
    .select("*")
    .order("concert_date", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Concerts</h1>
        <p className="text-base-content/70 mt-1">
          Every show you have logged, with costs and fun metrics.
        </p>
      </div>

      {!concerts || concerts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {concerts.map((concert) => (
            <ConcertCard key={concert.id} concert={concert} />
          ))}
        </div>
      )}
    </div>
  );
}
