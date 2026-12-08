/**
 * Site-wide config. Most placeholder content lives here so you can
 * personalise the portfolio from one file.
 *
 * TODO: replace every "TODO" value with your real details.
 */
export const site = {
  name: "Cassler",
  handle: "casslim01",
  role: "Software Developer",
  tagline: "Building things for the web, one keystroke at a time.",
  location: "TODO: City, Country",
  os: {
    name: "CASSLIM-OS",
    version: "1.0.0",
  },
} as const;

export type SiteLink = {
  label: string;
  href: string;
  /** Short text shown next to the label, e.g. your username. */
  handle: string;
};

/**
 * Links shown on the Contact page, in order. Add, remove or reorder freely.
 * TODO: fill in your real profiles and delete any you don't use.
 */
export const links: SiteLink[] = [
  { label: "GITHUB", href: "https://github.com/casslim01", handle: "@casslim01" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/TODO", handle: "in/TODO" },
  { label: "EMAIL", href: "mailto:TODO@example.com", handle: "TODO@example.com" },
  { label: "X / TWITTER", href: "https://x.com/TODO", handle: "@TODO" },
  // To link a resume, put resume.pdf in /public and uncomment:
  // { label: "RESUME", href: "/resume.pdf", handle: "resume.pdf" },
];

/** Main navigation. `key` is the keyboard shortcut shown in the menu. */
export const nav = [
  { key: "1", label: "HOME", href: "/", command: "home" },
  { key: "2", label: "ABOUT", href: "/about", command: "about" },
  { key: "3", label: "PROJECTS", href: "/projects", command: "projects" },
  { key: "4", label: "EXPERIENCE", href: "/experience", command: "experience" },
  { key: "5", label: "SKILLS", href: "/skills", command: "skills" },
  { key: "6", label: "CONTACT", href: "/contact", command: "contact" },
] as const;

export type NavItem = (typeof nav)[number];
