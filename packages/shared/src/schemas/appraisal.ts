import { z } from 'zod';
import { IdSchema, MoneySchema, TimestampSchema } from './common.js';

export const InstallmentPlanSchema = z.object({
  installments: z.number().int().min(1).max(24),
  installmentAmount: MoneySchema,
  totalAmount: MoneySchema,
});

export const AppraisalSchema = z.object({
  id: IdSchema,
  productId: IdSchema,
  basePrice: MoneySchema,
  plans: z.array(InstallmentPlanSchema).min(1).max(6),
  notes: z.string().max(500).optional(),
  createdBy: IdSchema,
  createdAt: TimestampSchema,
});

export const AppraisalInputSchema = z.object({
  basePrice: MoneySchema,
  plans: z
    .array(InstallmentPlanSchema)
    .min(1, 'Mínimo un plan')
    .max(6, 'Máximo 6 planes'),
  notes: z.string().max(500).optional(),
});
