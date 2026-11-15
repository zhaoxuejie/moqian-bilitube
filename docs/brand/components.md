# 组件规格

本文档描述站点当前使用的组件与样式约定。类名对应 `web/app/globals.css`，结构对应 `web/components/` 与页面文件。

**通用规则**

- 所有颜色、字体、圆角引用 [design-tokens.md](design-tokens.md) 中的令牌，不写死值
- 交互态统一：hover 变色 / 变边框，`focus-visible` 为 `1px solid var(--accent)`、偏移 `3px`
- 过渡统一 `0.16s–0.2s ease`；封面放大例外，`0.7s`
- 层级靠底色、发丝线与留白建立，**不加投影**（例外见令牌文档第 6 节）

## 1. 品牌锁定组合

```html
<a class="brand">
  <svg class="logo">…</svg>
  <span class="brand-name">BiliTube</span>
  <span class="brand-sub">AI 视频精选</span>
</a>
```

| 项 | 规格 |
| ---- | ---- |
| 标记 | 30 × 30（`<Logo size={30} />`），颜色 `var(--accent)` |
| 品牌名 | `--serif`，20px，行高 1，字距 -0.01em |
| 副标题 | 11px，字距 0.08em，`--ink-4`，左侧 11px 内边距 + 1px 分隔线 |
| 间距 | 标记与文字 10px |
| 响应式 | ≤720px 隐藏副标题 |

## 2. 吸顶导航

`header.site-header` → `.shell` 内左右分布。

| 项 | 规格 |
| ---- | ---- |
| 高度 | `var(--header-h)`，64px；≤720px 为 56px |
| 背景 | `color-mix(in srgb, var(--paper) 88%, transparent)` + `backdrop-filter: saturate(150%) blur(14px)` |
| 分隔 | 底部 1px `var(--line)` |
| 左侧 | 品牌锁定组合 |
| 右侧 | `.site-nav`，13px，`--ink-3`；hover 变 `--ink`；计数 12px，左侧分隔线 |
| 吸顶补偿 | `html { scroll-padding-top: calc(var(--header-h) + 20px) }` |

## 3. 主题切换

`button.theme-toggle`：30 × 30 圆钮，1px `--line` 描边，`border-radius: 999px`，内嵌月亮 / 太阳图标。

| 状态 | 表现 |
| ---- | ---- |
| 默认 | `--ink-3` 图标，淡墨底（`color-mix(ink 4%)`） |
| hover | 图标 `--ink`，描边 `--ink-4`，底 `color-mix(ink 8%)` |
| 点击 | 写 `data-theme` + `localStorage["bilitube:theme"]`，首帧脚本防闪 |

必须带 `aria-label`（如「切换到深色模式」），图标 `aria-hidden`。

## 4. 首屏

结构：`.hero > .hero-grid`，左侧主张、右侧浅翠绿面板。

### 左侧主张

| 元素 | 规格 |
| ---- | ---- |
| `.hero-caption` | 11px，字距 0.18em，全大写感，`--accent`，前置 24 × 1px 短线 |
| `h1` | Display 级（见令牌文档），衬线 500，数字与关键词用 `.brand-text`（`--accent`） |
| `.hero-lede` | 15px / 1.9，`--ink-3`，两行短句 |
| `.btn-primary` | 主按钮，`--accent` 底 + `--surface` 字，圆角 5px，内边距 12 × 20px，右侧 26px 间隔放 `↗`；hover 变 `--accent-ink` |
| `.hero-hint` | 12px，`--ink-4`，与按钮同一行 |

### 右侧指标面板

`.hero-aside`：`--accent-wash` 底，圆角 8px，内边距 30 × 34px。

| 元素 | 规格 |
| ---- | ---- |
| `.aside-caption` | 11px，字距 0.16em，`--accent` |
| `.aside-statement` | 18px / 1.85，500，`--ink` |
| `.aside-metrics` | 2 × 2 网格，上方 1px `color-mix(accent 18%)` 分隔线 |
| `dd` | 28px，`tabular-nums`，单位 12px `--ink-3` |
| `dt` | 11.5px，`--ink-3`；DOM 顺序 `dt` 在前，视觉用 `column-reverse` 翻转 |

