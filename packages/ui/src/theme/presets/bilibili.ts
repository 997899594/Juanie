import { sharedDesignTokens, themeSpecificTokens } from '../tokens/shared-tokens'
import type { ThemePreset } from '../types'

export const bilibiliPreset: ThemePreset = {
  id: 'bilibili',
  name: 'Bilibili',
  description: '哔哩哔哩官方粉色主题，青春活力',

  colors: {
    light: {
      background: '1 0 0',
      foreground: '0.2 0 0',
      card: '1 0 0',
      'card-foreground': '0.2 0 0',
      popover: '1 0 0',
      'popover-foreground': '0.2 0 0',
      primary: '0.8 0.15 340', // Bilibili 主粉色 #FB7299
      'primary-foreground': '1 0 0',
      secondary: '0.96 0.02 340', // 极浅粉背景
      'secondary-foreground': '0.2 0 0',
      muted: '0.96 0.01 260', // 浅灰
      'muted-foreground': '0.5 0.05 260',
      accent: '0.9 0.05 340', // 粉色悬停
      'accent-foreground': '0.2 0 0',
      destructive: '0.6 0.15 15', // 红色
      'destructive-foreground': '1 0 0',
      border: '0.9 0.03 340', // 粉色边框
      input: '0.9 0.03 340',
      ring: '0.8 0.15 340', // 粉色焦点环
      'chart-1': '0.8 0.15 340',
      'chart-2': '0.6 0.1 200',
      'chart-3': '0.55 0.08 140',
      'chart-4': '0.65 0.12 45',
      'chart-5': '0.6 0.15 15',
    },

    dark: {
      background: '0.15 0.02 260', // 深色背景
      foreground: '0.95 0.01 260', // 浅色文字
      card: '0.2 0.03 260', // 深色卡片
      'card-foreground': '0.95 0.01 260',
      popover: '0.15 0.02 260',
      'popover-foreground': '0.95 0.01 260',
      primary: '0.82 0.16 340', // 亮粉主色
      'primary-foreground': '0.15 0.02 260',
      secondary: '0.25 0.04 260', // 深灰次要
      'secondary-foreground': '0.95 0.01 260',
      muted: '0.25 0.04 260',
      'muted-foreground': '0.7 0.02 260',
      accent: '0.3 0.08 340', // 深粉强调
      'accent-foreground': '0.95 0.01 260',
      destructive: '0.55 0.12 15',
      'destructive-foreground': '0.95 0.01 260',
      border: '0.3 0.05 260',
      input: '0.3 0.05 260',
      ring: '0.82 0.16 340',
      'chart-1': '0.82 0.16 340',
      'chart-2': '0.65 0.08 200',
      'chart-3': '0.5 0.06 140',
      'chart-4': '0.7 0.1 45',
      'chart-5': '0.55 0.12 15',
    },
  },

  tokens: {
    ...sharedDesignTokens,
    ...themeSpecificTokens.bilibili,
  },

  customProperties: {
    '--theme-name': 'bilibili',
    '--theme-type': 'built-in',
  },

  styles: {
    light: `
      /* Bilibili 主题浅色模式特定样式 */
      .btn-primary {
        background: linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--primary) / 0.8) 100%);
      }
    `,
    dark: `
      /* Bilibili 主题暗色模式特定样式 */
      .btn-primary {
        background: linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--primary) / 0.9) 100%);
      }
    `,
  },
}
