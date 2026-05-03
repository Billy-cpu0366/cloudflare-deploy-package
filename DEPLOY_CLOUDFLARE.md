# Cloudflare 上线说明

## 1) 安装依赖

```bash
npm install
```

## 2) 登录 Cloudflare

```bash
npx wrangler login
```

## 3) 本地预览（Cloudflare Worker 运行时）

```bash
npm run preview
```

## 4) 部署到 Cloudflare

```bash
npm run deploy
```

## 5) 可选：只上传构建产物

```bash
npm run upload
```

## 已改动的关键文件

- `next.config.ts`：接入 `initOpenNextCloudflareForDev`
- `wrangler.jsonc`：Worker 入口、兼容日期、静态资源绑定
- `public/_headers`：静态缓存和安全响应头
- `package.json`：新增 `preview/deploy/upload` 脚本
