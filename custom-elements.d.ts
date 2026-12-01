import type { HTMLAttributes } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "louie-site-header": HTMLAttributes<HTMLElement>;
    }
  }
}

export {};
