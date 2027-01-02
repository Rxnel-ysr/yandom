import { html } from "yandom";
import { useState, useEffect } from "yandom/hook";
import { pages } from "./pages.js";

const groups = {
  top: "Getting started",
  dsl: "Guide",
  patterns: "Recipes",
  api: "Reference",
};
const BASE = location.hostname.endsWith("github.io") ? "/yandom" : "";
const current = () =>
  pages.find((p) => p.id === location.hash.slice(1)) ?? pages[0];
const link = (href, label, props = {}) => html.a({ href, ...props }, label);

const textOf = (node) => {
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (node?.tag === "#text") return node.text;
  return node?.children ? textOf(node.children) : "";
};

const index = new Map();
const contentOf = (page) => {
  if (!index.has(page)) {
    const rendered = textOf(page.view({ link }));
    index.set(page, [rendered, page.text].map((s) => s.replace(/\s+/g, " ").trim()));
  }
  return index.get(page);
};

const search = (query) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return pages.map((page) => ({ page }));

  const has = (s) => terms.every((t) => s.toLowerCase().includes(t));

  return pages
    .filter((p) => has(`${p.title} ${contentOf(p).join(" ")}`))
    .sort((a, b) => has(b.title) - has(a.title))
    .map((page) => {
      const [rendered, fallback] = contentOf(page);
      const source =
        [rendered, fallback].find((s) => s.toLowerCase().includes(terms[0])) ?? rendered;
      const at = Math.max(source.toLowerCase().indexOf(terms[0]), 0);
      const start = Math.max(at - 30, 0);
      const snippet =
        (start ? "…" : "") + source.slice(start, at + 50).trim() + "…";
      return { page, snippet };
    });
};

export default function Docs() {
  const [page, setPage] = useState(current());
  const [query, setQuery] = useState("", true);

  useEffect(() => {
    const onHash = () => {
      setPage(current());
      scrollTo(0, 0);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = `${page.title} | yandom`;
  }, [page]);

  const q = query?.trim() || "";
  const found = search(q);
  const i = pages.indexOf(page);
  const prev = pages[i - 1];
  const next = pages[i + 1];

  return html.div({ class: "layout" },
    html.nav({ "aria-label": "Documentation" },
      html.routerLink({ to: `${BASE}/`, class: "logo" },
        html.img({ src: `${BASE}/logo.svg`, alt: "Yandom's logo" }),
        "yandom",
      ),
      html.input({
        id: "search",
        type: "search",
        placeholder: "Search docs",
        "aria-label": "Search docs",
        value: query ?? "",
        onInput: setQuery,
      }),
      html.div({ class: "links" },
        ...found.flatMap(({ page: p, snippet }) => [
          !q && groups[p.id] && html.p({}, groups[p.id]),
          link(
            `#${p.id}`,
            snippet
              ? [p.title, html.small({ style: "display:block;opacity:.7" }, snippet)]
              : p.title,
            p === page ? { "aria-current": "page" } : {},
          ),
        ]),
        !found.length && html.p("No results"),
      ),
      html.p("Links"),
      link("https://github.com/Rxnel-ysr/yandom", "star on GitHub", { target: "_blank" }),
      link("https://www.npmjs.com/package/yandom", "npm", { target: "_blank" }),
      link("https://rxnel-ysr.github.io", "Portfolio", { target: "_blank" }),
    ),
    html.main(
      page.view({ link }),
      html.div({ class: "pager" },
        prev ? link(`#${prev.id}`, `Previous: ${prev.title}`) : html.span(),
        next ? link(`#${next.id}`, `Next: ${next.title}`) : html.span(),
      ),
      html.footer("Built with yandom. MIT © 2026 Ronel"),
    ),
  );
}