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
  // Leave email empty to hide it; the contact form works without it.
  email: "",
  os: {
    name: "CASSLIM-OS",
    version: "1.0.0",
  },
  links: [
    { label: "github", href: "https://github.com/casslim01" },
    { label: "linkedin", href: "https://www.linkedin.com/in/TODO" },
  ],
} as const;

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
