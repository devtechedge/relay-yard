import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [],
  test: { environment: "jsdom", setupFiles: ["./src/test/setup.ts"], include: ["src/**/*.test.ts", "src/**/*.test.tsx"] },
  resolve: { alias: { "@": "/src" } },
});
