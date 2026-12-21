import { readFileSync, readdirSync } from "node:fs";

const escapeHtml = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function head({ title, url, names, properties, schema }) {
  const tags = (attribute, values) => Object.entries(values).map(([key, value]) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`).join("\n");
  return `<title>${escapeHtml(title)}</title>
<link rel="canonical" href="${escapeHtml(url)}">
${tags("name", names)}
${tags("property", properties)}
<script type="application/ld+json">${schema}</script>`;
}

export function metadataPlugin(parents, metadata) {
  const pages = { ...parents };
  for (const folder of ["articles", "system-designs"]) {
    const directory = "src/content/" + folder;
    for (const file of readdirSync(directory).filter(name => name.endsWith(".mdx"))) {
      const source = readFileSync(directory + "/" + file, "utf8").split(/^---\s*$/m)[1];
      // These scalar frontmatter fields use double-quoted strings across both collections.
      const field = key => {
        const match = source.match(new RegExp("^" + key + ": (.+)$", "m"));
        if (!match) throw new Error(`Missing ${key} in ${file}`);
        return JSON.parse(match[1]);
      };
      const article = folder === "articles";
      const path = (article ? "/articles/" : "/system-design/") + field("slug");
      if (pages[path]) throw new Error("Duplicate URL " + path);
      pages[path] = {
        title: field("title") + " | Angelo Arcillas", description: field("description"),
        date: article ? field("date") : undefined,
      };
    }
  }
  const home = metadata("/", pages["/"]);
  return {
    name: "portfolio-metadata",
    enforce: "post",
    config: () => ({ define: { __PAGES__: JSON.stringify(pages) } }),
    transformIndexHtml(html) {
      return html.replace("<!-- metadata -->", () => head(home));
    },
    generateBundle(_, bundle) {
      const shell = bundle["index.html"]?.source;
      if (!shell?.includes(head(home))) throw new Error("Missing portfolio HTML template");
      const emit = (fileName, source) => this.emitFile({ type: "asset", fileName, source });
      for (const [path, page] of Object.entries(pages)) {
        if (path !== "/") emit(path.slice(1) + ".html", shell.replace(head(home), () => head(metadata(path, page))));
      }
      emit("404.html", shell.replace(head(home), () => head(metadata("/404"))));
      const urls = Object.keys(pages).map(path => `<url><loc>${home.url.slice(0,-1)}${path}</loc></url>`);
      emit("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`);
      emit("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${home.url}sitemap.xml\n`);
    },
  };
}
