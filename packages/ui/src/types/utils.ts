/**
 * 工具类型定义
 */

/**
 * 深度可选
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

/**
 * 深度必需
 */
export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P]
}

/**
 * 提取函数参数类型
 */
export type ExtractFunctionArgs<T> = T extends (...args: infer P) => any ? P : never

/**
 * 提取函数返回类型
 */
export type ExtractFunctionReturn<T> = T extends (...args: any[]) => infer R ? R : never

/**
 * 键值对类型
 */
export type KeyValuePair<K extends string | number | symbol = string, V = any> = Record<K, V>

/**
 * 可为空类型
 */
export type Nullable<T> = T | null

/**
 * 可选类型
 */
export type Optional<T> = T | undefined

/**
 * 可为空或可选类型
 */
export type Maybe<T> = T | null | undefined

/**
 * 字符串字面量联合类型
 */
export type StringLiteral<T extends string> = T

/**
 * 数字字面量联合类型
 */
export type NumberLiteral<T extends number> = T

/**
 * 布尔字面量联合类型
 */
export type BooleanLiteral<T extends boolean> = T
