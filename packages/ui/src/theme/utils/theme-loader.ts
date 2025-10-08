import type { ThemeLoader as IThemeLoader, ThemeConfig, ThemePreset } from '../types'

class ThemeLoaderImpl implements IThemeLoader {
  private themes = new Map<string, ThemePreset>()

  /**
   * 注册主题预设
   */
  registerTheme(preset: ThemePreset): void {
    this.themes.set(preset.id, preset)
  }

  /**
   * 获取主题预设
   */
  getTheme(id: string): ThemePreset | undefined {
    return this.themes.get(id)
  }

  /**
   * 获取所有注册的主题
   */
  getRegisteredThemes(): Map<string, ThemePreset> {
    return new Map(this.themes)
  }

  /**
   * 检查是否为内置主题
   */
  isBuiltInTheme(id: string): boolean {
    return this.themes.has(id)
  }

  /**
   * 从预设创建主题配置
   */
  createThemeConfig(preset: ThemePreset): ThemeConfig {
    return {
      id: preset.id,
      name: preset.name,
      description: preset.description,
      colors: preset.colors,
      tokens: preset.tokens,
      customProperties: preset.customProperties ?? {},
      styles: preset.styles ?? {},
    }
  }

  /**
   * 批量注册主题
   */
  registerThemes(presets: ThemePreset[]): void {
    presets.map((preset) => this.registerTheme(preset))
  }

  /**
   * 移除主题
   */
  unregisterTheme(id: string): boolean {
    return this.themes.delete(id)
  }

  /**
   * 清除所有主题
   */
  clearThemes(): void {
    this.themes.clear()
  }

  /**
   * 获取主题列表
   */
  getThemeList(): Array<{ id: string; name: string; description: string }> {
    return Array.from(this.themes.values()).map((theme) => ({
      id: theme.id,
      name: theme.name,
      description: theme.description,
    }))
  }
}

// 单例实例
export const themeLoader = new ThemeLoaderImpl()
