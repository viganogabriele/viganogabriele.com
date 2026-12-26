import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { notes, type NoteItem } from "../src/data/notes.ts";
import { profile } from "../src/data/profile.ts";
import { projects } from "../src/data/projects.ts";
import { aboutSection, cvPageCopy, heroCopy } from "../src/data/sections.ts";
import { cvMetadata, homeMetadata, notFoundMetadata, noteJsonLd, noteMetadata, pageUrl, site, websitePersonJsonLd, type PageMetadata } from "../src/data/site.ts";

const managedTagPattern = /<title>[\s\S]*?<\/title>\s*|<link\s+rel="canonical"[^>]*>\s*|<meta\s+(?:name|property)="(?:description|robots|twitter:[^"]+|og:[^"]+|article:[^"]+)"[^>]*>\s*|<script\s+type="application\/ld\+json"\s+data-jsonld="[^"]+">[\s\S]*?<\/script>\s*/g;

// The hero portrait is HomePage-only; the raw shell preloads it (see index.html)
// so the home route gets it at high priority pre-hydration. Every other route
// shell is built from that same string, so without this it would also
// high-priority-fetch a photo it never paints, competing with that page's
// actual LCP resource. Stripped here, then re-added for the home shell alone.
const heroPreloadPattern = /<link\s+rel="preload"\s+as="image"[^>]*>\s*/;

const rootPattern = /<div id="root"><\/div>/;

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function meta(attribute: "name" | "property", name: string, content: string) {
  return `<meta ${attribute}="${name}" content="${escapeHtml(content)}">`;
}

function jsonLd(id: string, data: Record<string, unknown>) {
  return `<script type="application/ld+json" data-jsonld="${id}">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function headFor(metadata: PageMetadata, structuredData?: { id: string; data: Record<string, unknown> }) {
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    meta("name", "description", metadata.description),
    meta("name", "robots", metadata.robots),
  ];

  if (metadata.canonical) {
    const url = pageUrl(metadata.path);
    tags.push(`<link rel="canonical" href="${url}">`);
    tags.push(
      meta("property", "og:title", metadata.title),
      meta("property", "og:description", metadata.description),
      meta("property", "og:type", metadata.type),
      meta("property", "og:url", url),
      meta("property", "og:site_name", site.name),
      meta("property", "og:locale", site.locale),
    );

    if (metadata.image) {
      const imageUrl = pageUrl(metadata.image.path);
      tags.push(
        meta("property", "og:image", imageUrl),
        meta("property", "og:image:width", String(metadata.image.width)),
        meta("property", "og:image:height", String(metadata.image.height)),
        meta("property", "og:image:type", metadata.image.type),
        meta("property", "og:image:alt", metadata.image.alt),
        meta("name", "twitter:card", "summary_large_image"),
        meta("name", "twitter:title", metadata.title),
        meta("name", "twitter:description", metadata.description),
        meta("name", "twitter:image", imageUrl),
        meta("name", "twitter:image:alt", metadata.image.alt),
      );
    }
  }

  if (metadata.publishedTime) tags.push(meta("property", "article:published_time", metadata.publishedTime));
  if (metadata.modifiedTime) tags.push(meta("property", "article:modified_time", metadata.modifiedTime));
  if (structuredData) tags.push(jsonLd(structuredData.id, structuredData.data));
  return tags.join("\n    ");
}

/**
 * The note itself, in the shell, for anything that reads HTML without running it.
 *
 * The metadata above is what makes a link unfurl; it is not what makes a page
 * findable or answerable. The notes are the only long-form prose on the site and
 * every word of it lived inside the JS bundle: Googlebot renders and sees it,
 * Bingbot is inconsistent, and the crawlers behind AI answers largely do not
 * execute JS at all — they got four metadata-only shells.
 *
 * The prose is a real `<noscript>` fallback, adjacent to #root. It is readable
 * with scripting disabled and has no visual handoff cost for normal clients:
 * with scripting enabled the HTML parser keeps a body's noscript contents as
 * text, while createRoot owns and replaces its otherwise-empty #root.
 *
 * It is deliberately unstyled. Semantic structure and reading order make it
 * useful to a reader without introducing a second presentation that could
 * drift from NotePage.
 */
function noteBody(note: NoteItem) {
  const tags = note.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
  const paragraphs = note.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  return [
    `<noscript><main data-prerendered="note-${note.slug}"><article>`,
    `<h1>${escapeHtml(note.title)}</h1>`,
    `<p>${escapeHtml(note.date)} / ${escapeHtml(note.readingTime)}</p>`,
    `<ul aria-label="Topics">${tags}</ul>`,
    paragraphs,
    '</article><p><a href="/">Back to home</a></p></main></noscript>',
  ].join("");
}

// Share the visible home copy with readers and crawlers that do not execute JS,
// using the same noscript handoff as notes so the React layout stays unchanged.
function homeBody() {
  const work = projects.map((project) => [
    `<article><h3>${escapeHtml(project.title.replace(/\n/g, " "))}</h3>`,
    `<p>${escapeHtml(project.description)}</p>`,
    ...project.links.map((link) => `<p><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></p>`),
    "</article>",
  ].join("")).join("");
  const articles = notes.map((note) => `<li><a href="${pageUrl(`/notes/${note.slug}`)}">${escapeHtml(note.title)}</a><p>${escapeHtml(note.preview)}</p></li>`).join("");
  return [
    '<noscript><main data-prerendered="home">',
    `<h1>${escapeHtml(site.name)}</h1>`,
    `<p>${escapeHtml(heroCopy.summary)}</p>`,
    `<p>${escapeHtml(profile.education)}. ${escapeHtml(profile.currentRole)}.</p>`,
    `<h2>About</h2><p>${escapeHtml(aboutSection.body)}</p>`,
    `<p>${escapeHtml(aboutSection.curiosity.text)}</p>`,
    `<h2>Selected work</h2>${work}`,
    `<h2>Field notes</h2><ul>${articles}</ul>`,
    `<p><a href="/cv">Curriculum vitae</a> · <a href="mailto:${profile.email}">Contact</a></p>`,
    "</main></noscript>",
  ].join("");
}

function cvBody() {
  return [
    '<noscript><main data-prerendered="cv">',
    `<h1>${escapeHtml(cvPageCopy.title)}</h1><p>${escapeHtml(cvPageCopy.summary)}</p>`,
    `<p><a href="${escapeHtml(profile.cvPath)}">Open CV (PDF)</a></p>`,
    '<p><a href="/">Back to home</a></p></main></noscript>',
  ].join("");
}

function notFoundBody() {
  return [
    '<noscript><main data-prerendered="404"><h1>Page not found</h1>',
    `<p>${escapeHtml(notFoundMetadata.description)}</p>`,
    '<p><a href="/">Back to home</a></p></main></noscript>',
  ].join("");
}

function withBody(shell: string, body: string) {
  // Fail the build rather than silently shipping metadata-only note shells if
  // the emitted root element ever stops matching.
  if (!rootPattern.test(shell)) throw new Error("static-pages: root element not found in the built shell; update rootPattern.");
  return shell.replace(rootPattern, `<div id="root"></div>${body}`);
}

/**
 * `lastmod` for the two pages with no editorial date of their own.
 *
 * It was a hand-written constant, which is a date nobody remembers to change —
 * it read 2026-07-13 after a month of deploys, telling every crawl the home
 * page had not moved. The build clock overcorrects the other way: a rollback,
 * an environment change or a redeploy of identical code would each claim a
 * change that never happened, and a lastmod that is always today is one
 * crawlers learn to disregard. The commit the deploy was built from moves only
 * when the content does. Notes keep their own datePublished.
 */
function contentDate() {
  try {
    const committed = execFileSync("git", ["log", "-1", "--format=%cs"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(committed)) return committed;
  } catch {
    // No git history in the build environment; fall through to the clock.
  }
  return new Date().toISOString().slice(0, 10);
}

function sitemap() {
  const built = contentDate();
  const urls = [
    { path: "/", lastmod: built, changefreq: "weekly", priority: "1.0" },
    { path: "/cv", lastmod: built, changefreq: "monthly", priority: "0.8" },
    ...notes.map((note) => ({ path: `/notes/${note.slug}`, lastmod: note.datePublished, changefreq: "monthly", priority: "0.7" })),
  ];
  const entries = urls.map((entry) => [
    "  <url>",
    `    <loc>${pageUrl(entry.path)}</loc>`,
    `    <lastmod>${entry.lastmod}</lastmod>`,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    "  </url>",
  ].join("\n")).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function generateStaticPages(outDir: string, routeModules: Map<string, string>) {
  function withMetadata(shell: string, metadata: PageMetadata, structuredData?: { id: string; data: Record<string, unknown> }) {
    const head = headFor(metadata, structuredData);
    const asset = routeModules.get(metadata.path);
    const preload = asset ? `<link rel="modulepreload" crossorigin href="/${escapeHtml(asset)}">\n    ` : "";
    return shell.replace(managedTagPattern, "").replace("</head>", `    ${preload}${head}\n  </head>`);
  }

  const indexPath = resolve(outDir, "index.html");
  const index = await readFile(indexPath, "utf8");
  // Fail the build rather than silently shipping the preload everywhere if
  // the emitted tag ever stops matching (attribute order, a second image
  // preload, a Vite change to how it rewrites the asset URL).
  if (!heroPreloadPattern.test(index)) throw new Error("static-pages: hero image preload not found in the built shell; update heroPreloadPattern.");
  const otherShell = index.replace(heroPreloadPattern, "");
  const home = withBody(withMetadata(index, homeMetadata, { id: "website-person", data: websitePersonJsonLd }), homeBody());
  await writeFile(indexPath, home);
  await writeFile(resolve(outDir, "cv.html"), withBody(withMetadata(otherShell, cvMetadata), cvBody()));
  await writeFile(resolve(outDir, "404.html"), withBody(withMetadata(otherShell, notFoundMetadata), notFoundBody()));

  await Promise.all(notes.map(async (note) => {
    const directory = resolve(outDir, "notes");
    await mkdir(directory, { recursive: true });
    await writeFile(
      resolve(directory, `${note.slug}.html`),
      withBody(withMetadata(otherShell, noteMetadata(note), { id: `note-${note.slug}`, data: noteJsonLd(note) }), noteBody(note)),
    );
  }));
  await writeFile(resolve(outDir, "sitemap.xml"), sitemap());
}

/** Emits crawlable route shells while retaining the React SPA at runtime. */
export function staticPages(): Plugin {
  return {
    name: "static-pages",
    async writeBundle(options, bundle) {
      const routeModules = new Map<string, string>();
      const routesByPage = new Map([
        [resolve("src/pages/CvPage.tsx"), [cvMetadata.path]],
        [resolve("src/pages/NotePage.tsx"), notes.map((note) => `/notes/${note.slug}`)],
        [resolve("src/pages/NotFoundPage.tsx"), [notFoundMetadata.path]],
      ]);
      for (const output of Object.values(bundle)) {
        if (output.type !== "chunk" || !output.facadeModuleId) continue;
        const paths = routesByPage.get(resolve(output.facadeModuleId));
        for (const path of paths ?? []) routeModules.set(path, output.fileName);
      }
      await generateStaticPages(resolve(options.dir ?? "dist"), routeModules);
    },
    configurePreviewServer(server) {
      return () => {
        const routeStaticPage = (request: IncomingMessage, response: ServerResponse, next: (error?: unknown) => void) => {
          const pathname = new URL(request.url ?? "/", "http://preview.local").pathname;
          if (pathname === "/cv" || pathname === "/cv/") {
            request.url = "/cv.html";
          } else if (pathname.startsWith("/notes/") && !pathname.endsWith(".html")) {
            request.url = `${pathname}.html`;
          } else if (!pathname.includes(".") && pathname !== "/") {
            void readFile(resolve(process.cwd(), "dist", "404.html"))
              .then((page) => {
                response.statusCode = 404;
                response.setHeader("Content-Type", "text/html; charset=utf-8");
                response.end(page);
              })
              .catch(next);
            return;
          }
          next();
        };
        server.middlewares.stack.unshift({ route: "", handle: routeStaticPage });
      };
    },
  };
}
