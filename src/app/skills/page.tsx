import type { Metadata } from "next";

import { AsciiBar } from "@/components/terminal/ascii-bar";
import { PageHeader } from "@/components/terminal/page-header";

export const metadata: Metadata = { title: "Skills" };

// TODO: adjust to your real skill set and comfort levels.
const groups = [
  {
    name: "LANGUAGES",
    skills: [
      ["TypeScript", 80],
      ["JavaScript", 85],
      ["Python", 60],
      ["SQL", 55],
    ],
  },
  {
    name: "FRONTEND",
    skills: [
      ["React", 80],
      ["Next.js", 75],
      ["Tailwind CSS", 80],
    ],
  },
  {
    name: "BACKEND & TOOLS",
    skills: [
      ["Node.js", 70],
      ["Appwrite", 50],
      ["Git", 75],
      ["Docker", 40],
    ],
  },
] as const;

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        command="./skills --verbose"
        title="Skills"
        description="Loaded modules and their current proficiency."
      />

      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.name} aria-labelledby={`skills-${group.name}`}>
            <h2 id={`skills-${group.name}`} className="inverse mb-3 inline-block px-1">
              {group.name}
            </h2>
            <ul className="space-y-1">
              {group.skills.map(([skill, level]) => (
                <li key={skill} className="flex flex-wrap items-center gap-x-4">
                  <span className="w-36 shrink-0">{skill}</span>
                  <AsciiBar value={level} width={16} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
