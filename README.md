# 林知远 · 数字名片

一份纯静态的个人数字名片网页。深色编辑感版式、可翻转的 3D 名片、实时上海时间，以及复制邮箱、下载 vCard、分享等小功能。

**在线预览**：[chenlhlovecode.github.io/business-card](https://chenlhlovecode.github.io/business-card/)

![桌面端预览](preview.jpg)

## 打开方式

直接双击 `index.html` 即可浏览。也可以在当前目录启动任意静态服务器：

```bash
# Python
python -m http.server 8080

# 或 Node
npx serve .
```

然后访问 `http://localhost:8080`。

## 项目结构

```text
business-card/
├── index.html   页面内容与语义结构
├── styles.css   视觉、动效与响应式布局
├── script.js    名片翻转 / 3D 倾斜 / 复制 / vCard / 交互
└── README.md
```

无构建步骤、无外部依赖、无远程字体与图片，离线也能完整显示。

## 小交互

- 鼠标移到名片上：卡片会跟随指针轻微倾斜
- 点击名片空白处或「翻转名片」：查看背面联系方式
- 「复制邮箱」：复制 `hello@linzhiyuan.design`
- 「保存名片」：下载一份可导入通讯录的 `.vcf` 文件
- 背面「分享名片」：调用系统分享，或复制当前页面链接
- 滚动时：导航变为玻璃质感，进入浅色联系区后自动切换为浅色导航
- 尊重系统「减少动态效果」设置

## 换成你自己的信息

1. 在 `index.html` 中搜索 `林知远`、`Lin Zhiyuan`、`hello@linzhiyuan.design`、`+86 138 0000 6666`，替换为你的资料。
2. 在 `script.js` 顶部修改 `EMAIL`、`PHONE`、`WEBSITE` 三个常量；同时更新 `buildVCard()` 里的姓名、地址和社交信息。
3. 社交链接在 `index.html` 的 `.socials` 与 `.detail-links` 中修改。
4. 主题色在 `styles.css` 顶部的 `:root` 中调整：
   - `--acid`：荧光绿强调色
   - `--orange`：橙红点缀
   - `--cream`：浅色联系区
   - `--ink`：深色背景

## 部署

把整个 `business-card` 文件夹上传到 GitHub Pages、Netlify、Vercel 或任意静态托管即可，不需要服务端。
