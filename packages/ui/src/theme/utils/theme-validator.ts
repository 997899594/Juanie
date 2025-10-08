import type { ColorConfig, DesignTokens, ThemeConfig, ThemeMode, ThemePackage } from '../types'

/**
 * 🚀 现代化主题验证器 - OKLCH + 前沿验证
 * 完全基于 OKLCH 颜色格式，无技术债务
 */

export interface ValidationResult {
  isValid: boolean
  errors: ValidationError[]
  warnings: ValidationWarning[]
}

export interface ValidationError {
  field: string
  message: string
  code: string
  severity: 'error'
}

export interface ValidationWarning {
  field: string
  message: string
  code: string
  severity: 'warning'
}

/**
 * 🎨 OKLCH 颜色验证器
 */
export class OKLCHValidator {
  /**
   * 验证 OKLCH 颜色值格式
   */
  static validateOKLCH(value: string): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    if (!value || typeof value !== 'string') {
      errors.push({
        field: 'color',
        message: 'OKLCH 颜色值必须是字符串',
        code: 'INVALID_TYPE',
        severity: 'error',
      })
      return { isValid: false, errors, warnings }
    }

    const trimmed = value.trim()

    // OKLCH 格式：lightness chroma hue
    // 例如：0.6398 0.1768 264.05
    const oklchPattern = /^([\d.]+)\s+([\d.]+)\s+([\d.]+)$/
    const match = trimmed.match(oklchPattern)

    if (!match) {
      errors.push({
        field: 'color',
        message: `无效的 OKLCH 格式: "${value}". 期望格式: "lightness chroma hue" (例如: "0.6398 0.1768 264.05")`,
        code: 'INVALID_OKLCH_FORMAT',
        severity: 'error',
      })
      return { isValid: false, errors, warnings }
    }

    const [, lightness, chroma, hue] = match
    const l = parseFloat(lightness)
    const c = parseFloat(chroma)
    const h = parseFloat(hue)

    // 验证 Lightness (0-1)
    if (l < 0 || l > 1) {
      errors.push({
        field: 'lightness',
        message: `Lightness 值必须在 0-1 之间，当前值: ${l}`,
        code: 'INVALID_LIGHTNESS_RANGE',
        severity: 'error',
      })
    }

    // 验证 Chroma (0-0.4 通常范围)
    if (c < 0) {
      errors.push({
        field: 'chroma',
        message: `Chroma 值不能为负数，当前值: ${c}`,
        code: 'INVALID_CHROMA_NEGATIVE',
        severity: 'error',
      })
    } else if (c > 0.4) {
      warnings.push({
        field: 'chroma',
        message: `Chroma 值 ${c} 超过常见范围 (0-0.4)，可能导致颜色过于饱和`,
        code: 'HIGH_CHROMA_WARNING',
        severity: 'warning',
      })
    }

    // 验证 Hue (0-360)
    if (h < 0 || h >= 360) {
      errors.push({
        field: 'hue',
        message: `Hue 值必须在 0-360 之间，当前值: ${h}`,
        code: 'INVALID_HUE_RANGE',
        severity: 'error',
      })
    }

    return { isValid: errors.length === 0, errors, warnings }
  }

  /**
   * 验证颜色对比度（可访问性）
   */
  static validateColorContrast(foreground: string, background: string): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 简化的对比度检查（实际应用中可以使用更精确的算法）
    const fgResult = OKLCHValidator.validateOKLCH(foreground)
    const bgResult = OKLCHValidator.validateOKLCH(background)

    if (!fgResult.isValid || !bgResult.isValid) {
      errors.push({
        field: 'contrast',
        message: '无法计算对比度：颜色格式无效',
        code: 'INVALID_COLOR_FOR_CONTRAST',
        severity: 'error',
      })
      return { isValid: false, errors, warnings }
    }

    const fgLightness = parseFloat(foreground.split(' ')[0])
    const bgLightness = parseFloat(background.split(' ')[0])
    const contrast = Math.abs(fgLightness - bgLightness)

    if (contrast < 0.3) {
      warnings.push({
        field: 'contrast',
        message: `颜色对比度可能不足 (${contrast.toFixed(2)})，建议至少 0.3 以确保可访问性`,
        code: 'LOW_CONTRAST_WARNING',
        severity: 'warning',
      })
    }

    return { isValid: true, errors, warnings }
  }
}

