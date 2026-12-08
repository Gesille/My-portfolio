# Giselle Georges — Portfolio

Personal portfolio built with **Next.js 16, React 19, Tailwind CSS 4 and Framer Motion**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

Deploy: push to GitHub and import the repo on [Vercel](https://vercel.com) — no settings needed.

## Edit your content (no design code needed)

Everything lives in the `data/` folder:

| File | What it controls |
|---|---|
| `data/profile.ts` | Name, **years of experience**, email, phone, WhatsApp, socials, about text |
| `data/projects.ts` | Every project on the site (WordPress, apps, desktop, design) |
| `data/services.ts` | Services and the "how I work" steps |
| `data/resume.ts` | Experience, education and skills |

The numbers on the home page (projects, WordPress sites, live projects, technologies)
are **calculated automatically** from `data/projects.ts`, so they're always correct.

### Add a new WordPress site

Open `data/projects.ts`, copy one of the WordPress projects and change it:

```ts
{
  slug: "my-new-site",
  title: "My New Site",
  client: "Client name",
  category: "wordpress",
  status: "staging",          // "live" when it's on the real domain
  url: "https://example.com/", // a live screenshot is taken automatically
  summary: "One or two sentences for the card.",
  highlights: ["What you built", "Another feature"],
  tech: ["WordPress", "Elementor"],
  links: [{ label: "View preview", url: "https://example.com/", type: "preview" }],
  featured: true,
},
```

### Use your own screenshots instead of the automatic ones

Save a full-page screenshot in `public/wordpress/` (WebP or JPG), then add to the project:

```ts
images: [{ src: "/wordpress/my-site.webp", kind: "page" }],
```

`kind` can be `"page"` (tall full-page shot), `"site"` (normal screenshot),
`"phone"` (mobile screenshot) or `"image"` (logo / artwork).

## Project pages

Every project gets its own page automatically at `/work/<slug>` (for example
`/work/big-banana-antigua`). WordPress projects show the **whole live website**
inside the page, with Desktop / Tablet / Mobile views.

If a site shows up blank there (some hosts block being shown inside another
site), add `embed: false` to that project and its page will show the full-page
screenshot instead.

## Logo designs

Edit `data/logos.ts` and put the images in `public/logos/`. They appear in the
**Logo Design** tab on the Work page and on the home page.

## Structure

```
app/            pages: / , /work , /services , /resume , /contact
  fonts/        self-hosted fonts (Sora, Bodoni Moda, Unbounded)
components/     Nav, Hero, ProjectCard, ProjectModal, WorkGrid, ContactForm…
data/           all your content
public/         images (compressed WebP) and your CV
```

Colors are set once in `app/globals.css` under `@theme`.
