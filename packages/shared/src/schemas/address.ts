import { z } from 'zod';
import { IdSchema, TimestampSchema } from './common.js';

export const AddressSchema = z.object({
  id: IdSchema,
  userId: IdSchema,
  label: z.string().min(1).max(60),
  street: z.string().min(1).max(120),
  number: z.string().min(1).max(10),
  apartment: z.string().max(20).optional(),
  city: z.string().min(1).max(80),
  province: z.string().min(1).max(80),
  postalCode: z.string().min(4).max(10),
  country: z.string().default('AR'),
  notes: z.string().max(300).optional(),
  createdAt: TimestampSchema,
});

export const AddressInputSchema = AddressSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
});
