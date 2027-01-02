import { createRouter } from "yandom/router";
import Docs from "../src/pages/docs/index.js";
import Landing from "../src/pages/Landing.js";

const BASE = location.hostname.endsWith("github.io") ? "/yandom" : "";

const r = createRouter({
  prefix: BASE,
  titleId: "title",
  routes: [
    { uri: "/", component: Landing, title: "yandom", cache: { name: "landing" } },
    { uri: "/docs", component: Docs, cache: { name: "docs" } },
  ],
});

export { r, BASE };
