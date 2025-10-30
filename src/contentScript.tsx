import type { MountHandle, MountTargets } from "./main";

const HOST_ID = "dom-injection-host-root";
const APP_CONTAINER_ID = "react-app-container";
const LEARN_SEARCH_CONTAINER_ID = "learn-search-button-container";
const LEARN_SEARCH_HOST_ID = "learn-search-host-root";

const mountState: { handle: MountHandle | null } = { handle: null };

// for sidepanel
function ensureHostElements(): {
  host: HTMLDivElement;
  shadowRoot: ShadowRoot;
  appContainer: HTMLDivElement;
} {
  let host = document.getElementById(HOST_ID) as HTMLDivElement | null;

  if (!host) {
    host = document.createElement("div");
    host.id = HOST_ID;
    document.body.appendChild(host);
  }
  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  let appContainer = shadowRoot.querySelector<HTMLDivElement>(`#${APP_CONTAINER_ID}`);
  if (!appContainer) {
    appContainer = document.createElement("div");
    appContainer.id = APP_CONTAINER_ID;
    shadowRoot.appendChild(appContainer);
  }
  return { host, shadowRoot, appContainer };
}
// for learn search button
function ensureLearnSearchContainer(): HTMLDivElement | null {
  const voiceSearchButton = document.getElementById("voice-search-button");
  if (!voiceSearchButton || !voiceSearchButton.parentElement) {
    return null;
  }
  let host = document.getElementById(LEARN_SEARCH_HOST_ID) as HTMLDivElement | null;
  if (!host) {
    host = document.createElement("div");
    host.id = LEARN_SEARCH_HOST_ID;
  }
  host.style.display = "flex";
  host.style.alignItems = "center";
  if (host.previousElementSibling !== voiceSearchButton) {
    voiceSearchButton.insertAdjacentElement("afterend", host);
  }

  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  let container = shadowRoot.querySelector<HTMLDivElement>(`#${LEARN_SEARCH_CONTAINER_ID}`);
  if (!container) {
    container = document.createElement("div");
    container.id = LEARN_SEARCH_CONTAINER_ID;
    shadowRoot.appendChild(container);
  }

  injectStyles(shadowRoot);

  return container;
}

function injectStyles(shadowRoot: ShadowRoot) {
  const existing = shadowRoot.querySelector(`link[data-extension-style="true"]`);
  if (existing) return;

  const cssUrl = chrome.runtime.getURL("assets/app.css");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = cssUrl;
  link.setAttribute("data-extension-style", "true");
  shadowRoot.appendChild(link);
}

async function mountReact(targets: MountTargets) {
  if (mountState.handle) {
    mountState.handle.update({ learnSearchContainer: targets.learnSearchContainer ?? null });
    return;
  }
  try {
    const module = await import(chrome.runtime.getURL("app.js"));
    const mount =
      typeof module?.mountApp === "function"
        ? module.mountApp
        : // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (globalThis as any).__DOM_INJECTION_MOUNT__;

    if (typeof mount === "function") {
      mountState.handle = mount(targets);
      updateLearnSearchMount();
      return;
    }
    console.error("Failed to resolve mountApp() from app.js");
  } catch (error) {
    console.error("Failed to mount React app:", error);
  }
}

function updateLearnSearchMount() {
  const container = ensureLearnSearchContainer();
  if (mountState.handle) {
    mountState.handle.update({ learnSearchContainer: container });
  }
}

function watchForVoiceSearchButton() {
  updateLearnSearchMount();
  const observer = new MutationObserver(() => {
    updateLearnSearchMount();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

function start() {
  const { shadowRoot, appContainer } = ensureHostElements();
  injectStyles(shadowRoot);
  mountReact({ appContainer, learnSearchContainer: ensureLearnSearchContainer() ?? null });
  watchForVoiceSearchButton();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
