# 第二阶段：23篇机场品牌深度测评验收报告 (`phase-2-review-audit.md`)

- **项目名称**：梯子TOP（Ladder TOP）
- **正式域名**：`https://2027tizitop.blog`
- **审计脚本**：`scripts/audit-content-phase2.ts`、`npm run audit:urls`、`npm run audit:links`、`npm run audit:seo`
- **验收时间**：2026-12-10

---

## 一、23 篇独立深度测评路由与字数实测

全部 23 篇深度测评均已通过 `src/content/reviews/<slug>.mdx` 独立管理并构建输出，未修改 `services.json` 中的任何排名、推广链接或邀请码；每篇均包含 18 项核心结构、三类信息区分表、5+ 上下文内链与独立 FAQ。

| 序号 | 品牌名称 | 路由 | 页面有效汉字数 (`htmlZh`) | MDX 正文汉字数 (`mdxZh`) | 资料真实性状态 |
| --- | --- | --- | --- | --- | --- |
| 1 | 闪电鼠 | `/reviews/shandianshu/` | 3,180 | 2,304 | 区分三类信息 · 0 虚构测速 |
| 2 | 大佬云 | `/reviews/dalaoyun/` | 2,718 | 1,871 | 区分三类信息 · 0 虚构测速 |
| 3 | 环球梯 | `/reviews/huanqiuti/` | 2,641 | 1,802 | 区分三类信息 · 0 虚构测速 |
| 4 | 榴莲云 | `/reviews/liulianyun/` | 2,521 | 1,721 | 区分三类信息 · 0 虚构测速 |
| 5 | 神行加速 | `/reviews/shenxing/` | 2,422 | 1,640 | 区分三类信息 · 0 虚构测速 |
| 6 | 云界线 | `/reviews/yunjiexian/` | 2,373 | 1,584 | 区分三类信息 · 0 虚构测速 |
| 7 | 极连云 | `/reviews/jilianyun/` | 2,393 | 1,587 | 区分三类信息 · 0 虚构测速 |
| 8 | 光年梯 | `/reviews/guangnianti/` | 2,322 | 1,512 | 区分三类信息 · 0 虚构测速 |
| 9 | 二猫云 | `/reviews/ermaoyun/` | 2,290 | 1,493 | 区分三类信息 · 0 虚构测速 |
| 10 | 暮光加速 | `/reviews/muguang/` | 2,293 | 1,486 | 区分三类信息 · 0 虚构测速 |
| 11 | 速界 | `/reviews/sujie/` | 2,136 | 1,367 | 区分三类信息 · 0 虚构测速 |
| 12 | 光速云 | `/reviews/guangsuyun/` | 2,110 | 1,347 | 区分三类信息 · 0 虚构测速 |
| 13 | 闪跃 | `/reviews/shanyue/` | 2,292 | 1,502 | 区分三类信息 · 0 虚构测速 |
| 14 | 隐形人 | `/reviews/yinxingren/` | 2,233 | 1,427 | 区分三类信息 · 0 虚构测速 |
| 15 | 鲲鹏加速 | `/reviews/kunpeng/` | 2,122 | 1,346 | 区分三类信息 · 0 虚构测速 |
| 16 | 飞V | `/reviews/feiv/` | 2,211 | 1,410 | 区分三类信息 · 0 虚构测速 |
| 17 | 瞬云 | `/reviews/shunyun/` | 2,219 | 1,428 | 区分三类信息 · 0 虚构测速 |
| 18 | 浪网 | `/reviews/langwang/` | 2,293 | 1,506 | 区分三类信息 · 0 虚构测速 |
| 19 | 梯子云 | `/reviews/tiziyun/` | 2,172 | 1,368 | 区分三类信息 · 0 虚构测速 |
| 20 | 灵动云 | `/reviews/lingdongyun/` | 2,142 | 1,354 | 区分三类信息 · 0 虚构测速 |
| 21 | 边缘节点 | `/reviews/bianyuanjiedian/` | 2,395 | 1,543 | 区分三类信息 · 线路如实标未提供 |
| 22 | 星岛梦 | `/reviews/xingdaomeng/` | 2,215 | 1,407 | 区分三类信息 · 0 虚构测速 |
| 23 | 云图 | `/reviews/yuntu/` | 2,152 | 1,372 | 区分三类信息 · 0 虚构测速 |

- **页面有效汉字区间**：`2,110` 字至 `3,180` 字。
- **内链与安全属性**：全部 23 篇测评均关联对应品牌档案（`/brands/<id>/`）、推广入口（`rel="nofollow sponsored noopener noreferrer"`）、伴随价格/研究文章、线路专题与客户端教程，经 `npm run audit:links` 与 `npm run audit:urls` 验证 0 死链、0 缺失属性。
