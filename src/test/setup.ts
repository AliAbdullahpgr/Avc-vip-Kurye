import React from "react";
import "@testing-library/jest-dom";
import { vi } from "vitest";

type MockNextImageProps = React.ComponentPropsWithoutRef<"img"> & {
  fill?: boolean;
  priority?: boolean;
  src: unknown;
};

function resolveMockImageSrc(src: unknown) {
  if (typeof src === "string") {
    return src;
  }

  if (src && typeof src === "object" && "src" in src && typeof src.src === "string") {
    return src.src;
  }

  return "";
}

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST123";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

class IntersectionObserverMock {
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: IntersectionObserverMock,
});

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string | { pathname?: string } }) =>
    React.createElement("a", { href: typeof href === "string" ? href : href.pathname ?? "", ...props }, children),
}));

vi.mock("next/image", () => ({
  default: (props: MockNextImageProps) => {
    const { alt, fill: _fill, priority: _priority, src, ...rest } = props;

    return React.createElement("img", { alt, src: resolveMockImageSrc(src), ...rest });
  },
}));
