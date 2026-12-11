# 第二阶段：23篇品牌延伸专题文章验收报告 (`phase-2-article-audit.md`)

- **项目名称**：梯子TOP（Ladder TOP）
- **正式域名**：`https://2027tizitop.blog`
- **审计脚本**：`scripts/audit-content-phase2.ts`、`npm run audit:links`、`npm run audit:seo`
- **验收时间**：2026-12-10

---

## 一、23 篇原创延伸专题文章清单一览

每家品牌均独立配备 1 篇围绕其价格档位、线路特征或购买核验决策的原创研究文章（`src/content/articles/*.mdx`），均具备独立 Title、Meta Description、Canonical、对比表格、FAQ、相关阅读与资料核验说明：

| 序号 | 对应品牌 | 文章路由 | 页面汉字 (`htmlZh`) | MDX 正文汉字 (`mdxZh`) |
| --- | --- | --- | --- | --- |
| 1 | 闪电鼠 | `/articles/shandianshu-cost-analysis/` | 1,727 | 910 |
| 2 | 大佬云 | `/articles/dalaoyun-low-price-iepl-check/` | 1,661 | 896 |
| 3 | 环球梯 | `/articles/huanqiuti-intranet-iepl-verify/` | 1,541 | 831 |
| 4 | 榴莲云 | `/articles/liulianyun-entry-longterm-cost/` | 1,605 | 780 |
| 5 | 神行加速 | `/articles/shenxing-15rmb-iepl-eval/` | 1,529 | 765 |
| 6 | 云界线 | `/articles/yunjiexian-iepl-pricing-multiplier/` | 1,604 | 826 |
| 7 | 极连云 | `/articles/jilianyun-mid-budget-selection/` | 1,463 | 726 |
| 8 | 光年梯 | `/articles/guangnianti-10rmb-value-eval/` | 1,498 | 744 |
| 9 | 二猫云 | `/articles/ermaoyun-25rmb-longterm-budget/` | 1,428 | 687 |
| 10 | 暮光加速 | `/articles/muguang-iplc-guide/` | 1,536 | 745 |
| 11 | 速界 | `/articles/sujie-15rmb-traffic-budget/` | 1,424 | 681 |
| 12 | 光速云 | `/articles/guangsuyun-iplc-vless-knowledge/` | 1,418 | 692 |
| 13 | 闪跃 | `/articles/shanyue-multi-device-check/` | 1,484 | 716 |
| 14 | 隐形人 | `/articles/yinxingren-coupon-renewal-guide/` | 1,640 | 861 |
| 15 | 鲲鹏加速 | `/articles/kunpeng-iplc-param-verify/` | 1,357 | 637 |
| 16 | 飞V | `/articles/feiv-25rmb-suitability/` | 1,453 | 673 |
| 17 | 瞬云 | `/articles/shunyun-register-client-guide/` | 1,412 | 671 |
| 18 | 浪网 | `/articles/langwang-high-budget-fit/` | 1,316 | 606 |
| 19 | 梯子云 | `/articles/tiziyun-iplc-longterm-notes/` | 1,475 | 700 |
| 20 | 灵动云 | `/articles/lingdongyun-20rmb-budget-ideas/` | 1,437 | 685 |
| 21 | 边缘节点 | `/articles/bianyuanjiedian-vless-line-verify/` | 1,505 | 723 |
| 22 | 星岛梦 | `/articles/xingdaomeng-prebuy-brand-verify/` | 1,386 | 662 |
| 23 | 云图 | `/articles/yuntu-20rmb-iplc-cost/` | 1,385 | 646 |

---

## 二、构建与全站审计

- `npm run check`：59 个文件，**0 errors, 0 warnings, 0 hints**。
- `npm run build`：3.51s 完成 **194 个静态页面** 构建，所有分类聚合页与标签聚合页自动同步更新。
- `npm run audit:seo` & `npm run build:sitemap`：194 个 HTML 页面 Title 全部唯一，HTTPS Canonical 与 JSON-LD 全部合法，Sitemap 收录 193 个 HTTPS URL。
