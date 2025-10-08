<template>
  <div class="min-h-screen bg-background text-foreground transition-colors duration-300">
    <!-- 页面头部 -->
    <header class="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-primary">🎨 Juanie 主题系统</h1>
            <p class="text-sm text-muted-foreground">现代化 Vue 3 主题系统演示</p>
          </div>
          
          <!-- 主题控制器 -->
          <div class="flex items-center gap-4">
            <!-- 主题选择器 -->
            <select 
              v-model="currentTheme" 
              @change="handleThemeChange"
              class="px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option v-for="theme in availableThemes" :key="theme" :value="theme">
                {{ getThemeName(theme) }}
              </option>
            </select>
            
            <!-- 模式切换器 -->
            <button
              @click="toggleMode"
              class="p-2 rounded-md bg-secondary hover:bg-accent transition-colors"
              :title="isDark ? '切换到亮色模式' : '切换到暗色模式'"
            >
              <span class="text-lg">{{ isDark ? '🌙' : '☀️' }}</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="container mx-auto px-4 py-8 space-y-8">
      <!-- 主题信息卡片 -->
      <Card class="p-6">
        <template #header>
          <h2 class="text-xl font-semibold">当前主题信息</h2>
        </template>
        <template #content>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="space-y-2">
              <p class="text-sm text-muted-foreground">主题名称</p>
              <p class="font-medium">{{ getThemeName(currentTheme) }}</p>
            </div>
            <div class="space-y-2">
              <p class="text-sm text-muted-foreground">当前模式</p>
              <p class="font-medium">{{ isDark ? '暗色模式' : '亮色模式' }}</p>
            </div>
            <div class="space-y-2">
              <p class="text-sm text-muted-foreground">可用主题</p>
              <p class="font-medium">{{ availableThemes.length }} 个</p>
            </div>
          </div>
        </template>
      </Card>

      <!-- 颜色系统展示 -->
      <Card class="p-6">
        <template #header>
          <h2 class="text-xl font-semibold">🎨 颜色系统</h2>
          <p class="text-sm text-muted-foreground">基于 OKLCH 颜色空间的现代化颜色系统</p>
        </template>
        <template #content>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <!-- 主要颜色 -->
            <div class="space-y-2">
              <div class="h-16 bg-primary rounded-lg border"></div>
              <p class="text-xs font-medium">Primary</p>
              <p class="text-xs text-muted-foreground">主色</p>
            </div>
            
            <div class="space-y-2">
              <div class="h-16 bg-secondary rounded-lg border"></div>
              <p class="text-xs font-medium">Secondary</p>
              <p class="text-xs text-muted-foreground">次色</p>
            </div>
            
            <div class="space-y-2">
              <div class="h-16 bg-accent rounded-lg border"></div>
              <p class="text-xs font-medium">Accent</p>
              <p class="text-xs text-muted-foreground">强调色</p>
            </div>
            
            <div class="space-y-2">
              <div class="h-16 bg-muted rounded-lg border"></div>
              <p class="text-xs font-medium">Muted</p>
              <p class="text-xs text-muted-foreground">静音色</p>
            </div>
            
            <!-- 状态颜色 -->
            <div class="space-y-2">
              <div class="h-16 bg-destructive rounded-lg border"></div>
              <p class="text-xs font-medium">Destructive</p>
              <p class="text-xs text-muted-foreground">危险色</p>
            </div>
            
            <div class="space-y-2">
              <div class="h-16 bg-card rounded-lg border"></div>
              <p class="text-xs font-medium">Card</p>
              <p class="text-xs text-muted-foreground">卡片色</p>
            </div>
          </div>
        </template>
      </Card>

      <!-- 组件展示 -->
      <Card class="p-6">
        <template #header>
          <h2 class="text-xl font-semibold">🧩 UI 组件展示</h2>
          <p class="text-sm text-muted-foreground">各种组件在当前主题下的效果</p>
        </template>
        <template #content>
          <div class="space-y-6">
            <!-- 按钮组件 -->
            <div class="space-y-3">
              <h3 class="font-medium">按钮组件</h3>
              <div class="flex flex-wrap gap-3">
                <Button variant="default">默认按钮</Button>
                <Button variant="secondary">次要按钮</Button>
                <Button variant="outline">轮廓按钮</Button>
                <Button variant="ghost">幽灵按钮</Button>
                <Button variant="destructive">危险按钮</Button>
                <Button variant="link">链接按钮</Button>
              </div>
              
              <div class="flex flex-wrap gap-3">
                <Button size="sm">小按钮</Button>
                <Button size="default">默认大小</Button>
                <Button size="lg">大按钮</Button>
                <Button size="icon">🎯</Button>
              </div>
            </div>

            <!-- 卡片组件 -->
            <div class="space-y-3">
              <h3 class="font-medium">卡片组件</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <template #header>
                    <h4 class="font-medium">基础卡片</h4>
                    <p class="text-sm text-muted-foreground">简单的卡片示例</p>
                  </template>
                  <template #content>
                    <p class="text-sm">这是一个基础的卡片组件，展示了标题、描述和内容区域。</p>
                  </template>
                  <template #footer>
                    <Button size="sm" variant="outline">了解更多</Button>
                  </template>
                </Card>

                <Card>
                  <template #header>
                    <h4 class="font-medium">功能卡片</h4>
                    <p class="text-sm text-muted-foreground">带有操作的卡片</p>
                  </template>
                  <template #content>
                    <div class="space-y-2">
                      <p class="text-sm">卡片可以包含各种内容和操作按钮。</p>
                      <div class="flex gap-2">
                        <span class="px-2 py-1 bg-primary/10 text-primary text-xs rounded">标签1</span>
                        <span class="px-2 py-1 bg-secondary/50 text-secondary-foreground text-xs rounded">标签2</span>
                      </div>
                    </div>
                  </template>
                  <template #footer>
                    <div class="flex gap-2">
                      <Button size="sm" variant="default">主要操作</Button>
                      <Button size="sm" variant="ghost">次要操作</Button>
                    </div>
                  </template>
                </Card>

                <Card>
                  <template #header>
                    <h4 class="font-medium">统计卡片</h4>
                    <p class="text-sm text-muted-foreground">数据展示卡片</p>
                  </template>
                  <template #content>
                    <div class="space-y-3">
                      <div class="text-center">
                        <div class="text-2xl font-bold text-primary">1,234</div>
                        <div class="text-sm text-muted-foreground">总用户数</div>
                      </div>
                      <div class="text-center">
                        <div class="text-lg font-semibold text-accent">+12%</div>
                        <div class="text-xs text-muted-foreground">较上月增长</div>
                      </div>
                    </div>
                  </template>
                </Card>
              </div>
            </div>

            <!-- 表单元素 -->
            <div class="space-y-3">
              <h3 class="font-medium">表单元素</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-4">
                  <div class="space-y-2">
                    <label class="text-sm font-medium">输入框</label>
                    <input 
                      type="text" 
                      placeholder="请输入内容..." 
                      class="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                  </div>
                  
                  <div class="space-y-2">
                    <label class="text-sm font-medium">选择框</label>
                    <select class="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>选项 1</option>
                      <option>选项 2</option>
                      <option>选项 3</option>
                    </select>
                  </div>
                </div>
                
                <div class="space-y-4">
                  <div class="space-y-2">
                    <label class="text-sm font-medium">文本域</label>
                    <textarea 
                      placeholder="请输入多行文本..." 
                      rows="3"
                      class="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    ></textarea>
                  </div>
                  
                  <div class="flex items-center space-x-2">
                    <input type="checkbox" id="checkbox" class="rounded border-input">
                    <label for="checkbox" class="text-sm">我同意服务条款</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- 主题功能演示 -->
      <Card class="p-6">
        <template #header>
          <h2 class="text-xl font-semibold">⚙️ 主题功能</h2>
          <p class="text-sm text-muted-foreground">主题系统的高级功能演示</p>
        </template>
        <template #content>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 主题切换演示 -->
            <div class="space-y-4">
              <h3 class="font-medium">主题切换</h3>
              <div class="space-y-3">
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="theme in availableThemes"
                    :key="theme"
                    @click="setTheme(theme)"
                    :class="[
                      'px-3 py-2 text-sm rounded-md border transition-colors',
                      currentTheme === theme 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-background hover:bg-accent border-input'
                    ]"
                  >
                    {{ getThemeName(theme) }}
                  </button>
                </div>
                <p class="text-xs text-muted-foreground">
                  点击上方按钮切换不同主题，体验颜色和样式的变化
                </p>
              </div>
            </div>

            <!-- 模式切换演示 -->
            <div class="space-y-4">
              <h3 class="font-medium">明暗模式</h3>
              <div class="space-y-3">
                <div class="flex items-center gap-4">
                  <button
                    @click="setMode('light')"
                    :class="[
                      'flex items-center gap-2 px-4 py-2 rounded-md border transition-colors',
                      !isDark 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-background hover:bg-accent border-input'
                    ]"
                  >
                    ☀️ 亮色模式
                  </button>
                  <button
                    @click="setMode('dark')"
                    :class="[
                      'flex items-center gap-2 px-4 py-2 rounded-md border transition-colors',
                      isDark 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-background hover:bg-accent border-input'
                    ]"
                  >
                    🌙 暗色模式
                  </button>
                </div>
                <p class="text-xs text-muted-foreground">
                  支持亮色和暗色两种模式，自动适配系统偏好
                </p>
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- 技术特性 -->
      <Card class="p-6">
        <template #header>
          <h2 class="text-xl font-semibold">🚀 技术特性</h2>
          <p class="text-sm text-muted-foreground">现代化主题系统的核心特性</p>
        </template>
        <template #content>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">🎨</span>
                <h3 class="font-medium">OKLCH 颜色空间</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                基于感知均匀的 OKLCH 颜色空间，提供更自然的颜色过渡和更好的可访问性
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">⚡</span>
                <h3 class="font-medium">Tailwind CSS v4</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                采用最新的 Tailwind CSS v4 和 @theme 语法，零运行时开销，极致性能
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">🔧</span>
                <h3 class="font-medium">TypeScript 支持</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                完整的 TypeScript 类型定义，提供优秀的开发体验和类型安全
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">🎯</span>
                <h3 class="font-medium">组合式 API</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                基于 Vue 3 组合式 API，提供灵活的主题管理和状态响应
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">🌈</span>
                <h3 class="font-medium">多主题支持</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                内置多个精美主题，支持自定义主题创建和动态切换
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-lg">📱</span>
                <h3 class="font-medium">响应式设计</h3>
              </div>
              <p class="text-sm text-muted-foreground">
                完全响应式设计，在各种设备和屏幕尺寸上都有完美表现
              </p>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- 页脚 -->
    <footer class="border-t bg-card/30 mt-16">
      <div class="container mx-auto px-4 py-8">
        <div class="text-center space-y-2">
          <p class="text-sm text-muted-foreground">
            Juanie UI - 现代化 Vue 3 组件库
          </p>
          <p class="text-xs text-muted-foreground">
            基于 Vue 3 + TypeScript + Tailwind CSS v4 构建
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from '@juanie/ui'
import { Button, Card } from '@juanie/ui'

// 使用主题系统
const { 
  currentTheme, 
  currentMode, 
  availableThemes, 
  isDark, 
  isLight,
  setTheme, 
  setMode, 
  toggleMode 
} = useTheme()

// 主题名称映射
const themeNames: Record<string, string> = {
  default: '默认主题',
  bilibili: 'Bilibili 粉色',
  notion: 'Notion 极简'
}

// 获取主题显示名称
const getThemeName = (themeId: string) => {
  return themeNames[themeId] || themeId
}

// 处理主题切换
const handleThemeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  setTheme(target.value)
}
</script>