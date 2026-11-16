import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 爱奇艺轻互动应用构建：模板式目录结构（index.html + css/app.css + js/app.js + assets/*）。
// 保持与现有小工具构建共存，仅输出目录与资源命名不同。
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist-iqiyi',
    emptyOutDir: true,
    // 爱奇艺 App WebView 需兼容较低内核，维持 ES2017 产物
    target: 'es2017',
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name ?? ''
          if (/\.css$/.test(name)) return 'css/app.css'
          // 避免中文文件名在 zip / 上传链路中的编码兼容问题
          return 'assets/[hash][extname]'
        },
      },
    },
  },
  experimental: {
    // 经典脚本离线加载：把 JS 内的资源引用固化为相对文档的字面量
    renderBuiltUrl(filename, { hostType }) {
      if (hostType === 'js') return { runtime: JSON.stringify('./' + filename) }
      return undefined
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
})
