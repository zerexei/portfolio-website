import { metadataPlugin } from "./metadata-plugin.mjs"
import { metadata, pages } from "./src/metadata"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: 8000,
  },
  plugins: [
    mdx({
      remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
    }),
    react(),
    tailwindcss(),
    metadataPlugin(pages, metadata),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
