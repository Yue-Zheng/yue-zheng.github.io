# Yue Zheng · Personal Research Archive

个人学术主页 V1.0，采用 Analog × Macintosh 风格。网站由原生 HTML、CSS 和 JavaScript 实现，可直接静态托管。

## 本地预览

在仓库根目录启动静态服务器。

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

在浏览器中打开 [本地预览](http://127.0.0.1:8000/)。按 `Ctrl+C` 可停止服务器。

## GitHub Pages

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，发布分支设为 `main`，目录设为 `/(root)`。根目录的 `.nojekyll` 让 GitHub Pages 直接提供静态文件。 [GitHub Pages 发布源文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 文件结构

| 路径 | 用途 |
| --- | --- |
| `index.html` | 首页各板块、导航锚点和待补内容 |
| `assets/css/style.css` | 本地字体、版式、窗口样式、响应式布局和减少动态效果设置 |
| `assets/js/main.js` | 移动端菜单的展开、收起和键盘焦点处理 |
| `assets/fonts/` | Maple Mono Normal v7.9 的官方 Regular 和 Bold WOFF2 及 SIL Open Font License |
| `assets/images/` | 个人照片、科研示意图和论文预览图 |
| `assets/icons/workstation.svg` | 导航和浏览器标签页的工作站图标 |
| `files/` | CV PDF 等下载文件目录 |
| `.nojekyll` | 禁用 GitHub Pages 的 Jekyll 构建 |

## 替换占位内容

- 在 `index.html` 中更新个人简介、研究陈述、论文、日志和经历。更换个人照片时，将新文件放入 `assets/images/`，更新图片路径、宽高、替代文本和窗口标题。
- 新增论文时，在 `.publication-list` 中添加条目，并更新列表上方的数量。将预览图放入 `assets/images/`，在对应的 `.teaser-image` 中填写图片相对路径和替代文本。图片会按原比例显示在色条右侧，可通过 `--teaser-aspect-ratio` 调整框的比例。
- Email、Google Scholar 和 GitHub 的地址可在 `index.html` 的 `.profile-links` 中更新。已确认的论文资源链接放在对应的 `.publication-links` 中。
- 把确认后的 CV PDF 放进 `files/`，例如 `files/cv.pdf`。在 Education & Experience 板块将 `CV PDF pending.` 替换成指向 `./files/cv.pdf` 的下载链接。头部 CV 入口指向该板块。
- 站内文件使用相对路径。字体取自 [Maple Mono v7.9 官方发行版](https://github.com/subframe7536/maple-font/releases/tag/v7.9)的 `MapleMonoNormal-Woff2.zip`，保留随包分发的授权文件。
