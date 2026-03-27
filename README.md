# ModelCompare - AI 模型对比工具

🤖 帮助用户快速对比主流 AI 大模型的核心参数，并根据使用场景推荐最适合的模型。

## ✨ 功能特性

- 📋 **模型列表** - 展示 10+ 主流 AI 模型基本信息
- 🔍 **筛选搜索** - 按厂商、能力筛选，关键词搜索
- ⚖️ **对比视图** - 支持 2-4 个模型横向对比
- 📱 **响应式设计** - 支持手机/平板/桌面

## 🛠️ 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **部署**: Vercel

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 📁 项目结构

```
src/
├── app/
│   ├── page.tsx      # 主页面
│   └── layout.tsx   # 布局
└── data/
    └── models.ts    # 模型数据
```

## 📄 文档

- [需求文档](./docs/ModelCompare需求文档.md)

## 📄 License

MIT