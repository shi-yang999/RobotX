# RobotX · 移动端机器人仿真平台

RobotX 在手机上通过 MuJoCo 加载机器人模型，运行 ONNX 运动策略。这个仓库包含 RobotX 的中英文项目展示页。访客可以切换机器人、按类型筛选模型，或观看 Go2 上下台阶的仿真录像。

[观看 Go2 仿真录像](assets/go2-steps.mp4) · [查看网页入口](index.html)

![Unitree Go2 仿真模型渲染图](assets/go2.webp)

## 本地预览

下载并解压仓库，保留 `assets/` 目录，用浏览器打开 `index.html`。网页无需安装依赖或构建，图片和视频均随仓库提供。

如需通过本机 HTTP 服务预览，在仓库根目录运行下列命令，然后访问 [本机预览](http://127.0.0.1:8000/)。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

## 内容维护

| 文件 | 内容 |
| --- | --- |
| [index.html](index.html) | 首页、机器人库、鸿蒙使用指南与常见问题 |
| [site.css](site.css) | 桌面和手机布局、配色与动效 |
| [site.js](site.js) | 机型资料、筛选、轮播、语言切换与弹窗 |
| [assets/](assets/) | 站点图标、六款机器人渲染图及仿真录像 |

模型库展示宇树 Go2、G1、B2-W，云深处 Lite3、M20，以及众擎 T800。图片根据仿真模型渲染，材质和配色用于示意。视频展示 MuJoCo 中的策略运行结果。各品牌和商标归相应权利人所有。

## 发布到 GitHub Pages

将仓库推送到 GitHub 后，在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，选择 `main` 分支和 `/ (root)` 目录并保存。首次部署完成后，打开 Pages 提供的地址检查视频、模型筛选和中英文切换。[GitHub 发布源说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

如需使用自有域名，先在 GitHub 验证并添加域名，再按 [GitHub 自定义域名说明](https://docs.github.com/zh/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) 配置 DNS。展示页独立运行，无需连接插件服务器或管理后台。
