# 品牌档案内链与推广链接验收报告 (`final-profile-link-audit.md`)

- **审计脚本**：`npm run audit:links`、`npm run audit:urls`、`scripts/audit-brand-profiles.ts`
- **验收时间**：2026-12-10

---

## 一、7 类上下文内链全覆盖核验

全部 23 家品牌档案页（`/brands/<id>/`）均已通过 `audit-brand-profiles.ts` 验证包含以下 7+ 上下文内链，且锚文本按各自品牌价格与线路特征独立定制：

1. **对应品牌深度测评**：`/reviews/<id>/`
2. **对应品牌专题文章**：`/articles/<companion-slug>/`
3. **机场排行榜**：`/rankings/`
4. **机场价格分析**：`/airport-pricing/`
5. **相关线路技术文章**：`/iepl-airports/`、`/iplc-airports/`、`/articles/iepl-vs-bgp-overview/` 或 `/lines/`
6. **相关客户端教程**：`/client-tutorials/`
7. **相关 FAQ 与避坑指南**：`#sec-11` 与 `/buying-guide/`

---

## 二、死链与推广链接安全属性检查

- **站内死链扫描（`npm run audit:links`）**：扫描 `dist/` 下全部 **194 个 HTML 文件**，**0 个 404 死链、0 个不安全 HTTP 内部链接**。
- **5 张原创图示资源引用**：`/images/diagrams/iepl-iplc-architecture.svg`、`/images/diagrams/vless-protocol-flow.svg`、`/images/diagrams/package-cost-formula.svg`、`/images/diagrams/latency-packetloss-test.svg`、`/images/diagrams/client-subscription-setup.svg` 均在 `dist/images/diagrams/` 真实存在且全部附带准确 `alt` 文本。
- **23 条推广链接保护（`npm run audit:urls`）**：全部从 `src/data/services.json` 读取，原始 `#` 与 `?code=` 参数 100% 保留，全站所有推广 `<a>` 标签均严格携带 `rel="nofollow sponsored noopener noreferrer"`。
