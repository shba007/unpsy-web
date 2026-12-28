import { version } from './package.json'

const host = process.env.TAURI_DEV_HOST || 'localhost'
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000

const nativeConfig =
  process.env.PLATFORM_ENV === 'native'
    ? {
        ssr: false,
        devServer: { host },
        ignore: ['**/src-tauri/**', '**/node_modules/**', '**/dist/**', '**/.git/**', '**/.nuxt/**', '**/.output/**'],
        vite: {
          clearScreen: false,
          envPrefix: ['VITE_', 'TAURI_'],
          server: {
            strictPort: true,
            port,
            host: host || false,
            hmr: host
              ? {
                  protocol: 'ws',
                  host,
                  port,
                }
              : undefined,
          },
        },
        nitro: {
          prerender: {
            routes: [],
          },
        },
      }
    : {}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils/module',
    '@nuxtjs/mcp-toolkit',
    '@nuxtjs/seo',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@regle/nuxt',
    '@vite-pwa/nuxt',
    '@vueuse/nuxt',
    'nuxt-auth-utils',
    'nuxt-email-renderer',
  ],
  nitro: {
    compressPublicAssets: { gzip: true, brotli: false },
    storage: {
      fs: {
        driver: 'fs',
        base: './static',
      },
    },
  },
  routeRules: {
    '/': { ssr: true },
    '/_ipx/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/api/**': { cors: true },
  },
  runtimeConfig: {
    meta: {
      version: '',
      buildTime: '',
    },
    public: {
      version,
      siteUrl: '',
      scripts: {
        googleAnalytics: {
          id: '',
        },
      },
    },
    private: {
      notionDbId: '',
    },
    mail: {
      host: '',
      port: '587',
      user: '',
      password: '',
      from: '',
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
  icon: {
    componentName: 'NuxtIcon',
    provider: 'none',
    mode: 'svg',
    customCollections: [
      {
        prefix: 'local',
        dir: './app/assets/icons',
      },
    ],
    clientBundle: {
      scan: true,
    },
  },
  fonts: {
    families: [
      { name: 'Exo 2', weights: [300, 400, 500] },
      { name: 'Poppins', weights: [400, 500] },
    ],
  },
  image: {},
  scripts: {
    registry: {
      googleAnalytics: {
        trigger: 'onNuxtReady',
      },
    },
  },
  aiReady: {
    database: false,
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
  mcp: {
    name: 'Unpsy MCP Server',
    version: '1.0.0',
  },
  site: {
    name: 'Unpsy',
    url: process.env.NUXT_PUBLIC_SITE_URL,
  },
  sitemap: {
    autoLastmod: true,
    sources: ['/api/__sitemap__/urls'],
    exclude: ['/dashboard', '/profile', '/reports', '/reports/**', '/assess/**', '/auth/**'],
  },
  pwa: {
    strategies: 'buildSW',
    injectRegister: 'auto',
    registerType: 'autoUpdate',
    includeManifestIcons: false,
    manifest: {
      name: 'Unpsy',
      short_name: 'Unpsy',
      description: 'A psychoanalytical web tool for diverse assessments and automatic analysis. A built-in scanner is coming soon',
      theme_color: '#101212',
      background_color: '#101212',
      display: 'standalone',
      icons: [
        {
          src: '/pwa/icon-48.png',
          sizes: '48x48',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-72.png',
          sizes: '72x72',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-96.png',
          sizes: '96x96',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-128.png',
          sizes: '128x128',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-384.png',
          sizes: '384x384',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/pwa/icon-maskable-48.png',
          sizes: '48x48',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-72.png',
          sizes: '72x72',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-96.png',
          sizes: '96x96',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-128.png',
          sizes: '128x128',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-384.png',
          sizes: '384x384',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/pwa/icon-maskable-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
      screenshots: [
        { src: '/pwa/screenshot-desktop-1.webp', sizes: '1024x576', type: 'image/webp', form_factor: 'wide', label: 'Dashboard' },
        { src: '/pwa/screenshot-mobile-1.webp', sizes: '576x1024', type: 'image/webp', form_factor: 'narrow', label: 'Dashboard' },
      ],
    },
    buildSW: {
      swSrc: 'public/services/sw-main.ts',
      globPatterns: ['**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}'],
      globIgnores: ['manifest**.webmanifest'],
    },
    devOptions: {
      type: 'module',
      enabled: false,
      suppressWarnings: false,
    },
  },
  ...nativeConfig,
})