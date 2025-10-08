/**
 * 常量定义
 */

/**
 * 组件尺寸映射
 */
export const COMPONENT_SIZES = {
  small: 'sm',
  medium: 'md',
  large: 'lg',
} as const

/**
 * 组件变体映射
 */
export const COMPONENT_VARIANTS = {
  default: 'default',
  primary: 'primary',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  destructive: 'destructive',
} as const

/**
 * 主题模式
 */
export const THEME_MODES = {
  light: 'light',
  dark: 'dark',
} as const

/**
 * 断点定义
 */
export const BREAKPOINTS = {
  xs: '480px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

/**
 * Z-Index 层级
 */
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
  toast: 1070,
} as const

/**
 * 动画持续时间
 */
export const ANIMATION_DURATION = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
} as const

/**
 * 缓动函数
 */
export const EASING = {
  linear: 'linear',
  ease: 'ease',
  'ease-in': 'ease-in',
  'ease-out': 'ease-out',
  'ease-in-out': 'ease-in-out',
} as const
