/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const src = fileURLToPath(new URL('./src', import.meta.url));

export default defineConfig(({ mode }) => ({
    plugins: [vue()],
    resolve: {
        alias: { '@': src }
    },
    // `npm run build` builds the library, `npm run build:demo` builds the demo app.
    build: mode === 'lib'
        ? {
            outDir: 'dist',
            copyPublicDir: false,
            emptyOutDir: true,
            sourcemap: true,
            lib: {
                entry: fileURLToPath(new URL('./src/plugins/SirvMediaViewer/index.ts', import.meta.url)),
                name: 'SirvjsVue',
                formats: ['es', 'umd'],
                fileName: (format) => (format === 'es' ? 'index.js' : 'index.umd.cjs')
            },
            rolldownOptions: {
                external: ['vue'],
                output: {
                    exports: 'named',
                    globals: { vue: 'Vue' }
                }
            }
        }
        : {
            outDir: 'demo-dist'
        },
    test: {
        environment: 'jsdom',
        globals: true,
        include: ['tests/**/*.spec.ts'],
        restoreMocks: true
    }
}));
