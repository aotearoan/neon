import globals from 'globals';
import eslintPluginVue from 'eslint-plugin-vue';
import eslint from '@eslint/js';
import typescriptEslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

export default typescriptEslint.config(
  {
    ignores: [
      '.*',
      '**/*.spec.ts',
      '**/*.snap',
      '*.d.ts',
      '**/*.d.ts',
      'coverage',
      'coverage/**',
      'node_modules',
      'node_modules/**',
      '**/app/**',
      'dist',
      'dist/**',
      'public',
      'public/**',
      'test',
      'test/unit/*',
      'main.ts',
      'icons.ts',
      'version.ts',
      'vite.config.ts',
      'vite.config.app.ts',
      '*.js',
      '**/*.js',
      'eslint.config.mjs',
    ],
  },
  {
    extends: [
      eslint.configs.recommended,
      ...typescriptEslint.configs.recommended,
      ...eslintPluginVue.configs['flat/recommended'],
    ],
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        parser: typescriptEslint.parser,
        extraFileExtensions: ['.vue'],
        project: './tsconfig.json',
      },
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      semi: ['error', 'always'],
      'comma-dangle': ['error', 'always-multiline'],
      'prettier.singleAttributePerLine': ['off', false],
      'vue/multi-word-component-names': 'off',
      'vue/attributes-order': 'warn',
      'vue/no-unused-vars': 'off',
      'vue/no-v-for-template-key': 'off',
      'vue/no-v-html': 'off',
      'vue/require-default-prop': 'off',
      'space-before-function-paren': [
        'error',
        {
          anonymous: 'never',
          named: 'never',
          asyncArrow: 'always',
        },
      ],
      'no-unused-vars': 'off',
      'no-useless-assignment': 'off',
      'typescript/ban-ts-ignore': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
  eslintConfigPrettier,
);
