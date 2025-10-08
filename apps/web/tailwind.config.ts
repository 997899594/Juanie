import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    '../../packages/ui/src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    colors: {
      // 基础颜色
      background: 'oklch(98% 0.002 106)',
      foreground: 'oklch(9% 0.005 106)',

      // 卡片颜色
      card: {
        DEFAULT: 'oklch(100% 0 0)',
        foreground: 'oklch(9% 0.005 106)',
      },

      // 主要颜色
      primary: {
        DEFAULT: 'oklch(47% 0.15 258)',
        foreground: 'oklch(98% 0.002 106)',
      },

      // 次要颜色
      secondary: {
        DEFAULT: 'oklch(96% 0.006 106)',
        foreground: 'oklch(45% 0.004 106)',
      },

      // 强调颜色
      accent: {
        DEFAULT: 'oklch(96% 0.006 106)',
        foreground: 'oklch(45% 0.004 106)',
      },

      // 边框颜色
      border: 'oklch(89% 0.005 106)',
      input: 'oklch(89% 0.005 106)',
      ring: 'oklch(47% 0.15 258)',

      // 扩展颜色
      success: {
        DEFAULT: 'oklch(65% 0.15 145)',
        foreground: 'oklch(98% 0.002 106)',
      },
      warning: {
        DEFAULT: 'oklch(75% 0.15 85)',
        foreground: 'oklch(9% 0.005 106)',
      },
      info: {
        DEFAULT: 'oklch(65% 0.15 220)',
        foreground: 'oklch(98% 0.002 106)',
      },
    },
    borderRadius: {
      lg: '0.5rem',
      md: '0.375rem',
      sm: '0.25rem',
    },
    fontFamily: {
      sans: [
        'ui-sans-serif',
        'system-ui',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
        '"Noto Color Emoji"',
      ],
    },
  },
} satisfies Config
