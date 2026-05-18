import { z } from 'zod';
import { IdSchema, TimestampSchema } from './common.js';

export const UserRoleSchema = z.enum(['customer', 'admin']);

export const UserSchema = z.object({
  id: IdSchema,
  email: z.string().email(),
  fullName: z.string().min(2).max(120),
  dni: z.string().regex(/^\d{7,9}$/, 'DNI inválido'),
  phone: z.string().optional(),
  role: UserRoleSchema,
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
});

export const RegisterInputSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres').max(128),
  fullName: z.string().min(2, 'Nombre muy corto').max(120),
  dni: z.string().regex(/^\d{7,9}$/, 'DNI inválido'),
  phone: z.string().optional(),
});

export const LoginInputSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Contraseña requerida'),
});
