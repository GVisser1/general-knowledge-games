import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 120,
    singleQuote: false,
    sortPackageJson: false,
    // Generated files: TanStack Router rewrites routeTree.gen.ts on every route change, and the JSON comes from scripts/.
    ignorePatterns: [
      "node_modules",
      "src/routeTree.gen.ts",
      "src/features/flag-quiz/countries.json",
      "src/features/flag-quiz/worldMap.json",
    ],
    trailingComma: "all",
    sortTailwindcss: {
      stylesheet: "./src/index.css",
      attributes: ["className"],
      functions: ["clsx"],
    },
    sortImports: {
      ignoreCase: true,
      order: "asc",
      newlinesBetween: false,
    },
  },
  lint: {
    ignorePatterns: ["src/routeTree.gen.ts"],
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": ["warn", { allowConstantExport: true }],
      "vite-plus/prefer-vite-plus-imports": "error",
      "typescript/no-deprecated": "error",
      "typescript/no-explicit-any": "error",
      "typescript/no-non-null-assertion": "error",
      "typescript/consistent-type-definitions": ["error", "type"],
      "typescript/consistent-type-imports": "error",
      "typescript/explicit-function-return-type": "error",
      "typescript/no-floating-promises": "error",
      "prefer-arrow-callback": "error",
      "func-style": ["error", "expression"],
      curly: ["error", "all"],
    },
    overrides: [
      {
        // Route files export a `Route` object next to their component, which this rule can't tell apart.
        files: ["src/routes/**"],
        rules: { "react/only-export-components": "off" },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  plugins: lazyPlugins(() => [
    // The router plugin has to come before React's.
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ]),
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
  build: {
    // Keep the flags as files, so the browser only downloads the ones it shows instead of all of them inlined in the JS.
    assetsInlineLimit: (filePath) => (filePath.includes("flag-icons") ? false : undefined),
  },
  server: {
    port: 5174,
  },
});
