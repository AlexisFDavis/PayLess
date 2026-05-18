import { z } from 'zod';

const EnvSchema = z.object({
  VITE_API_URL: z.string().url('VITE_API_URL debe ser una URL válida'),
  VITE_MP_PUBLIC_KEY: z.string().min(1, 'VITE_MP_PUBLIC_KEY requerida'),
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
});

const parsed = EnvSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error('❌ Variables de entorno inválidas:', parsed.error.flatten().fieldErrors);
  throw new Error('Variables de entorno inválidas — revisar .env');
}

export const env = parsed.data;
export type Env = z.infer<typeof EnvSchema>;
