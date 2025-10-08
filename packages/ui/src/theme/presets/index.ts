import { themeLoader } from '../utils/theme-loader'
import { bilibiliPreset } from './bilibili'
import { defaultPreset } from './default'
import { notionPreset } from './notion'

/**
 * 注册所有内置主题预设
 */
export function registerAllPresets(): void {
  themeLoader.registerTheme(defaultPreset)

  // 这里可以添加其他预设主题
  themeLoader.registerTheme(bilibiliPreset)
  themeLoader.registerTheme(notionPreset)
}

// 导出所有预设
export { defaultPreset }

// 自动注册所有预设
registerAllPresets()
