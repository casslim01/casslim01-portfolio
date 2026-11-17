"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { nav, site } from "@/lib/site";

import { bigText } from "./banner";
import { Prompt } from "./page-header";
import { isPhosphor, PHOSPHORS, setPhosphor } from "./phosphor";

const BOOT_LINES = [
  `${site.os.name} BIOS v${site.os.version}   (C) ${site.handle.toUpperCase()}`,
  "CPU: HUMAN BRAIN @ 3 CUPS OF COFFEE / HR",
  "MEMORY TEST: 640K OK",
  "DETECTING DRIVES ................ [ OK ]",
  "LOADING KERNEL: next.js ......... [ OK ]",
  "MOUNTING /dev/appwrite .......... [ OK ]",
  "STARTING SHELL ..................",
];
const BOOT_KEY = "booted";
const BANNER = bigText(site.handle);

type Entry = { id: number; input: string; output: ReactNode };

const COMMANDS: Record<string, string> = {
  help: "list available commands",
  ...Object.fromEntries(nav.filter((n) => n.href !== "/").map((n) => [n.command, `open ${n.href}`])),
  ls: "list pages",
  "cd <page>": "open a page",
  whoami: "who is this?",
  theme: "theme green|amber|white",
  date: "print the date",
  echo: "print text",
  history: "show command history",
  clear: "clear the screen",
};

export function Shell() {
  const router = useRouter();
  const [bootStep, setBootStep] = useState(0);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const booted = bootStep >= BOOT_LINES.length;

  // Boot sequence: print one line at a time. Skipped on repeat visits
  // in the same session, or on any key press / click.
  useEffect(() => {
    if (booted) return;
    let alreadyBooted = false;
    try {
      alreadyBooted = sessionStorage.getItem(BOOT_KEY) === "1";
    } catch {}
    const skip = () => setBootStep(BOOT_LINES.length);
    const id = setTimeout(
      alreadyBooted ? skip : () => setBootStep((s) => s + 1),
      alreadyBooted ? 0 : bootStep === 0 ? 300 : 160,
    );
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [bootStep, booted]);

  useEffect(() => {
    if (!booted) return;
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {}
    inputRef.current?.focus({ preventScroll: true });
  }, [booted]);

  useEffect(() => {
    if (entries.length) bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [entries]);

  function go(href: string): ReactNode {
    setTimeout(() => router.push(href), 350);
    return <span className="text-muted-foreground">Loading {href} ...</span>;
  }

  function run(raw: string): ReactNode {
    const [cmd = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    const page = nav.find((n) => n.command === cmd.toLowerCase());
    if (page) return go(page.href);

    switch (cmd.toLowerCase()) {
      case "":
        return null;
      case "help":
        return (
          <div className="grid grid-cols-[auto_1fr] gap-x-4">
            {Object.entries(COMMANDS).map(([name, desc]) => (
              <div key={name} className="contents">
                <span className="glow-strong">{name}</span>
                <span className="text-muted-foreground">{desc}</span>
              </div>
            ))}
          </div>
        );
      case "ls":
        return (
          <div className="flex flex-wrap gap-x-6">
            {nav
              .filter((n) => n.href !== "/")
              .map((n) => (
                <span key={n.href}>{n.command}/</span>
              ))}
          </div>
        );
      case "cd": {
        const target = arg.replace(/^[~/.]+/, "").replace(/\/$/, "").toLowerCase();
        if (!target) return null;
        const dest = nav.find((n) => n.command === target);
        return dest ? go(dest.href) : `cd: ${arg}: No such file or directory`;
      }
      case "whoami":
        return `${site.name} (${site.handle}): ${site.role}. ${site.tagline}`;
      case "date":
        return new Date().toString();
      case "echo":
        return arg;
      case "history":
        return history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join("\n");
      case "theme":
        if (isPhosphor(arg)) {
          setPhosphor(arg);
          return `Phosphor set to ${arg}.`;
        }
        return `usage: theme ${PHOSPHORS.join("|")}`;
      case "sudo":
        return `${site.handle} is not in the sudoers file. This incident will be reported.`;
      case "exit":
        return "There is no escape. Try 'help'.";
      case "rm":
        return arg.includes("-rf") ? "Nice try." : "rm: permission denied";
      default:
        return `${cmd}: command not found. Type 'help' for a list of commands.`;
    }
  }

  function submit(command: string) {
    if (command.trim().toLowerCase() === "clear") {
      setEntries([]);
    } else {
      const output = run(command);
      setEntries((e) => [...e, { id: nextId.current++, input: command, output }]);
    }
    if (command.trim()) setHistory((h) => [...h, command]);
    setHistoryIndex(null);
    setInput("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      submit(input);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(i);
      setInput(history[i]);
    } else if (e.key === "ArrowDown" && historyIndex !== null) {
      e.preventDefault();
      const i = historyIndex + 1;
      setHistoryIndex(i >= history.length ? null : i);
      setInput(i >= history.length ? "" : history[i]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const names = Object.keys(COMMANDS).map((c) => c.split(" ")[0]);
      const match = names.find((n) => input && n.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  return (
    <div
      className="min-h-[60vh] cursor-text space-y-1"
      onClick={() => booted && inputRef.current?.focus({ preventScroll: true })}
    >
      {/* Boot log */}
      <div aria-live="polite" className="whitespace-pre-wrap text-muted-foreground">
        {BOOT_LINES.slice(0, bootStep).map((line) => (
          <p key={line}>{line}</p>
        ))}
        {!booted && <span className="cursor-block" />}
      </div>

      {booted && (
        <>
          <pre
            aria-label={site.handle}
            className="glow-strong mt-4 hidden leading-none sm:block"
          >
            {BANNER}
          </pre>
          <h1 className="glow-strong mt-4 text-2xl uppercase sm:sr-only">{site.handle}</h1>
          <p className="mt-4">
            Welcome to {site.os.name}. {site.name} {"//"} {site.role}.
          </p>
          <p className="text-muted-foreground">
            Type <span className="text-phosphor">help</span> to list commands, or press{" "}
            <span className="text-phosphor">1-6</span> to jump to a page.
          </p>

          {/* Quick commands for touch users */}
          <div className="flex flex-wrap gap-2 py-2">
            {["help", "about", "projects", "contact"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => submit(c)}
                className="border border-phosphor-faint px-2 hover:bg-phosphor hover:text-background hover:text-shadow-none"
              >
                &gt; {c}
              </button>
            ))}
          </div>

          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <Prompt>{entry.input}</Prompt>
              {entry.output !== null && entry.output !== "" && (
                <div className="whitespace-pre-wrap pl-2">{entry.output}</div>
              )}
            </div>
          ))}

          <label className="flex items-center gap-2">
            <Prompt />
            <span className="sr-only">Command</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="flex-1 bg-transparent caret-phosphor outline-none focus-visible:outline-none"
            />
          </label>
          <div ref={bottomRef} />
        </>
      )}
    </div>
  );
}
