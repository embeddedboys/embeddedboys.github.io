# embeddedboys.com 官网

纯静态站点：零 JS、自动深浅色、响应式。根目录文件即部署内容。

| 文件 | 用途 |
|------|------|
| `index.html` | 首页 hub（产品 / 资源 / 社区） |
| `styles.css` | 全部样式（含深色模式） |
| `404.html` | 自定义 404 页 |
| `sitemap.xml` | 站点地图 |
| `img/` | 品牌资产（favicon、logo） |

## 部署

- 生产服务器目录：`/var/www/html/home`（nginx 反代 httpd:8081 提供 `/uploads/` 与 `/Pico_DM_*/` 文档）
- 同步：`rsync -av index.html styles.css 404.html sitemap.xml img/ root@<server>:/var/www/html/home/`
- Gitee Pages：把 master 内容推送到 `gh-pages` 分支后生效

## 历史

master 原为 Docusaurus 3.9.2 模板站（占位内容），2026-12-12 替换为本手写静态站。
旧源码见 git 历史（`91af9a3` 及之前提交），旧构建产物见 `gh-pages` 分支。
