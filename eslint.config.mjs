import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
    { ignores: ['**/*.{js,cjs,mjs}'] },
    {
        files: ['test/**/*.ts', 'utils/**/*.ts', 'wdio.conf.ts'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
            globals: {
                ...globals.node,
                ...globals.mocha,
                $: 'readonly',
                $$: 'readonly',
                browser: 'readonly',
                driver: 'readonly',
                expect: 'readonly',
                multiRemoteBrowser: 'readonly',
            },
        },
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-floating-promises': 'error',
        },
    },
];
