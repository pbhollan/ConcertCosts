import { Music2 } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  message?: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({
  title = "Nothing here yet",
  message = "No concerts logged yet. Add your first concert to start seeing your dashboard.",
  actionLabel = "Add Concert",
  actionHref = "/add",
}: EmptyStateProps) {
  return (
    <div className="card bg-base-200/60 border border-base-300 shadow-sm">
      <div className="card-body items-center text-center py-12">
        <div className="rounded-full bg-primary/10 p-4 text-primary">
          <Music2 className="h-8 w-8" />
        </div>
        <h3 className="card-title text-xl">{title}</h3>
        <p className="max-w-md text-base-content/70">{message}</p>
        {actionHref ? (
          <div className="card-actions mt-2">
            <a href={actionHref} className="btn btn-primary">
              {actionLabel}
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
