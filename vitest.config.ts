import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['test/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      await defineVitestProject({
        plugins: [
          {
            name: 'mock-pwa-virtual',
            enforce: 'pre',
            resolveId(id) {
              if (id.includes('virtual:pwa-register')) return '\0virtual:pwa-register'
            },
            load(id) {
              if (id === '\0virtual:pwa-register') return 'export function useRegisterSW() { return {} }'
            },
          },
        ],
        test: {
          name: 'nuxt',
          include: ['test/nuxt/**/*.test.ts'],
          environment: 'nuxt',
          environmentOptions: {
            nuxt: {
              domEnvironment: 'happy-dom',
            },
          },
        },
      }),
    ],
  },
})