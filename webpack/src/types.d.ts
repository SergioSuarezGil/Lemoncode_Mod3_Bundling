declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '*.scss';

declare namespace NodeJS {
  interface ProcessEnv {
    APP_MESSAGE?: string;
  }
}
