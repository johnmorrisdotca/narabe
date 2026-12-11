import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,js}"],
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      // The simulator and its support code are test oracles.
      exclude: ["src/**/*.test.ts", "src/simulation/**", "src/test-support.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 97, branches: 92, functions: 93, statements: 95 },
    },
    // The simulator plays every game out many times over; a slow runner needs longer than five seconds for it.
    testTimeout: 180_000,
  },
});
