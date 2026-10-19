import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// 小红书小工具容器会注入 window.xhs（模拟器与真机均有）：
// 渲染前挂标记类，为容器悬浮返回按钮做顶部让位（见 index.css 的 .in-xhs 规则）
if (typeof window !== 'undefined' && (window as unknown as { xhs?: unknown }).xhs) {
  document.documentElement.classList.add('in-xhs')
}

// 幻光文游社区播放页会注入 window.LumiMakerSdk：
// 渲染前挂标记类，为平台播放页浮层按钮做顶部让位（见 index.css 的 .in-lumi 规则）
if (typeof window !== 'undefined' && (window as unknown as { LumiMakerSdk?: unknown }).LumiMakerSdk) {
  document.documentElement.classList.add('in-lumi')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
