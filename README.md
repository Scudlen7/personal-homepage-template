# 个人作品集与博客

这是一个可静态部署的个人网站模板，包含首页、作品集、博客和关于页。界面使用留白较多的杂志式布局，主题色为暖白 `#FAFAF8`、深灰 `#1A1A1A` 和深青 `#2D5A4B`。界面和示例内容均提供简体中文、繁体中文和英文。站主「李明 / Li Ming」、6 个项目、4 篇文章和 `example.com` 联系方式均为示例，发布前请换成自己的内容。

## 快速改成你的网站

1. 在 `app/src/data/site.ts` 换掉姓名、邮箱和正式域名，再填写一个项目和一篇文章。简繁译文沿用同一个 `slug`。
2. 将作品图片放进 `app/public/projects/`。替换 `app/src/app/favicon.ico` 和 `app/public/opengraph-image.jpg`，让浏览器图标和可分享图片也显示你的品牌。
3. 在 `app/` 运行 `npm ci`、`npm run build`、`npm run check -- --release`，随后发布 `out/`。演示邮箱或域名仍在使用时，页面带有 `noindex`，发布检查会报出待替换项。

## 本地运行

本次在 Windows、Node.js 24.14.0 和 npm 11.12.0 上验证。建议使用 Node.js 24。项目自带 npm 锁文件，应用位于 `app/`。

```bash
cd app
npm ci
npm run dev
```

