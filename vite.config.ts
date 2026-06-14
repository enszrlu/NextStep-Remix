import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

declare module "@remix-run/node" {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig({
  plugins: [
    remix({
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_singleFetch: true,
        v3_lazyRouteDiscovery: true,
      },
    }),
    tsconfigPaths(),
  ],
  ssr: {
    // nextstepjs + motion are ESM-only; bundle them (and motion's transitive
    // framer-motion) for SSR so a single React copy is used (see nextstepjs docs).
    noExternal: ['nextstepjs', 'motion', 'framer-motion'],
  },
  resolve: {
    // In the pnpm workspace, React 19 (from the website) can otherwise be hoisted
    // into motion/framer-motion while this app renders with React 18. Deduping
    // forces a single React 18 copy across the SSR + client bundles.
    dedupe: ['react', 'react-dom'],
  },
});
