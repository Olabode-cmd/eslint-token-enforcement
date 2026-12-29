import js from "@eslint/js";
import { createRequire } from "node:module";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
const require = createRequire(import.meta.url);
const noRawColors = require("./eslint-rules/no-raw-colors.cjs");

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      "design-tokens": { rules: { "no-raw-colors": noRawColors } },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      // Custom rule: no raw hex colors — always use design tokens.
      "design-tokens/no-raw-colors": "error",
    },
  },
  {
    // Lint the custom rule itself with plain JS recommended rules.
    files: ["eslint-rules/**/*.{js,cjs}"],
    extends: [js.configs.recommended],
  },
);
