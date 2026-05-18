import type { z } from 'zod';
import type {
  AddressInputSchema,
  AddressSchema,
  AppraisalInputSchema,
  AppraisalSchema,
  InstallmentPlanSchema,
  LoginInputSchema,
  PaymentMethodSchema,
  PaymentSchema,
  PaymentStatusSchema,
  ProductInputSchema,
  ProductSchema,
  ProductStatusSchema,
  RegisterInputSchema,
  SubscriptionSchema,
  SubscriptionStatusSchema,
  UserRoleSchema,
  UserSchema,
} from '../schemas/index.js';

export type UserRole = z.infer<typeof UserRoleSchema>;
export type User = z.infer<typeof UserSchema>;
export type RegisterInput = z.infer<typeof RegisterInputSchema>;
export type LoginInput = z.infer<typeof LoginInputSchema>;

export type Address = z.infer<typeof AddressSchema>;
export type AddressInput = z.infer<typeof AddressInputSchema>;

export type ProductStatus = z.infer<typeof ProductStatusSchema>;
export type Product = z.infer<typeof ProductSchema>;
export type ProductInput = z.infer<typeof ProductInputSchema>;

export type InstallmentPlan = z.infer<typeof InstallmentPlanSchema>;
export type Appraisal = z.infer<typeof AppraisalSchema>;
export type AppraisalInput = z.infer<typeof AppraisalInputSchema>;

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>;
export type Subscription = z.infer<typeof SubscriptionSchema>;
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;
export type Payment = z.infer<typeof PaymentSchema>;
export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;
