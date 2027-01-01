import { createRouter } from "yandom/router";
import Docs from "../src/pages/docs/index.js";
import Landing from "../src/pages/Landing.js";

const BASE = location.hostname.endsWith("github.io") ? "/yandom" : "";

const r = createRouter({
  prefix: BASE,
  routes: [
    { uri: "/docs", component: Docs, cache: { name: "docs" } },
    { uri: "/", component: Landing, cache: { name: "landing" } },
  ],
});

export { r};
