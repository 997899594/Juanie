import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    // 暂时移除 tailwindcss 与 dts 插件以定位构建问题
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    lib: {
      entry: {
        // 主入口
        index: resolve(__dirname, 'src/index.ts'),
        // 分模块入口，支持按需导入
        components: resolve(__dirname, 'src/components/index.ts'),
        composables: resolve(__dirname, 'src/composables/index.ts'),
        theme: resolve(__dirname, 'src/theme/index.ts'),
        utils: resolve(__dirname, 'src/utils/index.ts'),
        types: resolve(__dirname, 'src/types/index.ts'),
        constants: resolve(__dirname, 'src/constants/index.ts'),
      },
      name: 'JuanieUI',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', '@vueuse/core', 'clsx', 'tailwind-merge', 'class-variance-authority'],
      output: {
        globals: {
          vue: 'Vue',
          '@vueuse/core': 'VueUse',
          clsx: 'clsx',
          'tailwind-merge': 'tailwindMerge',
          'class-variance-authority': 'cva',
        },
        // 为每个入口生成单独的文件
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        // 优化代码分割 - 只对内部模块进行分割
        manualChunks(id) {
          // 将 Vue 组件单独打包
          if (id.includes('src/components/') && id.includes('.vue')) {
            return 'vue-components'
          }
          // 将工具函数单独打包
          if (id.includes('src/utils/') && !id.includes('node_modules')) {
            return 'utils-internal'
          }
          // 将 composables 单独打包
          if (id.includes('src/composables/') && !id.includes('node_modules')) {
            return 'composables-internal'
          }
        },
      },
    },
    cssCodeSplit: false,
    outDir: 'dist',
    // 启用源码映射，便于调试
    sourcemap: true,
    // 压缩代码
    minify: 'esbuild',
    // 目标环境
    target: 'es2020',
    // 启用 Tree Shaking
    treeshake: true,
    // 优化构建性能
    reportCompressedSize: false,
  },
  // 优化依赖预构建
  optimizeDeps: {
    include: ['vue', 'clsx', 'tailwind-merge'],
  },
})
