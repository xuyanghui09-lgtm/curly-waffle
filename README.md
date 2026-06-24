# CosForm Studio

化妆品配方工程师使用的配方生成静态 Web APP。输入剂型、肤质、功效、市场、包材、成本、肤感和限制条件后，生成配方百分比、称量表、工艺步骤、原料选择依据和验证风险提示。

## 本地预览

直接用浏览器打开 `index.html` 即可。

如果本机有 Node.js，也可以运行：

```bash
npm run dev
```

## 上线部署

这是一个纯静态应用，不需要数据库和后端。

### GitHub Pages

1. 登录 GitHub，创建一个新仓库，例如 `cosform-studio`。
2. 把本目录里的全部文件上传到仓库，包含隐藏文件夹 `.github` 和文件 `.nojekyll`。
3. 进入仓库的 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中，`Source` 选择 `GitHub Actions`。
5. 回到仓库首页，进入 `Actions`，等待 `Deploy static app to GitHub Pages` 运行完成。
6. 部署完成后，访问地址通常是：

```text
https://你的GitHub用户名.github.io/cosform-studio/
```

### Vercel

1. 把当前目录上传到 GitHub/GitLab。
2. 在 Vercel 选择 `New Project` 并导入仓库。
3. Framework Preset 选择 `Other`。
4. Build Command 留空或使用 `npm run build`。
5. Output Directory 填 `.`。
6. 点击 Deploy。

### Netlify

1. 把当前目录上传到 GitHub/GitLab。
2. 在 Netlify 选择 `Add new site`。
3. Build Command 留空。
4. Publish directory 填 `.`。
5. 点击 Deploy。

### 公司内网或普通服务器

把这些文件放到任意静态 Web 服务目录即可：

- `index.html`
- `styles.css`
- `app.js`

例如 Nginx、Apache、对象存储静态网站、企业内部门户都可以托管。

## 注意

当前版本是研发初稿生成器，生成结果不能直接替代法规审核、稳定性测试、防腐挑战、功效评价和安全评估。
