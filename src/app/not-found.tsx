import Link from "next/link";

import { Prompt } from "@/components/terminal/page-header";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <Prompt>cd ./this-page</Prompt>
      <p className="text-destructive">bash: cd: ./this-page: No such file or directory</p>
      <h1 className="glow-strong text-4xl">ERROR 404</h1>
      <p className="text-muted-foreground">
        The page you requested could not be found. It may have been moved, deleted, or never
        existed.
      </p>
      <Link href="/" className={buttonVariants()}>
        cd ~
      </Link>
    </div>
  );
}
