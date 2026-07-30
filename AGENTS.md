# Europe Voyage — Project Context for Hermes

> 本文档是 Hermes 的自动上下文注入文件。家里的 Hermes 打开此项目后会直接读取，无需重复解释背景。

## 项目概述

欧洲旅游景点交互展示网站。双段布局：封面页 → 场景浏览器。四个城市（巴黎、罗马、巴塞罗那、伦敦），每个城市 3 张 Unsplash 实景照片轮播，照片上放置精确定位的热点，点击热点弹出地标详情页（含近景图 + 英文介绍）。

## 技术栈

- **框架:** React 18 + Vite 5
- **样式:** 纯 CSS（CSS custom properties 驱动设计系统）
- **字体:** Playfair Display（标题/英文艺术字）+ Inter（正文）
- **图片:** Unsplash CDN（w=1920, q=85）
- **无额外依赖:** 不使用 Tailwind、Framer Motion 等

## 设计系统

| 变量 | 值 | 说明 |
|------|-----|------|
| `--accent` | `#c8a97e` | 暖金色点缀 |
| `--font-display` | `'Playfair Display', Georgia, serif` | 标题/英文 |
| `--font-body` | `'Inter', system-ui, sans-serif` | 正文 |
| `--surface` | `#0a0a0a` | 基础背景色 |
| `--ease-out-expo` | `cubic-bezier(0.19,1,0.22,1)` | 标准缓动 |

**UI 风格:** 实景大图满版 + 玻璃拟态信息卡 + 英文衬线标题 + 中文辅助小字 + 胶片颗粒纹理 + Ken Burns 缓动缩放

## 文件结构

```
src/
├── App.jsx / App.css          ← 主应用：双段滚动 + 轮播 + 热点 + 详情
├── data/scenes.js             ← 所有数据：封面、4城市、幻灯片、地标
├── styles/index.css           ← 全局 reset + CSS 变量
└── components/
    ├── Cover.jsx / .css        ← 封面页（城市选择）
    ├── Navigation.jsx / .css   ← 顶栏导航
    ├── Hotspot.jsx / .css      ← 场景热点指示器
    ├── DetailPanel.jsx / .css  ← 地标详情全屏叠加层
    ├── CarouselControls.jsx / .css ← 轮播控制（播放/暂停/进度）
    └── SceneThumbnails.jsx / .css  ← 右上角场景缩略图条
```

## 数据约定

- `scenes.js` 导出 `scenes`（各城市场景）、`sceneOrder`（城市顺序）、`coverData`（封面数据）、`ALL_IMAGES`（预加载图片数组）
- 每个城市 `.slides[]` 包含 `{ image, label, hotspots[] }`
- 每个热点 `{ id, x, y, label }` — `id` 对应 `landmarks` 字典的 key
- 每个地标 `{ name, cn, year, closeUp, desc, fact }`
- 封面城市卡片点击 → 跳到对应城市场景并滚动到场景段

## 已修复的问题（历史决策）

1. **轮播按钮失效** — 根因：`scene-info` z-index(40) 低于热点层(50)，被遮挡。修复：scene-info z-index → 60
2. **热点偏移** — Unsplash 照片与坐标多次校准，当前基于每张照片的建筑位置估算
3. **轮播控制去边框** — 去掉 `cc-arrow/cc-play` 的 border 和圆角背景
4. **封面城市卡片** — 去掉边框，移至左下角，悬停显示下划线
5. **封面滚动提示** — 去掉鼠标 SVG，改为底部 V 形箭头
6. **幻灯片交叉渐隐** — 使用 `key` 重新挂载 + CSS animation

## 待改进

- 热点坐标仍依赖估算，如有条件建议实际查看照片后微调
- 移动端体验可进一步优化（hotspot 触摸区域等）
- 可添加城市之间的过渡动画

## 开发命令

```bash
npm install          # 安装依赖
npm run dev          # 启动开发服务器
npm run build        # 生产构建
```

## 双机同步工作流

1. 在公司：`git pull → 开发 → git push`
2. 到家：`git pull → npm install → npm run dev → 继续开发`
3. 推送前务必运行 `npm run build` 确认编译通过
4. 此 `AGENTS.md` 文件随代码一起同步，Hermes 会自动读取
