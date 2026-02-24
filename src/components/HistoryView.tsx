import { useHistory } from "@/contexts/HistoryContext";
import { Clock, Trash2, ExternalLink } from "lucide-react";
import { format } from "date-fns";

export function HistoryView() {
  const { history, clearHistory } = useHistory();

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Clock className="w-8 h-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">No browsing history</p>
        <p className="text-xs text-muted-foreground">Open products to see them here</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button
          onClick={clearHistory}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      <div className="space-y-2">
        {history.map((entry, i) => (
          <div
            key={`${entry.productId}-${entry.timestamp}-${i}`}
            className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card card-shadow"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">{entry.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {format(new Date(entry.timestamp), "MMM d, yyyy · h:mm a")}
              </p>
            </div>
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
