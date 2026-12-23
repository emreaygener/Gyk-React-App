import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const base = "/Gyk-React-App/";

export default defineConfig({
  base,
  plugins: [react()],
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    // Vitest otherwise serves modules from the root, unlike GitHub Pages.
    env: { BASE_URL: base },
    setupFiles: ["./src/setupTests.js"],
  },
});
