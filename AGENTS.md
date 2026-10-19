# AGENTS.md — AI 协同指南

本文件说明「莉娜失踪」工程的组织方式与推荐修改位置，供 AI 助手读改代码时参考。

## 工程简介

- 类型：文字推理 / 解密向交互作品（模拟手机界面的单页应用）。
- 技术栈：Vite + React 18 + TypeScript + TailwindCSS + zustand（persist 持久化）。
- 运行形态：单页 `index.html` 承载全部内容，可被社区播放页以 iframe 打开。

## 目录结构与职责

```text
.
├── package.json          # 工程配置与脚本（dev / dev:demo / build / build:demo / validate）
├── AGENTS.md             # 本文件：AI 协同指南
├── README.md             # 工程说明
├── index.html            # Vite 入口页
├── src/
│   ├── main.tsx          # 应用入口；容器环境判定（in-xhs / in-lumi）在此挂类
│   ├── App.tsx           # 顶层路由与页面切换
│   ├── index.css         # 全局样式；容器让位规则所在
│   ├── apps/             # 各「手机 APP」界面（微信/微鸟、淘宝、短信、地图、音浪等）
│   ├── phone/            # 手机外壳、状态栏、桌面、通知、Toast 等框架层
│   ├── pages/            # 开场页 IntroPage、结局页 EndPage
│   ├── story/            # 剧情数据与状态机
│   │   ├── data/         # 分幕剧情数据（act1 ~ act5、moments 等）
│   │   ├── engine.ts     # 剧情推进引擎与消息调度
│   │   ├── flags.ts      # 剧情标记与 APP 元数据
│   │   └── characters.ts # 角色档案
│   ├── stores/           # zustand 状态（story/profile/phone/chat）与存储适配
│   │   └── hybridStorage.ts  # 持久化适配（浏览器 localStorage + 容器 Storage）
│   └── assets/           # 本地素材
│       ├── images/       # 剧情图片（jpg/png）
│       └── svg/          # 矢量插画与界面素材
└── scripts/              # 构建与校验脚本（经典脚本改造、小工具校验、数据检查）
```

## 推荐修改位置

- **改剧情台词 / 推进顺序**：`src/story/data/act*.ts`；剧情调度看 `src/story/engine.ts`。
- **改角色信息**：`src/story/characters.ts`。
- **改某个 APP 的界面或交互**：`src/apps/<app>/` 下对应组件。
- **改手机外壳 / 桌面 / 通知**：`src/phone/`。
- **改全局样式或容器让位**：`src/index.css`。
- **改持久化行为**：`src/stores/hybridStorage.ts` 与各 `store` 的 `persist` 配置。
- **改素材**：放入 `src/assets/images/` 或 `src/assets/svg/`，通过 `src/assets/media.tsx` 统一引用。

## 约束与注意事项

- 画面渲染、路由、交互全部由本工程完成，不依赖外部 SDK 渲染。
- 不引入任何在线 CDN 资源，所有图片、字体、音视频均须本地化。
- 平台容器（小红书小工具 `window.xhs`、幻光播放页 `window.LumiMakerSdk`）会注入全局对象；相关差异化展示用 `src/utils/env.ts` 的 `isHostedContainer()` 判定。
- 构建产物输出到根目录 `dist/`，入口为 `dist/index.html`；`build` 与 `build:demo` 共用该目录。
- 修改后需保证 `npm run build` 与 `npm run validate` 均通过。
