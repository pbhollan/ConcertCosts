import type { Concert } from "@/lib/database.types";

export const COST_FIELDS = [
  { key: "ticket_cost", label: "Ticket cost" },
  { key: "ticket_fees", label: "Ticket fees" },
  { key: "parking_cost", label: "Parking cost" },
  { key: "food_drink_cost", label: "Food and drink cost" },
  { key: "merchandise_cost", label: "Merchandise cost" },
  { key: "lodging_cost", label: "Hotel or lodging cost" },
  { key: "travel_cost", label: "Travel or gas cost" },
  { key: "other_cost", label: "Other cost" },
] as const;

export type CostFieldKey = (typeof COST_FIELDS)[number]["key"];

export function getCostValue(concert: Pick<Concert, CostFieldKey>, key: CostFieldKey) {
  return Number(concert[key]) || 0;
}

export function totalCost(concert: Pick<Concert, CostFieldKey>) {
  return COST_FIELDS.reduce((sum, { key }) => sum + getCostValue(concert, key), 0);
}

export function costPerHour(concert: Pick<Concert, CostFieldKey | "hours_at_event">) {
  const hours = Number(concert.hours_at_event);
  if (!hours || hours <= 0) return 0;
  return totalCost(concert) / hours;
}

export function funPointsPer100(concert: Pick<Concert, CostFieldKey | "fun_rating">) {
  const cost = totalCost(concert);
  if (!cost || cost <= 0) return 0;
  return (concert.fun_rating / cost) * 100;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`));
}

export function getTopCostCategories(
  concert: Pick<Concert, CostFieldKey>,
  limit = 3
) {
  return COST_FIELDS.map(({ key, label }) => ({
    key,
    label,
    amount: getCostValue(concert, key),
  }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function aggregateCategorySpending(concerts: Concert[]) {
  return COST_FIELDS.map(({ key, label }) => ({
    name: label,
    value: concerts.reduce((sum, concert) => sum + getCostValue(concert, key), 0),
  })).filter((item) => item.value > 0);
}

export function getDashboardStats(concerts: Concert[]) {
  if (concerts.length === 0) {
    return null;
  }

  const totals = concerts.map((concert) => ({
    concert,
    total: totalCost(concert),
    costPerHour: costPerHour(concert),
    funPoints: funPointsPer100(concert),
  }));

  const totalSpent = totals.reduce((sum, item) => sum + item.total, 0);
  const avgFun =
    concerts.reduce((sum, concert) => sum + concert.fun_rating, 0) / concerts.length;
  const avgCostPerHour =
    totals.reduce((sum, item) => sum + item.costPerHour, 0) / concerts.length;

  const bestValue = [...totals].sort((a, b) => b.funPoints - a.funPoints)[0];
  const mostExpensive = [...totals].sort((a, b) => b.total - a.total)[0];
  const highestFun = [...totals].sort(
    (a, b) => b.concert.fun_rating - a.concert.fun_rating
  )[0];

  return {
    totalConcerts: concerts.length,
    totalSpent,
    averageCost: totalSpent / concerts.length,
    averageFun: avgFun,
    averageCostPerHour: avgCostPerHour,
    bestValue,
    mostExpensive,
    highestFun,
    chartData: totals.map(({ concert, total, funPoints }) => ({
      id: concert.id,
      name:
        concert.concert_name.length > 18
          ? `${concert.concert_name.slice(0, 18)}…`
          : concert.concert_name,
      fullName: concert.concert_name,
      totalCost: total,
      funRating: concert.fun_rating,
      funPointsPer100: funPoints,
    })),
  };
}
