import eslint from '@eslint/js';
import angular from 'angular-eslint';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { boundariesRule } from './eslint/boundaries.js';

const BROWSER_GLOBALS = ['window', 'document', 'navigator', 'localStorage', 'sessionStorage'];

export default tseslint.config(
  { ignores: ['dist/', '.angular/', 'coverage/', 'playwright-report/', 'test-results/'] },
  {
    files: ['**/*.js'],
    extends: [eslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['**/*.ts'],
    extends: [eslint.configs.recommended, tseslint.configs.strict, tseslint.configs.stylistic],
    plugins: { project: { rules: { boundaries: boundariesRule } } },
    rules: { 'project/boundaries': 'error', eqeqeq: 'error' },
  },
  {
    files: ['src/**/*.ts'],
    ignores: ['src/server/**', 'src/shared/**', 'src/content/**'],
    extends: [angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'app', style: 'kebab-case' },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'app', style: 'camelCase' },
      ],
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
    },
  },
  {
    // The app is also rendered on the server, so browser objects come from injection.
    files: ['src/app/**/*.ts'],
    ignores: ['**/*.spec.ts'],
    rules: { 'no-restricted-globals': ['error', ...BROWSER_GLOBALS, 'process'] },
  },
  {
    files: ['src/shared/**/*.ts', 'src/content/**/*.ts'],
    rules: { 'no-restricted-globals': ['error', ...BROWSER_GLOBALS, 'process', 'Buffer'] },
  },
  {
    files: ['src/**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
  },
);
