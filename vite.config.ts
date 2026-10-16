import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 部署在任意子路径（WAOOGAME / 小工具 zip）均可正确加载资源
  base: './',
  plugins: [react()],
  build: {
    // 小工具容器最低基线：Android 8.1 WebView / Chrome 61，最终产物为 ES2017
    target: 'es2017',
    // 产物使用经典脚本（禁用 module preload 及相关 helper 注入）
    modulePreload: false,
    rollupOptions: {
      output: {
        // 资源文件名仅保留 hash，避免 zip 内中文文件名的编码兼容问题
        assetFileNames: 'assets/[hash][extname]',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  experimental: {
    // 小工具容器 CSP 禁 type="module"（经典脚本里 import.meta.url 是语法错误）：
    // 把 JS 内资源引用在构建期固化为相对文档的字符串字面量
    renderBuiltUrl(filename, { hostType }) {
      if (hostType === 'js') return { runtime: JSON.stringify('./' + filename) }
      return undefined
    },
  },
})
