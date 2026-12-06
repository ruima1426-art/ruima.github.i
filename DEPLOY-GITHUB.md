# 用 GitHub Pages 发布这份邀请函

## 当前已部署

网站已经发布在：

```text
https://ruima1426-art.github.io/ruima.github.i/
```

批量生成邀请函：

```text
https://ruima1426-art.github.io/ruima.github.i/create.html
```

仓库实际名称是 `ruima.github.i`（最后是 `.i`，不是 `.io`）。

## 1. 上传文件

解压 `github-pages-deploy.zip`。

打开你的 GitHub 仓库首页：

```text
https://github.com/ruima1426-art/ruima.github.i
```

点 **Add file → Upload files**，把解压后里面的**所有文件和 assets 文件夹**拖进去。

注意：要让 `index.html` 直接出现在仓库根目录，不要再套一层 `birthday-invitation` 文件夹。

上传后点 **Commit changes**。

## 2. 打开 Pages

进入仓库：

```text
Settings → Pages（页面）
```

按截图里的位置设置：

- Source / 来源：**Deploy from a branch（从分支部署）**
- Branch / 分支：**main**
- Folder / 文件夹：**/ (root)**
- 点 **Save**

等 1～3 分钟，刷新页面。

## 3. 你的网址

当前仓库名是 `ruima.github.i`，所以网址是：

```text
https://ruima1426-art.github.io/ruima.github.i/
```

如果以后把仓库改名为 `ruima1426-art.github.io`，网址会变成根域名：

```text
https://ruima1426-art.github.io/
```

以 GitHub Pages 页面顶部显示的 “您的网站将发布在……” 为准。

## 4. 批量生成专属链接

网站部署成功后，打开：

```text
你的网址/create.html
```

输入朋友们的名字，生成并复制每个人的专属链接。

## 常见问题

### 页面显示 404

- 确认 `index.html` 在仓库根目录，不在子文件夹里；
- 确认 Pages 分支是 `main`、目录是 `/ (root)`；
- 刚点完 Save 需要等 1～3 分钟；
- 如果仓库是私有仓库，GitHub Pages 可能需要付费账户；最稳妥是先把仓库设为 Public（公开）。

### 样式或音乐没加载

确认仓库根目录有 `assets` 文件夹，且里面有：

```text
wood.jpg
paper.jpg
night.jpg
berry.mp3
berry.m4a
```

### 微信里没有自动播放

iOS 微信会拦截网页自动播放。第一次点信封后音乐就会开始，右上角按钮可以随时开关。

### 发给朋友后想改名字

单个链接可以用：

```text
你的网址/?to=小雅
```

或者让对方打开后，点信纸上的铅笔图标修改。
