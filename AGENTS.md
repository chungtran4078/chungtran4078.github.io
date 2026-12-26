# AGENTS.md

## Project overview

Gatsby v5 blog deployed to GitHub Pages at `chungtran4078.github.io/`. Vietnamese-language content with Vietnamese slugs.

## Commands

```bash
yarn develop     # Start dev server
yarn build       # Production build
yarn clean       # Clear Gatsby cache (try this first if build misbehaves)
yarn format      # Run Prettier (only covers src/**/*.js, not .tsx)
```

No test, lint, or typecheck scripts defined.

## Architecture

- **Path prefix**: none in practice — the site is served from `/`, both locally and in production. `gatsby-config.js` sets `pathPrefix: '/blog'`, but it only applies with `gatsby build --prefix-paths`, which `yarn build` does not use.
- **Content**: Blog posts live in `src/blog/<slug>/index.md`. Each post is a Markdown file with YAML frontmatter.
- **Blog post frontmatter**:
  ```
  title: string
  date: YYYY-MM-DD
  category: string (single)
  tags: string[]
  series: string (optional)
  ```
- **Pages**: `src/pages/` (index, 404). **Templates**: `src/templates/` (blog-post, category, tag). **Components**: `src/components/`.
- Draft posts are controlled via `gatsby-plugin-draft` and filtered with `draft: { eq: false }` in GraphQL queries.
- CSS is plain `layout.css` loaded in `gatsby-browser.js`. No CSS modules or styled-components used in practice.
- TypeScript strict mode is enabled (`tsconfig.json`), but components use a mix of function components and class components.

## Deployment

- **Source branch**: `develop` — all work happens here.
- **Deploy branch**: `master` — contains the built `public/` directory (GitHub Pages).
- GitHub Actions (`.github/workflows/deploy.yml`, Node 26) auto-deploys on push to `develop`.
- Manual deploy: `yarn build` then push `public/` to `master` if CI fails.

## Conventions

- No semicolons, single quotes, trailing commas (`es5`) — enforced by Prettier.
- Blog post content is in Vietnamese. Slugs are Vietnamese kebab-case.
- React 19 — no JSX transform needed (`"jsx": "preserve"` in tsconfig).
- Page metadata goes in each page's `export const Head`, using the `Seo` component.
