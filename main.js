import { createRoot } from "yandom";
import App from "./src/App.js";
import {r} from "./router/index.js";

createRoot("#app").use(r).render(App);
