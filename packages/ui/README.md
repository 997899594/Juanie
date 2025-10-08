# @juanie/ui

企业级 Vue 3 组件库 - 提供完整的设计系统和组件库解决方案

## ✨ 特性

- 🎨 **设计系统** - 完整的设计令牌和主题系统
- 🔧 **TypeScript** - 完整的类型定义和类型安全
- 🌳 **Tree Shaking** - 支持按需导入，优化包体积
- 🎯 **Vue 3** - 基于 Vue 3 Composition API
- 📱 **响应式** - 移动端友好的响应式设计
- 🎨 **主题定制** - 支持深度主题定制和暗黑模式
- 📦 **模块化** - 清晰的模块化架构，支持独立使用

## 📦 安装

```bash
npm install @juanie/ui
# 或
yarn add @juanie/ui
# 或
pnpm add @juanie/ui
```

## 🚀 快速开始

### 完整导入

```typescript
import { createApp } from 'vue'
import JuanieUI from '@juanie/ui'
import '@juanie/ui/styles'

const app = createApp(App)
app.use(JuanieUI)
```

### 按需导入

```typescript
import { Button, Card } from '@juanie/ui/components'
import { useTheme } from '@juanie/ui/composables'
import '@juanie/ui/styles'
```

### 主题系统

```typescript
import { useTheme } from '@juanie/ui'

const { theme, setTheme, toggleMode } = useTheme()

// 切换主题模式
toggleMode()

// 设置自定义主题
setTheme('custom-theme')
```

## 📚 模块导出

| 模块 | 导入路径 | 说明 |
|------|----------|------|
| 组件 | `@juanie/ui/components` | 所有 UI 组件 |
| 组合式函数 | `@juanie/ui/composables` | 可复用的逻辑函数 |
| 主题系统 | `@juanie/ui/theme` | 主题配置和工具 |
| 工具函数 | `@juanie/ui/utils` | 通用工具函数 |
| 类型定义 | `@juanie/ui/types` | TypeScript 类型 |
| 常量 | `@juanie/ui/constants` | 项目常量 |
| 样式 | `@juanie/ui/styles` | CSS 样式文件 |

## 🏗️ 架构设计

```
src/
├── components/          # 组件库
│   ├── basic/          # 基础组件
│   ├── form/           # 表单组件
│   ├── layout/         # 布局组件
│   ├── feedback/       # 反馈组件
│   ├── navigation/     # 导航组件
│   └── data/           # 数据展示组件
├── composables/        # 组合式函数
├── theme/              # 主题系统
│   ├── composables/    # 主题相关组合式函数
│   ├── presets/        # 预设主题
│   ├── tokens/         # 设计令牌
│   └── utils/          # 主题工具
├── utils/              # 工具函数
├── types/              # 类型定义
├── constants/          # 常量定义
└── globals.css         # 全局样式
```

## 🎨 主题定制

### 预设主题

```typescript
import { presets } from '@juanie/ui/theme'

// 使用预设主题
const { default: defaultTheme, bilibili, notion } = presets
```

### 自定义主题

```typescript
import type { ThemeConfig } from '@juanie/ui/types'

const customTheme: ThemeConfig = {
  name: 'custom',
  colors: {
    light: {
      primary: '#007bff',
      background: '#ffffff',
      // ...
    },
    dark: {
      primary: '#0d6efd',
      background: '#1a1a1a',
      // ...
    }
  }
}
```

## 🔧 开发

### 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build

# 类型检查
pnpm type-check
```

### 组件开发规范

1. **文件命名**: 使用 PascalCase，如 `Button.vue`
2. **组件分类**: 按功能分类放置在对应目录
3. **类型定义**: 为所有 props 和 emits 提供类型定义
4. **文档注释**: 使用 JSDoc 格式编写组件文档
5. **测试**: 为每个组件编写单元测试

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建工具或辅助工具的变动

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系我们

- GitHub: [Juanie](https://github.com/juanie)
- Email: team@juanie.com