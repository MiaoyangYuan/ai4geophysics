# AI for Geophysics · 发布与编辑指南

这是一套用于 `ai4geophysics.my` 的静态网站源码。你可以在浏览器里使用 GitHub 编辑内容，并通过 GitHub Pages 发布；无需安装编程软件或购买云服务器。本指南从创建仓库开始，文件交付本身并不代表网站已部署。

推荐顺序：**上传文件 → 检查 GitHub 默认网址 → 在 GitHub 设置域名 → 在 Porkbun 添加 DNS → 开启 HTTPS。**

想先看效果，可以解压后双击 `index.html`，在浏览器中本地预览。文件和 `assets` 文件夹需要保持在同一套目录中；网站不依赖外部字体、图片服务或安装步骤。

## 1. 认识文件

| 文件 | 用途 | 日常是否需要修改 |
| --- | --- | --- |
| `index.html` | 网页入口和页面结构 | 一般不用 |
| `site-content.js` | 中英文介绍、研究内容与链接 | 主要编辑这里 |
| `styles.css` | 颜色、字体、间距和页面布局 | 想改变外观时编辑 |
| `app.js` | 页面呈现与交互逻辑 | 一般不用 |
| `assets/favicon.svg` | 浏览器标签页图标 | 可按需要替换 |
| `assets/seismic-field.svg` | 首页合成波场与地层示意插图 | 可按需要替换；它不是实测数据或研究成果 |
| `CNAME` | 预填的自定义域名 `ai4geophysics.my` | 首次上传先跳过，后续由 GitHub 自动生成 |
| `README.md` | 本指南 | 可保留在仓库里 |

本流程采用 **GitHub Free + Public 公开仓库**，因此源码和上传文件会公开。只上传你准备公开的文字、图片和资料。GitHub Pages 的免费使用条件见文末官方资料 [1]。

## 2. 创建仓库并上传文件

