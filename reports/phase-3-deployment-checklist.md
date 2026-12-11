# 第三阶段：上线部署核查清单 (`phase-3-deployment-checklist.md`)

- **目标域名**：`https://2027tizitop.blog`
- **构建命令**：`npm run build`
- **输出目录**：`dist/`

---

## 一、上线前核查（Pre-Deployment）

- [x] `npm run check`（`astro check`）通过（49 个文件，0 errors）
- [x] `npm run build` 成功生成 45 个静态 HTML 页面及 `sitemap-index.xml`、`rss.xml`、`search-index.json`
- [x] `npm run audit:links` 通过（0 死链，0 不安全 HTTP 链接）
- [x] `npm run audit:seo` 通过（Canonical、Title、Meta Description、OG、Twitter Card、JSON-LD 全部合法）
- [x] `npm run build:sitemap` 通过（44 个 HTTPS URL 已索引，`/404` 已排除）

---

## 二、托管平台与 HTTPS 规范配置

1. **静态部署**：将 `dist/` 目录部署至 Cloudflare Pages、Vercel 或 Nginx/Caddy 静态服务器（Build Command：`npm run build`，Output Directory：`dist`）。
2. **HTTPS 强制跳转**：在 CDN/服务器层面开启 `HTTP -> HTTPS`（301 永久重定向）以及统一域名规范（禁止 `http://2027tizitop.blog` 与 `https://2027tizitop.blog` 并存索引）。
3. **404 路由映射**：确保托管平台将未匹配路径指向 `dist/404.html`（已配置 `noindex, nofollow`）。

---

## 三、搜索引擎站长平台提交步骤（待部署后执行）

1. **Google Search Console**：
   - 将分配的验证码填入 `src/lib/site.ts` 的 `SITE_CONFIG.verification.googleSiteVerification` 后重新构建部署。
   - 验证域名所有权后，提交 `https://2027tizitop.blog/sitemap-index.xml`。
2. **Bing Webmaster Tools**：
   - 将分配的验证码填入 `src/lib/site.ts` 的 `SITE_CONFIG.verification.bingMsValidate` 后重新构建部署。
   - 验证域名所有权后，提交 `https://2027tizitop.blog/sitemap-index.xml`。
3. **RSS 订阅源**：确认 `https://2027tizitop.blog/rss.xml` 可正常返回 `application/xml` 或 `text/xml` 响应。
