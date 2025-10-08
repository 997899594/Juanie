import { computed, readonly, ref, watch } from 'vue'
import type { ThemeConfig, ThemeMode } from '../types'
import { mergeThemeConfig } from '../utils/config-merger'
import { generateThemeCSS } from '../utils/css-generator'
import { ModernThemeApplier } from '../utils/theme-applier'
import { themeLoader } from '../utils/theme-loader'
import { validateThemeConfig, validateThemePackage } from '../utils/theme-validator'

// 全局状态 - 🚀 热更新测试中！
const currentTheme = ref<string>('default')
const currentMode = ref<ThemeMode>('light')
const customThemes = ref<Map<string, ThemeConfig>>(new Map())

// 创建现代化主题应用器实例
const themeApplier = new ModernThemeApplier({
  enableTransitions: true,
  transitionDuration: '300ms',
  enableSystemTheme: true,
})

export function useTheme() {
  console.log('useTheme initialized')

  // 确保所有主题都注册到应用器
  const registerThemesToApplier = () => {
    // 注册内置主题
    const registeredThemes = themeLoader.getRegisteredThemes()
    registeredThemes.forEach((preset) => {
      const config = themeLoader.createThemeConfig(preset)
      themeApplier.registerTheme(config)
    })

    // 注册自定义主题
    customThemes.value.forEach((config) => {
      themeApplier.registerTheme(config)
    })
  }

  // 初始化时注册所有主题
  registerThemesToApplier()

  // 计算属性
  const isDark = computed(() => currentMode.value === 'dark')
  const isLight = computed(() => currentMode.value === 'light')

  const availableThemes = computed(() => {
    const builtInThemes = Array.from(themeLoader.getRegisteredThemes().keys())
    const customThemeIds = Array.from(customThemes.value.keys())
    return [...builtInThemes, ...customThemeIds]
  })

  const currentThemeConfig = computed(() => {
    // 优先从自定义主题中查找
    if (customThemes.value.has(currentTheme.value)) {
      return customThemes.value.get(currentTheme.value)!
    }

    // 从内置主题中查找
    const preset = themeLoader.getTheme(currentTheme.value)
    return preset ? themeLoader.createThemeConfig(preset) : null
  })

  // 监听主题和模式变化，自动应用
  watch(
    [currentTheme, currentMode, currentThemeConfig],
    ([theme, mode, config]) => {
      console.log('Theme watch triggered:', { theme, mode, config })
      if (config) {
        console.log('Applying theme config:', config.id)
        themeApplier.applyTheme(config, mode)
      } else {
        console.warn('No theme config found for theme:', theme)
      }
    },
    { immediate: true },
  )

  /**
   * 设置主题
   */
  const setTheme = (themeId: string) => {
    if (availableThemes.value.includes(themeId)) {
      currentTheme.value = themeId

      // 保存到 localStorage
      localStorage.setItem('theme', themeId)
    } else {
      console.warn(`Theme "${themeId}" not found`)
    }
  }

  /**
   * 切换模式
   */
  const toggleMode = () => {
    currentMode.value = currentMode.value === 'light' ? 'dark' : 'light'
    localStorage.setItem('theme-mode', currentMode.value)
  }

  /**
   * 设置模式
   */
  const setMode = (mode: ThemeMode) => {
    currentMode.value = mode
    localStorage.setItem('theme-mode', mode)
  }

  /**
   * 创建自定义主题
   */
  const createCustomTheme = (
    id: string,
    name: string,
    baseTheme: string = 'default',
    customizations: Partial<ThemeConfig> = {},
  ) => {
    try {
      // 获取基础主题配置
      let baseConfig: ThemeConfig

      if (customThemes.value.has(baseTheme)) {
        baseConfig = customThemes.value.get(baseTheme)!
      } else {
        const preset = themeLoader.getTheme(baseTheme)
        if (!preset) {
          throw new Error(`Base theme "${baseTheme}" not found`)
        }
        baseConfig = themeLoader.createThemeConfig(preset)
      }

      // 合并配置
      const newThemeConfig = mergeThemeConfig(baseConfig, {
        id,
        name,
        description: `Custom theme based on ${baseTheme}`,
        ...customizations,
        customProperties: {
          '--theme-name': id,
          '--theme-type': 'custom',
          ...customizations.customProperties,
        },
      })

      // 验证配置（使用新的验证器函数返回 ValidationResult）
      const validationResult = validateThemeConfig(newThemeConfig)
      if (!validationResult.isValid) {
        const messages = validationResult.errors.map((e) => `${e.field}: ${e.message}`)
        throw new Error(`Invalid theme configuration: ${messages.join(', ')}`)
      }

      // 保存自定义主题
      customThemes.value.set(id, newThemeConfig)
      saveCustomThemesToStorage()

      return newThemeConfig
    } catch (error) {
      console.error('Failed to create custom theme:', error)
      throw error
    }
  }

  /**
   * 删除自定义主题
   */
  const deleteCustomTheme = (themeId: string) => {
    if (customThemes.value.has(themeId)) {
      customThemes.value.delete(themeId)
      saveCustomThemesToStorage()

      // 如果删除的是当前主题，切换到默认主题
      if (currentTheme.value === themeId) {
        setTheme('default')
      }

      return true
    }
    return false
  }

  /**
   * 导出主题为文件
   */
  const exportThemeAsFile = (themeId: string) => {
    const config =
      customThemes.value.get(themeId) ||
      (themeLoader.getTheme(themeId)
        ? themeLoader.createThemeConfig(themeLoader.getTheme(themeId)!)
        : null)

    if (!config) {
      throw new Error(`Theme "${themeId}" not found`)
    }

    const themePackage = {
      version: '1.0.0',
      theme: config,
      metadata: {
        exportedAt: new Date().toISOString(),
        exportedBy: 'Juanie Theme System',
      },
    }

    const blob = new Blob([JSON.stringify(themePackage, null, 2)], {
      type: 'application/json',
    })

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${themeId}-theme.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  /**
   * 从文件导入主题
   */
  const importThemeFromFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const content = e.target?.result as string
          const themePackage = JSON.parse(content)

          // 验证主题包（使用新的验证器函数返回 ValidationResult）
          const packageValidationResult = validateThemePackage(themePackage)
          if (!packageValidationResult.isValid) {
            const messages = packageValidationResult.errors.map((e) => `${e.field}: ${e.message}`)
            throw new Error(`Invalid theme package format: ${messages.join(', ')}`)
          }

          const { theme } = themePackage
          const themeId = theme.id || `imported-${Date.now()}`

          // 确保主题 ID 唯一
          let finalThemeId = themeId
          let counter = 1
          while (customThemes.value.has(finalThemeId) || themeLoader.isBuiltInTheme(finalThemeId)) {
            finalThemeId = `${themeId}-${counter}`
            counter++
          }

          // 更新主题配置
          const finalTheme = {
            ...theme,
            id: finalThemeId,
            customProperties: {
              '--theme-name': finalThemeId,
              '--theme-type': 'custom',
              ...theme.customProperties,
            },
          }

          // 保存主题
          customThemes.value.set(finalThemeId, finalTheme)
          saveCustomThemesToStorage()

          resolve(finalThemeId)
        } catch (error) {
          reject(
            new Error(
              `Failed to import theme: ${error instanceof Error ? error.message : 'Unknown error'}`,
            ),
          )
        }
      }

      reader.onerror = () => {
        reject(new Error('Failed to read file'))
      }

      reader.readAsText(file)
    })
  }

  /**
   * 生成主题 CSS
   */
  const generateThemeCSSString = (themeId: string, mode?: ThemeMode) => {
    const config = currentThemeConfig.value
    if (!config) {
      throw new Error(`Theme "${themeId}" not found`)
    }

    return generateThemeCSS(config, mode)
  }

  // 私有方法：保存自定义主题到 localStorage
  const saveCustomThemesToStorage = () => {
    const themesData = Object.fromEntries(customThemes.value)
    localStorage.setItem('custom-themes', JSON.stringify(themesData))
  }

  // 私有方法：从 localStorage 加载自定义主题
  const loadCustomThemesFromStorage = () => {
    try {
      const stored = localStorage.getItem('custom-themes')
      if (stored) {
        const themesData = JSON.parse(stored)
        customThemes.value = new Map(Object.entries(themesData))
      }
    } catch (error) {
      console.warn('Failed to load custom themes from storage:', error)
    }
  }

  // 私有方法：从 localStorage 加载主题设置
  const loadThemeSettings = () => {
    const savedTheme = localStorage.getItem('theme')
    const savedMode = localStorage.getItem('theme-mode') as ThemeMode

    if (savedTheme && availableThemes.value.includes(savedTheme)) {
      currentTheme.value = savedTheme
    }

    if (savedMode && ['light', 'dark'].includes(savedMode)) {
      currentMode.value = savedMode
    }
  }

  // 初始化
  loadCustomThemesFromStorage()
  loadThemeSettings()

  return {
    // 状态
    currentTheme: readonly(currentTheme),
    currentMode: readonly(currentMode),
    customThemes: readonly(customThemes),

    // 计算属性
    isDark,
    isLight,
    availableThemes,
    currentThemeConfig,

    // 方法
    setTheme,
    toggleMode,
    setMode,
    createCustomTheme,
    deleteCustomTheme,
    exportThemeAsFile,
    importThemeFromFile,
    generateThemeCSS: generateThemeCSSString,
  }
}
