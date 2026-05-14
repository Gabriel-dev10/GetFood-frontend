/// <reference types="bun" />

declare module '*.html' {
  const html: string;
  export default html;
}

declare module '*.css';
declare module '*.svg';
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.webp';
declare module '*.gif';

declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV?: 'development' | 'production' | 'test';
    REACT_APP_URL_API?: string;
    REACT_APP_BASE_PATH?: string;
    PORT?: string;
  }
}
