# embeddedboys.com 官网源码

Docusaurus 3 静态站，定位：产品 + 文档。根目录即源码，构建产物部署到服务器。

## 本地开发

```bash
npm ci
npm start          # http://localhost:3000 ，热更新
```

## 构建与部署

```bash
npm run build                      # 产物在 build/
rsync -av --delete build/ root@<server>:/var/www/html/home/
```

## 结构

- `docs/product-category/` 产品中心文档（侧栏 `tutorialSidebar`）
- `src/` 首页 hero 与特性组件
- `static/img/` 品牌资产
- `docusaurus.config.ts` 站点配置（url、navbar、footer）
