import type { MountHandle, MountTargets } from "./main";

const SIDEPANEL_HOST_ID = "dom-injection-host-root";
const SIDEPANEL_CONTAINER_ID = "react-app-container";
const LEARN_SEARCH_CONTAINER_ID = "learn-search-button-container";
const LEARN_SEARCH_HOST_ID = "learn-search-host-root";
const ADD_TIMESTAMP_CONTAINER_ID = "add-timestamp-button-container";
const ADD_TIMESTAMP_HOST_ID = "add-timestamp-host-root";

const mountState: { handle: MountHandle | null } = { handle: null };

// for sidepanel
function ensureSidepanelHost(): {
  host: HTMLDivElement;
  shadowRoot: ShadowRoot;
  container: HTMLDivElement;
} {
  let host = document.getElementById(SIDEPANEL_HOST_ID) as HTMLDivElement | null;
  if (!host) {
    host = document.createElement("div");
    host.id = SIDEPANEL_HOST_ID;
    document.body.appendChild(host);
  }
  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  let container = shadowRoot.querySelector<HTMLDivElement>(`#${SIDEPANEL_CONTAINER_ID}`);
  if (!container) {
    container = document.createElement("div");
    container.id = SIDEPANEL_CONTAINER_ID;
    shadowRoot.appendChild(container);
  }
  injectStyles(shadowRoot);
  return { host, shadowRoot, container };
}
// for learn search button
function ensureLearnSearchHost(): {
  host: HTMLDivElement | null;
  shadowRoot: ShadowRoot | null;
  container: HTMLDivElement | null;
} {
  const voiceSearchButton = document.getElementById("voice-search-button");
  if (!voiceSearchButton || !voiceSearchButton.parentElement) {
    return { host: null, shadowRoot: null, container: null };
  }
  let host = document.getElementById(LEARN_SEARCH_HOST_ID) as HTMLDivElement | null;
  if (!host) {
    host = document.createElement("div");
    host.id = LEARN_SEARCH_HOST_ID;
  }
  // host.className = "style-scope ytd-masthead"; // use the same style-scope as voice search button
  if (host.previousElementSibling !== voiceSearchButton) {
    voiceSearchButton.insertAdjacentElement("afterend", host);
  } // attach to search bar after voice search button

  // attach container in shadow dom
  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  let container = shadowRoot.querySelector<HTMLDivElement>(`#${LEARN_SEARCH_CONTAINER_ID}`);
  if (!container) {
    container = document.createElement("div");
    container.id = LEARN_SEARCH_CONTAINER_ID;
    shadowRoot.appendChild(container);
  }
  injectStyles(shadowRoot);
  return { host, shadowRoot, container };
}

function ensureAddTimestampHost(): {
  host: HTMLDivElement | null;
  shadowRoot: ShadowRoot | null;
  container: HTMLDivElement | null;
} {
  const rightControls = document.querySelector(".ytp-right-controls") as HTMLDivElement | null;
  if (!rightControls) {
    return { host: null, shadowRoot: null, container: null };
  }

  let host = document.getElementById(ADD_TIMESTAMP_HOST_ID) as HTMLDivElement | null;
  if (!host) {
    host = document.createElement("div");
    host.id = ADD_TIMESTAMP_HOST_ID;
  }
  host.className = "ytp-button";
  if (host.parentElement !== rightControls) {
    rightControls.insertBefore(host, rightControls.firstChild);
  }

  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  let container = shadowRoot.querySelector<HTMLDivElement>(`#${ADD_TIMESTAMP_CONTAINER_ID}`);
  if (!container) {
    container = document.createElement("div");
    container.id = ADD_TIMESTAMP_CONTAINER_ID;
    shadowRoot.appendChild(container);
  }
  injectStyles(shadowRoot);
  return { host, shadowRoot, container };
}

function injectStyles(shadowRoot: ShadowRoot) {
  // use the shared app.css for every shadow dom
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
    mountState.handle.update({
      learnSearchContainer: targets.learnSearchContainer ?? null,
      addTimestampContainer: targets.addTimestampContainer ?? null,
    });
    return;
  }
  try {
    const module = await import(chrome.runtime.getURL("app.js"));
    // console.log("Loaded app.js:", module);
    // console.log("mountApp:", module.mountApp);// seems module.mountApp always undefined
    // console.log("__DOM_INJECTION_MOUNT__::", (globalThis as any).__DOM_INJECTION_MOUNT__);
    const mount =
      typeof module?.mountApp === "function"
        ? module.mountApp
        : // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (globalThis as any).__DOM_INJECTION_MOUNT__;

    if (typeof mount === "function") {
      mountState.handle = mount(targets);
      updateLearnSearchMount();
      updateAddTimestampMount();
      return;
    }
    console.error("Failed to resolve mountApp() from app.js");
  } catch (error) {
    console.error("Failed to mount React app:", error);
  }
}

function updateLearnSearchMount() {
  // get existing or create a new container before mount/update
  const { container: learnSearchContainer } = ensureLearnSearchHost();
  // pass the container to the mount handle
  if (mountState.handle) {
    mountState.handle.update({ learnSearchContainer: learnSearchContainer });
  }
}

function updateAddTimestampMount() {
  // get existing or create a new container before mount/update
  const { container: addTimestampContainer } = ensureAddTimestampHost();
  // pass the container to the mount handle
  if (mountState.handle) {
    mountState.handle.update({ addTimestampContainer: addTimestampContainer });
  }
}
// FIX:  LearnSearchBtn not showing
function watchForDynamicTargets() {
  updateLearnSearchMount();
  updateAddTimestampMount();
  const learnSearchObserver = new MutationObserver(() => {
    updateLearnSearchMount();
  });
  const addTimestampObserver = new MutationObserver(() => {
    updateAddTimestampMount();
  });

  learnSearchObserver.observe(document.body, { childList: true, subtree: true });
  addTimestampObserver.observe(document.body, { childList: true, subtree: true });
}

function start() {
  const { shadowRoot, container: sidepanelContainer } = ensureSidepanelHost();
  injectStyles(shadowRoot);
  const { container: learnSearchContainer } = ensureLearnSearchHost();
  const { container: addTimestampContainer } = ensureAddTimestampHost();
  mountReact({
    sidepanelContainer,
    learnSearchContainer: learnSearchContainer,
    addTimestampContainer: addTimestampContainer,
  });
  watchForDynamicTargets();
}

// entrypoint
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
