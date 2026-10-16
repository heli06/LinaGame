import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// 小红书小工具容器会注入 window.xhs（模拟器与真机均有）：
// 渲染前挂标记类，为容器悬浮返回按钮做顶部让位（见 index.css 的 .in-xhs 规则）
if (typeof window !== 'undefined' && (window as unknown as { xhs?: unknown }).xhs) {
  document.documentElement.classList.add('in-xhs')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
