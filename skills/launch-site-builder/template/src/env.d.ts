/// <reference types="vite/client" />

declare const __TEST_HOOKS__: boolean;

declare module '*.glsl?raw' {
  const src: string;
  export default src;
}
