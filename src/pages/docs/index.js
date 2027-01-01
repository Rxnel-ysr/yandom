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

export default function Docs() {
  const [page, setPage] = useState(current());
  const [query, setQuery] = useState("");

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

  const q = query?.trim()?.toLowerCase() || "";
  const found = pages.filter((p) => p.text.includes(q));
  const i = pages.indexOf(page);
  const prev = pages[i - 1];
  const next = pages[i + 1];

  return html.div(
    { class: "layout" },
    html.nav(
      { "aria-label": "Documentation" },
      html.routerLink(
        { to: `${BASE}/`, class: "logo" },
        html.img({ src: `${BASE}/logo.svg`, alt: "Yandom's logo" }),
        "yandom",
      ),
      html.input({
        id: "search",
        type: "search",
        placeholder: "Search docs",
        "aria-label": "Search docs",
        value: query,
        onInput: (e) => setQuery(e?.target?.value || ""),
      }),
      html.div(
        { class: "links" },
        ...found.flatMap((p) => [
          !q && groups[p.id] && html.p({}, groups[p.id]),
          link(
            `#${p.id}`,
            p.title,
            p === page ? { "aria-current": "page" } : {},
          ),
        ]),
        !found.length && html.p({}, "No results"),
      ),
      html.p({}, "Links"),
      link("https://github.com/Rxnel-ysr/yandom", "star on GitHub", { target: "_blank"}),
      link("https://www.npmjs.com/package/yandom", "npm", { target: "_blank" }),
      link("https://rxnel-ysr.github.io", "Portfolio", { target: "_blank" }),
    ),
    html.main(
      page.view(),
      html.div(
        { class: "pager" },
        prev ? link(`#${prev.id}`, `Previous: ${prev.title}`) : html.span({}),
        next ? link(`#${next.id}`, `Next: ${next.title}`) : html.span({}),
      ),
      html.footer({}, "Built with yandom. MIT © 2026 Ronel"),
    ),
  );
}
