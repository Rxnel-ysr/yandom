import { html } from "yandom";
import { useState } from "yandom/hook";
import { Code } from "../components/code.js";

const BASE = location.hostname.endsWith("github.io") ? "/yandom" : "";

const snippet = `const App = () => {
  const [count, setCount] = useState(0);
  return html.div(
    html.h1(\`Count: \${count}\`),
    html.button({ onClick: () => setCount(c => c + 1) }, 'Increment')
  );
};`;

const features = [
  ["Plain JavaScript", "Every html.tag() call is an element. No JSX, no compiler."],
  ["Hooks", "useState, useEffect, useMemo and useRef, with batched re-renders."],
  ["Router included", "Route parameters, lazy loading, caching and navigation guards."],
];

export default function Landing() {
  const [count, setCount] = useState(0);
  document.title = "yandom";

  return html.div({ class: "home" },
    html.div({ class: "hero" },
      html.img({ src: `${BASE}/logo.svg`, alt: "", class: "mark" }),
      html.h1("yandom"),
      html.p({ class: "lead" }, "A small virtual DOM library with hooks. Write your UI in plain JavaScript."),
      html.div({ class: "actions" },
        html.routerLink({ to: `${BASE}/docs`, class: "primary" }, "Read the docs"),
        html.a({ href: "https://github.com/Rxnel-ysr/yandom", target: "_blank" }, "View on GitHub"),
      ),
      Code("npm install yandom"),
    ),
    html.div({ class: "demo" },
      Code(snippet),
      html.div({ class: "live" },
        html.h2(`Count: ${count}`),
        html.button({ onClick: () => setCount((c) => c + 1) }, "Increment"),
        html.p("Only the count text is patched. The button stays as it is."),
        html.ul({ class: "tree", "aria-label": "Virtual DOM tree" },
          html.li("div",
            html.ul(
              html.li({ class: count ? "patched" : "" }, `h1 "Count: ${count}"`),
              html.li('button "Increment"'),
            ),
          ),
        ),
      ),
    ),
    html.div({ class: "features" },
      ...features.map(([title, text]) => html.div(html.h3(title), html.p(text))),
    ),
    html.footer("Built with yandom. MIT © 2026 Ronel"),
  );
}
