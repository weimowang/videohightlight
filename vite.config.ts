import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite' // 引入 Tailwind CSS Vite 外掛
import AutoImport from 'unplugin-auto-import/vite' // 引入 unplugin-auto-import
import Components from 'unplugin-vue-components/vite' // 引入 unplugin-vue-components
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers' // 引入 Element Plus 解析器

// Vite 配置文件的定義
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(), // Vue 3 支援
    vueDevTools(), // Vue 開發工具支援
    tailwindcss(), // Tailwind CSS v4 整合
    // Element Plus 自動導入配置
    AutoImport({
      resolvers: [ElementPlusResolver()], // 自動導入 Element Plus 組件和函數
    }),
    // Element Plus 組件自動註冊配置
    Components({
      resolvers: [ElementPlusResolver()], // 自動註冊 Element Plus 組件
    }),
  ],
  resolve: {
    alias: {
      // 設定路徑別名，@ 符號指向 src 目錄
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})