# 第一阶段：23家机场品牌数据中心验收报告 (`phase-1-data-audit.md`)

- **项目名称**：梯子TOP（Ladder TOP）
- **正式域名**：`https://2027tizitop.blog`
- **统一数据中心**：`src/data/services.json`（读取入口：`src/lib/services.ts`）
- **验收时间**：2026-12-10

---

## 一、统一数据中心与固定排名核验

通过 `npm run validate:services`（`scripts/validate-services.ts`）对 `src/data/services.json` 执行逐项校验：

1. **品牌数量完整性**：共 **23** 家机场品牌，无缺漏。
2. **排名连续性与固定顺序**：`rank` 与 `displayOrder` 严格为 `1` 至 `23` 一一对应（`rank === displayOrder`），禁止任何动态随机排序。
3. **唯一主推品牌**：仅第 1 名 **闪电鼠** `isFeatured: true`，其余 22 家均为 `false`。
4. **品牌名称与标识唯一性**：23 个 `id` 与 23 个 `name` 全部唯一。
5. **商业披露与真实性原则**：明确标注站点排序为“合作展示固定顺序（非第三方客观测速排名）”，未提供或未实测指标均如实标注（如第 21 名边缘节点线路标注为“未提供”，所有品牌 `dataStatus` 均如实标注“独立实测数据待核验”）。

---

## 二、23家品牌录入清单核对

| 排名 | 品牌名称 | 起步价 | 线路类型 | 协议 | 优惠码 | 主推 | 档案路由 | 测评路由 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 闪电鼠 | 8元/月 | IEPL+内网专线 | VLESS | `sd88` | 是 | `/brands/shandianshu/` | `/reviews/shandianshu/` |
| 2 | 大佬云 | 8元/月 | IEPL | VLESS | `dly88` | 否 | `/brands/dalaoyun/` | `/reviews/dalaoyun/` |
| 3 | 环球梯 | 8元/月 | 内网专线+IEPL | VLESS | `hq66` | 否 | `/brands/huanqiuti/` | `/reviews/huanqiuti/` |
| 4 | 榴莲云 | 8元/月 | IEPL | VLESS | `ll88` | 否 | `/brands/liulianyun/` | `/reviews/liulianyun/` |
| 5 | 神行加速 | 15元/月 | IEPL | VLESS | `sx0077` | 否 | `/brands/shenxing/` | `/reviews/shenxing/` |
| 6 | 云界线 | 15元/月 | IEPL | VLESS | `yjx888` | 否 | `/brands/yunjiexian/` | `/reviews/yunjiexian/` |
| 7 | 极连云 | 18元/月 | IEPL | VLESS | `jly888` | 否 | `/brands/jilianyun/` | `/reviews/jilianyun/` |
| 8 | 光年梯 | 10元/月 | IEPL | VLESS | 未提供 | 否 | `/brands/guangnianti/` | `/reviews/guangnianti/` |
| 9 | 二猫云 | 25元/月 | IEPL | VLESS | 未提供 | 否 | `/brands/ermaoyun/` | `/reviews/ermaoyun/` |
| 10 | 暮光加速 | 20元/月 | IPLC专线 | VLESS | `mm88` | 否 | `/brands/muguang/` | `/reviews/muguang/` |
| 11 | 速界 | 15元/月 | IPLC专线 | VLESS | `sujie80` | 否 | `/brands/sujie/` | `/reviews/sujie/` |
| 12 | 光速云 | 15元/月 | IPLC专线 | VLESS | 未提供 | 否 | `/brands/guangsuyun/` | `/reviews/guangsuyun/` |
| 13 | 闪跃 | 24元/月 | IEPL | VLESS | `shanyue` | 否 | `/brands/shanyue/` | `/reviews/shanyue/` |
| 14 | 隐形人 | 24元/月 | IPLC专线 | VLESS | `yxr888` | 否 | `/brands/yinxingren/` | `/reviews/yinxingren/` |
| 15 | 鲲鹏加速 | 15元/月 | IPLC专线 | VLESS | 未提供 | 否 | `/brands/kunpeng/` | `/reviews/kunpeng/` |
| 16 | 飞V | 25元/月 | IEPL | VLESS | `fly1111` | 否 | `/brands/flyv/` | `/reviews/flyv/` |
| 17 | 瞬云 | 20元/月 | IPLC专线 | VLESS | 未提供 | 否 | `/brands/shunyun/` | `/reviews/shunyun/` |
| 18 | 浪网 | 30元/月 | IPLC专线 | VLESS | `lw888` | 否 | `/brands/langwang/` | `/reviews/langwang/` |
| 19 | 梯子云 | 25元/月 | IPLC专线 | VLESS | `2hy85` | 否 | `/brands/tiziyun/` | `/reviews/tiziyun/` |
| 20 | 灵动云 | 20元/月 | IPLC专线 | VLESS | `ld888` | 否 | `/brands/lingdongyun/` | `/reviews/lingdongyun/` |
| 21 | 边缘节点 | 22元/月 | 未提供 | VLESS | `xk808` | 否 | `/brands/edgenova/` | `/reviews/edgenova/` |
| 22 | 星岛梦 | 20元/月 | IPLC专线 | VLESS | 未提供 | 否 | `/brands/xingdaomeng/` | `/reviews/xingdaomeng/` |
| 23 | 云图 | 20元/月 | IPLC专线 | VLESS | 未提供 | 否 | `/brands/yuntu/` | `/reviews/yuntu/` |

---

## 三、组件与页面接入情况

- **品牌组件**：`FeaturedAirport.astro`、`AirportCard.astro`、`AirportRanking.astro`、`AirportProfile.astro`、`AirportComparison.astro`，全部直接读取 `src/lib/services.ts`（单一数据源）。
- **页面覆盖**：首页 `/`、排行榜 `/rankings/`、机场推荐 `/airport-recommendation/`、横向对比 `/airport-comparison/`、品牌评测汇总 `/reviews/`、23 个独立档案页 `/brands/<id>/`、23 个独立测评页 `/reviews/<id>/`。
- **构建与校验**：`npm run check`（58 个文件 **0 errors**）、`npm run build`（**91 个静态页面**）、`npm run audit:links` 与 `npm run audit:seo` 全部通过。
