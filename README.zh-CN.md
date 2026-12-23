<div align="center">
  <img src="assets/icon-ark.png" width="116" alt="DELTA // Ark-Zero emblem" />
  <h1>DELTA // Ark-Zero</h1>
  <p><strong>曜石为底，冷钢为骨，一道猩红为信号。</strong></p>
  <p>一个为 DeepSeek Harness 的 Delta 桌面外壳而作的、同人性质的暗色终端 <strong>UI 设计系统</strong>。</p>

  [在线预览](https://vosski064.github.io/delta-ark-ui/) · [设计系统文档](docs/DESIGN_SYSTEM.md) · [主题 CSS](theme/delta-ark/theme.css) · [English](README.md)
</div>

<p align="center">
  <img src="https://img.shields.io/badge/UI_%E8%AE%BE%E8%AE%A1%E7%B3%BB%E7%BB%9F-v1.0-FF1E3C?style=flat-square&labelColor=050608" alt="UI design system v1.0">
  <img src="https://img.shields.io/badge/%E6%A8%A1%E5%BC%8F-Obsidian_%2F_Titanium-A8B6CC?style=flat-square&labelColor=050608" alt="Obsidian and titanium modes">
  <img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF%E8%AF%81-MIT-EDF2F8?style=flat-square&labelColor=050608" alt="MIT licence">
</p>

![DELTA // Ark-Zero 暗色终端设计系统](docs/screenshots/hero.png)

## 这是什么？

**DELTA // Ark-Zero** 是一层视觉设计：把聊天工作区变成一座披甲终端——半透明曜石阅读面悬在
猩红奇点辉光之上，冷钢发丝线负责结构，只留一种高热的强调色负责指路。

它融合两条设计血脉：**Delta** 的银白光子流、几何秩序与钛金属质感，以及 **Ark-Zero** 的极致
深渊黑、冷钢装甲与猩红恶意信号。最终产物是一套完整的双模式语义 token、对宿主界面的装甲化
组件处理、一组原创徽记资产，以及一个零依赖的静态交互展示页。

> **同人设计研究。** 与东映、石森制作、DeepSeek、微软及其他任何权利方均无关联，也未获其背书。

### 亮点

- **曜石，而非深灰。** 多层半透明黑、高位猩红辉光与冷钢地面，让暗色有纵深，不是一块平涂。
- **只保留一种信号色。** 猩红只用于焦点、激活光轨、链接、错误，以及“发送 / 执行”那一下不可逆动作；正文永远是中性的光子银白。
- **机加工般的部件。** 2 → 6 → 8 → 10 px 的紧凑圆角梯度、不对称气泡尖角、内嵌钢质高光，让每个控件都像一枚精密零件。
- **天生的双模式。** 暗色 Obsidian 是主形态；亮色 **Smart Brain Titanium** 是一套完整的亮色 token 映射，而不是简单反相。
- **零依赖展示页。** 三个静态文件（HTML / CSS / JS）就装下了整套系统：色板、字体样张、组件装甲、可折叠的遥测 HUD 和一块字符雨画布。不加载外部字体、统计或依赖。
- **可直接使用的主题样式。** [`theme/delta-ark/theme.css`](theme/delta-ark/theme.css) 是实际使用的 36.8 KB 生产 CSS：153 个语义别名、亮暗双模式、纯本地、无网络请求。

### 一览

| | |
| --- | --- |
| **设计系统** | DELTA // Ark-Zero · v1.0 · 2026-12-23 |
| **宿主** | DeepSeek Harness（DSH）的 Delta 桌面外壳 |
| **模式** | Obsidian（暗，主形态）· Smart Brain Titanium（亮） |
| **主题体量** | 153 个 `--dsw-*` 别名 · 768 行 · 36.8 KB · 无 `url()`、无 `@keyframes` |
| **展示页** | `preview/index.html` + `preview/styles.css` + `preview/app.js` |
| **美术** | `assets/` 内的原创 SVG 徽记、水印与 PNG 图标 |
| **许可** | MIT —— 见 [`LICENSE`](LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) |

## 界面一瞥

![由同一套 token 搭建的装甲工作区](docs/screenshots/interface.png)

展示页里的桌面界面由同一套 token 手工搭建：深玻璃会话侧栏、安静的中性银白阅读列、带 2 px
猩红边的工具卡、固定在角落的遥测仪表。

<table>
  <tr>
    <td width="58%"><img src="docs/screenshots/telemetry.png" alt="遥测 HUD 的展开与收起状态"></td>
    <td width="42%"><img src="docs/screenshots/light.png" alt="Smart Brain titanium 亮色模式"></td>
  </tr>
  <tr>
    <td align="center"><sub>遥测 HUD（演示数据）</sub></td>
    <td align="center"><sub>Smart Brain titanium —— 亮色模式</sub></td>
  </tr>
</table>

### 三十秒看懂设计语言

| Token | 暗色 Obsidian | 亮色 Titanium | 用途 |
| --- | --- | --- | --- |
| 画布 | `#030305` | `#E7ECF3` | 根背景 |
| 一级文字 | `#EEF2F7` | `#0A0D14` | 正文、标题 |
| 二级文字 | `#B2BCCB` | `#343C4D` | 导语、说明 |
| 冷钢 | `#A8B6CC` | `#637086` | 结构、图标、低对比装饰 |
| 光子 / 墨 | `#EDF2F8` | `#0F131C` | 主要强调板 |
| 猩红核心 | `#FF1E3C` | `#C90A28` | 焦点环、激活光轨、链接 |
| 高热信号 | `#FF3856` | `#B80824` | 品牌强调、悬停 |
| 成功 / 警告 / 错误 | `#5CE0A8` / `#F5B95A` / `#FF4D6A` | `#0E8758` / `#C47A12` / `#B80824` | 仅用于状态 |

**字体：** Bahnschrift 负责标题与界面，Cascadia Mono 负责代码与遥测，所有会变化的数字都用等宽
表格数字。**形状：** 2 px 气泡尖角 · 6 px 控件 · 8 px 面板 · 10 px 输入舱。**对比度实测：** 暗色
一级正文 18.33 : 1，高热信号在曜石上 5.84 : 1。

完整的设计推演、token 映射、组件规格、动态设计与无障碍说明，见
**[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)**（英文）。

## 仓库地图

```text
delta-ark-ui/
├─ preview/                 零依赖的静态展示页（同时部署为 GitHub Pages）
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ theme/delta-ark/
│  ├─ theme.css             Delta 桌面外壳实际使用的主题 CSS
│  └─ theme.json            主题元数据
├─ assets/                  原创徽记、水印与 PNG 图标
├─ docs/
│  ├─ DESIGN_SYSTEM.md      设计理念 + 技术参考
│  └─ screenshots/          展示页截图（仅含演示内容）
├─ THIRD_PARTY_NOTICES.md   致谢、字体与同人创作声明
├─ README.md                English
└─ LICENSE                  MIT
```

## 运行预览

**直接看：** [vosski064.github.io/delta-ark-ui](https://vosski064.github.io/delta-ark-ui/)

**在本地：** 克隆仓库后直接双击 `preview/index.html` 即可，纯静态页、无需构建。也可以在仓库根目录起一个静态服务器：

```bash
git clone https://github.com/vosski064/delta-ark-ui.git
cd delta-ark-ui
python -m http.server 8080
# 打开 http://localhost:8080/preview/
```

展示页有三个小交互：

- 右上角 **◐ / ◑** 切换 Obsidian 暗色与 Titanium 亮色，并记住选择；
- 点击**遥测条**，折叠 / 展开遥测 HUD；
- 700 px 以下自动变为单列布局，并带有可用的移动端导航抽屉。

字符雨、徽记轨道、遥测波形都会响应 `prefers-reduced-motion`。

## 使用这套主题

`theme/delta-ark/` 是给 Delta 桌面外壳主题加载器准备的可直接复制目录：

1. 把整个 `theme/delta-ark/` 复制进 Delta 安装目录的 `themes/`；
2. 让外壳读取各主题目录的 `theme.json`，并按文件名顺序用
   `webContents.insertCSS(css, { cssOrigin: 'user' })` 注入 CSS；
3. 在主题菜单选择 **DELTA // Ark-Zero · 亚克德尔塔**。

这份 CSS 基于 DSH 的 `--dsw-*` token 层，以及少量已记录的 DOM 钩子（输入舱、侧栏、消息气泡、工具卡、弹窗等）。
它不是可以 `npm install` 的独立插件，Delta 外壳本身也不在本仓库中分发；
[theme/README.md](theme/README.md) 给出了目录契约、接入方式与兼容性说明。DSH 大版本升级后请重新检查钩子。

## 致谢与声明

设计、CSS、徽记与文档：**vosski064**（2026）。token 映射思路与 MIT 许可署名见
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

DELTA // Ark-Zero 是受 **《假面骑士 555》Delta** 与 **《假面骑士 Zero-One》Ark-Zero** 启发的非官方同人设计研究。
假面骑士及相关名称、角色、设计归各权利方所有；DeepSeek、DeepSeek Harness 及 DSH 标识归 DeepSeek 所有；
Microsoft、Windows、Bahnschrift、Segoe、Cascadia 为微软标识，本仓库只引用系统字体名称，不附带字体文件。
本项目不获任何权利方赞助、批准或背书。

## 许可

本仓库中原创的代码、美术与文档以 [MIT License](LICENSE) 发布。第三方致谢列于
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
