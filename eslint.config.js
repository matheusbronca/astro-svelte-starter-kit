import { defineConfig } from "eslint/config";

import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";

import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginSvelte from "eslint-plugin-svelte";
import eslintPrettierConfig from "eslint-config-prettier/flat";

export default defineConfig([
  {
    // General settings for all files
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        tsconfigRootDir: new URL(".", import.meta.url).pathname, // Path to tsconfig.json
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
    },
    rules: {
      // Global rule (applies to all files)
      "astro/no-set-html-directive": "error",
    },
  },

  // Astro-specific settings
  eslintPluginAstro.configs.recommended,
  eslintPluginAstro.configs["jsx-a11y-recommended"],

  // Svelte-specific settings
  {
    ...eslintPluginSvelte.configs.recommended,
    files: ["*.svelte"],
  },
  // Prettier integration (to prevent conflicts)
  eslintPrettierConfig,

  // Overrides for Svelte files
  {
    files: ["*.svelte"],
    languageOptions: {
      parser: typescriptParser, // Use TypeScript parser for Svelte files
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "error", // Enforce unused variables check in Svelte
    },
  },
]);
