# Koven 门户与 Tour

[Koven 官网](https://koven-lang.github.io/koven-site/)提供系统编程语言 Koven 的[动手教程](https://koven-lang.github.io/koven-site/tour/practice/hello/)、[语言规范](https://koven-lang.github.io/koven-site/spec/)、[教程 API 参考](https://koven-lang.github.io/koven-site/api/)和[路线图](https://koven-lang.github.io/koven-site/roadmap/)。

本站使用 Vue 3、TypeScript 和 Vite 构建。示例与预期输出来自 [Koven 编译器主仓库](https://github.com/Halckon/koven)，浏览器不会执行源码。

## 本地开发

要求 Node 22、Python 3.12+ 和 Git。使用已有主仓库 checkout：

```bash
npm ci
npm run sync-content -- --source /path/to/Koven --ref main
KOVEN_SOURCE=/path/to/Koven KOVEN_REF=main npm test
npm run build
npm run dev -- --host 127.0.0.1
```

提交的 `generated.json` 是可离线预览的生成快照，带完整来源 SHA 和各文件 SHA256；CI 每次重新生成，
失败就停止，不回退旧快照。来源只读取 Git 中已提交的内容，不包含工作树未提交修改，不执行来源仓库脚本。
`npm run check-content -- --source /path/to/Koven --ref <相同ref>` 可检查快照是否一致。

## 内容归属

| 内容 | 真源 |
|---|---|
| 教程源码与说明 | 主仓库 `docs/tutorials/koven-tour.md` 的具名 fence |
| 输出、argv、完整诊断与 planned 状态 | 主仓库 `docs/tutorials/examples.json` |
| 语言设计与规范全文 | 主仓库 `docs/guide/` |
| 实施阶段与任务状态 | 主仓库 `docs/roadmap/v1.json` |
| Hero、导航、章节显示名称、布局 | 本站 `src/` |

主仓库已有真实 CLI build / artifact / run 门禁，复用它，不另造 `examples/tour/` 副本。
新增语义示例先修改主仓库合同。站点测试不替代编译器测试。

## 独立部署

在 GitHub 创建独立站点仓库并推送本目录；Pages Source 选择 **GitHub Actions**。
工作流位于 `.github/workflows/deploy.yml`，无嵌套 working-directory 和站点路径过滤：

- 站点 main push、手动执行或 `repository_dispatch: koven-content-updated` 构建并部署。
- PR 只测试和上传构建产物，不部署。
- 按 `content-source.json` 检出主仓库并生成内容，不接受 dispatch payload 提供的任意仓库/ref。nightly 固定通知 SHA，额外确认该提交在 main 且有成功的上游 push CI；手动/main-push 构建同样检查实际 checkout SHA。
- 规范和导览跟随主仓库 `main`，教程 API 使用 `api-source.json` 单独固定的版本。
- 稳定版将 ref 改成真实 tag；同一次构建的规范与导览使用同一 revision。当前没有虚构的稳定版选择器。
- 主仓库通知工作流使用变量 `KOVEN_SITE_REPOSITORY=owner/repo` 与 secret `KOVEN_SITE_DISPATCH_TOKEN`。
  使用只对站点仓库具有 Contents write 的细粒度 token，保存在主仓库 Actions secrets，不能放入源码。

构建为首页、导览章节、语言规范、教程 API 和路线图生成可直接访问的 HTML。页面和 sitemap 共用路由与内容库存，以 GitHub Pages 的 `/koven-site/` 为基路径，目录页采用尾斜杠。原有 hash 深链接会在浏览器内迁移到同一内容的新地址。生产构建会检查静态正文、规范 URL、sitemap 和站内链接。GitHub Pages 将本仓库的 robots.txt 发布在项目子路径，搜索引擎抓取规则以主机根路径为准。部署后可在 Search Console 的 `https://koven-lang.github.io/koven-site/` URL 前缀属性提交 `sitemap.xml`。

## 设计与验证

参照 [Gleam 门户](https://gleam.run/) 的清晰学习入口与 [Gleam Tour](https://tour.gleam.run/) 的
目录/前后导航。对照标准是学习入口可发现、章节切换顺畅、代码可读和移动端无横向页面溢出；
不把 Gleam 的浏览器执行能力作为本项目已提供功能。

详见 [交付说明](docs/delivery.md)。

## 生态开发治理

[网站里程碑](docs/milestones/README.md)组织后续文档、Playground 与练习功能；[Spec 入口](docs/specs/README.md)记录候选合同。实施遵循 [治理](docs/development/governance.md)，不因规划存在而宣称功能已实现。
