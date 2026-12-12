"use client";

import { useSyncExternalStore } from "react";
import { isNativeCursor, setNativeCursor, subscribeToCursor } from "@/lib/cursor-preference";

export default function CursorToggle() {
  const native = useSyncExternalStore(subscribeToCursor, isNativeCursor, () => false);

  return (
    <label className="cursor-toggle">
      <input
        type="checkbox"
        checked={native}
        onChange={(e) => setNativeCursor(e.target.checked)}
      />
      Use default cursor
    </label>
  );
}
