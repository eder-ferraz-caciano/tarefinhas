/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// Caminho do repositório no GitHub Pages
const base = '/tarefinhas/'

export default defineConfig({
    base,
    plugins: [
        vue(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
            manifest: {
                name: 'Tarefinhas',
                short_name: 'Tarefinhas',
                description: 'Suas tarefinhas do dia, com carinho 🌸',
                lang: 'pt-BR',
                theme_color: '#f7a8c8',
                background_color: '#fff5f9',
                display: 'standalone',
                start_url: base,
                scope: base,
                icons: [
                    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
                    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
                    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
                ],
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
            },
        }),
    ],
    test: {
        environment: 'jsdom',
    },
})
