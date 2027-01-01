import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // Temp repos in tests must not pick up the developer's own Git config (hooks, signing).
    env: { GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" },
    setupFiles: ["./src/test-setup.ts"],
    include: [
      "config/**/*.test.ts",
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
      "server/**/*.test.ts",
      "shared/**/*.test.ts",
      "scripts/**/*.test.ts",
      "tests/**/*.test.ts",
    ],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["config/**", "src/**", "server/**", "shared/**", "scripts/**"],
    },
  },
});