## 5. 发现区

### 区块头

`.discover-head`：上边框 1px `--line`，标题 23px / 500，说明 13.5px `--ink-3`，右侧放搜索框。

### 搜索框

`.search-box`：1px `--line` 边框，圆角 5px，`--surface` 底，内边距 11 × 14px。

| 状态 | 表现 |
| ---- | ---- |
| 默认 | 左侧 14px 搜索图标，占位符 `--ink-4` |
| 聚焦 | `:focus-within` 边框变 `--accent`，输入框自身无 outline |
| 快捷键提示 | 右侧 `.kbd`：10px 等宽、1px 边框、圆角 3px，内容为 `/` |

按 `/` 聚焦搜索框；输入时实时过滤。

### 主题筛选

`.topics` 为可换行容器，默认 `max-height: 42px` 只显示一行；`.topics.open` 展开到 460px，`0.3s` 过渡。

`.chip`：13px，圆角 5px，透明底，`--ink-3`。

| 状态 | 表现 |
| ---- | ---- |
| hover / 选中 | `--accent-wash` 底 + `--accent-ink` 字 |
| 选中标记 | `data-active="true"` |
| 计数 | `.chip-count`，11px，`--ink-4`；选中时用 accent-ink 的 62% 透明 |

`.topic-toggle`：12px，`--accent`，无边框，文案「展开全部 / 收起」。
`.reset`：12px，`--accent`，用于清空筛选，跟在列表计数后。

## 6. 头条推荐

`.featured-card`：`--accent-wash` 底，圆角 8px，内边距 20px；≥1024px 变两栏（`1fr / 1fr`，`gap: 40px`，内边距 28px）。

| 元素 | 规格 |
| ---- | ---- |
| `.feature-label` | 11px，字距 0.12em，`--accent-ink`，前置 20 × 1px 短线；文案「本期推荐」 |
| `.feature-title` | 20px（桌面 25px）/ 1.55 / 500，hover 变 `--accent-ink` |
| `.feature-why` | 14px / 1.85，`--ink-2`，两行以内 |
| `.feature-meta` | 12px，`--ink-3`，UP 主、时长、分区等 |
| `.feature-foot` | 左右分布：`.feature-tag`（难度标签，`--surface` 62% 底，圆角 3px）+ `.feature-score`（20px `--accent`，`/ 100` 12px） |

封面与卡片同级，hover 时封面 `scale(1.03)`。

## 7. 视频卡片

`.card` 是整卡链接（`<Link>`），封面是视觉主角。

| 元素 | 规格 |
| ---- | ---- |
| `.cover` | `16 / 9`，圆角 7px，`--accent-wash` 底，内描边 1px `color-mix(ink 7%)` |
| 封面图 | `object-fit: cover`，`loading="lazy"`，`referrerPolicy="no-referrer"`；hover `scale(1.03)` |
| 无封面 | `.cover-empty` 居中显示判断语或「无封面」，12px `--ink-3` |
| `.duration` | 右下 10px，`--overlay` 底 + `--on-overlay` 字，11px，圆角 3px |
| `.card-eyebrow` | 11px，`--accent`，主题名 + 12 × 1px 短线分隔 |
| `h3` | 16px / 1.6 / 500，固定 `min-height: 3.2em`，最多两行；hover 变 `--accent` |
| `.card-why` | 13px / 1.8，`--ink-3`，固定 `min-height: 3.6em`，两行截断 |
| `.card-meta` | 上边框 1px `--line-soft`；UP 主 12px 可省略号截断；右侧综合分 13px `--accent` + 11px 单位 |

标题与判断固定高度，保证同一行卡片的 meta 基线对齐。

## 8. 列表头与排序

