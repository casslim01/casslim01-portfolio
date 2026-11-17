import { site } from "@/lib/site";

/** The `user@host:~$ command` line printed before a page's content. */
export function Prompt({ path = "~", children }: { path?: string; children?: React.ReactNode }) {
  return (
    <p>
      <span className="text-phosphor-dim">
        {site.handle}@{site.os.name.toLowerCase()}:{path}$
      </span>{" "}
      {children}
    </p>
  );
}

export function PageHeader({
  command,
  title,
  description,
}: {
  command: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-8 space-y-2">
      <Prompt>{command}</Prompt>
      <h1 className="glow-strong text-2xl uppercase">{title}</h1>
      {description && <p className="text-muted-foreground">{description}</p>}
      <p aria-hidden className="overflow-hidden whitespace-nowrap text-phosphor-faint select-none">
        {"=".repeat(64)}
      </p>
    </header>
  );
}
