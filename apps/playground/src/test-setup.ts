import "@testing-library/jest-dom/vitest";
import { configure } from "@testing-library/react";

// Lazily loaded pages are transformed on first use, which can pass the 1s default on a busy machine.
configure({ asyncUtilTimeout: 10_000 });

// jsdom lacks layout and pointer APIs that popup/positioning libraries use.
// These no-op polyfills let components mount; real behavior is verified in a browser.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

const proto = Element.prototype as unknown as Record<string, unknown>;
proto.hasPointerCapture ??= () => false;
proto.setPointerCapture ??= () => {};
proto.releasePointerCapture ??= () => {};
proto.scrollIntoView ??= () => {};
