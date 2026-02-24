import React, { createContext, useContext, useState, useEffect } from "react";

interface PreferenceContextType {
  likedIds: Set<number>;
  dislikedIds: Set<number>;
  toggleLike: (id: number) => void;
  toggleDislike: (id: number) => void;
  isLiked: (id: number) => boolean;
  isDisliked: (id: number) => boolean;
}

const PreferenceContext = createContext<PreferenceContextType | null>(null);

function loadSet(key: string): Set<number> {
  try {
    const data = localStorage.getItem(key);
    return data ? new Set(JSON.parse(data)) : new Set();
  } catch {
    return new Set();
  }
}

function saveSet(key: string, set: Set<number>) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

export function PreferenceProvider({ children }: { children: React.ReactNode }) {
  const [likedIds, setLikedIds] = useState<Set<number>>(() => loadSet("likedProductIds"));
  const [dislikedIds, setDislikedIds] = useState<Set<number>>(() => loadSet("dislikedProductIds"));

  useEffect(() => saveSet("likedProductIds", likedIds), [likedIds]);
  useEffect(() => saveSet("dislikedProductIds", dislikedIds), [dislikedIds]);

  const toggleLike = (id: number) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setDislikedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const toggleDislike = (id: number) => {
    setDislikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setLikedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const isLiked = (id: number) => likedIds.has(id);
  const isDisliked = (id: number) => dislikedIds.has(id);

  return (
    <PreferenceContext.Provider value={{ likedIds, dislikedIds, toggleLike, toggleDislike, isLiked, isDisliked }}>
      {children}
    </PreferenceContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferenceContext);
  if (!ctx) throw new Error("usePreferences must be used within PreferenceProvider");
  return ctx;
}
