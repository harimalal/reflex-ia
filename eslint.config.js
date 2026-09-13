// Lint minimal : le code (.astro, .ts, scripts/*.mjs), pas le contenu
// (src/content/blog/*.md n'est jamais visé — ce sont des règles de contenu,
// déjà couvertes par scripts/check-internal-links.mjs).
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default tseslint.config(
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'designs/', 'src/lib/search-index.json'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      globals: { process: 'readonly', console: 'readonly' },
    },
  },
  {
    // Référence triple-slash générée par Astro lui-même — convention du
    // framework, pas une erreur à corriger.
    files: ['src/env.d.ts'],
    rules: { '@typescript-eslint/triple-slash-reference': 'off' },
  },
);
