import { z } from 'zod';

const envSchema = z.object({
  REACT_APP_URL_API: z.string().url().default('http://localhost:3001'),
});

const rawEnv = {
  REACT_APP_URL_API: (typeof process !== 'undefined' && process.env?.REACT_APP_URL_API) || 'http://localhost:3001',
};

export const env = envSchema.parse(rawEnv);
