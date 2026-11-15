# 品牌与设计资产

本目录是 BiliTube 的品牌与设计资产留存区，用来回答三个问题：

1. **它是什么、凭什么信**——品牌定位、语气与文案规则
2. **长什么样**——颜色、字体、间距、组件规格
3. **素材在哪**——Logo、图标、分享图、设计探索原型的存放位置与使用规则

## 文档索引

| 文档 | 内容 |
| ---- | ---- |
| [brand-guidelines.md](brand-guidelines.md) | 定位、命名、语气、Logo 用法与禁用示例 |
| [design-tokens.md](design-tokens.md) | 色彩、字体、布局、圆角、动效令牌与对比度 |
| [components.md](components.md) | 导航、首屏、卡片、详情页、页脚等组件规格 |
| [assets.md](assets.md) | 物料清单、导出规格、生成命令、来源与许可 |

## 唯一真源

**设计令牌以 `web/app/globals.css` 的 `:root` 为准。** 本文档是镜像说明，不是第二份配置：

- 改颜色、字体、断点：先改 `globals.css`，再同步本目录文档
- 写组件样式：引用 `var(--token)`，不在组件里写十六进制或 `rgba()`
- 新增语义色（如成功 / 警告）：先补令牌，再在 [design-tokens.md](design-tokens.md) 登记

## 相关决策记录

这些 ADR 解释了「为什么是现在这样」，修改视觉方向前请先读：

| ADR | 主题 |
| --- | ---- |
| ADR-016 | 从「暗色卡片流」改为「编辑型策展版面」 |
| ADR-017 | 主色改为翠绿，配色收敛成单一令牌入口 |
| ADR-019 | 暗色模式：跟随系统 + 手动覆盖 |
| ADR-020 | 托管选型与域名（影响分享图、canonical 等物料） |

## 资产目录

```
docs/brand/                  ← 本目录，规格与规则
docs/assets/brand/logo/      ← Logo、favicon、触控图标
docs/assets/brand/previews/  ← 配色与 Logo 探索的压缩截图
previews/sage/               ← 设计探索静态原型源代码（HTML/CSS/JS）
```

## 维护节奏

- **每周数据更新后**：检查分享图 `web/public/og.png` 上的数字是否过期（见 [assets.md](assets.md#分享图)）
- **每次改视觉**：同步更新 `design-tokens.md` 与 `components.md`，并在 `architecture.md` 追加 ADR
- **新增物料**：按 [assets.md](assets.md#命名规则) 命名，登记清单
