"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** True when the user is typing somewhere, so shortcuts should stay quiet. */
function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

export function NavMenu() {
  const pathname = usePathname();
  const router = useRouter();

  // Number keys 1-6 jump between pages, like an old DOS menu.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      const item = nav.find((n) => n.key === e.key);
      if (item) router.push(item.href);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <nav aria-label="Main" className="border-b border-dashed border-phosphor-faint px-2 py-1">
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-1 hover:underline",
                  active && "inverse hover:no-underline",
                )}
              >
                <span className={cn(!active && "text-phosphor-dim")}>[{item.key}]</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
