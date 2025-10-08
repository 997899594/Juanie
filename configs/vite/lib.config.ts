import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export interface LibOptions {
  name: string
  external?: string[]
  input?: string
  // 🎯 新增：支持组件预览
  playground?: boolean
  playgroundPort?: number
}

export function createLibConfig(options: LibOptions) {
  const {
    name,
    external = ['vue'],
    input = 'src/index.ts',
    playground = false,
    playgroundPort = 5174,
  } = options

  return defineConfig({
    plugins: [
      vue(),
      dts({
        insertTypesEntry: true,
        rollupTypes: true,
      }),
    ],

    // 🎯 条件设置 root
    ...(playground && {
      root: resolve(process.cwd(), 'playground'),
      server: {
        port: playgroundPort,
      },
    }),

    // 🎯 开发服务器配置 - 支持 watch 模式
    server: {
      port: playground ? playgroundPort : 5175,
      host: true,
    },

    build: {
      // 🎯 Watch 模式配置
      watch: process.env.NODE_ENV === 'development' ? {} : null,
      lib: {
        entry: resolve(process.cwd(), input),
        name,
        formats: ['es'],
        fileName: 'index',
      },
      rollupOptions: {
        external,
        output: {
          globals: external.reduce(
            (acc, dep) => {
              acc[dep] = dep
              return acc
            },
            {} as Record<string, string>,
          ),
        },
      },
      outDir: 'dist',
    },

    resolve: {
      alias: {
        '@': resolve(process.cwd(), 'src'),
      },
    },
  })
}

export default createLibConfig
