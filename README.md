# Wanyue Zhang 个人主页

这是一个无需构建工具的静态主页，双击 `index.html` 或部署到 GitHub Pages 即可使用。

## 更新文字

打开 `content.js`，根据注释修改 `publications`、`projects`、`rewards`、`leadership`、`highlights`、`life` 和 `travel` 数组。每一项的 `zh` 是中文，`en` 是英文；论文链接写在 `links` 里，`icon` 可以写 `α`、`ar`、`⌘`、`▦` 等简短图标。

论文的 `theme` 会生成一张轻量的概览图。如果以后有论文正式 teaser 图，可以在 `script.js` 的论文模板中将它换成 `<img>`；没有真实图片时，当前的抽象概览图也会保持整齐的版式。

## 更新照片

1. 把照片放到 `assets/life/`（建议使用 `.jpg` / `.webp`，宽度 1200px 左右）。
2. 在 `content.js` 对应的 `life` 项中，把 `image` 改成例如 `assets/life/活动现场.jpg`。
3. 个人头像是 `assets/profile.png`，直接替换同名文件即可。
4. `rewards`、`leadership`、`highlights` 每一项都支持 `image` 字段；把照片放入 `assets/` 后填入路径，就会替换掉页面中的 `ADD PHOTO` 预留框。

## 更新旅行地图

在 `content.js` 的 `travel` 数组中复制一项，修改 `name`、`region`、`note`、`image`、`x` 和 `y`。`x` / `y` 是地图上的百分比位置（例如 `x: 85, y: 31`），保存后该地点会自动出现在全球地图上，点击标记可以切换照片和说明。

## 部署到 GitHub Pages

把整个文件夹上传到你的 GitHub 仓库，在仓库的 **Settings → Pages** 中选择 `Deploy from a branch`，分支选择 `main`、目录选择 `/ (root)`，保存后等待页面发布。

## 本地预览

在文件夹中启动一个本地静态服务器（任何简单的静态服务器均可），然后访问它显示的本地地址。修改文件后刷新浏览器即可看到更新。
