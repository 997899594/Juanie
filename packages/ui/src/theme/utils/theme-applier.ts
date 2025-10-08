import type { ThemeConfig, ThemeMode } from '../types'
import { generateThemeCSS } from './css-generator'

/**
 * 🚀 现代化主题应用器 - Tailwind CSS v4
 * 完全基于 @theme 语法，无技术债务
 */

export interface ThemeApplierOptions {
  /** 是否启用过渡动画 */
  enableTransitions?: boolean
  /** 过渡持续时间 */
  transitionDuration?: string
  /** 是否自动检测系统主题（兼容旧字段） */
  autoDetectSystemTheme?: boolean
  /** 是否启用系统主题检测（新字段别名） */
  enableSystemTheme?: boolean
  /** 主题变更回调 */
  onThemeChange?: (themeId: string, mode: ThemeMode) => void
}

export class ModernThemeApplier {
  private currentThemeId: string = 'default'
  private currentMode: ThemeMode = 'light'
  private styleElement: HTMLStyleElement | null = null
  private options: Required<ThemeApplierOptions>
  private themeConfigs: Map<string, ThemeConfig> = new Map()
  private mediaQuery: MediaQueryList | null = null

  constructor(options: ThemeApplierOptions = {}) {
    // 兼容 enableSystemTheme 与 autoDetectSystemTheme 两种写法
    const autoDetect = options.autoDetectSystemTheme ?? options.enableSystemTheme ?? true

    this.options = {
      enableTransitions: options.enableTransitions ?? true,
      transitionDuration: options.transitionDuration ?? '200ms',
      autoDetectSystemTheme: autoDetect,
      enableSystemTheme: autoDetect,
      onThemeChange: options.onThemeChange ?? (() => {}),
    }

    this.init()
  }

  /**
   * 🎯 初始化主题应用器
   */
  private init(): void {
    // 创建样式元素
    this.createStyleElement()

    // 设置系统主题检测
    if (this.options.autoDetectSystemTheme) {
      this.setupSystemThemeDetection()
    }

    // 设置过渡动画
    if (this.options.enableTransitions) {
      this.setupTransitions()
    }
  }

  /**
   * 🎨 创建样式元素
   */
  private createStyleElement(): void {
    // 移除旧的样式元素
    const existingStyle = document.getElementById('modern-theme-styles')
    if (existingStyle) {
      existingStyle.remove()
    }

    // 创建新的样式元素
    this.styleElement = document.createElement('style')
    this.styleElement.id = 'modern-theme-styles'
    this.styleElement.setAttribute('data-theme-applier', 'modern')
    document.head.appendChild(this.styleElement)
  }

  /**
   * 🌓 设置系统主题检测
   */
  private setupSystemThemeDetection(): void {
    if (typeof window === 'undefined') return

    this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      const systemMode: ThemeMode = e.matches ? 'dark' : 'light'
      if (this.currentMode !== systemMode) {
        this.setMode(systemMode)
      }
    }

    // 现代浏览器
    if (this.mediaQuery.addEventListener) {
      this.mediaQuery.addEventListener('change', handleSystemThemeChange)
    } else {
      // 兼容旧浏览器
      this.mediaQuery.addListener(handleSystemThemeChange)
    }

