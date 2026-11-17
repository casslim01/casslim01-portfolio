import type { Metadata } from "next";

import { PageHeader } from "@/components/terminal/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const { projects, source } = await getProjects();

  return (
    <>
      <PageHeader
        command="ls -la ~/projects"
        title="Projects"
        description={`${projects.length} entries found. Source: ${
          source === "appwrite" ? "/dev/appwrite" : "local placeholder data"
        }.`}
      />

      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <Card className="h-full border border-phosphor-faint bg-card/60 ring-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  <span className="glow-strong">./{project.title}</span>
                  <span className="text-muted-foreground">{project.year}</span>
                </CardTitle>
                {project.featured && (
                  <CardDescription>
                    <span className="inverse px-1">* FEATURED</span>
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="flex-1">
                <p>{project.summary}</p>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-3 border-t border-dashed border-phosphor-faint bg-transparent pb-(--card-spacing)">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="outline" className="border-phosphor-faint">
                      {t}
                    </Badge>
                  ))}
                </div>
                {(project.repoUrl || project.liveUrl) && (
                  <div className="flex gap-4">
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="underline hover:inverse">
                        [source]
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline hover:inverse">
                        [live]
                      </a>
                    )}
                  </div>
                )}
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
