import React, { createContext, useContext, useState, useEffect } from "react";
import { HistoryEntry } from "@/types/product";

interface HistoryContextType {
  history: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, "timestamp">) => void;
  clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | null>(null);

function loadHistory(): HistoryEntry[] {
  try {
    const data = localStorage.getItem("browsingHistory");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  useEffect(() => {
    localStorage.setItem("browsingHistory", JSON.stringify(history));
  }, [history]);

  const addEntry = (entry: Omit<HistoryEntry, "timestamp">) => {
    setHistory((prev) => [
      { ...entry, timestamp: new Date().toISOString() },
      ...prev,
    ]);
  };

  const clearHistory = () => setHistory([]);

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error("useHistory must be used within HistoryProvider");
  return ctx;
}
