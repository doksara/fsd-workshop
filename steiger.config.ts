import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    files: ["./src/**/*.{ts,tsx}"],
    rules: {
      "fsd/no-cross-imports": "error",
      "fsd/no-higher-level-imports": "error",
    },
  },
]);
