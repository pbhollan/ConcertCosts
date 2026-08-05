import type { Concert } from "@/lib/database.types";
import { costPerHour, funPointsPer100, totalCost } from "@/lib/concert-utils";

const CSV_HEADERS = [
  "Concert Name",
  "Artist",
  "Venue",
  "City",
  "State",
  "Date",
  "Total Cost",
  "Fun Rating",
  "Cost per Hour",
  "Fun Points per $100",
] as const;

function escapeCsvValue(value: string | number) {
  const stringValue = String(value);
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

export function concertsToCsv(concerts: Concert[]) {
  const rows = concerts.map((concert) => [
    concert.concert_name,
    concert.artist,
    concert.venue,
    concert.city,
    concert.state,
    concert.concert_date,
    totalCost(concert).toFixed(2),
    concert.fun_rating,
    costPerHour(concert).toFixed(2),
    funPointsPer100(concert).toFixed(2),
  ]);

  return [
    CSV_HEADERS.join(","),
    ...rows.map((row) => row.map(escapeCsvValue).join(",")),
  ].join("\n");
}

export function downloadConcertsCsv(concerts: Concert[], filename = "concerts.csv") {
  const csv = concertsToCsv(concerts);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
