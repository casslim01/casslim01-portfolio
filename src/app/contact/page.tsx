import type { Metadata } from "next";

import { PageHeader } from "@/components/terminal/page-header";
import { site } from "@/lib/site";

import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        command="./transmit --to=me"
        title="Contact"
        description="Send a message straight into my inbox. I usually reply within a few days."
      />

      <div className="grid gap-10 md:grid-cols-[1fr_auto]">
        <ContactForm />

        <aside className="space-y-2" aria-label="Elsewhere">
          <p className="inverse inline-block px-1">ELSEWHERE</p>
          <ul className="space-y-1">
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="underline hover:inverse">
                  mail://{site.email}
                </a>
              </li>
            )}
            {site.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className="underline hover:inverse">
                  &gt; {link.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
