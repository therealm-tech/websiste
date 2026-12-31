import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Node ≥ 22 ships its own experimental `localStorage` global, inert unless the
// process was started with `--localstorage-file`. It wins over the one jsdom
// installs on the window, so `window.localStorage` is `undefined` here while
// `sessionStorage` works — the app's language persistence would silently take
// its "storage unavailable" branch in every test. jsdom's own implementation
// is unreachable from here, so the environment gets a plain in-memory one.
if (typeof window.localStorage === "undefined") {
  const entries = new Map<string, string>();

  const storage: Storage = {
    get length() {
      return entries.size;
    },
    key: (index) => [...entries.keys()][index] ?? null,
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => {
      entries.set(key, String(value));
    },
    removeItem: (key) => {
      entries.delete(key);
    },
    clear: () => {
      entries.clear();
    },
  };

  Object.defineProperty(window, "localStorage", {
    value: storage,
    configurable: true,
  });
}

// jsdom implements no media queries at all, and next-themes asks it for the
// system colour scheme on mount.
if (typeof window.matchMedia === "undefined") {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }),
  });
}

afterEach(cleanup);
