<p align="center">
  <img src="./docs/assets/img/home.png" alt="react-handless-ui 文档站" width="100%">
</p>

<h1 align="center">react-handless-ui</h1>

<p align="center">
  <b>交互逻辑归我们，界面归你。</b><br>
  一个不带任何默认样式的 React 无头组件库。
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/react-handless-ui"><img src="https://img.shields.io/npm/v/react-handless-ui.svg" alt="Version"></a>
  <a href="https://zxl20070701.github.io/toolbox/#/npm-download?packages=react-handless-ui&interval=7"><img src="https://img.shields.io/npm/dm/react-handless-ui.svg" alt="Downloads"></a>
  <a href="https://github.com/handless-ui/react-handless-ui"><img alt="GitHub stars" src="https://img.shields.io/github/stars/handless-ui/react-handless-ui?style=social"></a>
  <img src="https://img.shields.io/badge/CSS-0%20default-2b4bf2" alt="0 default CSS">
</p>

---

## 它是什么

开关、单选、多选、输入框与弹出层——这些控件真正麻烦的从来不是外观，而是状态怎么走、点击怎么节流、焦点怎么切换、数组怎么同步。

`react-handless-ui` 只做后一半：组件渲染语义化的 `ui-*` 标签，把当前状态写在 `class` 上，**不带一行默认样式**。外观交给你的 CSS、Tailwind、CSS-in-JS 或设计系统决定。

```tsx
import { useState } from "react";
import { UiSwitch } from "react-handless-ui";

function NightMode() {
    const [on, setOn] = useState(false);

    return (
        <UiSwitch value={on} onChange={next => setOn(next)}>
            夜间模式
        </UiSwitch>
    );
}
```

渲染结果：

```html
<ui-switch class="ui-switch off">夜间模式</ui-switch>
```

你要做的，只是给 `.ui-switch` 和 `.on / .off` 写两条规则。

## 为什么是无头

- **零默认样式**：没有 `!important` 覆盖、没有优先级战争，也没有需要「先重置再重写」的皮肤。
- **状态即 class**：`on`、`checked` 等状态直接落在根元素上，选择器可预测，样式可测试。
- **逻辑是真的**：开关点击有节流；RadioGroup / CheckGroup 通过 Context 通信；输入框聚焦显示原始值、失焦才格式化。
- **TypeScript 优先**：全部组件带类型声明，受控与非受控用法都有提示。
- **无额外依赖**：只依赖 React 本身，不引入样式运行时。

## 安装

```bash
npm install --save react-handless-ui
```

## 快速上手

```tsx
import { useState } from "react";
import { UiRadioGroup, UiRadio } from "react-handless-ui";

function Shipping() {
    const [value, setValue] = useState("standard");

    return (
        <UiRadioGroup value={value} onChange={next => setValue(next)}>
            <UiRadio value="standard">标准配送</UiRadio>
            <UiRadio value="express">加急配送</UiRadio>
        </UiRadioGroup>
    );
}
```

> **注意**：本库是纯组件集合，没有插件机制。请使用具名导入（`import { UiSwitch } from "react-handless-ui"`），不要写 `app.use(ReactHandlessUI)`。

## 文档

文档站包含每个组件的**可交互 demo、属性表、真实渲染结构、配套样式示例与无障碍说明**，并按访问方式自动选择运行时：本地（`file://`、`localhost`）直接用仓库里的构建产物与 `node_modules`，线上（GitHub Pages 等）自动走 CDN（unpkg，失败时依次回退 jsdelivr、npmmirror）。因此 `docs/` 可以单独发布，本地打开也不需要联网。

改文档在 `apis/`（见 [`apis/README.md`](./apis/README.md)），本地预览 `npm run docs:dev` 后打开 <http://localhost:20001/docs/>。

**入口： [`docs/index.html`](https://handless-ui.github.io/react-handless-ui/)**

| 组件 | 文档 | 说明 |
| --- | --- | --- |
| Switch | [开关](https://handless-ui.github.io/react-handless-ui/components/switch.html) | 两个互斥状态间切换，点击带节流 |
| RadioGroup / Radio | [单选](https://handless-ui.github.io/react-handless-ui/components/radio.html) | 一组互斥选项，Context 通信 |
| CheckGroup / Check | [多选](https://handless-ui.github.io/react-handless-ui/components/check.html) | 字符串数组，选中项增减 |
| Input | [输入框](https://handless-ui.github.io/react-handless-ui/components/input.html) | 聚焦原始值、失焦格式化、`pipe` 过滤 |
| Popup | [弹出层](https://handless-ui.github.io/react-handless-ui/components/popup.html) | 全屏 fixed，300ms 淡入淡出 |

指南：[安装与引入](https://handless-ui.github.io/react-handless-ui/guide/installation.html) · [样式约定](https://handless-ui.github.io/react-handless-ui/guide/styling.html)

<p align="center">
  <img src="./docs/assets/img/switch.png" alt="Switch 组件文档页" width="100%">
</p>

## 版本

当前 `v0.5.0`，本版本补齐折叠与数据类组件（Collapsible、Accordion、Tabs、Tree、VirtualList、InfiniteScroll、Cascader、TreeSelect），并修复 TreeSelect / Cascader 未受控时点击不展开的问题。历史版本记录见仓库根目录的 `CHANGELOG`。

<p align="center">
  <a href="https://nodei.co/npm/react-handless-ui"><img src="https://nodei.co/npm/react-handless-ui.png?downloads=true&amp;downloadRank=true&amp;stars=true" alt="npm"></a>
</p>

## 生态

同系列还有基于 Vue 3 的 [`vue-handless-ui`](https://github.com/handless-ui/vue-handless-ui)，以及在其之上提供默认主题的跨端组件库 [`OteUI`](https://github.com/handless-ui/OteUI)。

## License

MIT License

Copyright (c) [zxl20070701](https://zxl20070701.github.io/notebook/home.html) 走一步，再走一步
