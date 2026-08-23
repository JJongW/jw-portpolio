import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";
// frames.css is centralized here (unlike every other component, which owns
// its own CSS import) because its .page-scroll/.frame/.gutter rules are
// shared across many components (Hero/About/Work/Journey/Articles all use
// .gutter without importing frames.css themselves) rather than belonging to
// any single one. .page-scroll's position:relative/z-index:1 in particular
// is load-bearing: without it the fixed footer paints over page content.
// Do not remove this import — it isn't leftover scaffolding.
import "./styles/frames.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