    // 初始检测
    const initialMode: ThemeMode = this.mediaQuery.matches ? 'dark' : 'light'
    this.currentMode = initialMode
  }

  /**
   * ✨ 设置过渡动画
   */
  private setupTransitions(): void {
    if (!this.styleElement) return

    const transitionCSS = `
      @theme {
        --transition-theme: color ${this.options.transitionDuration} ease-in-out,
                           background-color ${this.options.transitionDuration} ease-in-out,
                           border-color ${this.options.transitionDuration} ease-in-out,
                           box-shadow ${this.options.transitionDuration} ease-in-out;
      }
      
      * {
        transition: var(--transition-theme);
      }
      
      /* 禁用某些元素的过渡 */
      img, video, iframe, canvas, svg {
        transition: none !important;
      }
    `

    const transitionStyle = document.createElement('style')
    transitionStyle.id = 'theme-transitions'
    transitionStyle.textContent = transitionCSS
    document.head.appendChild(transitionStyle)
  }

  /**
   * 📝 注册主题配置
   */
  registerTheme(config: ThemeConfig): void {
    if (!config.id) {
      throw new Error('ThemeConfig.id is required to register theme')
    }
    this.themeConfigs.set(config.id, config)
  }

  /**
   * 🎨 应用主题
   */
  applyTheme(config: ThemeConfig, mode?: ThemeMode): void {
    if (!config) {
      console.warn(`Theme config is required`)
      return
    }

    const targetMode = mode || this.currentMode

    // 更新当前状态
    this.currentThemeId = config.id ?? 'default'
    this.currentMode = targetMode

    // 生成并应用 CSS
    this.updateThemeCSS(config)

    // 更新 DOM 属性
    this.updateDOMAttributes(this.currentThemeId, targetMode)

    // 触发回调
    this.options.onThemeChange(this.currentThemeId, targetMode)
  }

  /**
   * 🔄 更新主题 CSS
   */
  private updateThemeCSS(config: ThemeConfig): void {
    if (!this.styleElement) return

    // 仅生成当前模式的主题 CSS
    const themeCSS = generateThemeCSS(config, this.currentMode)

    console.log('Generated theme CSS for mode:', this.currentMode, themeCSS)

    // 按 data-mode 作用域变量，避免明暗同时覆盖
    const wrappedCSS = this.wrapThemeCSS(themeCSS, this.currentThemeId, this.currentMode)

    console.log('Wrapped CSS:', wrappedCSS)

    this.styleElement.textContent = wrappedCSS
  }

  /**
   * 🎯 包装主题 CSS 以支持主题切换
   */
  private wrapThemeCSS(css: string, themeId: string, mode: ThemeMode): string {
    // 使用 :root[data-theme][data-mode] 作用域，确保变量随模式切换
    const selector = `:root[data-theme="${themeId}"][data-mode="${mode}"]`
    const scopedCSS = css.replace(/@theme\s*([^{]*)\s*{/g, `${selector} {`)

    return scopedCSS
  }

  /**
   * 🎨 生成主题选择器
   */

  /**
   * 🏷️ 更新 DOM 属性
   */
  private updateDOMAttributes(themeId: string, mode: ThemeMode): void {
    const root = document.documentElement

    // 设置主题属性
    root.setAttribute('data-theme', themeId)
    root.setAttribute('data-mode', mode)

    // 兼容性：同时设置 class
    root.classList.remove('light', 'dark')
    root.classList.add(mode)

    // 设置颜色方案（用于浏览器 UI）
    ;(root.style as any).colorScheme = mode
  }

  /**
   * 🌓 切换模式
   */
  setMode(mode: ThemeMode): void {
    if (this.currentMode === mode) return

    const config = this.themeConfigs.get(this.currentThemeId)
    if (config) {
      this.applyTheme(config, mode)
    }
  }

  /**
   * 🔄 切换明暗模式
   */
  toggleMode(): void {
    const newMode: ThemeMode = this.currentMode === 'light' ? 'dark' : 'light'
    this.setMode(newMode)
  }

  /**
   * 🎨 切换主题
   */
  setTheme(themeId: string): void {
    const config = this.themeConfigs.get(themeId)
    if (config) {
      this.applyTheme(config, this.currentMode)
    }
  }

  /**
   * 📊 获取当前状态
   */
  getCurrentTheme(): string {
    return this.currentThemeId
  }

  getCurrentMode(): ThemeMode {
    return this.currentMode
  }

  /**
   * 🧹 清除主题
   */
  clearTheme(): void {
    if (this.styleElement) {
      this.styleElement.textContent = ''
    }
    const root = document.documentElement
    root.removeAttribute('data-theme')
    root.removeAttribute('data-mode')
    root.classList.remove('light', 'dark')
  }

  /**
   * 🧩 销毁应用器
   */
  destroy(): void {
    this.clearTheme()
    if (this.styleElement) {
      this.styleElement.remove()
      this.styleElement = null
    }

    if (this.mediaQuery) {
      if ((this.mediaQuery as any).removeEventListener) {
        ;(this.mediaQuery as any).removeEventListener('change', () => {})
      } else if ((this.mediaQuery as any).removeListener) {
        ;(this.mediaQuery as any).removeListener(() => {})
      }
      this.mediaQuery = null
    }
  }

  /**
   * 🔐 注册主题工具
   */
  getRegisteredThemes(): string[] {
    return Array.from(this.themeConfigs.keys())
  }

  getThemeConfig(themeId: string): ThemeConfig | undefined {
    return this.themeConfigs.get(themeId)
  }

  hasTheme(themeId: string): boolean {
    return this.themeConfigs.has(themeId)
  }
}

export const themeApplier = new ModernThemeApplier()

export function applyTheme(config: ThemeConfig, mode?: ThemeMode): void {
  themeApplier.applyTheme(config, mode)
}

export function toggleThemeMode(): void {
  themeApplier.toggleMode()
}

export function setThemeMode(mode: ThemeMode): void {
  themeApplier.setMode(mode)
}

export function registerTheme(config: ThemeConfig): void {
  themeApplier.registerTheme(config)
}

export function getCurrentTheme(): { themeId: string; mode: ThemeMode } {
  return { themeId: themeApplier.getCurrentTheme(), mode: themeApplier.getCurrentMode() }
}
