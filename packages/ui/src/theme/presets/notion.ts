import { sharedDesignTokens, themeSpecificTokens } from '../tokens/shared-tokens'
import type { ThemePreset } from '../types'

export const notionPreset: ThemePreset = {
  id: 'notion',
  name: 'Notion',
  description: 'Notion 官方极简主题，专注内容',

  colors: {
    light: {
      background: '1 0 0',
      foreground: '0.2 0 0',
      card: '1 0 0',
      'card-foreground': '0.2 0 0',
      popover: '1 0 0',
      'popover-foreground': '0.2 0 0',
      primary: '0.2 0 0', // Notion 深色主题
      'primary-foreground': '1 0 0',
      secondary: '0.96 0.01 240', // 极浅灰背景
      'secondary-foreground': '0.2 0 0',
      muted: '0.96 0.01 240', // 浅灰
      'muted-foreground': '0.5 0.02 240',
      accent: '0.9 0.02 240', // 浅灰悬停
      'accent-foreground': '0.2 0 0',
      destructive: '0.6 0.15 15', // 红色
      'destructive-foreground': '1 0 0',
      border: '0.9 0.02 240', // 浅灰边框
      input: '0.9 0.02 240',
      ring: '0.2 0 0', // 深色焦点环
      'chart-1': '0.2 0 0',
      'chart-2': '0.6 0.1 200',
      'chart-3': '0.55 0.08 140',
      'chart-4': '0.65 0.12 45',
      'chart-5': '0.6 0.15 15',
    },

    dark: {
      background: '0.15 0.01 240', // 深色背景
      foreground: '0.95 0.01 240', // 浅色文字
      card: '0.2 0.02 240', // 深色卡片
      'card-foreground': '0.95 0.01 240',
      popover: '0.15 0.01 240',
      'popover-foreground': '0.95 0.01 240',
      primary: '0.95 0.01 240', // 浅色主色
      'primary-foreground': '0.15 0.01 240',
      secondary: '0.25 0.03 240', // 深灰次要
      'secondary-foreground': '0.95 0.01 240',
      muted: '0.25 0.03 240',
      'muted-foreground': '0.7 0.02 240',
      accent: '0.3 0.04 240', // 深灰强调
      'accent-foreground': '0.95 0.01 240',
      destructive: '0.55 0.12 15',
      'destructive-foreground': '0.95 0.01 240',
      border: '0.3 0.03 240',
      input: '0.3 0.03 240',
      ring: '0.95 0.01 240',
      'chart-1': '0.95 0.01 240',
      'chart-2': '0.65 0.08 200',
      'chart-3': '0.5 0.06 140',
      'chart-4': '0.7 0.1 45',
      'chart-5': '0.55 0.12 15',
    },
  },

  tokens: {
    ...sharedDesignTokens,
    ...themeSpecificTokens.notion,
    // Notion 特有的极小圆角
    radius: '0.1875rem', // 3px
  },

  customProperties: {
    '--theme-name': 'notion',
    '--theme-type': 'built-in',
    '--font-family':
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, "Apple Color Emoji", Arial, sans-serif',
    '--line-height': '1.65',
    '--letter-spacing': '-0.01em',
  },

  styles: {
    light: `
      /* Notion 主题浅色模式特定样式 */
      .btn-primary {
        background: oklch(var(--primary));
        border: 1px solid oklch(var(--primary));
        color: oklch(var(--primary-foreground));
      }
      
      .card {
        background: oklch(var(--card));
        border: 1px solid oklch(var(--border));
      }
    `,
    dark: `
      /* Notion 主题暗色模式特定样式 */
      .btn-primary {
        background: oklch(var(--primary));
        border: 1px solid oklch(var(--primary));
        color: oklch(var(--primary-foreground));
      }
      
      .card {
        background: oklch(var(--card));
        border: 1px solid oklch(var(--border));
      }
    `,
  },
}