1. 登录自己的 [GitHub 账号](https://github.com/)，打开 [New repository](https://github.com/new)。
2. 将 **Repository name** 填为 `ai4geophysics`，可见性选择 **Public**。创建空仓库即可，不必额外生成 README 或选择模板。
3. 下载并解压网站交付包。进入解压后的文件夹，直到能直接看到 `index.html`。
4. 在空仓库页面点击 **uploading an existing file**；已有文件时，使用 **Add file → Upload files**。
5. **第一次先不要上传 `CNAME`。** 将其他网站文件与整个 `assets` 文件夹拖入上传区域，保留 `assets` 的目录结构。
6. 点击 **Commit changes** 提交。使用 `main` 分支；提交后返回仓库首页确认文件位置。

正确结果是：仓库首页直接显示 `index.html`、`styles.css`、`site-content.js`、`app.js`、`README.md` 和 `assets` 文件夹。**不要上传 ZIP 压缩包，也不要再套一层 `ai4geophysics` 文件夹。** 网页入口需要位于发布目录的最上层 [2]。

首次跳过 `CNAME`，是为了先用默认网址检查网站，避免测试阶段转向尚未配置完成的自定义域名。包内的 `CNAME` 是备用配置文件，不需要马上上传。

## 3. 开启 GitHub Pages，先检查默认网址

进入仓库的 **Settings → Pages**，在 **Build and deployment** 区域设置：

| 项目 | 选择 |
| --- | --- |
| Source | `Deploy from a branch` |
| Branch | `main` |
| Folder | `/(root)` |

点击 **Save**。这是 GitHub 支持的按分支发布方式，后续提交到该分支的修改会触发网站更新 [1]。

等待部署完成后，打开 Pages 页面给出的 **Visit site** 链接。按本指南创建的项目仓库，默认地址为：

`https://你的GitHub用户名.github.io/ai4geophysics/`

请把中文占位词替换成实际 GitHub 用户名。例如用户名为 `example-user`，网址就是 `https://example-user.github.io/ai4geophysics/`。这只是格式示例，不表示该账号属于你。

确认首页能打开、样式正常、中英文切换和主要链接可用。发布更新通常需要几分钟，GitHub 官方说明最长可能需要约 10 分钟 [3]。如果尚未完成，可在仓库的 **Actions** 页查看 `pages build and deployment` 的进度。

## 4. 把 ai4geophysics.my 接到网站

### 第一步：先在 GitHub 填写域名

回到仓库的 **Settings → Pages**，在 **Custom domain** 输入：

`ai4geophysics.my`

不加 `https://`，也不加末尾斜杠。点击 **Save**。在本指南使用的按分支发布方式下，GitHub 会自动提交一个 `CNAME` 文件，内容就是该域名。因此，首次上传跳过的文件无需再手动补传。

**先完成这里，再修改 Porkbun 的 DNS。** 这是 GitHub 官方建议的配置顺序。刚保存时如果提示 DNS 检查尚未通过，继续完成下一步 [4]。

### 第二步：在 Porkbun 手动添加 DNS 记录

以下操作适用于域名仍使用 Porkbun DNS 的情况。登录 [Porkbun](https://porkbun.com/)，进入 **Account → Domain Management**，找到 `ai4geophysics.my`，点击域名下的 **DNS**；也可以从 **Details → DNS Records** 进入 [5]。

先查看已有记录。如果根域或 `www` 已有指向停放页面、旧网站的 `A`、`AAAA`、`ALIAS` 或 `CNAME` 记录，只替换与本次建站冲突的记录。保留邮箱的 `MX`、验证用途的 `TXT` 和其他仍在使用的子域记录，**不要清空全部 DNS**。多余的旧网站指向可能妨碍 HTTPS 证书生成 [6]。

逐条添加下表的 5 条记录，TTL 保持默认即可：

| Type | Host（主机名） | Answer / Value（目标） |
| --- | --- | --- |
| `A` | **留空** | `185.199.108.153` |
| `A` | **留空** | `185.199.109.153` |
| `A` | **留空** | `185.199.110.153` |
| `A` | **留空** | `185.199.111.153` |
| `CNAME` | `www` | `你的GitHub用户名.github.io` |

四个 IP 地址来自 GitHub 官方配置文档 [4]。最后一条必须替换成实际 GitHub 用户名；目标中**不加** `https://`、`/ai4geophysics/` 或末尾斜杠。

Porkbun 用 **Host 留空** 表示根域 `ai4geophysics.my`，不要在输入框里填写“留空”二字，也不必填 `@` [5]。仓库里的 `CNAME` 文件与这里的 `CNAME` DNS 记录是两件事：前者声明网站主域名，后者让 `www` 指向 GitHub Pages。

### 第三步：等待生效并开启 HTTPS

返回 GitHub **Settings → Pages**，等 DNS 检查通过、证书准备完成后，勾选 **Enforce HTTPS**。DNS 传播和 HTTPS 选项准备可能需要最长约 24 小时；短暂未生效时不必反复删除并重加配置 [4]。

配置完成后检查：

- `https://ai4geophysics.my` 能打开首页。
- `https://www.ai4geophysics.my` 能打开，并转向主域名。
- 浏览器没有证书错误，页面样式与交互正常。

GitHub 会在正确配置的根域和 `www` 之间处理跳转 [7]。设置自定义域名后，默认的 `github.io` 地址也可能转向新域名；后续直接用自己的域名检查更新即可。

## 5. 日后怎样在浏览器里修改网站

### 修改文字、项目和链接

1. 打开 GitHub 仓库首页，点击 `site-content.js`。
2. 点击铅笔图标 **Edit this file**。
3. 找到 `window.SITE_CONTENT` 中对应的文字或链接，修改引号里的内容。中英文内容分别维护；想让两个语言版本一致时，两边都要更新。
4. 保留字段名、引号、逗号和大括号。新增同类项目时，可以复制已有项目的结构，再修改其文字和链接。
5. 点击 **Commit changes**，填写简短说明，例如“更新研究方向”，选择直接提交到 **main**，再确认提交。
6. 等 GitHub Pages 完成更新后刷新网站。必要时用 `Ctrl + F5` 刷新，排除浏览器缓存。

`Commit` 就是把修改保存为一个新版本。按本指南设置后，每次提交到 `main` 都会自动更新网站，无需重新配置域名 [1]。一次先改一小部分，更容易检查效果。

### 各项内容具体在哪里改

当前版本已提供中英文起始文案和三个研究兴趣，正式发布前请按自己的实际情况确认。**`profile.name` 和联系链接目前留空，因此首页不显示真实姓名，也没有预填或猜测你的联系方式。** 项目、论文和笔记暂未添加；这些栏目会在有内容后出现。

| 在 `window.SITE_CONTENT` 中的位置 | 应填写的内容 |
| --- | --- |
| `defaultLanguage` | 首次访问的默认语言：`"en"` 为英文，`"zh"` 为中文 |
| `profile.name` | 希望公开显示的姓名；保留 `""` 就不显示姓名 |
| `profile.email` | 完整邮箱地址，例如你已有的常用邮箱；不用加 `mailto:`，也不必先购买域名邮箱 |
| `profile.github` | GitHub 个人主页完整网址，以 `https://` 开头 |
| `profile.scholar` | Google Scholar 个人主页完整网址；没有可保留 `""` |
| `profile.orcid` | 自己的 ORCID 个人页面完整网址；没有可保留 `""` |
| `profile.cv` | 简历文件路径，例如先上传文件，再填 `assets/cv.pdf`；也可以使用完整网址 |
| `copy.en` / `copy.zh` | 英文 / 中文界面文案，例如 `heroTitle` 大标题、`heroDescription` 开场介绍、`aboutBody` 与 `aboutDetail` 关于内容 |
| `research` | 研究兴趣卡片；每项包括 `title`、`description`、`tags`、`questions` 和 `icon` |
| `projects` | 项目数组；每项使用 `title`、`description`、`url`、`tag` |
| `publications` | 论文与报告数组；每项使用 `title`、`authors`、`venue`、`year`、`url`，按真实成果填写 |
| `notes` | 笔记数组；每项使用 `title`、`description`、`url`、`tag` |

`profile.domain` 已填为 `ai4geophysics.my`，使用当前域名时保留即可。上述邮箱、主页和简历字段都可以保持空字符串 `""`，等准备好后再补充。

编辑 `copy.en` 和 `copy.zh` 时，在相同字段下分别填写两种语言的文本。若修改 `heroTitle`，也把 `heroAccent` 改成新标题中需要强调的那一段文字。源文件中的 `\n` 表示换行；在引号内部要换行时保留这种写法。

编辑 `research` 时，保留现有条目的结构，分别修改 `title.en/zh`、`description.en/zh` 和 `questions.en/zh`。`tags` 是标签文字数组；`icon` 使用已有的 `"traces"`、`"contours"` 或 `"layers"` 即可。修改研究兴趣数量时，也记得检查 `copy.en.researchDescription` 和 `copy.zh.researchDescription` 中的数量表述。

### 可粘贴示例：添加一个项目

下面是**明确的占位示例，不代表你已经完成该项目，也没有列出任何真实论文**。找到文件末尾的 `projects: []`、`publications: []`、`notes: []`，用下面这一整段替换这三项；保留文件最后的 `};`。发布前将占位文字改成自己的真实内容。

```javascript
projects: [
  {
    title: {
      en: "[Placeholder] Your project title",
      zh: "【占位示例】你的项目标题"
    },
    description: {
      en: "[Placeholder] Describe your actual question, approach, and progress.",
      zh: "【占位示例】介绍你实际研究的问题、使用的方法和目前进展。"
    },
    url: "", // 有真实项目页面后，再填写完整网址。
    tag: "Example" // 发布前改成适合实际项目的标签。
  }
],
publications: [], // 暂无确认的真实公开条目时，继续留空。
notes: []
```

继续增加项目时，复制 `{ ... }` 整个条目，并在条目之间加逗号。`title` 和 `description` 可以像示例一样分别写 `en`、`zh`，也可以只填一个字符串，让两种语言版本显示同一份内容。添加笔记时使用同样的条目结构，放进 `notes` 数组。

论文或报告放进 `publications`，标题、作者、发表渠道、年份和链接都按真实记录填写；`url` 可填写论文页面或 DOI 的完整网址。研究兴趣或尚未发表的想法不需要为了展示而补成论文条目。

**`projects`、`publications`、`notes` 中任一数组保持 `[]` 时，对应栏目自动隐藏。** 想暂时撤下某个栏目，可以先留存其内容，再把对应数组改回 `[]`。研究兴趣 `research` 是独立的首页内容，不属于这三个按内容显示的栏目。

### 修改外观

用相同方式编辑 `styles.css`，调整颜色、字体大小、间距和布局。页面结构主要在 `index.html`，交互逻辑在 `app.js`；普通文字更新通常只需修改 `site-content.js`。

替换或新增图片时，可通过 **Add file → Upload files** 上传到 `assets` 文件夹，再把内容中的链接改为对应路径。请保留文件名大小写的一致性。改错时可以打开文件的 **History** 查看早先版本，将需要恢复的内容复制回来并再次提交。

## 6. 常见问题

| 现象 | 先检查什么 |
| --- | --- |
| 默认网址显示 404 | `index.html` 是否直接在仓库根目录；Pages 是否选择 `main` 和 `/(root)`；部署是否完成 |
| 域名仍显示 Porkbun 停放页 | 根域是否仍有冲突的停放记录；4 条 A 记录是否准确；DNS 是否还在传播 |
| `www` 打不开 | CNAME 是否指向实际的 `用户名.github.io`，且没有网址协议或仓库路径 |
| HTTPS 选项灰色 | 等待 DNS 与证书准备完成；检查有无指向旧网站的冲突记录 |
| 改了文字却没有更新 | 修改是否已经 Commit 到 `main`；Actions 是否部署成功；刷新浏览器缓存 |
| 页面文字消失或切换异常 | 最近编辑 `site-content.js` 时是否漏了引号、逗号或括号；可从 History 找回上一版 |

若 DNS 不在 Porkbun 管理，应在实际的 DNS 服务商处添加记录；不要仅为本指南直接更换 Nameservers，以免影响已经使用的邮箱或其他服务。

## 官方资料

以下 GitHub 与 Porkbun 官方资料于 **2026-11-23** 核实。平台界面或记录要求以后可能变化，实际设置时以官方最新说明为准。

1. [GitHub：配置 Pages 发布来源、按分支自动发布与免费方案条件](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. [GitHub：排查 Pages 404 与入口文件位置](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)
3. [GitHub Pages 快速入门与发布等待时间](https://docs.github.com/en/pages/quickstart)
4. [GitHub：自定义域名、官方 DNS 地址与 HTTPS 设置](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
5. [Porkbun：添加 DNS 记录与根域 Host 填写方式](https://kb.porkbun.com/article/231-how-to-add-dns-records-on-porkbun)
6. [GitHub：HTTPS 与冲突 DNS 记录排查](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
7. [GitHub：自定义域名与 www 跳转](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)
8. [Porkbun：连接域名到 GitHub Pages](https://kb.porkbun.com/article/64-how-to-connect-your-domain-to-github-pages)
