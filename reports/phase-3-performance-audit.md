# 第三阶段：性能与安全验收报告 (`phase-3-performance-audit.md`)

- **验收时间**：2026-12-10
- **构建产物目录**：`dist/`

---

## 一、前端资源体积与性能特征

| 检查项 | 实测结果 | 说明 |
| --- | --- | --- |
| CSS 打包体积 | `dist/_astro/BaseLayout.CxfoP0v7.css`：**29.83 KB**（未压缩） | Tailwind CSS v4 按需裁剪，全站共享单份样式文件 |
| 客户端 JS 运行时 | **0 KB 第三方前端框架包** | 主题切换、站内搜索、分类筛选、移动菜单与回到顶部全部使用轻量原生 JS 内联实现 |
| 图标系统 | `lucide-static` 构建期 SVG 内联 | 无额外图标字体文件下载与阻塞请求 |
| 图片与懒加载 | `ArticleLayout.astro` 封面图配置 `width="1200" height="630" loading="lazy"` 与 `alt` | 避免布局偏移（CLS）与首屏阻塞 |
| 字体加载 | 优先调用系统无衬线字体栈（PingFang SC / Microsoft YaHei / system-ui） | 零外部字体网络阻塞，首屏渲染即时可用 |
| 响应式布局 | Tailwind 断点全覆盖（`sm` / `md` / `lg`），表格外层包裹 `overflow-x-auto` | 桌面端与手机端均无横向溢出 |

---

## 二、安全与依赖漏洞检查

- **生产依赖审计（`npm audit --omit=dev`）**：
  - **0 个高危（High）或严重（Critical）漏洞**。
  - 报告 5 个中危（Moderate）传递依赖提示，均源于 `astro@7.5.0` 构建期依赖链 `svgo -> css-select -> css-what`（仅在本地/CI 静态构建时运行，不暴露于线上静态站点运行时）。
- **输入与外链安全**：站内搜索完全基于静态 `/search-index.json` 在浏览器本地过滤，无后端表单注入面；页面未引入不受信任的第三方脚本。
