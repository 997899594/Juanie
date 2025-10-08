# 贡献指南

感谢您对 @juanie/ui 的贡献！本指南将帮助您了解如何参与项目开发。

## 🚀 开发环境设置

### 前置要求

- Node.js >= 18
- pnpm >= 8
- Git

### 克隆项目

```bash
git clone https://github.com/juanie/ui.git
cd ui
pnpm install
```

### 开发流程

```bash
# 启动开发服务器
pnpm dev

# 运行测试
pnpm test

# 类型检查
pnpm type-check

# 构建
pnpm build
```

## 📝 开发规范

### 代码风格

- 使用 TypeScript 编写所有代码
- 遵循 ESLint 和 Prettier 配置
- 使用 Vue 3 Composition API
- 组件使用 `<script setup>` 语法

### 组件开发规范

#### 1. 文件结构

```
components/
├── basic/
│   ├── Button/
│   │   ├── Button.vue
│   │   ├── Button.test.ts
│   │   └── index.ts
│   └── index.ts
```

#### 2. 组件模板

```vue
<template>
  <component
    :is="tag"
    :class="buttonClass"
    :disabled="disabled"
    v-bind="$attrs"
    @click="handleClick"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils'

// 定义组件变体
const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline: 'border border-input bg-background hover:bg-accent',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

// Props 定义
interface ButtonProps extends VariantProps<typeof buttonVariants> {
  /**
   * 按钮标签
   * @default 'button'
   */
  tag?: string
  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  tag: 'button',
  disabled: false,
})

// Emits 定义
interface ButtonEmits {
  /**
   * 点击事件
   */
  click: [event: MouseEvent]
}

const emit = defineEmits<ButtonEmits>()

// 计算属性
const buttonClass = computed(() =>
  cn(buttonVariants({ variant: props.variant, size: props.size }))
)

// 事件处理
const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>
```

#### 3. 类型定义

```typescript
// types/button.ts
export interface ButtonProps {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  disabled?: boolean
}

export interface ButtonEmits {
  click: [event: MouseEvent]
}
```

#### 4. 测试文件

```typescript
// Button.test.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from './Button.vue'

describe('Button', () => {
  it('renders correctly', () => {
    const wrapper = mount(Button, {
      slots: {
        default: 'Click me'
      }
    })
    
    expect(wrapper.text()).toBe('Click me')
  })

  it('emits click event', async () => {
    const wrapper = mount(Button)
    await wrapper.trigger('click')
    
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, {
      props: { disabled: true }
    })
    await wrapper.trigger('click')
    
    expect(wrapper.emitted('click')).toBeFalsy()
  })
})
```

### 主题开发规范

#### 1. 主题配置

```typescript
// theme/presets/custom.ts
import type { ThemeConfig } from '../types'

export const customTheme: ThemeConfig = {
  name: 'custom',
  displayName: '自定义主题',
  colors: {
    light: {
      primary: '#007bff',
      'primary-foreground': '#ffffff',
      // ...
    },
    dark: {
      primary: '#0d6efd',
      'primary-foreground': '#ffffff',
      // ...
    }
  },
  tokens: {
    radius: '0.5rem',
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
    }
  }
}
```

#### 2. 工具函数

```typescript
// theme/utils/custom-util.ts
import type { ThemeConfig } from '../types'

/**
 * 自定义主题工具函数
 * @param config 主题配置
 * @returns 处理后的配置
 */
export function processThemeConfig(config: ThemeConfig): ThemeConfig {
  // 处理逻辑
  return config
}
```

### 文档规范

#### 1. JSDoc 注释

```typescript
/**
 * 按钮组件
 * 
 * @example
 * ```vue
 * <Button variant="primary" size="lg" @click="handleClick">
 *   点击我
 * </Button>
 * ```
 */
export default defineComponent({
  name: 'Button',
  // ...
})
```

#### 2. README 更新

新增组件或功能时，需要更新相应的 README 文档。

## 🧪 测试

### 单元测试

- 使用 Vitest 进行单元测试
- 测试文件命名为 `*.test.ts` 或 `*.spec.ts`
- 测试覆盖率要求 >= 80%

### 测试命令

```bash
# 运行所有测试
pnpm test

# 监听模式
pnpm test:watch

# 生成覆盖率报告
pnpm test:coverage
```

## 📦 发布流程

### 版本管理

使用 [Semantic Versioning](https://semver.org/) 进行版本管理：

- `major`: 破坏性变更
- `minor`: 新功能
- `patch`: 修复 bug

### 发布步骤

1. 确保所有测试通过
2. 更新 CHANGELOG.md
3. 提交代码并创建 PR
4. 合并到 main 分支
5. 创建 release tag
6. 自动发布到 npm

## 🐛 问题报告

### Bug 报告

使用 GitHub Issues 报告 bug，请包含：

- 问题描述
- 复现步骤
- 期望行为
- 实际行为
- 环境信息
- 相关代码

### 功能请求

提交功能请求时，请说明：

- 功能描述
- 使用场景
- 预期收益
- 实现建议

## 📋 Pull Request

### PR 规范

1. **标题**: 使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式
2. **描述**: 详细说明变更内容和原因
3. **测试**: 确保所有测试通过
4. **文档**: 更新相关文档
5. **变更日志**: 重要变更需要更新 CHANGELOG.md

### PR 模板

```markdown
## 变更类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 破坏性变更
- [ ] 文档更新
- [ ] 代码重构

## 变更描述
简要描述此次变更的内容和原因。

## 测试
- [ ] 单元测试通过
- [ ] 集成测试通过
- [ ] 手动测试通过

## 检查清单
- [ ] 代码遵循项目规范
- [ ] 添加了必要的测试
- [ ] 更新了相关文档
- [ ] 变更日志已更新
```

## 🤝 社区

- GitHub Discussions: 技术讨论
- GitHub Issues: Bug 报告和功能请求
- Email: team@juanie.com

感谢您的贡献！🎉