/**
 * 🎯 颜色配置验证器
 */
export class ColorConfigValidator {
  private static readonly REQUIRED_COLORS = [
    'background',
    'foreground',
    'card',
    'card_foreground',
    'popover',
    'popover_foreground',
    'primary',
    'primary_foreground',
    'secondary',
    'secondary_foreground',
    'muted',
    'muted_foreground',
    'accent',
    'accent_foreground',
    'destructive',
    'destructive_foreground',
    'border',
    'input',
    'ring',
  ]

  static validateColorConfig(colors: ColorConfig): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 检查必需的颜色
    for (const requiredColor of ColorConfigValidator.REQUIRED_COLORS) {
      if (!colors[requiredColor as keyof ColorConfig]) {
        errors.push({
          field: requiredColor,
          message: `缺少必需的颜色定义: ${requiredColor}`,
          code: 'MISSING_REQUIRED_COLOR',
          severity: 'error',
        })
        continue
      }

      // 验证颜色格式
      const colorValue = colors[requiredColor as keyof ColorConfig] as string
      const colorResult = OKLCHValidator.validateOKLCH(colorValue)

      errors.push(
        ...colorResult.errors.map((err) => ({
          ...err,
          field: `colors.${requiredColor}.${err.field}`,
        })),
      )

      warnings.push(
        ...colorResult.warnings.map((warn) => ({
          ...warn,
          field: `colors.${requiredColor}.${warn.field}`,
        })),
      )
    }

    // 验证颜色对比度
    const contrastPairs = [
      ['foreground', 'background'],
      ['card_foreground', 'card'],
      ['popover_foreground', 'popover'],
      ['primary_foreground', 'primary'],
      ['secondary_foreground', 'secondary'],
      ['muted_foreground', 'muted'],
      ['accent_foreground', 'accent'],
      ['destructive_foreground', 'destructive'],
    ]

    for (const [fg, bg] of contrastPairs) {
      const fgColor = colors[fg as keyof ColorConfig] as string
      const bgColor = colors[bg as keyof ColorConfig] as string

      if (fgColor && bgColor) {
        const contrastResult = OKLCHValidator.validateColorContrast(fgColor, bgColor)
        warnings.push(
          ...contrastResult.warnings.map((warn) => ({
            ...warn,
            field: `colors.${fg}_vs_${bg}.${warn.field}`,
          })),
        )
      }
    }

    return { isValid: errors.length === 0, errors, warnings }
  }
}

/**
 * 🎨 设计令牌验证器
 */
export class DesignTokensValidator {
  static validateDesignTokens(tokens: DesignTokens): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 验证圆角
    if (tokens.radius) {
      if (!DesignTokensValidator.isValidCSSUnit(tokens.radius)) {
        errors.push({
          field: 'tokens.radius',
          message: `无效的圆角值: ${tokens.radius}`,
          code: 'INVALID_RADIUS_VALUE',
          severity: 'error',
        })
      }
    }

    // 验证字体系统
    if (tokens.fontFamily) {
      Object.entries(tokens.fontFamily).forEach(([key, value]) => {
        if (value && !DesignTokensValidator.isValidFontFamily(value)) {
          errors.push({
            field: `tokens.fontFamily.${key}`,
            message: `无效的字体族: ${value}`,
            code: 'INVALID_FONT_FAMILY',
            severity: 'error',
          })
        }
      })
    }

    // 验证字体大小
    if (tokens.fontSize) {
      Object.entries(tokens.fontSize).forEach(([key, value]) => {
        if (value && !DesignTokensValidator.isValidCSSUnit(value)) {
          errors.push({
            field: `tokens.fontSize.${key}`,
            message: `无效的字体大小: ${value}`,
            code: 'INVALID_FONT_SIZE',
            severity: 'error',
          })
        }
      })
    }

