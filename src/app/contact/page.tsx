import type { Metadata } from "next";

import { PageHeader } from "@/components/terminal/page-header";
import { links } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        command="cat ~/.contacts"
        title="Contact"
        description="The best places to find me. Select a link to open it."
      />

      <ul className="max-w-2xl space-y-2">
        {links.map((link, i) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...(isExternal(link.href) && { target: "_blank", rel: "noreferrer" })}
              className="group flex items-baseline gap-3 border border-phosphor-faint px-3 py-2 hover:inverse focus-visible:inverse"
            >
              <span className="text-muted-foreground group-hover:text-inherit group-focus-visible:text-inherit">
                [{String(i + 1).padStart(2, "0")}]
              </span>
              <span className="shrink-0">{link.label}</span>
              <span
                aria-hidden
                className="min-w-4 flex-1 overflow-hidden whitespace-nowrap text-phosphor-faint group-hover:text-inherit group-focus-visible:text-inherit"
              >
                {".".repeat(80)}
              </span>
              <span className="truncate">{link.handle}</span>
              <span aria-hidden>{isExternal(link.href) ? "↗" : "→"}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-muted-foreground">
        -- {links.length} entries --<span className="cursor-block" />
      </p>
    </>
  );
}
