import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

if (window.gsap && window.Flip && window.ScrollTrigger) {
  window.gsap.registerPlugin(window.Flip, window.ScrollTrigger);
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
