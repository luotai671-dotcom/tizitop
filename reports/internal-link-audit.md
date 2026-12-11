# 梯子TOP 全站内链权重结构与孤立页审计报告

- **项目域名**：`https://2027tizitop.blog`
- **审计工具**：`scripts/audit-links.ts` + 全站图遍历脚本 `audit-seo-graph.mjs`
- **生成时间**：2026-12-10

---

## 一、全站内部链接权重传导图谱

1. **核心商业资料链路（双向互通）**：
   - 首页（`/`）→ 23 家机场矩阵 / 排行榜（`/rankings/`）→ 独立品牌档案（`/brands/<slug>/`）→ 独立深度测评（`/reviews/<slug>/`）→ 品牌关联专题文章（`/articles/<slug>/`）。
   - 每家品牌档案页底部均通过 `AirportRelatedReviews.astro` 双向关联：对应深度测评、关联专题文章、机场排行榜（`/rankings/`）、价格分析（`/airport-pricing/`）、对应线路文章、客户端教程（`/client-tutorials/` 与 `/tutorials/`）、避坑指南（`/buying-guide/`）及本页 FAQ（`#sec-11`）。
2. **技术知识与教程链路（双向互通）**：
   - 首页（`/`）→ 机场选购指南（`/buying-guide/`）→ 线路技术知识（`/lines/`、`/line-quality-guide/`）→ 客户端使用教程（`/tutorials/` 及 32 篇 `/guides/...`）→ 网络故障排查（`/tutorials/troubleshooting/`、`/guides/windows-proxy-troubleshooting-guide/`）。

---

## 二、全站链接图遍历实测结果

| 审计指标 | 实测结果 | 状态 |
| --- | --- | --- |
| 扫描 HTML 页面总数（含 `404.html`） | 353 个 | **PASS** |
| 规范可索引页面总数 | 352 个 | **PASS** |
| 从首页 `/` 出发 BFS 可达页面数 | **352 / 352（100% 可达）** | **PASS** |
| 不可达页面数（`unreachable`） | **0** | **PASS** |
| 入链数为 0 的孤立页面（`zeroIncoming`） | **0** | **PASS** |
| 站内死链总数 | **0** | **PASS** |
| 不安全明文 HTTP 站内链接数 | **0** | **PASS** |
| 23 条品牌推广链接完整性（`#`、`?code=`、`rel="nofollow sponsored noopener noreferrer"`） | 23 / 23 全部完好 | **PASS** |