默认开发地址为 [http://localhost:3000](http://localhost:3000/)。端口被占用时，可执行 `npm run dev -- --port 3100`。站点内容来自本地 TypeScript，字体也随项目提供，构建和运行无需填写环境变量、连接数据库或配置第三方账号。首次安装需要访问锁文件中记录的 npm 镜像。

### 生产预览和验证

在 `app/` 运行以下命令。开发模式适合修改和热更新，静态预览用于验证正式导出的路由、资源和浏览器行为。

```bash
npm run build
npm run check
npm run start -- --listen tcp://127.0.0.1:4173
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173/)。用 `Ctrl+C` 停止服务器。

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动 Turbopack 开发服务器 |
| `npm run build` | 运行生产构建、检查 TypeScript 并导出到 `app/out/` |
| `npm run start` | 通过锁定版本的 `serve` 预览已有的静态产物 |
| `npm run typecheck` | 生成 Next.js 路由类型并单独执行 TypeScript 检查 |
| `npm run check` | 检查静态页面、资源链接、站内锚点，以及每个页面的三种语言版本、`lang` 和 `hreflang` |
| `npm run measure` | 统计首页 HTML 引用的 CSS、JS 和导出字体体积，输出 gzip 与 Brotli 结果 |

## 页面与路由

首次打开首页默认显示简体中文。右上角可选择简体中文、繁体中文或 English。切换后会打开当前页面的对应语言版本，刷新或分享链接时沿用网址中的语言。选择过语言后，同一浏览器再次直接访问根地址会沿用保存的选择。带明确路径的文章或项目链接按其网址显示。

简体中文沿用原来的路径。繁体中文和英文分别加上 `/zh-tw` 和 `/en` 前缀，例如 `/blog/`、`/zh-tw/blog/` 和 `/en/blog/`。每种语言都在构建时导出，并带有对应的 HTML 语言标记、canonical 和 `hreflang` 链接。

| 路由 | 内容 |
| --- | --- |
| `/` | 个人介绍、最多 3 个精选项目、最近 3 篇文章和联系入口 |
| `/projects/` | 全部项目卡片 |
| `/projects/[slug]/` | 项目封面、角色、项目资料、正文和相关项目 |
| `/blog/` | 文章列表、日期、阅读时间和主题标签 |
| `/blog/[slug]/` | 正文、章节目录、代码高亮和相邻文章 |
| `/about/` | 简介、技能、经历和社交链接 |
| 无效路径 | 静态托管使用简体中文的全站 404，含返回首页和浏览项目的入口 |

## 修改内容

[`site.ts`](app/src/data/site.ts) 保存共享数据和英文正文，英文界面文字在 [`messages.ts`](app/src/data/messages.ts)。简体中文和繁体中文分别在 [`site.zh-CN.ts`](app/src/data/site.zh-CN.ts) 和 [`site.zh-TW.ts`](app/src/data/site.zh-TW.ts) 中维护。项目和文章的译文通过相同的 `slug` 对应。给某条记录补译文之前，该语言版本会显示已有的英文内容。改完后重新构建。

### 替换站主资料

1. 在 `site.ts` 设置英文名 `name`、中文名 `nameZh`、邮箱 `email` 和站点的完整 URL `url`。三种语言共用这些设置。站点 URL 用于生成 canonical、Open Graph URL 和结构化数据。
2. 在 `socials` 里将 GitHub、X 和 LinkedIn 的平台首页替换成自己的主页，更新显示值 `value` 并移除 `placeholder: true`，让个人主页进入结构化数据。`icon` 可用 `Link2`、`AtSign` 或 `Globe`。
3. 在三份内容文件中分别替换 `role`、`location`、`headline`、`intro`、`available`、`heroStats` 和 `description`。用 `work` 和 `writing` 修改列表页文案，用 `about` 修改简介、技能和经历。联系文案在 `collaboration` 和 `about.contactNote`。
4. 本地字体文件为拉丁子集，中文由系统字体显示。

### 新增项目

在 `site.ts` 的 `projects` 中添加一项。用唯一的小写英文、数字或连字符组成 `slug`，例如 `reading-room`，对应 `/projects/reading-room/`。在两份中文内容文件中，用同一个 `slug` 添加摘要、职责、标签、资料和正文。项目列表沿用数组顺序。首页从标记了 `featured: true` 的项目中取前 3 个。

- `title`、`summary`、`year`、`tags` 用于项目卡片和详情。
- `role` 和 `meta` 用于详情资料。给 `meta` 添加如客户、周期、技术栈等条目。
- `cover` 的 `from`、`to`、`angle` 定义缺省渐变。有图片时添加 `image: { src: "/projects/reading-room.webp", alt: "阅读界面与侧栏批注" }`。列表和详情共用封面，详情的 `alt` 也可按 `zh-CN`、`zh-TW`、`en` 分别填写。六个示例项目均使用生成的概念图。
- `body` 由若干段组成，每段包含可选的 `heading` 和 `paragraphs` 数组。
- 有项目主页或源码地址时填写 `link`，详情页会显示访问按钮。

### 新增文章

在 `site.ts` 的 `posts` 中添加唯一的 `slug`，再填写标题、摘要、标签、英文显示日期 `date`、机器可读日期 `isoDate`（如 `2026-12-06`）和 `readingTime`。中文显示日期根据 `isoDate` 生成。两份中文内容文件用同一个 `slug` 维护译文。列表、首页最近文章和详情页的上一篇／下一篇都按数组顺序生成，通常把最新文章放在开头。翻译章节时保留相同的显式 `id`，切换语言后才能定位到同一个小节。

正文存放在 `blocks`。例如下面的数组会生成一个章节、一段含行内代码的正文和一个高亮代码块。

```ts
blocks: [
  { type: "h2", text: "实现方式" },
  { type: "p", text: "用 `npm run build` 生成静态产物。" },
  {
    type: "code",
    lang: "ts",
    lines: [
      [{ text: "const ", kind: "keyword" }, { text: "count = " }, { text: "3", kind: "number" }],
    ],
  },
]
```

还支持 `quote`（`text`）和 `list`（`items`）。代码块的每行由若干文本 token 组成，使用 `kind` 指定 `keyword`、`string`、`comment`、`number` 或 `fn` 的样式。章节目录从 `h2` 自动生成，重复标题会得到不同的锚点。同一章节的三种语言可以填写一致的 `id`，以便切换语言后仍停留在该章节。修改已发布的 `slug` 或未设置 `id` 的章节标题时，记得检查旧链接。

## 技术结构

```text
app/
├── next.config.mjs              # 静态导出、尾斜杠及 Tailwind 的 Turbopack loader
├── scripts/
│   ├── check-output.mjs         # 静态文件、链接和锚点检查
│   └── measure-gzip.mjs         # 首页资源统计
├── src/
│   ├── app/                     # 简体中文及带语言前缀的 App Router 页面
│   ├── components/              # 布局、卡片、导航、目录及动画
│   │   └── liquid-glass/         # Liquid Glass UI 组件、渲染器和 MIT 许可
│   ├── data/                    # 共享站点数据、三种语言的界面和正文
│   └── fonts/                   # Inter、JetBrains Mono 的 WOFF2 和 OFL 许可
└── out/                         # 构建生成的静态文件
```

Next.js 16 App Router 配合 TypeScript，Tailwind CSS v4 通过 `@tailwindcss/turbopack` 编译。图标使用 Lucide，字体通过 `next/font/local` 加载。主题变量和断点集中在 [`globals.css`](app/src/app/globals.css)，`sm`、`md`、`lg` 分别对应 640、768、1024 px。

### 动效和键盘交互

- 按钮、卡片、移动导航弹窗和语言选择使用 [Liquid Glass UI](https://liquidglass.onemorethink.dev/)。组件源码和固定上游版本见 [`app/src/components/liquid-glass/`](app/src/components/liquid-glass/README.md)。浏览器支持 WebGL2 时，组件使用共享的渲染器实现折射，交互弹簧和菜单展开动效由组件处理。
- 在 1024 px 以下，移动菜单通过 GlassDialog 打开，支持键盘导航、Escape 关闭和焦点复位。语言选择使用 GlassSelect，切换时保留当前页面的查询参数和锚点。
- 项目卡片通过普通链接触发同源跨文档导航。浏览器用相同的 `view-transition-name` 将列表封面与详情封面配对。不支持跨文档 View Transition 的浏览器会直接打开详情页。
- 浏览器不可用 WebGL2 时，玻璃组件显示 CSS 样式。开启系统的「减少动态效果」时，组件停用弹簧动效，页面停用平滑滚动和封面过渡。

## 部署

将 `npm run build` 生成的 `app/out/` 交给静态托管服务。若托管平台以此工作区根目录为起点，可将项目根目录设为 `app`，然后以 `npm ci` 安装、`npm run build` 构建、`out` 为发布目录。也可以从工作区根目录执行 `npm --prefix app ci` 和 `npm --prefix app run build`，发布目录填写 `app/out`。

站点默认部署在域名根路径。托管平台应支持目录下的 `index.html`，并用导出的 `404.html` 处理未知路径，保留 HTTP 404 状态。发布时保留 `_next/`、所有详情目录和导出的 `.txt` 文件，供 Next.js 站内导航读取。更新域名、链接和内容后，再重新生成并发布整个 `out/`。部署配置可参考 [Next.js 静态导出指南](https://nextjs.org/docs/app/guides/static-exports)。

## 多语言验收

- 构建和静态检查通过。三种语言共 42 个可访问的内容页面，连同 404 相关文件共检查 45 个导出 HTML。
- 在 Chrome 验证了简体中文默认显示、三种语言来回切换、首页偏好记忆、刷新、详情页和章节锚点、手机菜单、HTML 语言标记及静态 404。

## 初版性能基线

- Lighthouse 13.7.0 以移动配置抽测六个页面，最后一轮的无障碍和 SEO 均为 **100**。性能分数依次为首页 **94**、项目列表 **99**、Ledger 详情 **100**、文章列表 **72**、样例文章 **74**、关于页 **79**。后三页在其他轮次曾达到 **100**，但主线程阻塞时间波动明显，性能 ≥ 90 的目标尚未稳定达成。

**100 kB 首屏资源目标仍未达标。** 运行 `npm run measure` 可复算默认首页 HTML、CSS 和首批 JS 的压缩大小。脚本另计全部导出的 WOFF2 文件，封面图片的实际下载量可在浏览器网络面板查看。

模板附带示例资料、六个项目的概念封面和渐变缺省封面，公开托管环境尚未验证。
