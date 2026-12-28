import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    ignorePatterns: ['src-tauri/**', 'server/database/migrations/**', '.nuxt/**', '.output/**', 'dist/**', 'postman/**'],
    plugins: ['typescript', 'unicorn', 'oxc', 'vue'],
  },
  fmt: {
    printWidth: 200,
    semi: false,
    singleQuote: true,
    trailingComma: 'es5',
    bracketSameLine: true,
    ignorePatterns: ['src-tauri/**', 'server/database/migrations/**', '.nuxt/**', '.output/**', 'dist/**', '.postman/**', 'postman/**', 'bun.lock', 'CHANGELOG.md', '*.db', '*.db-*'],
  },
})