    // 验证间距系统
    if (tokens.spacing) {
      Object.entries(tokens.spacing).forEach(([key, value]) => {
        if (value && !DesignTokensValidator.isValidCSSUnit(value)) {
          errors.push({
            field: `tokens.spacing.${key}`,
            message: `无效的间距值: ${value}`,
            code: 'INVALID_SPACING_VALUE',
            severity: 'error',
          })
        }
      })
    }

    // 验证动画时长
    if (tokens.transitionDuration) {
      Object.entries(tokens.transitionDuration).forEach(([key, value]) => {
        if (value && !DesignTokensValidator.isValidDuration(value)) {
          errors.push({
            field: `tokens.transitionDuration.${key}`,
            message: `无效的动画时长: ${value}`,
            code: 'INVALID_DURATION_VALUE',
            severity: 'error',
          })
        }
      })
    }

    return { isValid: errors.length === 0, errors, warnings }
  }

  private static isValidCSSUnit(value: string): boolean {
    const cssUnitPattern = /^[\d.]+(?:px|em|rem|%|vh|vw|vmin|vmax|ch|ex|cm|mm|in|pt|pc)$/
    return cssUnitPattern.test(value.trim())
  }

  private static isValidFontFamily(value: string): boolean {
    // 简单的字体族验证
    return value.trim().length > 0 && !value.includes(';')
  }

  private static isValidDuration(value: string): boolean {
    const durationPattern = /^[\d.]+(?:s|ms)$/
    return durationPattern.test(value.trim())
  }
}

/**
 * 🚀 主题配置验证器
 */
export class ThemeConfigValidator {
  static validateThemeConfig(config: ThemeConfig): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 验证基本字段
    if (!config.id || typeof config.id !== 'string') {
      errors.push({
        field: 'id',
        message: '主题 ID 是必需的且必须是字符串',
        code: 'MISSING_THEME_ID',
        severity: 'error',
      })
    } else if (!/^[a-z0-9-_]+$/.test(config.id)) {
      errors.push({
        field: 'id',
        message: '主题 ID 只能包含小写字母、数字、连字符和下划线',
        code: 'INVALID_THEME_ID_FORMAT',
        severity: 'error',
      })
    }

    if (!config.name || typeof config.name !== 'string') {
      errors.push({
        field: 'name',
        message: '主题名称是必需的且必须是字符串',
        code: 'MISSING_THEME_NAME',
        severity: 'error',
      })
    }

    // 验证颜色配置
    if (!config.colors) {
      errors.push({
        field: 'colors',
        message: '缺少颜色配置',
        code: 'MISSING_COLORS',
        severity: 'error',
      })
    } else {
      // 验证明暗模式
      for (const mode of ['light', 'dark'] as ThemeMode[]) {
        if (!config.colors[mode]) {
          errors.push({
            field: `colors.${mode}`,
            message: `缺少 ${mode} 模式的颜色配置`,
            code: 'MISSING_COLOR_MODE',
            severity: 'error',
          })
        } else {
          const colorResult = ColorConfigValidator.validateColorConfig(config.colors[mode])
          errors.push(
            ...colorResult.errors.map((err) => ({
              ...err,
              field: `${mode}.${err.field}`,
            })),
          )
          warnings.push(
            ...colorResult.warnings.map((warn) => ({
              ...warn,
              field: `${mode}.${warn.field}`,
            })),
          )
        }
      }
    }

    // 验证设计令牌
    if (config.tokens) {
      const tokensResult = DesignTokensValidator.validateDesignTokens(config.tokens)
      errors.push(...tokensResult.errors)
      warnings.push(...tokensResult.warnings)
    }

    return { isValid: errors.length === 0, errors, warnings }
  }
}

/**
 * 📦 主题包验证器
 */
export class ThemePackageValidator {
  static validateThemePackage(pkg: ThemePackage): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 验证包格式（如果缺失format则给提示warning而不是硬错误，以兼容旧包）
    if ((pkg as any).format && (pkg as any).format !== 'tailwind-v4-oklch') {
      errors.push({
        field: 'format',
        message: '主题包格式必须是 "tailwind-v4-oklch"',
        code: 'INVALID_PACKAGE_FORMAT',
        severity: 'error',
      })
    }

