"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface DealAlert {
  id: string;
  destination: string;
  bankId: string;
  minDiscount: number;
  createdAt: string;
}

interface StoreState {
  savedOffers: string[];
  savedHotels: string[];
  myCards: string[];
  compareOffers: string[];
  recentlyViewed: string[];
  alerts: DealAlert[];
}

interface StoreValue extends StoreState {
  toggleSavedOffer: (id: string) => void;
  toggleSavedHotel: (id: string) => void;
  toggleMyCard: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  addRecentlyViewed: (id: string) => void;
  addAlert: (alert: Omit<DealAlert, "id" | "createdAt">) => void;
  removeAlert: (id: string) => void;
  hydrated: boolean;
}

const KEY = "sl-card-deals:v1";

const defaultState: StoreState = {
  savedOffers: [],
  savedHotels: [],
  myCards: [],
  compareOffers: [],
  recentlyViewed: [],
  alerts: [],
};

const StoreContext = createContext<StoreValue | null>(null);

function toggleInArray(arr: string[], id: string, max?: number) {
  if (arr.includes(id)) return arr.filter((x) => x !== id);
  const next = [...arr, id];
  return max ? next.slice(-max) : next;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage on mount
      if (raw) setState({ ...defaultState, ...JSON.parse(raw) });
    } catch {
      // ignore corrupted local storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const toggleSavedOffer = useCallback(
    (id: string) => setState((s) => ({ ...s, savedOffers: toggleInArray(s.savedOffers, id) })),
    []
  );
  const toggleSavedHotel = useCallback(
    (id: string) => setState((s) => ({ ...s, savedHotels: toggleInArray(s.savedHotels, id) })),
    []
  );
  const toggleMyCard = useCallback(
    (id: string) => setState((s) => ({ ...s, myCards: toggleInArray(s.myCards, id) })),
    []
  );
  const toggleCompare = useCallback(
    (id: string) => setState((s) => ({ ...s, compareOffers: toggleInArray(s.compareOffers, id, 3) })),
    []
  );
  const clearCompare = useCallback(() => setState((s) => ({ ...s, compareOffers: [] })), []);
  const addRecentlyViewed = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        recentlyViewed: [id, ...s.recentlyViewed.filter((x) => x !== id)].slice(0, 12),
      })),
    []
  );

  const addAlert = useCallback(
    (alert: Omit<DealAlert, "id" | "createdAt">) =>
      setState((s) => ({
        ...s,
        alerts: [
          { ...alert, id: `alert-${Date.now()}`, createdAt: new Date().toISOString() },
          ...s.alerts,
        ],
      })),
    []
  );
  const removeAlert = useCallback(
    (id: string) => setState((s) => ({ ...s, alerts: s.alerts.filter((a) => a.id !== id) })),
    []
  );

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      toggleSavedOffer,
      toggleSavedHotel,
      toggleMyCard,
      toggleCompare,
      clearCompare,
      addRecentlyViewed,
      addAlert,
      removeAlert,
      hydrated,
    }),
    [state, hydrated, toggleSavedOffer, toggleSavedHotel, toggleMyCard, toggleCompare, clearCompare, addRecentlyViewed, addAlert, removeAlert]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
