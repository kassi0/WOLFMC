import { createRoot } from "react-dom/client";
import { html } from "./html.js";
import { App } from "./App.js";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(html`<${App} />`);
}
