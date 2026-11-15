# 物料清单

所有品牌物料的存放位置、规格、生成方式与许可说明。

## 目录

| 目录 | 内容 |
| ---- | ---- |
| `docs/assets/brand/logo/` | Logo 独立文件、favicon、触控 / PWA 图标 |
| `docs/assets/brand/previews/` | 配色与 Logo 探索的压缩截图（WebP） |
| `previews/sage/` | 设计探索静态原型的源代码（HTML / CSS / JS） |
| `web/app/icon.svg` | 站点实际使用的 favicon 源文件（Next.js 自动接管） |
| `web/components/Logo.tsx` | 站点实际使用的 Logo 组件（取 CSS 变量） |
| `web/public/og.png` | 分享卡片 |
| `web/public/wechat.png` | 公众号二维码 |
| `docs/assets/home-*.png` | README 首页截图 |

> **注意**：`Logo.tsx` 与 `icon.svg` 是站点运行时真源；`docs/assets/brand/logo/` 是供外部使用的导出副本。改 Logo 时两处必须同步，否则物料与站点会漂移。

## Logo

| 文件 | 尺寸 | 用途 |
| ---- | ---- | ---- |
| `logo/logo-mark-light.svg` | 32 × 32 | 浅色背景，实心 `#2f7a55` |
| `logo/logo-mark-dark.svg` | 32 × 32 | 深色背景，实心 `#7fb894` |
| `logo/logo-mark-mono-black.svg` | 32 × 32 | 单色黑，印刷 / 水印 |
| `logo/logo-mark-mono-white.svg` | 32 × 32 | 单色白，深底反白 / 水印 |
| `logo/favicon-16.png` | 16 × 16 | 浏览器标签页 |
| `logo/favicon-32.png` | 32 × 32 | 浏览器标签页（高分屏） |
| `logo/favicon-180.png` | 180 × 180 | iOS 主屏图标 |
| `logo/favicon-512.png` | 512 × 512 | PWA / 应用图标 |
| `logo/icon-512-maskable.png` | 512 × 512 | PWA maskable，留 10% 安全边距，底色 `#f2f7f4` |

