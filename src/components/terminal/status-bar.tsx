"use client";

import { useSyncExternalStore } from "react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import { PHOSPHORS, setPhosphor, usePhosphor } from "./phosphor";

/* A once-per-second ticking clock that renders nothing on the server. */
function subscribeClock(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

function Clock() {
  const second = useSyncExternalStore(subscribeClock, getSecond, getServerSecond);
  if (second === null) return <span>--:--:--</span>;
  const time = new Date(second * 1000).toLocaleTimeString("en-GB", { hour12: false });
  return <time suppressHydrationWarning>{time}</time>;
}

export function StatusBar() {
  const phosphor = usePhosphor();

  return (
    <header className="inverse flex flex-wrap items-center justify-between gap-x-4 px-2 py-0.5">
      <span>
        {site.os.name} v{site.os.version}
        <span className="hidden sm:inline"> :: TTY1</span>
      </span>
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline">PHOSPHOR:</span>
        <div className="flex" role="radiogroup" aria-label="Screen colour">
          {PHOSPHORS.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={phosphor === p}
              onClick={() => setPhosphor(p)}
              className={cn(
                "px-1 uppercase",
                phosphor === p ? "bg-background text-phosphor" : "hover:underline",
              )}
            >
              {p[0]}
              <span className="sr-only">{p.slice(1)}</span>
            </button>
          ))}
        </div>
        <Clock />
      </div>
    </header>
  );
}
