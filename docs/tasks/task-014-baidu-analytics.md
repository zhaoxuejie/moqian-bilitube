# TASK-014 接入百度统计（仅访问量，不埋事件）

- 编号：TASK-014
- 里程碑：v0.5.4
- 前置依赖：TASK-012
- 优先级：🟠 P1
- 状态：✅ done
- 来源：用户要求「加一个百度统计」，并明确「埋事件先不用，先统计一下就行」
- 关联文档：deploy.md「访问统计」；architecture.md ADR-004（静态导出无后端）

## 背景

站点已有 Cloudflare Web Analytics（`web/components/Analytics.tsx`：无 cookie、只记聚合量保底）。
用户要看国内访问情况，要求接入百度统计，只做 PV/UV，**不埋自定义事件**。

三个约束决定了实现方式：

1. **不能污染真实数据**：本机 `npm run dev`、`npm run build` 后本地预览、`*.pages.dev` 预览分支都不能上报
2. **App Router 是客户端跳转**：`hm.js` 只在整页加载时自动记一次 PV，站内从首页点进 `/v/<bvid>/`
   不会自己计数，必须手动补 `_trackPageview`，否则详情页访问全部丢失（最容易漏的一步）
3. **隐私页承诺与实际冲突**：`privacy/page.tsx` 第 4 条原文是「只用 Cloudflare Web Analytics…
   不种 cookie…除此之外没有任何广告或社交插件脚本」，百度统计会种 `Hm_lvt_*` / `HMACCOUNT`，
   不改就是虚假陈述

## 执行步骤

1. `web/lib/site.ts`：新增 `tongjiId`（`7a66825363e707843ece1426ff15173a`；
   已确认 `www.51bilitube.com` 在百度统计后台登记）
2. `web/components/Tongji.tsx`：新组件。`location.hostname` 命中正式域名
   （`www.51bilitube.com` / 裸域 `51bilitube.com`）时才手动注入 `hm.js`；
   再用 `usePathname` 监听客户端跳转补 `_trackPageview`，首屏跳过避免与自动上报重复
3. `web/app/layout.tsx`：在 `<Analytics />` 之后挂 `<Tongji />`
4. `web/app/privacy/page.tsx`：第 4 条改写为「访问统计」——说明两套统计的分工、百度统计会种 cookie、
   拦截 `cloudflareinsights.com` 与 `hm.baidu.com` 即可退出统计
5. `docs/deploy.md`「访问统计」：补百度统计的填参位置与域名白名单说明
6. dev 专用调试角标：`NODE_ENV !== production` 时右下角显示「已注入 / 未注入 · 路由补点 ×N」，
   正式构建里不渲染、也不进 HTML

## 验收标准（布尔判定）

- [ ] 正式域名下注入 `https://hm.baidu.com/hm.js?7a66825363e707843ece1426ff15173a`，且只注入一次
- [ ] 站内从 `/` 点进 `/v/<bvid>/` 时 `_hmt` 收到 `["_trackPageview", "/v/<bvid>/"]`；首屏不重复计一次
- [ ] `localhost` / `127.0.0.1` / `*.pages.dev` 不注入脚本（`document.getElementById("baidu-tongji")` 为 null）
- [ ] 脚本被插件拦截或网络不通时页面无报错、不影响任何功能
- [ ] 隐私页不再出现与实际不符的「只用 Cloudflare Web Analytics」「不种 cookie」表述
- [ ] `cd web && npm run build` 退出码 0，导出产物 HTML 里没有调试角标
- [ ] Cloudflare Web Analytics 行为不变（token 与脚本未动）
- [ ] 未新增任何 `_trackEvent`（本期明确不做事件）

## 评测方案

- 构建校验：`cd web && npm run build` 退出码 0
- 产物校验：`out/index.html` 里不含调试角标文案；`out/**/*.html` 不含「百度统计 · 已注入」
- 本地行为校验：`npm run dev` 打开任一页，角标显示「未注入（非正式域名）」，站内跳转时「路由补点 ×N」递增
- 线上校验（发版后）：百度统计后台「代码安装检查」点亮；站内连开 3 条视频，报表出现对应的 `/v/BV.../` 路径
- 回归：`privacy` 页文案、`Analytics` 组件、README 与 deploy.md 的统计口径描述一致
