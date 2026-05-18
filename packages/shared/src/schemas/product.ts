import { z } from 'zod';
import { IdSchema, MoneySchema, TimestampSchema } from './common.js';

export const ProductStatusSchema = z.enum([
  'pending_appraisal',
  'appraised',
  'accepted',
  'purchased',
  'in_transit',
  'delivered',
  'completed',
  'rejected',
  'cancelled',
]);

export const ProductSchema = z.object({
  id: IdSchema,
  userId: IdSchema,
  sourceUrl: z.string().url('URL inválida'),
  title: z.string().min(2).max(200),
  description: z.string().max(2000).optional(),
  imageUrls: z.array(z.string().url()).max(10).default([]),
  estimatedPrice: MoneySchema.optional(),
  shippingAddressId: IdSchema.optional(),
  status: ProductStatusSchema,
  rejectionReason: z.string().max(500).optional(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
});

export const ProductInputSchema = z.object({
  sourceUrl: z.string().url('Pegá el link del producto'),
  title: z.string().min(2, 'Título muy corto').max(200),
  description: z.string().max(2000).optional(),
  imageUrls: z.array(z.string().url()).max(10).optional(),
  shippingAddressId: IdSchema,
});
