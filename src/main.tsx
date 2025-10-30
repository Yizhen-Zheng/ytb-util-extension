// This script runs *inside* the Shadow DOM

import React from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "./App";
import LearnSearchBtn from "./components/buttons/LearnSearchBtn";
import "./index.css";

export type MountTargets = {
  sidepanelContainer: Element;
  learnSearchContainer?: Element | null;
};

export type MountHandle = {
  update(options: Pick<MountTargets, "learnSearchContainer">): void;
  unmount(): void;
};

function renderLearnSearchButton(
  container: Element | null | undefined,
  state: { root: Root | null; host: Element | null }
) {
  if (!container) {
    if (state.root) {
      state.root.unmount();
      state.root = null;
      state.host = null;
    }
    return;
  }

  let root = state.root;
  if (!root || state.host !== container) {
    if (root) {
      root.unmount();
    }
    root = createRoot(container);
    state.root = root;
    state.host = container;
  }

  root.render(<LearnSearchBtn />);
}

export function mountApp(targets: MountTargets): MountHandle {
  const sidepanelRoot = createRoot(targets.sidepanelContainer);
  sidepanelRoot.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  const learnSearchState: { root: Root | null; host: Element | null } = {
    root: null,
    host: null,
  };

  renderLearnSearchButton(targets.learnSearchContainer ?? null, learnSearchState);

  return {
    update({ learnSearchContainer }) {
      renderLearnSearchButton(learnSearchContainer ?? null, learnSearchState);
    },
    unmount() {
      sidepanelRoot.unmount();
      renderLearnSearchButton(null, learnSearchState);
    },
  };
}

// Expose the mount function on the global scope so the content script
// can access it after dynamically importing the bundle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(globalThis as any).__DOM_INJECTION_MOUNT__ = mountApp;
