# TASK-013 详情页播放器下方「看高清」入口

- 编号：TASK-013
- 里程碑：v0.5.4
- 前置依赖：TASK-011
- 优先级：🟠 P1
- 状态：✅ done
- 来源：用户反馈「详情页嵌的 B 站视频默认 360P，全屏也是糊的，想要清晰必须跳他们官网，能不能留在我自己页面上」
- 关联文档：architecture.md ADR-024

## 背景

现象：详情页 iframe 播放的 B 站视频实际是 360P，全屏放大后更糊；访客要高清只能自己跳 `bilibili.com`。

2026-12-13 实测排查，三条结论：

1. `high_quality=0` 是 2021 年的旧参数。新版外链播放器（shinonome / DashPlayer）的 URL 白名单只剩
   `aid / cid / bvid / seasonId / episodeId / poster / autoplay / muted / t / p / page / danmaku / kind / refer`，
   `high_quality`、`as_wide` 在 `core.6dcbfdb4.js` 里 0 命中 —— 写了也无效，不是参数值写错。
2. 匿名 `x/player/playurl`（`fnval=4048`）的 `accept_quality` 虽然列出 `112,80,64,32,16`，
   但真正下发的 `dash.video` 只有 `740×480` 与 `554×360` 两档：未登录硬上限 480P，播放器实际取 360P。
3. 外链播放器控制栏里没有清晰度按钮（右键是浏览器原生菜单），站内无法切换档位。

因此「站内 1080P」只能自建 DASH 播放器 + 代理 `playurl` 与分片，且必须带 `SESSDATA`，
有 ToS 与封号风险 —— 已由 ADR-024 否决。本任务只做可行的那部分：**给一个直达高清的入口**，
不动播放器参数、不追求提升站内画质。

初版把「站内预览 360P」的说明 + 按钮放在播放器正下方，实看两处不合适，已按反馈调整：

1. 说明条把「编辑手记」上方那条分隔线上推，页面节奏变松
2. 明写「360P」等于把短处摆在正文里，访客不需要被告知，只需要能走

## 执行步骤

1. `web/app/v/[bvid]/page.tsx`：把「看高清」按钮放进标题下的元信息行（`.subline`），
   紧接「xx 弹幕」之后；不写任何画质说明（复用 `ArrowIcon`，`target="_blank"` +
   `rel="noreferrer"`，指向 `https://www.bilibili.com/video/{bvid}`）
2. `web/app/globals.css`：新增 `.btn-hd`（主色描边 + 浅底，`3px 10px` 内边距，11.5px 字号，
   与 12.5px 的元信息文字同排不突兀）；`.subline` 本身已有 `flex-wrap`，窄屏随行折行，无需额外媒体查询
3. 右侧栏现有「在 B 站打开」按钮保留不动：它的语义是打开视频主页（含评论区），与本条入口不同
4. 文档：`docs/architecture.md` 追加 ADR-024；`docs/tasks/readme.md` 登记本任务

## 验收标准（布尔判定）

- [ ] 「看高清」按钮出现在标题下元信息行、紧接「xx 弹幕」之后；页面上不出现任何「360P / 画质有限」类文案
- [ ] 按钮指向 `https://www.bilibili.com/video/<bvid>`，新标签页打开
- [ ] 播放器与「编辑手记」之间没有新增元素，分隔线间距与改动前一致
- [ ] 1366 宽与 420 宽（窄屏）均无横向溢出，窄屏下按钮随元信息行一起折行
- [ ] 播放器 iframe 的 `src` 与改动前逐字符一致（本次不动播放器参数）
- [ ] `cd web && npm run build` 退出码 0

## 评测方案

- 构建校验：`cd web && npm run build` 退出码 0
- 产物校验：`web/out/v/<bvid>/index.html` 中含 `btn-hd` 与「看高清」，且 iframe `src` 仍为原 `player.html?...`
- 人工验收：本地 `npm run dev` 打开任一 `/v/<bvid>/`，确认按钮位置、跳转行为、窄屏折行
- 回归：首页与列表页不受影响；`.btn` 基础样式未被改写（只在 `.player-bar` 作用域内覆盖）
