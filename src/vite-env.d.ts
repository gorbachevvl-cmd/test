/// <reference types="vite/client" />
/// <reference types="vite-svg-loader" />
declare module '*.scss' {
  const content: Record<string, string>
  export default content
}

declare module '*.css' {
  const content: Record<string, string>
  export default content
}
