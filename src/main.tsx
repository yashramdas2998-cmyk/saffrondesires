import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { initGA } from "./lib/analytics";

// Initialize GA4 client tracker if VITE_GA_MEASUREMENT_ID is configured
initGA();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
