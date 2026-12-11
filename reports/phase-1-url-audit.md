# 第一阶段：23家机场推广链接与安全属性审计报告 (`phase-1-url-audit.md`)

- **审计脚本**：`npm run audit:urls`（`scripts/audit-affiliate-urls.ts`）
- **审计对象**：`src/data/services.json` 及 `dist/` 下全部 91 个静态 HTML 产物
- **验收时间**：2026-12-10

---

## 一、原始 URL 完整性核验（23/23 完全一致）

已逐字符校验全部 23 条推广跳转链接：未删除 `#`、未删除 `?code=` 查询参数、未改变 `/#/register?code=` 路径结构、未改变任何邀请码大小写：

1. 闪电鼠：`https://chenpin.shandianshuaff.com/#/?code=m28TvPVX`
2. 大佬云：`https://chenpin01.dalaoyunaff.com/#/?code=GQ6CL6Km`
3. 环球梯：`https://chenpingan01.huanqiutiaff.com/#/?code=FGCcYdFo`
4. 榴莲云：`https://chenpingan.liulianyunaff.com/#/?code=7pdjs9zt`
5. 神行加速：`https://chenpingan01.shenxingaff.com/#/?code=RZ48f9wP`
6. 云界线：`https://chenpinga.yunjiexianaff.com/#/?code=rTCMGvQT`
7. 极连云：`https://haozevpn.jlyvipaff.com/#/?code=6h2TMD5b`
8. 光年梯：`https://gnt001.gntvipaff.cc/#/?code=rN3ybxa7`
9. 二猫云：`https://server.ermaotztz3.homes/#/?code=Vf45aB7S`
10. 暮光加速：`https://njn.twilightaff.com/#/?code=AwUDlUfF`
11. 速界：`https://pygllc.speedworldaff.cc/#/?code=ll8LjYBJ`
12. 光速云：`https://hu8jnfv.gsyvipaff.com/#/?code=vELLETdq`
13. 闪跃：`https://koolykh88.flashleapaff.com/#/?code=vIqdvntr`
14. 隐形人：`https://lw.invisibleaff.com/#/?code=8msgQBgl`
15. 鲲鹏加速：`https://kunpengjiasu.com/#/register?code=oBWoiCcv`
16. 飞V：`https://xz.flyvaff.com/#/?code=MfoDYZhb`
17. 瞬云：`https://ddd.jichang.best/#/register?code=weN73kGq`
18. 浪网：`https://sa.wavenetaff.com/#/?code=SYKgKyc7`
19. 梯子云：`https://hz.ladderaff.com/#/?code=F0toRraB`
20. 灵动云：`https://xv.lingdongaff.com/#/?code=o90hdEVFl`
21. 边缘节点：`https://wep.edgenovaaff.com/#/?code=papME7sh`
22. 星岛梦：`https://rweqr.xdmttt4.click/#/?code=lSVhHFnY`
23. 云图：`https://super.ytjcok.org/#/register?code=BKvuyYJI`

---

## 二、安全属性与全站可达性检查

- **`rel` 属性校验**：扫描 `dist/` 全部 91 个 HTML 文件中所有指向上述 23 条 URL 的 `<a>` 标签，**100% 携带 `rel="nofollow sponsored noopener noreferrer"`**。
- **核心页面覆盖校验**：`dist/index.html`、`dist/rankings/index.html`、`dist/airport-comparison/index.html`、`dist/reviews/index.html` 及全部 23 个 `/brands/<id>/index.html`、23 个 `/reviews/<id>/index.html` 均已验证包含对应原始官网跳转链接。
- **全站死链检查**：`npm run audit:links` 扫描 91 个 HTML 文件，**0 个 404 死链**。
