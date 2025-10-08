vue
<template>
  <div id="app" class="min-h-screen">
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTheme } from '@juanie/ui'

// 初始化主题系统
const { currentTheme, currentMode } = useTheme()

onMounted(() => {
  console.log('App mounted, current theme:', currentTheme.value, 'mode:', currentMode.value)
})
</script>


