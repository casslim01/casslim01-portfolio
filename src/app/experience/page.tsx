import type { Metadata } from "next";

import { PageHeader } from "@/components/terminal/page-header";

export const metadata: Metadata = { title: "Experience" };

// TODO: replace with your real work history, newest first.
const log = [
  {
    period: "2025 - PRESENT",
    role: "TODO: Job title",
    org: "TODO: Company",
    points: ["TODO: An achievement with a measurable result.", "TODO: Tech you used and what you shipped."],
  },
  {
    period: "2023 - 2025",
    role: "TODO: Job title",
    org: "TODO: Company",
    points: ["TODO: Something you built or improved.", "TODO: A responsibility you owned."],
  },
  {
    period: "2019 - 2023",
    role: "TODO: Degree / bootcamp",
    org: "TODO: School",
    points: ["TODO: Notable coursework, thesis or awards."],
  },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        command="tail -n 50 /var/log/experience.log"
        title="Experience"
        description="Work history and education, newest first."
      />

      <ol className="space-y-8 border-l border-dashed border-phosphor-faint pl-6">
        {log.map((entry) => (
          <li key={entry.period} className="relative">
            <span aria-hidden className="absolute top-0 -left-[1.95rem] bg-background px-0.5">
              *
            </span>
            <p className="text-muted-foreground">[{entry.period}]</p>
            <h2 className="glow-strong uppercase">
              {entry.role} @ {entry.org}
            </h2>
            <ul className="mt-2 space-y-1">
              {entry.points.map((p) => (
                <li key={p}>
                  <span className="text-muted-foreground">-</span> {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-muted-foreground">-- END OF LOG --</p>
    </>
  );
}
