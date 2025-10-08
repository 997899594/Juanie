<template>
  <div :class="cardClasses">
     <!-- Header 插槽 -->
    <div v-if="$slots.header" :class="cn('flex flex-col space-y-1.5 p-6')">
      <slot name="header" />
    </div>
    
    <!-- Content 插槽 -->
    <div v-if="$slots.content" :class="cn('p-6', $slots.header ? 'pt-0' : '')">
      <slot name="content" />
    </div>
    
    <!-- 默认插槽 -->
    <slot />
    
    <!-- Footer 插槽 -->
    <div v-if="$slots.footer" :class="cn('flex items-center p-6 pt-0')">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { cn } from '../../utils/cn'

const props = defineProps({
  class: { type: String },
})

const cardClasses = computed(() => {
  return cn('rounded-lg border bg-card text-card-foreground shadow-sm', props.class ?? '')
})
</script>