"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function TrackView({ id }: { id: string }) {
  const { addRecentlyViewed } = useStore();
  useEffect(() => {
    addRecentlyViewed(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  return null;
}
