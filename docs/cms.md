## CMS Integration Notes

The site ships with file-based content so it works everywhere. To plug in a headless CMS follow these steps:

### 1. Model the schema

Mirror the data structures defined in `src/data/*.ts`:

| CMS Collection                      | Fields                                                                                      | Notes                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `services`                          | id, title, description, icon, deliverables[]                                                | Required across home + services pages.          |
| `caseStudies`                       | id, slug, title, summary, heroImage, industry, timeline, stack[], results[], role, featured | Used on /work + dynamic `/case-studies/[slug]`. |
| `blogPosts`                         | id, slug, title, summary, coverImage, tags[], publishedAt, readingTime                      | `/blog` + `/blog/:slug`.                        |
| `teamMembers`, `testimonials`, etc. | Mirror fields from `src/data`.                                                              |

### 2. Data fetching layer

Create a loader (REST/GraphQL) inside `src/data/client.ts`:

```ts
export async function fetchServices(): Promise<Service[]> {
  const res = await fetch(`${import.meta.env.VITE_CMS_URL}/services`)
  return res.json()
}
```

Then update the consuming components to call the loader (or use `react-query`/SWR if you want caching). For SSR/static hosting, prefetch content during build and write to JSON files (similar to the current approach) so the UI remains static-friendly.

### 3. Authentication & previews

- Store tokens in `.env` (never commit secrets).
- Add a `/api/preview` endpoint (Netlify/Vercel function) if you need draft previews.

### 4. Netlify CMS option

If you prefer git-based editing:

1. Install `netlify-cms-app`.
2. Add `/admin/config.yml` describing collections using the same fields above.
3. Deploy to Netlify and enable Identity + Git Gateway.

### 5. Migration tips

- Keep `content/site-content.md` as a fallback. If the CMS request fails, load the file-based content so the site never breaks.
- When adding new fields, update both the CMS models and `src/types/content.ts` for typed safety.

With these steps you can swap the file-based content for Contentful, Sanity, Netlify CMS, or any other headless system without rewriting components.