构造与使用规则见 [brand-guidelines.md](brand-guidelines.md#logo)。

## 截图

| 文件 | 尺寸 | 说明 |
| ---- | ---- | ---- |
| `docs/assets/home-light.png` | 1600 × 1075 | README 浅色模式首页 |
| `docs/assets/home-dark.png` | 1600 × 1075 | README 深色模式首页 |

**规格约定**

- 视口宽度 1600px，保留完整首屏与发现区开头
- 使用真实数据，不修改数字、不伪造列表
- 浅色 / 深色成对更新，保持同一数据版本与滚动位置
- 文件名固定 `home-light.png` / `home-dark.png`，替换而不新增

## 分享图

### 首页 OG

`web/public/og.png`，1200 × 630，PNG。

**视觉规格（按现成品反推）**

| 区域 | 规格 |
| ---- | ---- |
| 底色 | 浅色 `#f2f7f4` |
| 左上 eyebrow | 前置 24 × 1px 短线，`CURATED · BILIBILI · AI 大模型`，约 18px，字距 0.18em，`#2f7a55` |
| 主标题 | 衬线，约 64px / 1.35，墨色；数字用 `#2f7a55` |
| 副标题 | 约 24px，`#5b6d64`：「少一点寻找，多一点收获。把时间留给值得看的 AI 视频。」 |
| 右侧卡片 | 约 310 × 235，圆角 16px，底色 `#e6f1ea`；两行「标签 + 数字」，标签约 18px，数字约 40px 衬线粗体 |
| 底部分隔线 | 1px `#dce8e0`，距底部约 100px |
| 底部品牌行 | `BiliTube`（衬线粗体）+ 一句说明，约 24px |

**⚠️ 已知问题：当前 `og.png` 数字已过期。** 图上仍是「3,652 / 1,360」，而 2026-11-10 快照为「4,739 / 1,774」。仓库目前没有 OG 模板源文件，每次周更只能手工重做。建议后续单开任务卡补一个可参数化模板（SVG / HTML + 截图脚本），在此之前至少做到周更时同步替换数字。

### 详情页分享图

详情页直接使用视频封面（672 × 378，参数 `@672w_378h_1c.webp`），不经过 `og.png`。无封面时回退到 `og.png`。见 `web/app/v/[bvid]/page.tsx` 的 `generateMetadata`。

## 公众号二维码

| 文件 | 尺寸 | 说明 |
| ---- | ---- | ---- |
| `web/public/wechat.png` | 430 × 430 | 页脚「公众号」浮层二维码，站点内显示为 132 × 132 |

替换时保持正方形、留白一致；公众号名称在 `web/lib/site.ts` 的 `wechatName` 配置，留空则只显示二维码。

## 设计探索归档

`previews/sage/` 是最初的视觉方向探索原型，包含四套配色与多版 Logo。原始 PNG 截图不入库（`.gitignore` 已排除），压缩后的 WebP 放在 `docs/assets/brand/previews/`。

| 文件 | 内容 |
| ---- | ---- |
| `preview-overview.webp` | 四套方案总览 |
| `preview-desktop.webp` | A · 鼠尾草绿 · 疏朗编辑式（最终方向的前身） |
| `preview-blue.webp` | B · 雾蓝灰 · 侧栏目录式 |
| `preview-oat.webp` | C · 燕麦米 · 纵向阅读式 |
| `preview-plum.webp` | D · 灰紫 · 首屏大图式 |
| `preview-comparison.webp` | 方案对比 |
| `logo-compare.webp` | 导航标志两版对比（书签天线 / 宽版书签，**历史方案**） |
| `logo-on-site.webp` | 历史标志在导航中的效果 |
| `logo-in-navigation.webp` | 历史标志导航效果 |
| `logo-bookmark-32-navigation.webp` | 32px 书签标志导航效果 |
| `logo-widescreen-navigation.webp` | 宽版书签标志导航效果 |
| `logo-tv-cutout.webp` | 电视镂空方案 |
| `logo-tv-cutout-dots.webp` | 电视镂空 + 圆点眼睛 |
| `logo-tv-cutout-eyes.webp` | 电视镂空 + 简笔眼睛 |
| `logo-dots-skins.webp` | 圆点方案在不同配色下的效果 |
| `logo-dots-on-site.webp` | 圆点方案上站效果（当前标志的前身） |

**这些是历史记录，不是当前规范。** 正式标志以 `docs/assets/brand/logo/` 为准。

原型源文件：

| 文件 | 说明 |
| ---- | ---- |
| `previews/sage/dist/index.html` | 四方案对比页 |
| `previews/sage/dist/logo-compare.html` | Logo 对比页 |
| `previews/sage/dist/theme.css` | 四套配色变量 |
| `previews/sage/dist/preview.js` | 交互与布局切换 |
| `previews/sage/dist/videos.js` | 示例视频数据 |

直接用浏览器打开 `index.html` 即可查看。页面依赖 Tailwind 浏览器版 CDN 与 B 站封面外链，离线时布局仍在、样式可能不完整。

## 生成命令

以下命令在 `web/` 目录执行（`sharp` 来自 Next.js 依赖，无需额外安装）。

**从 SVG 生成 favicon**

```bash
node - <<'EOF'
const sharp = require("sharp");
const svg = "../docs/assets/brand/logo/logo-mark-light.svg";
const out = "../docs/assets/brand/logo";
(async () => {
  for (const s of [16, 32, 180, 512]) {
    await sharp(svg).resize(s, s).png({ compressionLevel: 9 }).toFile(`${out}/favicon-${s}.png`);
  }
})();
EOF
```

**压缩预览截图为 WebP**

```bash
node - <<'EOF'
const sharp = require("sharp");
const fs = require("fs");
const src = "../previews/sage/dist";
const out = "../docs/assets/brand/previews";
(async () => {
  for (const f of fs.readdirSync(src).filter((f) => f.endsWith(".png"))) {
    const q = f.startsWith("logo-") ? 90 : 80;
    await sharp(`${src}/${f}`).webp({ quality: q, effort: 6 }).toFile(`${out}/${f.replace(/\.png$/, ".webp")}`);
  }
})();
EOF
```

## 命名规则

- 全部小写 kebab-case，禁止中文、空格、驼峰
- Logo：`logo-mark-{light|dark|mono-black|mono-white}.svg`
- 图标：`favicon-{尺寸}.png`、`icon-{尺寸}-{用途}.png`
- 预览：`preview-{方案}.webp`、`logo-{变体}.webp`
- 截图：`home-{light|dark}.png`
- 新增物料必须使用可读的英语语义名，不用 `image1.png`、`final-final.png`

## 来源与许可

| 物料 | 来源 | 许可 |
| ---- | ---- | ---- |
| Logo、favicon、图标 | 项目原创 | 随项目使用；转载保留来源 |
| 品牌与设计文档 | 项目原创 | CC BY 4.0（见 `NOTICE.md`） |
| 字体 | 系统字体栈，不随仓库分发字体文件 | 各自字体许可 |
| 视频封面 | 哔哩哔哩 CDN，仅引用 | 版权归 UP 主与哔哩哔哩，不转存、不二次分发 |
| 探索截图中的封面 | 同上 | 仅作设计记录，不单独对外分发 |
| 公众号二维码 | 项目作者公开联系方式 | 仅用于站点页脚展示 |

## 维护清单

- [ ] 周更后检查 `web/public/og.png` 数字是否与 `web/public/data/meta.json` 一致
- [ ] 周更后同步 `docs/assets/home-*.png`
- [ ] 改 Logo 时同步 `Logo.tsx`、`icon.svg`、`docs/assets/brand/logo/`
- [ ] 改配色时同步 `globals.css`、`docs/brand/design-tokens.md`、`logo-mark-*.svg`
- [ ] 新增物料后更新本文件清单
