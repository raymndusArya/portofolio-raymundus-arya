# Portfolio placeholder

A simple one-page portfolio built with Astro. It contains an introduction and tagline, projects, experience, education history, and channels for LinkedIn, GitHub, and GitLab.

The content is intentionally placeholder copy. All copy and links live in `src/data/profile.ts`.

## Run it

```sh
npm install
npm run dev
```

Open `http://localhost:4321`.

```sh
npm run build
npm run preview
```

## Make it yours

1. Open `src/data/profile.ts`.
2. Replace the name, role, tagline, location, focus, and status.
3. Replace the bracketed project, experience, and education entries. Each education entry accepts a `mapsUrl`; fill it with a Google Maps link to show an "Open in Google Maps" button under the school name, or leave it empty to hide the button.
4. Replace the placeholder project photos in `public/projects/` and update each project's `photos` array in `src/data/profile.ts` with real image paths, alt text, and dimensions. Selecting a project name opens its photo panel. A project with an empty `photos` array shows "Project photos coming soon" without a toggle.
5. Add real HTTPS URLs and handles for LinkedIn, GitHub, and GitLab. A channel row stays marked "Coming soon" while its `url` is empty, and turns into an external link once a valid `https://` URL is added.

Design notes and the reasons behind the visual choices are in `DESIGN.md`.

## Structure

```text
src/
  components/   Header, Intro, Projects, Experience, Education, Channels, Footer
  data/         profile.ts (single source of placeholder content)
  layouts/      Layout.astro (document head, fonts, theme bootstrap)
  pages/        index.astro
  styles/       global.css (tokens, base styles, shared utilities)
public/
  favicon.svg   Typographic R mark
  projects/     Placeholder project photos (replace with real screenshots)
```
