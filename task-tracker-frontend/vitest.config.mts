// vitest.config.mts
// ---------------------------------------------------------
// Vitest configuration for unit testing in a Vite + React project.
// Tells Vitest to use the React plugin, jsdom browser environment,
// and load jest-dom matchers before running tests.
// ---------------------------------------------------------

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/testSetup.js",
    globals: true,
  },
});
