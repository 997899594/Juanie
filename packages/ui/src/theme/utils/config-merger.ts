import type { ThemeConfig, ThemeMergeOptions } from '../types'

/**
 * 深度合并主题配置
 */
export function mergeThemeConfig(
  base: ThemeConfig,
  override: Partial<ThemeConfig>,
  options: ThemeMergeOptions = {},
): ThemeConfig {
  const { deep = true, overrideArrays = false } = options

  if (!deep) {
    return { ...base, ...override }
  }

  const result = { ...base }

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue

    const baseValue = result[key as keyof ThemeConfig]

    if (isObject(value) && isObject(baseValue) && !Array.isArray(value)) {
      // 递归合并对象
      ;(result as any)[key] = mergeThemeConfig(baseValue as any, value as any, options)
    } else if (Array.isArray(value) && Array.isArray(baseValue) && !overrideArrays) {
      // 合并数组
      ;(result as any)[key] = [...baseValue, ...value]
    } else {
      // 直接覆盖
      ;(result as any)[key] = value
    }
  }

  return result
}

/**
 * 检查是否为对象
 */
function isObject(value: any): value is Record<string, any> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * 合并颜色配置
 */
export function mergeColorConfig(
  base: Record<string, string>,
  override: Record<string, string>,
): Record<string, string> {
  return { ...base, ...override }
}

/**
 * 合并设计令牌
 */
export function mergeDesignTokens(
  base: Record<string, any>,
  override: Record<string, any>,
): Record<string, any> {
  const result = { ...base }

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue

    if (isObject(value) && isObject(result[key])) {
      result[key] = { ...result[key], ...value }
    } else {
      result[key] = value
    }
  }

  return result
}
