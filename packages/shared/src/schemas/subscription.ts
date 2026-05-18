import { z } from 'zod';
import { IdSchema, MoneySchema, TimestampSchema } from './common.js';

export const SubscriptionStatusSchema = z.enum([
  'pending',
  'active',
  'past_due',
  'suspended',
  'cancelled',
  'completed',
]);

export const PaymentStatusSchema = z.enum([
  'pending',
  'success',
  'failed',
  'retrying',
]);

export const PaymentSchema = z.object({
  id: IdSchema,
  subscriptionId: IdSchema,
  installmentNumber: z.number().int().positive(),
  amount: MoneySchema,
  status: PaymentStatusSchema,
  mpPaymentId: z.string().optional(),
  attemptCount: z.number().int().nonnegative().default(0),
  failureReason: z.string().optional(),
  paidAt: TimestampSchema.optional(),
  scheduledFor: TimestampSchema,
  createdAt: TimestampSchema,
});

export const SubscriptionSchema = z.object({
  id: IdSchema,
  productId: IdSchema,
  userId: IdSchema,
  paymentMethodId: IdSchema,
  mpPreapprovalId: z.string().optional(),
  totalInstallments: z.number().int().positive(),
  installmentAmount: MoneySchema,
  totalAmount: MoneySchema,
  status: SubscriptionStatusSchema,
  startedAt: TimestampSchema.optional(),
  cancelledAt: TimestampSchema.optional(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
});

export const PaymentMethodSchema = z.object({
  id: IdSchema,
  userId: IdSchema,
  mpCustomerId: z.string(),
  mpCardTokenId: z.string(),
  cardBrand: z.string(),
  cardLast4: z.string().length(4),
  cardholderName: z.string(),
  expirationMonth: z.number().int().min(1).max(12),
  expirationYear: z.number().int(),
  isDefault: z.boolean().default(false),
  createdAt: TimestampSchema,
});
