/**
 * 主题模式
 */
export type ThemeMode = 'light' | 'dark'

/**
 * 颜色配置
 */
export interface ColorConfig {
  background: string
  foreground: string
  card: string
  'card-foreground': string
  popover: string
  'popover-foreground': string
  primary: string
  'primary-foreground': string
  secondary: string
  'secondary-foreground': string
  muted: string
  'muted-foreground': string
  accent: string
  'accent-foreground': string
  destructive: string
  'destructive-foreground': string
  border: string
  input: string
  ring: string
  'chart-1': string
  'chart-2': string
  'chart-3': string
  'chart-4': string
  'chart-5': string
  // 可选的扩展颜色
  success?: string
  'success-foreground'?: string
  warning?: string
  'warning-foreground'?: string
  info?: string
  'info-foreground'?: string
}

/**
 * 设计令牌
 */
export interface DesignTokens {
  // 圆角
  radius?: string

  // 字体系统
  fontFamily?: {
    sans?: string
    serif?: string
    mono?: string
  }

  // 字体大小
  fontSize?: {
    xs?: string
    sm?: string
    base?: string
    lg?: string
    xl?: string
    '2xl'?: string
    '3xl'?: string
    '4xl'?: string
    [key: string]: string | undefined
  }

  // 间距系统
  spacing?: {
    xs?: string
    sm?: string
    md?: string
    lg?: string
    xl?: string
    '2xl'?: string
    [key: string]: string | undefined
  }

  // 阴影系统
  boxShadow?: {
    sm?: string
    DEFAULT?: string
    md?: string
    lg?: string
    xl?: string
    [key: string]: string | undefined
  }

  // 动画时长
  transitionDuration?: {
    75?: string
    100?: string
    150?: string
    200?: string
    300?: string
    500?: string
    700?: string
    1000?: string
    [key: string]: string | undefined
  }

  // 动画函数
  transitionTimingFunction?: {
    DEFAULT?: string
    linear?: string
    in?: string
    out?: string
    'in-out'?: string
    [key: string]: string | undefined
  }
}

/**
 * 主题配置
 */
export interface ThemeConfig {
  id?: string
  name?: string
  description?: string

  // 颜色配置
  colors: {
    light: ColorConfig
    dark: ColorConfig
  }

  // 设计令牌
  tokens: DesignTokens

  // 自定义 CSS 属性
  customProperties?: Record<string, string>

  // 主题特定样式
  styles?: {
    light?: string
    dark?: string
  }
}

/**
 * 主题预设
 */
export interface ThemePreset extends ThemeConfig {
  id: string
  name: string
  description: string
}

/**
 * 主题包（用于导入导出）
 */
export interface ThemePackage {
  version: string
  theme: ThemeConfig
  metadata?: {
    exportedAt?: string
    exportedBy?: string
    author?: string
    tags?: string[]
    [key: string]: any
  }
}

/**
 * 主题验证结果
 */
export interface ThemeValidationResult {
  valid: boolean
  errors: string[]
  warnings?: string[]
}

/**
 * 主题加载器接口
 */
export interface ThemeLoader {
  registerTheme(preset: ThemePreset): void
  getTheme(id: string): ThemePreset | undefined
  getRegisteredThemes(): Map<string, ThemePreset>
  isBuiltInTheme(id: string): boolean
  createThemeConfig(preset: ThemePreset): ThemeConfig
}

/**
 * 主题应用器接口
 */
export interface ThemeApplierInterface {
  applyTheme(config: ThemeConfig, mode?: ThemeMode): void
  clearTheme(): void
}

/**
 * CSS 生成选项
 */
export interface CSSGenerationOptions {
  mode?: ThemeMode
  includeVariables?: boolean
  includeStyles?: boolean
  minify?: boolean
}

/**
 * 主题合并选项
 */
export interface ThemeMergeOptions {
  deep?: boolean
  overrideArrays?: boolean
}

/**
 * 主题事件类型
 */
export type ThemeEventType = 'theme-changed' | 'mode-changed' | 'theme-registered' | 'theme-removed'

/**
 * 主题事件数据
 */
export interface ThemeEventData {
  type: ThemeEventType
  themeId?: string
  mode?: ThemeMode
  config?: ThemeConfig
  timestamp: number
}

/**
 * 主题状态
 */
export interface ThemeState {
  currentTheme: string
  currentMode: ThemeMode
  availableThemes: string[]
  customThemes: Map<string, ThemeConfig>
  isLoading: boolean
  error?: string
}

/**
 * 主题组合式函数返回值
 */
export interface UseThemeReturn {
  // 状态
  currentTheme: Readonly<Ref<string>>
  currentMode: Readonly<Ref<ThemeMode>>
  customThemes: Readonly<Ref<Map<string, ThemeConfig>>>

  // 计算属性
  isDark: ComputedRef<boolean>
  isLight: ComputedRef<boolean>
  availableThemes: ComputedRef<string[]>
  currentThemeConfig: ComputedRef<ThemeConfig | null>

  // 方法
  setTheme: (themeId: string) => void
  toggleMode: () => void
  setMode: (mode: ThemeMode) => void
  createCustomTheme: (
    id: string,
    name: string,
    baseTheme?: string,
    customizations?: Partial<ThemeConfig>,
  ) => ThemeConfig
  deleteCustomTheme: (themeId: string) => boolean
  exportThemeAsFile: (themeId: string) => void
  importThemeFromFile: (file: File) => Promise<string>
  generateThemeCSS: (themeId: string, mode?: ThemeMode) => string
}

// Vue 相关类型导入（需要在使用的地方导入）
import type { ComputedRef, Ref } from 'vue'
