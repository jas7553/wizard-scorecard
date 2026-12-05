import eslintReact from "@eslint-react/eslint-plugin";
import pluginJs from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["**/*.{js,jsx,ts,tsx}"],
  extends: [
    pluginJs.configs.recommended,
    tseslint.configs.recommended,
    eslintReact.configs["recommended-typescript"],
    reactHooks.configs.flat.recommended,
  ],
  languageOptions: { globals: globals.browser },
});