`.list-head`：左侧标题 16px / 500 + 计数 12px；右侧 `.list-sort`（`role="tablist"`）。

`.list-sort button`：12.5px，`--ink-3`；选中 `data-active="true"` 变 `--ink`，下方 1px `--accent` 下划线（伪元素）。

## 9. 分页

`.pagination`：居中，按钮最小 34 × 34px，圆角 3px，12.5px，`tabular-nums`。

| 状态 | 表现 |
| ---- | ---- |
| 默认 | 透明底，`--ink-3` |
| hover | 1px `--line` 边框 + `--ink` 字 |
| 当前页 | `--ink` 底 + `--paper` 字，500 |
| 禁用 | 透明度 0.28，`cursor: not-allowed` |
| 省略 | `.gap`，22px 宽，不可选中 |

左右箭头用 `.arrow`，`aria-label` 标明「上一页 / 下一页」。

## 10. 骨架屏

`.skeleton`：`shimmer` 动画 1.6s 呼吸；`.cover` 与 `.bar` 用 `--skeleton`；`.bar` 高 11px、圆角 2px，`.long` 88%、`.short` 52%。

骨架容器加 `aria-hidden="true"`，不朗读占位内容。

## 11. 空状态

`.empty-state`：上下 90px，居中，`--ink-3`；标题 20px 衬线 600，`--ink`。用于筛选无结果。

## 12. 详情页

### 头部

| 元素 | 规格 |
| ---- | ---- |
| `.crumbs` | 12px，`--ink-4`，分隔符 `/`；链接 hover 变 `--accent` |
| `h1` | `clamp(26px, 3.2vw, 38px)`，衬线 600，最大 26em |
| `.subline` | 12.5px，`--ink-3`，`tabular-nums`；分隔用 3px 圆点 |

### 正文布局

`≥1024px`：`.detail-body` 为 `1fr + 316px`，右侧 48px 间隔；`<1024px` 单列。

### 播放器

`.player`：`16 / 9`，`--player` 底，圆角 4px，内描边 1px 半透明黑；iframe 铺满、无边框。使用 B 站官方播放器，`danmaku=0`、`autoplay=0`。

### 右侧栏

`.rail` 吸顶（`top: calc(var(--header-h) + 26px)`），块之间 1px `--line-soft` 分隔。

| 元素 | 规格 |
| ---- | ---- |
| `.label` | 11.5px，700，字距 0.14em，全大写感 |
| `.scoreline .num` | 46px 衬线，`tabular-nums`，字距 -0.03em |
| `.bar` | 三列 `46px / 1fr / 40px`，11.5px；轨道 4px 高、圆角 2px、`color-mix(ink 10%)`；默认填充 `--ink-3`，`.hi` 类用 `--accent` |
| `.score-legend` | 11px，`--ink-4`，文案「内容 40% · 互动 60%」 |
| `.kv` | 两列 `62px + 1fr`，13px；`dt` 12px `--ink-4` |
| `.actions` | 次按钮组，间距 10px |

### 次按钮

`.btn`：1px `--line` 边框，圆角 5px，内边距 8 × 16px，12.5px，`--ink-2`。

| 状态 | 表现 |
| ---- | ---- |
| hover | 边框与文字变 `--ink` |
| `.active` | 边框 `--accent`、字 `--accent-ink`、底 `--accent-wash`（收藏态） |
| 外链图标 | hover 时 `translate(2px, -2px)` |

### 编辑手记

`.notes`：上方 1px `--ink` 粗分隔（46px 间距 + 34px 内边距）。

| 元素 | 规格 |
| ---- | ---- |
| `.label` | 10.5px，字距 0.2em，`--accent` |
| `.pullquote` | `clamp(20px, 2.3vw, 27px)`，衬线 500，最大 30em |
| `.summary` | 14.5px / 1.85，`--ink-2`，最大 40em |
| `.kv` | 两列 `74px + 1fr` |

### 主题标签

`.topics-list a`：12px，1px `--line` 边框，圆角 5px，内边距 4 × 11px；hover 边框与文字变 `--ink`。

