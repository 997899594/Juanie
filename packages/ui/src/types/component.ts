/**
 * 组件相关类型定义
 */

import type { Component } from 'vue'

/**
 * 组件大小
 */
export type ComponentSize = 'small' | 'medium' | 'large'

/**
 * 组件变体
 */
export type ComponentVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'

/**
 * 组件状态
 */
export type ComponentState = 'default' | 'loading' | 'disabled' | 'error' | 'success'

/**
 * 基础组件属性
 */
export interface BaseComponentProps {
  /**
   * 组件大小
   */
  size?: ComponentSize

  /**
   * 组件变体
   */
  variant?: ComponentVariant

  /**
   * 是否禁用
   */
  disabled?: boolean

  /**
   * 是否加载中
   */
  loading?: boolean

  /**
   * 自定义类名
   */
  class?: string
}

/**
 * 组件注册配置
 */
export interface ComponentConfig {
  name: string
  component: Component
  props?: Record<string, any>
}

/**
 * 插件配置
 */
export interface PluginOptions {
  /**
   * 组件前缀
   */
  prefix?: string

  /**
   * 全局属性
   */
  globalProperties?: Record<string, any>

  /**
   * 主题配置
   */
  theme?: Record<string, any>
}
