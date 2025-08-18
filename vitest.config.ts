import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",  // 👈 this gives you `document`, `window`, etc.
    setupFiles: "./vitest.setup.ts", // optional, see step 2
  },
});
