import { sharedDesignTokens, themeSpecificTokens } from '../tokens/shared-tokens'
import type { ThemePreset } from '../types'

export const defaultPreset: ThemePreset = {
  id: 'default',
  name: 'Default',
  description: 'Clean and modern default theme',

  colors: {
    light: {
      background: '1 0 0',
      foreground: '0.2 0.013 20.5',
      card: '1 0 0',
      'card-foreground': '0.2 0.013 20.5',
      popover: '1 0 0',
      'popover-foreground': '0.2 0.013 20.5',
      primary: '0.6398 0.1768 264.05',
      'primary-foreground': '0.9804 0.0065 264.05',
      secondary: '0.9608 0.0157 264.05',
      'secondary-foreground': '0.2 0.013 20.5',
      muted: '0.9608 0.0157 264.05',
      'muted-foreground': '0.5255 0.0252 264.05',
      accent: '0.9608 0.0157 264.05',
      'accent-foreground': '0.2 0.013 20.5',
      destructive: '0.7176 0.1551 27.33',
      'destructive-foreground': '0.9804 0.0065 264.05',
      border: '0.9216 0.0196 264.05',
      input: '0.9216 0.0196 264.05',
      ring: '0.6398 0.1768 264.05',
      success: '0.5569 0.0784 192.17', // 绿色系成功色
      warning: '0.8039 0.1412 85.87', // 橙色系警告色
      info: '0.7451 0.1373 38.43', // 蓝色系信息色
      'chart-1': '0.7451 0.1373 38.43',
      'chart-2': '0.5569 0.0784 192.17',
      'chart-3': '0.3725 0.0471 192.17',
      'chart-4': '0.8039 0.1412 85.87',
      'chart-5': '0.7647 0.1569 45.29',
    },

    dark: {
      background: '0.2 0.013 20.5',
      foreground: '0.9804 0.0065 264.05',
      card: '0.2 0.013 20.5',
      'card-foreground': '0.9804 0.0065 264.05',
      popover: '0.2 0.013 20.5',
      'popover-foreground': '0.9804 0.0065 264.05',
      primary: '0.6863 0.1804 264.05',
      'primary-foreground': '0.2 0.013 20.5',
      secondary: '0.2941 0.0235 264.05',
      'secondary-foreground': '0.9804 0.0065 264.05',
      muted: '0.2941 0.0235 264.05',
      'muted-foreground': '0.6863 0.0314 264.05',
      accent: '0.2941 0.0235 264.05',
      'accent-foreground': '0.9804 0.0065 264.05',
      destructive: '0.4314 0.1098 27.33',
      'destructive-foreground': '0.9804 0.0065 264.05',
      border: '0.2941 0.0235 264.05',
      input: '0.2941 0.0235 264.05',
      ring: '0.9412 0.0196 264.05',
      success: '0.6275 0.1412 150.0', // 暗色模式绿色系成功色
      warning: '0.7451 0.1373 85.87', // 暗色模式橙色系警告色
      info: '0.6275 0.1412 264.05', // 暗色模式蓝色系信息色
      'chart-1': '0.6275 0.1412 264.05',
      'chart-2': '0.5569 0.0784 192.17',
      'chart-3': '0.7451 0.1373 85.87',
      'chart-4': '0.6863 0.1098 300.98',
      'chart-5': '0.7647 0.1569 350.29',
    },
  },

  tokens: {
    ...sharedDesignTokens,
    ...themeSpecificTokens.default,
  },

  customProperties: {
    '--theme-name': 'default',
    '--theme-type': 'built-in',
  },

  styles: {
    light: `
      /* Default 主题浅色模式特定样式 */
      .btn-primary {
        background: linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--primary) / 0.8) 100%);
      }
    `,
    dark: `
      /* Default 主题暗色模式特定样式 */
      .btn-primary {
        background: linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--primary) / 0.9) 100%);
      }
    `,
  },
}
