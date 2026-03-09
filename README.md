# Bohan's Blog 前端

一个现代化的个人博客系统前端，基于 Next.js 15 和 React 19 构建。

后端相关地址：https://github.com/wangbhan/blog_backend_demo

## 技术栈

### 核心框架
- [Next.js 15](https://nextjs.org/) - React 全栈框架 (App Router)
- [React 19](https://react.dev/) - 用户界面库
- [TypeScript 5](https://www.typescriptlang.org/) - 类型安全

### UI 与样式
- [Tailwind CSS 4](https://tailwindcss.com/) - 原子化 CSS 框架
- [shadcn/ui](https://ui.shadcn.com/) - 基于 Radix UI 的组件库
- [Lucide React](https://lucide.dev/) - 图标库
- [next-themes](https://github.com/pacocoursey/next-themes) - 主题切换

### 状态管理
- [Zustand](https://zustand-demo.pmnd.rs/) - 轻量级状态管理
- [TanStack Query](https://tanstack.com/query) - 服务端状态管理

### 内容编辑
- [MDX Editor](https://mdxeditor.dev/) - Markdown/MDX 编辑器
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown 渲染
- [remark-gfm](https://github.com/remarkjs/remark-gfm) - GitHub 风格 Markdown

### 工具库
- [Axios](https://axios-http.com/) - HTTP 客户端
- [React Hook Form](https://react-hook-form.com/) - 表单处理
- [Zod](https://zod.dev/) - Schema 验证
- [Sonner](https://sonner.emilkowal.ski/) - Toast 通知

## 功能特性

- **用户认证** - 登录、注册、JWT Token 管理
- **文章系统** - 文章列表、详情、编写、点赞
- **MDX 编辑器** - 富文本编辑，支持代码高亮
- **评论系统** - 支持嵌套评论
- **全站搜索** - 文章、用户、标签搜索
- **用户中心** - 个人主页、设置
- **管理后台** - 分类管理、标签管理
- **主题切换** - 深色/浅色模式

## 快速开始

### 环境要求

- Node.js 18+
- npm / yarn / pnpm / bun

### 安装

```bash
# 安装依赖
npm install
```

### 环境变量配置

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint
```

开发服务器默认运行在 [http://localhost:3000](http://localhost:3000)

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 认证路由组
│   │   ├── login/         # 登录页
│   │   └── register/      # 注册页
│   ├── (main)/            # 主要功能路由组
│   │   ├── admin/         # 管理后台
│   │   ├── articles/      # 文章列表和详情
│   │   ├── search/        # 搜索页
│   │   ├── settings/      # 设置页
│   │   ├── user/          # 用户主页
│   │   └── write/         # 写文章
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── providers.tsx      # React Query Provider
│
├── components/            # 组件目录
│   ├── article/          # 文章相关组件
│   ├── comment/          # 评论组件
│   ├── editor/           # 编辑器组件
│   ├── layout/           # 布局组件
│   ├── markdown/         # Markdown 渲染
│   └── ui/               # shadcn/ui 组件
│
├── lib/                   # 工具库
│   ├── api.ts            # API 请求封装
│   ├── config.ts         # 站点配置
│   └── utils.ts          # 工具函数
│
├── store/                 # 状态管理
│   └── userStore.ts      # 用户状态
│
└── types/                 # 类型定义
    └── index.ts          # TypeScript 类型
```

## 核心模块

### API 层 (`src/lib/api.ts`)

基于 Axios 封装的 API 请求模块：
- 自动携带 JWT Token
- 401 错误自动跳转登录
- 模块化 API：auth、article、category、tag、comment、user、search、upload

### 状态管理 (`src/store/userStore.ts`)

使用 Zustand + persist 中间件管理用户状态：
- 用户信息持久化到 localStorage
- 管理 `user`、`token`、`isAuthenticated` 状态

### 站点配置 (`src/lib/config.ts`)

集中管理站点信息：
- 站点名称、标题、描述
- 作者信息
- 社交链接
- 导航配置

## 部署

### Vercel 部署（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. 连接 GitHub 仓库
2. 配置环境变量 `NEXT_PUBLIC_API_URL`
3. 部署

### Docker 部署

```bash
# 构建镜像
docker build -t blog-frontend .

# 运行容器
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=your-api-url blog-frontend
```

## License

MIT
