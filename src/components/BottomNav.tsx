import { ShoppingBag, Heart, Clock } from "lucide-react";

interface BottomNavProps {
  active: "feed" | "liked" | "history";
  onNavigate: (tab: "feed" | "liked" | "history") => void;
}

const tabs = [
  { id: "feed" as const, label: "Feed", icon: ShoppingBag },
  { id: "liked" as const, label: "Liked", icon: Heart },
  { id: "history" as const, label: "History", icon: Clock },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border z-50">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
