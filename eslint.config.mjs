// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      'no-console': 'warn',
      '@typescript-eslint/unbound-method': 'off',
      'prettier/prettier': ['error'],
      'no-warning-comments': ['warn', { terms: ['todo'], location: 'anywhere' }],
    },
  },
  // {
  //   files: ['**/*.spec.ts', '**/*.e2e-spec.ts', '**/__tests__/**/*.ts'],
  //   rules: {
  //     'prettier/prettier': ['error'],
  //     '@typescript-eslint/no-explicit-any': 'off',
  //     '@typescript-eslint/no-floating-promises': 'warn',
  //     '@typescript-eslint/no-unsafe-argument': 'warn',
  //     '@typescript-eslint/unbound-method': 'off'
  //   },
  // },
  eslintPluginPrettierRecommended,
);