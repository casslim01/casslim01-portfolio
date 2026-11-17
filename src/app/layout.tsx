import type { Metadata, Viewport } from "next";
import { cacheLife } from "next/cache";
import localFont from "next/font/local";

import { NavMenu } from "@/components/terminal/nav-menu";
import { phosphorInitScript } from "@/components/terminal/phosphor";
import { StatusBar } from "@/components/terminal/status-bar";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/site";

import "./globals.css";

// Fixedsys Excelsior: a free, public-domain remake of the classic
// Windows Fixedsys bitmap font. https://github.com/kika/fixedsys
const fixedsys = localFont({
  src: "./fonts/FSEX302.ttf",
  variable: "--font-fixedsys",
  display: "swap",
  fallback: ["ui-monospace", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.handle} // ${site.role}`,
    template: `%s // ${site.handle}`,
  },
  description: `${site.name}: ${site.role}. ${site.tagline}`,
};

export const viewport: Viewport = {
  themeColor: "#0a140d",
  colorScheme: "dark",
};

/** Current year, cached so the layout can still be prerendered. */
async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fixedsys.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: phosphorInitScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:inverse focus:px-2"
        >
          Skip to content
        </a>

        <div className="crt-flicker mx-auto flex min-h-dvh max-w-5xl flex-col p-2 sm:p-6">
          <div className="tty-window flex flex-1 flex-col">
            <StatusBar />
            <NavMenu />
            <main id="main" className="flex-1 px-4 py-6 sm:px-8">
              {children}
            </main>
            <footer className="flex flex-wrap justify-between gap-x-4 border-t border-dashed border-phosphor-faint px-2 py-1 text-muted-foreground">
              <span>
                (C) <Year /> {site.handle}
              </span>
              <span className="hidden sm:inline">[1-6] NAVIGATE :: [TAB] AUTOCOMPLETE</span>
            </footer>
          </div>
        </div>

        <div aria-hidden className="crt-scanlines" />
        <div aria-hidden className="crt-vignette" />
        <div aria-hidden className="crt-rollbar" />
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
