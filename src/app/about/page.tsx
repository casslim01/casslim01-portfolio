import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/terminal/page-header";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const facts = [
  ["NAME", site.name],
  ["HANDLE", site.handle],
  ["ROLE", site.role],
  ["LOCATION", site.location],
  ["STATUS", "TODO: Open to opportunities"],
  ["FUEL", "Coffee, curiosity, deadlines"],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader command="cat ~/about.txt" title="About me" description={site.tagline} />

      <div className="grid gap-8 md:grid-cols-[1fr_auto]">
        <section className="max-w-prose space-y-4">
          <p>
            <span className="glow-strong">&gt; Hello, world.</span> TODO: Write a short intro.
            Who are you, what do you build, and what gets you excited about software?
          </p>
          <p>
            TODO: A paragraph about your background: how you got into programming, what
            you studied, or the path that brought you here.
          </p>
          <p>
            TODO: What you&apos;re focused on right now, and what kind of work or team
            you&apos;re looking for next.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects" className={buttonVariants()}>
              ./view-projects
            </Link>
            <Link href="/contact" className={buttonVariants({ variant: "outline" })}>
              ./say-hello
            </Link>
          </div>
        </section>

        <aside className="tty-window h-fit min-w-64 p-4" aria-label="Quick facts">
          <p className="inverse mb-3 px-1">SYSINFO</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
            {facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted-foreground">{k}:</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
