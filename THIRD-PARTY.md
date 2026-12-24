# 第三方来源、许可证与选型记录

## 采用的成熟项目

### sapthesh/Birthday-V3

- 仓库：<https://github.com/sapthesh/Birthday-V3>
- 许可证：MIT（Copyright (c) 2025 Sapthesh V）
- 固定引用 commit：`89c1194f04b8ccc6bd3698a9f076519763c597c0`
- 采用部分：四步揭晓的交互思路（引导 → 信封 → 信 → 庆祝）、CSS 蛋糕结构、打字机、彩纸 / 气球 / 烟花的做法。
- 许可证原文：`LICENSE`（保持上游原文）。
- 本地获取：`git clone --depth 1 https://github.com/sapthesh/Birthday-V3.git`，仅用于阅读与二改，原始克隆在 `.work/birthday-research/`（不进入线上部署仓库）。

### 自托管字体（SIL OFL 1.1）

| 字体 | 用途 | npm 包 | 许可文件 |
| --- | --- | --- | --- |
| Noto Serif SC 900 | 中文标题（生日快乐、信纸标题、券面中文） | `@fontsource/noto-serif-sc` | `site/fonts/licenses/OFL-NotoSerifSC.txt` |
| Noto Sans SC 400 / 500 | 正文、按钮、说明 | `@fontsource/noto-sans-sc` | `site/fonts/licenses/OFL-NotoSansSC.txt` |
| Ma Shan Zheng 400 | 手写感装饰句、信末署名 | `@fontsource/ma-shan-zheng` | `site/fonts/licenses/OFL-MaShanZheng.txt` |
| DM Serif Display 400 | 金额数字、编号等拉丁字符 | `@fontsource/dm-serif-display` | `site/fonts/licenses/OFL-DMSerifDisplay.txt` |

四个字体仅用于本页出现的字符，经 fontTools `pyftsubset` 裁剪为 woff2，文件在 `site/fonts/`，原许可文本随字体一同保留。字体名称和版权归原作者所有；OFL 允许用于网页与子集化分发，保留本许可即可。

## 考虑过但未采用的候选

- **AJLoveChina/birthday**（约 877 星）：气球 + 逐行歌谣式生日祝福，未找到 LICENSE 文件，无法确认复用许可，不采用其代码。
- **Harmann60/Happy-Birthday**（MIT）：模板需要自行放入人物照片/视频，且依赖 Tailwind Play CDN、AOS、LightGallery、Google Fonts 等外部资源；在微信手机端加载慢、对国内网络不稳定，也违反「零外部依赖」目标，只作对比。
- **Shizu-ka/Birthday-Website**（约 93 星）：功能齐全但仓库无 LICENSE，不采用其代码。
- **naborajs/birthday-bloom**（MIT）：React 18 + Three.js + Framer Motion，体量大；对一个只需打开几屏的生日惊喜过重。
- **13060923171/birthday-present**（MIT）：依赖 Python Flask，静态托管无法直接运行，改造成本高于收益。
- 还搜索过「红包 css」「red envelope css」「hongbao animation」「微信红包 网页」等：找到的多为微信红包封面小程序/云开发（需要微信账号和业务侧资源，不是网页）、或没有明确许可证的小动画，没有可直接采用的「真实到账红包网页」现成组件；多数所谓红包网页只能模拟金额，不能让真实 21 元到账。

## 哪些是自写的薄胶

- **最后一步的「生日心意券」及红封揭晓样式**：这是本页专门设计的静态视觉，不涉及支付逻辑；没有现成的生日模板包含「发件人在微信发真钱、页面揭晓」这一段，因此自写。它明确写着钱在自己的微信聊天里，不伪装成微信官方红包或支付成功页。
- **`openWechatButton` 的桥接**：用微信内置浏览器公开的 `WeixinJSBridge.call('closeWindow')` 关闭页面回到聊天；不在微信环境下则显示文字提示。没有引入外部 SDK。
- **五步中文流程、文案、响应式布局与无障碍处理**：在 sapthesh 的结构上重做；不引入框架或构建工具。
- **字体子集脚本** `scripts/build-fonts.py`：只调用 fontTools 的 `subset`，把给定字符集生成 woff2，属参数化胶水。

## 托管

- 线上稳定链接使用 GitHub Pages（`ccz66608/birthday-surprise`，公开仓库），HTTPS 由 GitHub 提供。
- 也实测过 EdgeOne Makers 的匿名部署（`makers deploy --anonymous --site china`）：腾讯云 CLI 成功部署并给链接，但匿名预览在 1 小时后过期（`expiresAt` 时间戳可证），不能作为朋友明天打开的稳定链接，因此未作为最终地址。使用该 CLI 前核验了 npm 包名与官方文档（<https://pages.edgeone.ai/zh/document/edgeone-cli>）。