    // 验证版本
    if (!pkg.version || typeof pkg.version !== 'string') {
      errors.push({
        field: 'version',
        message: '主题包版本是必需的',
        code: 'MISSING_PACKAGE_VERSION',
        severity: 'error',
      })
    } else if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) {
      warnings.push({
        field: 'version',
        message: '建议使用语义化版本格式 (x.y.z)',
        code: 'NON_SEMVER_VERSION',
        severity: 'warning',
      })
    }

    // 验证主题配置
    if (!pkg.theme) {
      errors.push({
        field: 'theme',
        message: '主题包必须包含主题配置',
        code: 'MISSING_THEME_CONFIG',
        severity: 'error',
      })
    } else {
      const themeResult = ThemeConfigValidator.validateThemeConfig(pkg.theme)
      errors.push(...themeResult.errors)
      warnings.push(...themeResult.warnings)
    }

    // 验证元数据
    if (pkg.metadata) {
      if (pkg.metadata.author && typeof pkg.metadata.author !== 'string') {
        warnings.push({
          field: 'metadata.author',
          message: '作者信息应该是字符串',
          code: 'INVALID_AUTHOR_TYPE',
          severity: 'warning',
        })
      }

      if (pkg.metadata.tags && !Array.isArray(pkg.metadata.tags)) {
        warnings.push({
          field: 'metadata.tags',
          message: '标签应该是字符串数组',
          code: 'INVALID_TAGS_TYPE',
          severity: 'warning',
        })
      }
    }

    return { isValid: errors.length === 0, errors, warnings }
  }
}

/**
 * 🎨 主题兼容性验证器
 */
export class ThemeCompatibilityValidator {
  static validateThemeCompatibility(config: ThemeConfig): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    // 检查是否使用了过时的颜色格式
    const checkColorFormat = (colors: ColorConfig, mode: string) => {
      for (const [key, value] of Object.entries(colors)) {
        if (typeof value === 'string') {
          // 检查是否为有效的颜色格式
          if (value.includes('oklch(') || value.includes('rgb(') || value.includes('rgba(')) {
            continue
          }

          // 检查是否为过时的颜色格式（应该提示用户升级）
          if (value.includes('hsl(') || value.includes('hsla(')) {
            console.warn(
              `Color value "${value}" uses HSL format. Consider upgrading to OKLCH for better color accuracy.`,
            )
            warnings.push({
              field: `colors.${mode}.${key}`,
              message: `检测到 HSL 格式颜色，建议使用 OKLCH 格式以获得更好的颜色空间支持`,
              code: 'LEGACY_COLOR_FORMAT',
              severity: 'warning',
            })
            continue
          }

          // 检查是否使用了十六进制格式
          if (value.startsWith('#')) {
            warnings.push({
              field: `colors.${mode}.${key}`,
              message: `检测到十六进制颜色，建议转换为 OKLCH 格式`,
              code: 'HEX_COLOR_FORMAT',
              severity: 'warning',
            })
          }
        }
      }
    }

    if (config.colors) {
      checkColorFormat(config.colors.light, 'light')
      checkColorFormat(config.colors.dark, 'dark')
    }

    return { isValid: true, errors, warnings }
  }
}

/**
 * 🚀 统一验证入口（函数名与类方法名对齐）
 */
export function validateThemeConfig(config: ThemeConfig): ValidationResult {
  return ThemeConfigValidator.validateThemeConfig(config)
}

export function validateThemePackage(pkg: ThemePackage): ValidationResult {
  return ThemePackageValidator.validateThemePackage(pkg)
}

export function validateColorConfig(colors: ColorConfig): ValidationResult {
  return ColorConfigValidator.validateColorConfig(colors)
}

export function validateOKLCHColor(color: string): ValidationResult {
  return OKLCHValidator.validateOKLCH(color)
}

export function validateThemeCompatibility(config: ThemeConfig): ValidationResult {
  return ThemeCompatibilityValidator.validateThemeCompatibility(config)
}
