"use client";

import { Download } from "lucide-react";
import type { Concert } from "@/lib/database.types";
import { downloadConcertsCsv } from "@/lib/concert-export";

type ExportConcertsButtonProps = {
  concerts: Concert[];
};

export function ExportConcertsButton({ concerts }: ExportConcertsButtonProps) {
  function handleExport() {
    downloadConcertsCsv(concerts);
  }

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm sm:btn-md"
      onClick={handleExport}
      disabled={concerts.length === 0}
    >
      <Download className="h-4 w-4" />
      Export CSV
    </button>
  );
}
