import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';

export default defineConfigWithVueTs(
    { ignores: ['dist/**', 'demo-dist/**', 'node_modules/**', 'public/**'] },
    js.configs.recommended,
    pluginVue.configs['flat/recommended'],
    vueTsConfigs.recommended,
    {
        languageOptions: {
            globals: { ...globals.browser }
        },
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
            'vue/html-indent': ['warn', 4],
            'vue/max-attributes-per-line': 'off',
            'vue/singleline-html-element-content-newline': 'off',
            'vue/multi-word-component-names': ['error', { ignores: ['App', 'Main'] }]
        }
    },
    {
        // Demo pages: code samples in <pre> must keep their own layout.
        files: ['src/App.vue', 'src/views/**/*.vue'],
        rules: {
            'vue/html-indent': 'off',
            'vue/multiline-html-element-content-newline': 'off',
            'vue/singleline-html-element-content-newline': 'off'
        }
    },
    {
        files: ['tests/**/*.ts'],
        languageOptions: {
            globals: { ...globals.vitest }
        },
        rules: {
            'vue/one-component-per-file': 'off'
        }
    },
    {
        files: ['*.config.{js,ts}'],
        languageOptions: {
            globals: { ...globals.node }
        }
    }
);
