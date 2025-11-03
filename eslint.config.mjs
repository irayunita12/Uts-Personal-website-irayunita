import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// FlatCompat untuk kompatibilitas config lama
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Extends Next.js + TypeScript recommended
  ...compat.extends(
    "next/core-web-vitals",  // linting Next.js terbaik
    "next/typescript"        // support TypeScript
  ),

  // Ignore folder build dan node_modules
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts"
    ]
  },

  // Rules khusus proyek
  {
    rules: {
      // Contoh custom rules
      "react/react-in-jsx-scope": "off", // Next.js tidak perlu import React
      "react/prop-types": "off",         // pakai TypeScript, prop-types tidak perlu
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "tailwindcss/classnames-order": "warn"
    }
  }
];

export default eslintConfig;
