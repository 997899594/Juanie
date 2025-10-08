import type { ThemeConfig, ThemeMode } from '../types'

/**
 * 🚀 现代化 CSS 生成器 - Tailwind CSS v4 + OKLCH
 * 完全基于 @theme 语法，无技术债务
 */

/**
 * 生成 Tailwind CSS v4 的 @theme 块
 */
export function generateThemeCSS(config: ThemeConfig, mode: ThemeMode = 'light'): string {
  const colors = config.colors[mode]
  const { tokens } = config

  // 生成主题块名称
  const themeBlockName =
    mode === 'light'
      ? config.id === 'default'
        ? ''
        : config.id
      : `${config.id === 'default' ? '' : config.id}${config.id === 'default' ? '' : '-'}dark`

  const blockHeader = themeBlockName ? `@theme ${themeBlockName} {` : '@theme {'

  const cssLines: string[] = [blockHeader]

  // 🎨 颜色系统 - 使用 OKLCH 格式（存储为原始三元组）
  Object.entries(colors).forEach(([key, value]) => {
    const cssVarName = `--color-${key.replace('_', '-')}`
    // 存储原始 OKLCH 三元组，使用处再包裹 oklch(var(...))
    cssLines.push(`  ${cssVarName}: ${value};`)
  })

  // 🎯 设计令牌系统
  if (tokens.radius) {
    cssLines.push(`  --radius: ${tokens.radius};`)
  }

  // 字体系统
  if (tokens.fontFamily) {
    Object.entries(tokens.fontFamily).forEach(([key, value]) => {
      if (value) {
        cssLines.push(`  --font-family-${key}: ${value};`)
      }
    })
  }

  // 字体大小系统
  if (tokens.fontSize) {
    Object.entries(tokens.fontSize).forEach(([key, value]) => {
      if (value) {
        cssLines.push(`  --font-size-${key}: ${value};`)
      }
    })
  }

  // 间距系统
  if (tokens.spacing) {
    Object.entries(tokens.spacing).forEach(([key, value]) => {
      if (value) {
        cssLines.push(`  --spacing-${key}: ${value};`)
      }
    })
  }

  // 阴影系统
  if (tokens.boxShadow) {
    Object.entries(tokens.boxShadow).forEach(([key, value]) => {
      if (value) {
        const shadowKey = key === 'DEFAULT' ? 'shadow' : `shadow-${key}`
        cssLines.push(`  --${shadowKey}: ${value};`)
      }
    })
  }

  // 动画系统
  if (tokens.transitionDuration) {
    Object.entries(tokens.transitionDuration).forEach(([key, value]) => {
      if (value) {
        cssLines.push(`  --duration-${key}: ${value};`)
      }
    })
  }

  if (tokens.transitionTimingFunction) {
    Object.entries(tokens.transitionTimingFunction).forEach(([key, value]) => {
      if (value) {
        cssLines.push(`  --ease-${key}: ${value};`)
      }
    })
  }

  cssLines.push('}')

  return cssLines.join('\n')
}

/**
 * 生成完整的主题 CSS（包含明暗模式）
 */
export function generateFullThemeCSS(config: ThemeConfig): string {
  const lightCSS = generateThemeCSS(config, 'light')
  const darkCSS = generateThemeCSS(config, 'dark')

  return `${lightCSS}\n\n${darkCSS}`
}

/**
 * 生成多主题 CSS 文件
 */
export function generateMultiThemeCSS(configs: ThemeConfig[]): string {
  const cssBlocks: string[] = []

  configs.forEach((config) => {
    cssBlocks.push(generateFullThemeCSS(config))
  })

  return cssBlocks.join('\n\n')
}

/**
 * 🎨 颜色工具函数
 */
export class OKLCHColorUtils {
  /**
   * 验证 OKLCH 颜色值格式
   */
  static isValidOKLCH(value: string): boolean {
    // OKLCH 格式：lightness chroma hue
    // 例如：0.6398 0.1768 264.05
    const oklchPattern = /^[\d.]+\s+[\d.]+\s+[\d.]+$/
    return oklchPattern.test(value.trim())
  }

  /**
   * 标准化 OKLCH 值
   */
  static normalizeOKLCH(value: string): string {
    const trimmed = value.trim()
    return OKLCHColorUtils.isValidOKLCH(trimmed) ? trimmed : '0 0 0'
  }

  /**
   * 生成颜色变体（更亮/更暗）
   */
  static generateColorVariants(baseColor: string): Record<string, string> {
    const [l, c, h] = baseColor.split(' ').map(Number)

    return {
      50: `${Math.min(0.98, l + 0.4)} ${c * 0.1} ${h}`,
      100: `${Math.min(0.95, l + 0.3)} ${c * 0.2} ${h}`,
      200: `${Math.min(0.9, l + 0.2)} ${c * 0.4} ${h}`,
      300: `${Math.min(0.85, l + 0.1)} ${c * 0.6} ${h}`,
      400: `${l} ${c * 0.8} ${h}`,
      500: baseColor, // 基础色
      600: `${Math.max(0.1, l - 0.1)} ${c} ${h}`,
      700: `${Math.max(0.05, l - 0.2)} ${c * 1.1} ${h}`,
      800: `${Math.max(0.03, l - 0.3)} ${c * 1.2} ${h}`,
      900: `${Math.max(0.01, l - 0.4)} ${c * 1.3} ${h}`,
      950: `${Math.max(0.005, l - 0.5)} ${c * 1.4} ${h}`,
    }
  }
}

/**
 * 🚀 主题优化器
 */
export class ThemeOptimizer {
  /**
   * 优化主题配置，移除重复和无用的定义
   */
  static optimizeThemeConfig(config: ThemeConfig): ThemeConfig {
    // 深拷贝配置
    const optimized: ThemeConfig = JSON.parse(JSON.stringify(config))

    // 优化颜色定义 for light/dark modes
    ;(['light', 'dark'] as ThemeMode[]).forEach((mode) => {
      const colors = optimized.colors[mode]
      Object.keys(colors).forEach((key) => {
        colors[key as keyof typeof colors] = OKLCHColorUtils.normalizeOKLCH(
          colors[key as keyof typeof colors] as unknown as string,
        ) as any
      })
    })

    return optimized
  }

  /**
   * 压缩 CSS 输出
   */
  static minifyCSS(css: string): string {
    return css
      .replace(/\s+/g, ' ')
      .replace(/;\s*}/g, '}')
      .replace(/{\s*/g, '{')
      .replace(/;\s*/g, ';')
      .trim()
  }
}
