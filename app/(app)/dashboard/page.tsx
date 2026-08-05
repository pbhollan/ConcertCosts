import {
  CalendarDays,
  CircleDollarSign,
  Clock3,
  Sparkles,
  Star,
  Ticket,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { DashboardCharts } from "@/components/DashboardCharts";
import { EmptyState } from "@/components/EmptyState";
import { ExportConcertsButton } from "@/components/ExportConcertsButton";
import { StatCard } from "@/components/StatCard";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency, getDashboardStats } from "@/lib/concert-utils";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: concerts, error } = await supabase
    .from("concerts")
    .select("*")
    .order("concert_date", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const stats = getDashboardStats(concerts ?? []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-base-content/70 mt-1">
            A quick look at your concert spending and fun ratings.
          </p>
        </div>
        <ExportConcertsButton concerts={concerts ?? []} />
      </div>

      {!stats ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total concerts"
              value={String(stats.totalConcerts)}
              icon={Ticket}
            />
            <StatCard
              title="Total amount spent"
              value={formatCurrency(stats.totalSpent)}
              icon={Wallet}
            />
            <StatCard
              title="Average cost per concert"
              value={formatCurrency(stats.averageCost)}
              icon={CircleDollarSign}
            />
            <StatCard
              title="Average fun rating"
              value={stats.averageFun.toFixed(1)}
              icon={Star}
            />
            <StatCard
              title="Average cost per hour"
              value={formatCurrency(stats.averageCostPerHour)}
              icon={Clock3}
            />
            <StatCard
              title="Best value concert"
              value={stats.bestValue.concert.concert_name}
              description={`${stats.bestValue.funPoints.toFixed(2)} Fun Points per $100`}
              icon={TrendingUp}
            />
            <StatCard
              title="Most expensive concert"
              value={stats.mostExpensive.concert.concert_name}
              description={formatCurrency(stats.mostExpensive.total)}
              icon={CalendarDays}
            />
            <StatCard
              title="Highest fun rating"
              value={stats.highestFun.concert.concert_name}
              description={`${stats.highestFun.concert.fun_rating}/10 fun`}
              icon={Sparkles}
            />
          </div>

          <DashboardCharts concerts={concerts ?? []} />
        </>
      )}
    </div>
  );
}