### 相关推荐

`.related`：上边框 1px `--line`；标题 11px、字距 0.14em、`--ink-4`；三列网格（≤720px 单列）。

## 13. 方法区

`.method`：整幅 `--accent-wash` 底色条带，上下色差分隔、不画线；上边距 64px，内边距 52 / 56px。

| 元素 | 规格 |
| ---- | ---- |
| `.method-grid` | `320px + 1fr`，间距 64px；≤1024px 单列 |
| `.method-label` | 10.5px，字距 0.18em，`--accent-ink` |
| `.method-title` | `clamp(22px, 2.2vw, 28px)`，衬线 600 |
| `.method-items` | 三列，间距 32px；编号 11px `--accent-ink`；标题 14px；正文 12.5px / 1.8 |

三条方法论编号 `01 / 02 / 03`，与页脚三列同轴。

## 14. 页脚

`.site-footer`：透明底、无上边框，与方法区靠色块边界自然分隔；内边距 40 / 30px。

| 元素 | 规格 |
| ---- | ---- |
| `.footer-grid` | `320px + 1fr`，间距 64px；12px / 1.85，`--ink-2` |
| `.footer-cols` | 三列，间距 32px |
| `h4` | 11.5px，700，字距 0.14em，`--ink` |
| `.footer-brand .mark` | 16px 衬线，标记 + 文字间距 8px |
| `.footer-base` | 上边框 1px `color-mix(accent 18%)`，11.5px，左右分布版权与更新时间 |
| 页脚链接 | `--accent-ink` + 32% accent 下划线；hover 变 `--ink` |

### 社交入口

`.social`：水平排列，间距 16px。

`.social-link`：12.5px，`--ink-3`，图标 13px；hover / focus 变 `--accent-ink`。

`.social-wechat`：hover 或点击弹出 `.social-qr` 浮层——宽 154px，`--surface` 底，1px `--line`，圆角 8px，投影 `0 10px 28px color-mix(ink 14%)`；二维码 132 × 132px，圆角 4px，下方 11.5px 说明。

## 15. 静态说明页

`.page`：上下内边距 44 / 72px；`h1` 用 H1（说明页）层级；`.page-lede` 14.5px / 1.9，最大 40em。

`.policy`：有序列表，`counter` 自动编号 `01 / 02 / …`；每项上边框 1px `--line-soft`，内边距 20px，左侧 38px 留给编号；标题 14px 600，正文 13.5px / 1.95。

`.page-contact`、`.page-qr`、`.page-meta` 沿用同一字号层级；二维码 104 × 104px，1px 边框，圆角 6px。

## 16. 响应式行为汇总

| 断点 | 变化 |
| ---- | ---- |
| `≤1024px` | 视频网格 3 → 2 列；首屏两栏收窄；详情侧栏下沉为两列；方法区 / 页脚单列 |
| `≤900px` | 主题筛选与排序改为同一行，主题区占满剩余宽度 |
| `≤720px` | 全局单列；导航隐藏计数与副标题；页脚堆叠；分页按钮缩小 |
| `prefers-reduced-motion` | 所有动画 / 过渡压到 0.001ms，关闭平滑滚动 |

## 17. 可访问性清单

- [ ] 所有可交互元素有可见 `:focus-visible`（accent 1px，偏移 3px）
- [ ] 图标按钮有 `aria-label`，装饰图标 `aria-hidden`
- [ ] 排序用 `role="tablist"`，分页容器有 `aria-label`
- [ ] 骨架屏、装饰线、分隔符 `aria-hidden`
- [ ] 封面图有 alt（视频标题）；无封面时显示文字占位
- [ ] 正文对比度 ≥ 4.5:1；`--ink-4` 仅用于非关键辅助信息
- [ ] 颜色不是唯一的状态表达（选中项同时有底色与文字色变化）
- [ ] 键盘可达：`/` 聚焦搜索，Tab 顺序与视觉顺序一致
