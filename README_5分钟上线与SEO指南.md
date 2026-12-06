# 纯净装机箱 · 0 元服务器成本上线 & SEO 收录保姆指南

这套独立站是纯静态 HTML + CSS + JS，**不需要买服务器、不需要装数据库、不需要复杂构建**，5 分钟就能免费挂到全球 CDN 上线。

---

## 一、5 分钟免费上线步骤（GitHub + Cloudflare Pages）

1. **上传代码到 GitHub**
   - 登录你的 GitHub，新建一个仓库（如 `pure-pc-toolkit`，Public 或 Private 都行）。
   - 把本文件夹（`独立站_纯净装机箱/`）里的所有文件推送到该仓库。
2. **连接 Cloudflare Pages（0 元托管 + 免费 HTTPS）**
   - 访问 [dash.cloudflare.com](https://dash.cloudflare.com) 注册/登录免费账号。
   - 左侧点 **Workers & Pages → 创建 → Pages → 连接到 Git**，选中你的 GitHub 仓库。
   - 构建命令（Build command）留空，输出目录（Build output directory）填 `/`（或留空），点 **保存并部署**。
   - 30 秒后你就能拿到一个免费可访问的 `xxx.pages.dev` 网址！
3. **绑定自己的域名（约 70 元/年）**
   - 在 Cloudflare Registrar 或阿里云/腾讯云买一个简短好记的 `.com` 域名（如 `chunjingpc.com`、`oldpcfix.com`）。
   - 在 Cloudflare Pages 项目的「自定义域」里绑定你的域名，自动开启免费 HTTPS。
   - 绑好后，把 `robots.txt` 和 `sitemap.xml` 里的 `your-domain.com` 批量替换成你的真实域名并推送更新。

---

## 二、让搜索引擎被动送流量的 3 个必做动作（上线当天做）

1. **Bing 站长工具（必做！Windows 自带搜索，收录最快）**
   - 访问 `bing.com/webmasters` → 添加你的域名 → 提交 `https://你的域名/sitemap.xml`（通常 1~2 周就会开始出自然搜索流量）。
2. **Google Search Console（吃海外华人 + 技术男精准流量）**
   - 访问 `search.google.com/search-console` → 验证域名 → 提交 `sitemap.xml`。
3. **百度搜索资源平台**
   - 访问 `ziyuan.baidu.com` → 添加站点并提交 sitemap。

---

## 三、后续怎么放大被动收入？

1. **持续铺长尾报错文章（最值钱的流量）**：每周把小红书爆款或评论区新出现的报错（如“惠普战66装完没声音”“华硕笔记本重装触控板失灵”“Win11 24H2 怎么退回 23H2”）加 2 篇放进 `articles/` 并更新 `sitemap.xml`。
2. **一处修改全站生效**：夸克网盘拉新链接写在 `app.js` 顶部的 `TOOLKIT_CONFIG` 里，以后换链接改一处即可。
3. **叠加 3 重变现**：
   - 夸克网盘拉新 + 转存 + 会员分成（已内置全站按钮）；
   - 数码荔枝 / 软购正版软件 CPS 返佣卡片；
   - 日访问量破 300 后接入 Google AdSense 广告躺赚。
