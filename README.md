# casslim01-portfolio

A retro CRT terminal-style developer portfolio, set in the Fixedsys typeface.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Appwrite

## Features

- **Interactive shell** on the home page with a boot sequence, command history (↑/↓), tab completion and commands like `help`, `ls`, `cd projects`, `whoami`, `theme amber`.
- **Phosphor themes:** green, amber and white, switchable from the status bar or the `theme` command, and remembered between visits.
- **CRT effects:** scanlines, vignette, a rolling refresh bar, flicker and glow. Motion is disabled for users who prefer reduced motion.
- **Keyboard navigation:** press `1`-`6` anywhere to jump between pages.
- **Appwrite backend:** projects are loaded from an Appwrite table, cached for an hour. Contact form messages are stored in Appwrite through a server action.
- Works without Appwrite: placeholder data is used until you connect it.

## Pages

| Route         | Content                                      |
| ------------- | -------------------------------------------- |
| `/`           | Boot sequence + interactive terminal         |
| `/about`      | Bio and a "sysinfo" panel                    |
| `/projects`   | Project cards (from Appwrite or placeholder) |
| `/experience` | Work and education timeline                  |
| `/skills`     | Skills shown as ASCII meters                 |
| `/contact`    | Contact form → Appwrite `messages` table     |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev
```

Open http://localhost:3000.

## Connecting Appwrite

1. Create a project at [cloud.appwrite.io](https://cloud.appwrite.io).
2. Copy the **API endpoint** and **Project ID** into `.env.local`.
3. Create an **API key** (Overview → Integrations → API keys) with these scopes:
   `databases.read`, `databases.write`, `tables.read`, `tables.write`,
   `columns.read`, `columns.write`, `rows.read`, `rows.write`.
   Put it in `APPWRITE_API_KEY`.
4. Run the bootstrap script:

   ```bash
   npm run appwrite:setup
   ```

   This creates the `portfolio` database, plus the `projects` and `messages` tables with their columns, and seeds the placeholder projects. It's safe to run again: anything that already exists is left alone.

All Appwrite calls run on the server with the API key. The tables have no public permissions, and the key is never sent to the browser.

### Schema

**projects:** `title`, `summary`, `tech[]`, `repoUrl`, `liveUrl`, `year`, `featured`, `order`
**messages:** `name`, `email`, `message`, `read`

## Customising

- `src/lib/site.ts`: name, role, tagline, links and navigation.
- `src/data/projects.json`: placeholder and seed projects.
- `src/app/*/page.tsx`: page copy (search for `TODO`).
- `src/app/globals.css`: theme colours and CRT effects. Each phosphor is defined by a hue and chroma pair.

## Scripts

| Command                  | Description                         |
| ------------------------ | ----------------------------------- |
| `npm run dev`            | Start the dev server                |
| `npm run build`          | Production build                    |
| `npm run start`          | Serve the production build          |
| `npm run lint`           | ESLint                              |
| `npm run typecheck`      | TypeScript check                    |
| `npm run appwrite:setup` | Create and seed the Appwrite tables |

## Credits

Font: [Fixedsys Excelsior](https://github.com/kika/fixedsys), a free remake of the classic Windows Fixedsys font.
