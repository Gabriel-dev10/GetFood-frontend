import { env } from '../config/env';

export const PRODUCT_IMAGE_DIMENSIONS = { width: 600, height: 600 } as const;
export const PRODUCT_IMAGE_SIZES = '(max-width: 640px) 100vw, (max-width: 768px) 50vw, 600px';
export const DEFAULT_IMAGE_QUALITY = 85;

export function getOptimizedImageUrl(src: string): string {
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  if (src.startsWith('/images/') || src.startsWith('/api/images/')) {
    const path = src.replace(/^\/api\/images\//, '/images/');
    return `${env.REACT_APP_URL_API}${path}`;
  }
  return src;
}
