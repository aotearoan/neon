import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vitest/config';
import { resolve } from 'path';
import vue from '@vitejs/plugin-vue';
import svgLoader from 'vite-svg-loader';

export default defineConfig({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  plugins: [vue() as any, svgLoader({ defaultImport: 'raw' }) as any],
  base: '/neon/',
  server: {
    host: '0.0.0.0',
    port: 8081,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      src: fileURLToPath(new URL('./src', import.meta.url)),
      vue$: 'vue/dist/vue.esm-bundler.js',
    },
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    environmentOptions: {
      happyDOM: {
        url: 'http://localhost/',
      },
    },
    setupFiles: ['./test/unit/setup.ts'],
    globalSetup: './test/unit/globalSetup.js',
    include: ['src/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reportsDirectory: 'coverage',
      include: ['src/components/**/*.vue', 'src/utils/*.ts', 'src/utils/**/*.ts'],
      exclude: ['node_modules/**', 'test/**', 'dist/**'],
      thresholds: {
        statements: 99,
        branches: 95,
        functions: 82,
        lines: 99,
      },
    },
  },
  build: {
    minify: true,
    reportCompressedSize: true,
    emptyOutDir: true,
    outDir: './dist',
    sourcemap: true,
    lib: {
      name: '@aotearoan/neon',
      entry: resolve(__dirname, './src/neon.ts'),
      fileName: 'neon',
    },
    rollupOptions: {
      input: {
        neon: './src/neon.ts',
      },
      external: ['vue', 'vue-router'],
      output: [
        {
          preserveModules: true,
          entryFileNames: () => {
            return '[name].[format].js';
          },
          globals: {
            vue: 'Vue',
            'vue-router': 'VueRouter',
          },
          format: 'cjs',
        },
        {
          preserveModules: true,
          entryFileNames: () => {
            return '[name].[format].js';
          },
          globals: {
            vue: 'Vue',
            'vue-router': 'VueRouter',
          },
          format: 'es',
        },
      ],
    },
  },
});
