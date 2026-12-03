import { z } from "zod";

import { OTHER_BANK } from "@/lib/banks";
import { MAX_STUDENTS_PER_BATCH } from "@/lib/fees";
import { majorToMinor } from "@/lib/money";

const MAX_TEXT = 200;
const MAX_REASON = 500;
const MAX_KEY = 200;

/** A naira amount typed by staff, kept exact: at most two decimals, above zero. */
export const majorAmount = z
  .string()
  .trim()
  .min(1, "Enter an amount")
  .refine((value) => (majorToMinor(value) ?? 0) > 0, "Enter an amount above 0 with at most two decimals");

export const invoiceLineSchema = z
  .object({
    feeId: z.string().optional(),
    description: z.string().trim().max(MAX_TEXT).optional(),
    amount: z.string().trim().optional(),
  })
  .refine((line) => !!line.feeId || (!!line.description && (majorToMinor(line.amount ?? "") ?? 0) > 0), {
    message: "Choose a fee, or give a description and an amount",
    path: ["description"],
  });

export const createInvoicesSchema = z.object({
  students: z
    .array(z.object({ id: z.string().uuid(), firstName: z.string(), lastName: z.string() }))
    .min(1, "Choose at least one student")
    .max(MAX_STUDENTS_PER_BATCH, `At most ${MAX_STUDENTS_PER_BATCH} students at a time`),
  termId: z.string().optional(),
  dueDate: z.string().optional(),
  note: z.string().trim().max(MAX_TEXT).optional(),
  lines: z.array(invoiceLineSchema).min(1, "Add at least one line"),
});

export const recordPaymentSchema = z.object({
  amount: majorAmount,
  method: z.enum(["CASH", "BANK_TRANSFER"]),
  paidAt: z.string().optional(),
  note: z.string().trim().max(MAX_TEXT).optional(),
});

export const reasonSchema = z.object({
  reason: z.string().trim().min(1, "Give a reason").max(MAX_REASON),
});

export const payAmountSchema = z.object({ amount: majorAmount });

export const ownKeysSchema = z.object({
  provider: z.enum(["PAYSTACK", "FLUTTERWAVE"]),
  secretKey: z.string().trim().min(1, "Enter the secret key").max(MAX_KEY),
  publicKey: z.string().trim().max(MAX_KEY).optional(),
  webhookSecret: z.string().trim().max(MAX_KEY).optional(),
});

const BANK_CODE = /^\d{3,6}$/;

export const settlementAccountSchema = z
  .object({
    businessName: z.string().trim().min(1, "Enter the account name").max(100),
    bankCode: z.string().min(1, "Choose your bank"),
    /** Only when the bank is not in the list. */
    otherBankCode: z.string().trim().optional(),
    accountNumber: z.string().trim().regex(/^\d{10}$/, "Account number is 10 digits"),
  })
  .refine((form) => form.bankCode !== OTHER_BANK || BANK_CODE.test(form.otherBankCode ?? ""), {
    message: "Bank code is 3 to 6 digits",
    path: ["otherBankCode"],
  });

export type CreateInvoicesForm = z.infer<typeof createInvoicesSchema>;
export type RecordPaymentForm = z.infer<typeof recordPaymentSchema>;
export type ReasonForm = z.infer<typeof reasonSchema>;
export type PayAmountForm = z.infer<typeof payAmountSchema>;
export type OwnKeysForm = z.infer<typeof ownKeysSchema>;
export type SettlementAccountForm = z.infer<typeof settlementAccountSchema>;

export const FEE_CATEGORIES = ["SCHOOL_FEES", "EXAM_FEES", "UNIFORM", "BOOK_FEES", "OTHER"] as const;

export const feeSchema = z.object({
  name: z.string().trim().min(1, "Fee name is required").max(MAX_TEXT),
  amount: majorAmount,
  category: z.enum(FEE_CATEGORIES),
  gradeLevelId: z.string().optional(),
  termId: z.string().optional(),
  dueDate: z.string().optional(),
  description: z.string().trim().max(MAX_REASON).optional(),
  isActive: z.boolean(),
});

export type FeeForm = z.infer<typeof feeSchema>;
