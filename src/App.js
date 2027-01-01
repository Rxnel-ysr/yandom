import { html } from "yandom";
import { r } from "../router/index.js";

export default function App() {
  return html.div(r.routerView());
}
