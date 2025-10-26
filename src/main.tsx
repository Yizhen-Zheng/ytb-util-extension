// This script runs *inside* the Shadow DOM

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

export type MountResult = {
  root: ReactDOM.Root;
};

export function mountApp(target: Element): MountResult {
  const root = ReactDOM.createRoot(target);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  return { root };
}

// Expose the mount function on the global scope so the content script
// can access it after dynamically importing the bundle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(globalThis as any).__DOM_INJECTION_MOUNT__ = mountApp;
