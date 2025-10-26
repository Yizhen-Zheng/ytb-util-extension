const HOST_ID = "dom-injection-host-root";
const APP_CONTAINER_ID = "react-app-container";

function ensureHost(): { host: HTMLDivElement; shadowRoot: ShadowRoot; container: HTMLDivElement } {
  let host = document.getElementById(HOST_ID) as HTMLDivElement | null;

  if (!host) {
    host = document.createElement("div");
    host.id = HOST_ID;
    document.body.appendChild(host);
  }

  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });

  let container = shadowRoot.querySelector<HTMLDivElement>(`#${APP_CONTAINER_ID}`);
  if (!container) {
    container = document.createElement("div");
    container.id = APP_CONTAINER_ID;
    shadowRoot.appendChild(container);
  }

  return { host, shadowRoot, container };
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

async function mountReact(container: HTMLDivElement) {
  try {
    const module = await import(chrome.runtime.getURL("app.js"));
    const mount =
      typeof module?.mountApp === "function"
        ? module.mountApp
        : // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (globalThis as any).__DOM_INJECTION_MOUNT__;

    if (typeof mount === "function") {
      if (!container.dataset.mounted) {
        mount(container);
        container.dataset.mounted = "true";
      }
      return;
    }

    console.error("Failed to resolve mountApp() from app.js");
  } catch (error) {
    console.error("Failed to mount React app:", error);
  }
}

const { shadowRoot, container } = ensureHost();
injectStyles(shadowRoot);
mountReact(container);
