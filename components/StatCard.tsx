import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  description?: string;
  icon?: LucideIcon;
};

export function StatCard({ title, value, description, icon: Icon }: StatCardProps) {
  return (
    <div className="stat bg-base-100 border border-base-300 rounded-box shadow-sm">
      <div className="stat-figure text-primary">
        {Icon ? <Icon className="h-7 w-7" /> : null}
      </div>
      <div className="stat-title text-sm">{title}</div>
      <div className="stat-value text-2xl">{value}</div>
      {description ? <div className="stat-desc">{description}</div> : null}
    </div>
  );
}
