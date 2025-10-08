<template>
  <div class="min-h-screen bg-background text-foreground">
    <div class="container mx-auto px-4 py-16">
      <div class="text-center space-y-8">
        <div class="space-y-4">
          <h1 class="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Juanie 🚀
          </h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
            现代化的 Vue3 + TypeScript 全栈开发框架 - 热更新测试中！
          </p>
        </div>

        <!-- UI 组件演示区域 -->
        <div class="space-y-6">
          <h2 class="text-2xl font-semibold">UI 组件演示</h2>
          
          <!-- 按钮组件演示 -->
          <div class="space-y-4">
            <h3 class="text-lg font-medium">按钮组件</h3>
            <div class="flex flex-wrap justify-center gap-4">
              <Button variant="default">默认按钮</Button>
              <Button variant="secondary">次要按钮</Button>
              <Button variant="outline">轮廓按钮</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="destructive">危险按钮</Button>
            </div>
            
            <div class="flex flex-wrap justify-center gap-4">
              <Button size="sm">小按钮</Button>
              <Button size="default">默认大小</Button>
              <Button size="lg">大按钮</Button>
            </div>
          </div>

          <!-- 卡片组件演示 -->
          <div class="space-y-4">
            <h3 class="text-lg font-medium">卡片组件</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <Card>
                <template #header>
                  <h4 class="font-semibold">基础卡片</h4>
                </template>
                <p class="text-muted-foreground">这是一个基础的卡片组件示例。</p>
              </Card>
              
              <Card variant="outlined">
                <template #header>
                  <h4 class="font-semibold">轮廓卡片</h4>
                </template>
                <p class="text-muted-foreground">这是一个带轮廓的卡片组件。</p>
              </Card>
              
              <Card variant="elevated">
                <template #header>
                  <h4 class="font-semibold">阴影卡片</h4>
                </template>
                <p class="text-muted-foreground">这是一个带阴影的卡片组件。</p>
              </Card>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <!-- 主题系统 -->
          <router-link 
            to="/theme-demo"
            class="group bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <div class="space-y-4">
              <div class="text-4xl">🎨</div>
              <h3 class="text-xl font-semibold">主题系统</h3>
              <p class="text-muted-foreground text-sm">
                完整的多主题系统，支持明暗模式切换、自定义主题、导入导出等功能
              </p>
              <div class="flex items-center text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
                查看演示 →
              </div>
            </div>
          </router-link>

          <!-- API 系统 -->
          <div class="bg-card border border-border rounded-lg p-6 opacity-50">
            <div class="space-y-4">
              <div class="text-4xl">🚀</div>
              <h3 class="text-xl font-semibold">API 系统</h3>
              <p class="text-muted-foreground text-sm">
                基于 Nitro + tRPC 的现代化 API 系统
              </p>
              <div class="text-muted-foreground text-sm">
                即将推出...
              </div>
            </div>
          </div>

          <!-- 组件库 -->
          <div class="bg-card border border-border rounded-lg p-6">
            <div class="space-y-4">
              <div class="text-4xl">🧩</div>
              <h3 class="text-xl font-semibold">组件库</h3>
              <p class="text-muted-foreground text-sm">
                基于 shadcn-vue 的现代化组件库
              </p>
              <div class="text-primary text-sm font-medium">
                正在演示中 ✨
              </div>
            </div>
          </div>
        </div>

        <!-- 快速开始 -->
        <div class="space-y-4">
          <h2 class="text-2xl font-semibold">快速开始</h2>
          <div class="bg-muted p-4 rounded-lg max-w-2xl mx-auto">
            <code class="text-sm">
              git clone https://github.com/your-username/juanie.git<br>
              cd juanie<br>
              bun install<br>
              bun run dev
            </code>
          </div>
        </div>

        <!-- 技术栈 -->
        <div class="space-y-4">
          <h2 class="text-2xl font-semibold">技术栈</h2>
          <div class="flex flex-wrap justify-center gap-2">
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Vue 3</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">TypeScript</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Vite</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Tailwind CSS v4</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">shadcn-vue</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Nitro</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">tRPC</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Drizzle ORM</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Bun</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Button, Card } from '@juanie/ui'

onMounted(() => {
  document.title = 'Juanie - 现代化全栈开发框架'
})
</script>
