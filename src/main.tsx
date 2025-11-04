// This script runs *inside* the Shadow DOM

import React from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "./App";
import LearnSearchBtn from "./components/buttons/LearnSearchBtn";
import AddTimestampBtn from "./components/buttons/AddTimestampBtn";
import "./index.css";

export type MountTargets = {
  sidepanelContainer: HTMLElement;
  learnSearchContainer?: HTMLElement | null;
  addTimestampContainer?: HTMLElement | null;
};

export type MountHandle = {
  update(options: Pick<MountTargets, "learnSearchContainer" | "addTimestampContainer">): void;
  unmount(): void;
};

function renderLearnSearchButton(
  container: HTMLElement | null | undefined,
  state: { root: Root | null; host: HTMLElement | null }
) {
  console.log("LearnSearchButton container: ", container);
  console.log("LearnSearchButton state: ", state);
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
  container.style.width = "fit-content";
  container.style.height = "fit-content";
  root.render(<LearnSearchBtn />);
}

function renderAddTimestampButton(
  container: HTMLElement | null | undefined,
  state: { root: Root | null; host: HTMLElement | null }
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

  container.style.width = "fit-content";
  container.style.height = "fit-content";
  root.render(<AddTimestampBtn />);
}

export function mountApp(targets: MountTargets): MountHandle {
  const sidepanelRoot = createRoot(targets.sidepanelContainer);
  sidepanelRoot.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  const learnSearchState: { root: Root | null; host: HTMLElement | null } = {
    root: null,
    host: null,
  };
  const addTimestampState: { root: Root | null; host: HTMLElement | null } = {
    root: null,
    host: null,
  };

  let currentLearnSearchContainer = targets.learnSearchContainer ?? null;
  let currentAddTimestampContainer = targets.addTimestampContainer ?? null;

  renderLearnSearchButton(currentLearnSearchContainer, learnSearchState);
  renderAddTimestampButton(currentAddTimestampContainer, addTimestampState);

  return {
    update(options) {
      if ("learnSearchContainer" in options) {
        const nextLearnSearchContainer = options.learnSearchContainer ?? null;
        // Only re-render if the container has changed
        if (currentLearnSearchContainer !== nextLearnSearchContainer) {
          currentLearnSearchContainer = options.learnSearchContainer ?? null;
          renderLearnSearchButton(currentLearnSearchContainer, learnSearchState);
        }
      }
      if ("addTimestampContainer" in options) {
        currentAddTimestampContainer = options.addTimestampContainer ?? null;
        renderAddTimestampButton(currentAddTimestampContainer, addTimestampState);
      }
    },
    unmount() {
      sidepanelRoot.unmount();
      renderLearnSearchButton(null, learnSearchState);
      renderAddTimestampButton(null, addTimestampState);
    },
  };
}

// Expose the mount function on the global scope so the content script
// can access it after dynamically importing the bundle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(globalThis as any).__DOM_INJECTION_MOUNT__ = mountApp;
