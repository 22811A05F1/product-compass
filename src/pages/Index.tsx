import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { FeedView } from "@/components/FeedView";
import { LikedView } from "@/components/LikedView";
import { HistoryView } from "@/components/HistoryView";
import { ProductProvider } from "@/contexts/ProductContext";
import { PreferenceProvider } from "@/contexts/PreferenceContext";
import { HistoryProvider } from "@/contexts/HistoryContext";
import { ShoppingBag } from "lucide-react";

type Tab = "feed" | "liked" | "history";

const titles: Record<Tab, string> = {
  feed: "Discover",
  liked: "Liked",
  history: "History",
};

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("feed");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold text-foreground">{titles[activeTab]}</h1>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-4 pb-24">
        {activeTab === "feed" && <FeedView />}
        {activeTab === "liked" && <LikedView />}
        {activeTab === "history" && <HistoryView />}
      </main>

      <BottomNav active={activeTab} onNavigate={setActiveTab} />
    </div>
  );
}

const Index = () => (
  <ProductProvider>
    <PreferenceProvider>
      <HistoryProvider>
        <AppContent />
      </HistoryProvider>
    </PreferenceProvider>
  </ProductProvider>
);

export default Index;
