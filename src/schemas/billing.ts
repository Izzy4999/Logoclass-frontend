import { z } from "zod";

import { FEATURE } from "@/lib/features";
import { majorAmount } from "@/schemas/fees";

const MAX_DAYS = 3650;
const MAX_COUNT = 1_000_000;
const MAX_TRIAL_DAYS = 365;
const MAX_NOTE = 500;

const featureKeys = Object.values(FEATURE) as [keyof typeof FEATURE, ...(keyof typeof FEATURE)[]];

/** A whole number typed into a field; empty means "not given". */
const optionalCount = (max: number) =>
  z
    .string()
    .trim()
    .refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= max), `A whole number from 1 to ${max}`);

const requiredCount = (max: number) =>
  z
    .string()
    .trim()
    .refine((value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= max, `A whole number from 1 to ${max}`);

export const planSchema = z
  .object({
    code: z.string().trim().regex(/^[a-z0-9][a-z0-9-]{1,39}$/, "Lowercase letters, digits and dashes"),
    name: z.string().trim().min(1, "Give the plan a name").max(80),
    pricePerStudent: majorAmount,
    creditPrice: majorAmount,
    includedCredits: z.string().trim().regex(/^\d+$/, "A whole number of credits"),
    features: z.array(z.enum(featureKeys)),
    bands: z
      .array(z.object({ maxDays: optionalCount(MAX_DAYS), price: majorAmount }))
      .min(1, "Add at least one band"),
    isActive: z.boolean(),
  })
  .refine((plan) => plan.bands.filter((band) => band.maxDays === "").length === 1, {
    message: "Leave exactly one band without a day limit (the top band)",
    path: ["bands"],
  })
  .refine((plan) => new Set(plan.bands.map((band) => band.maxDays)).size === plan.bands.length, {
    message: "Each band needs its own day limit",
    path: ["bands"],
  });

export const subscriptionSchema = z.object({
  planId: z.string().uuid("Choose a plan"),
  basis: z.enum(["PER_SESSION", "PER_ENROLMENT"]),
  trialDays: optionalCount(MAX_TRIAL_DAYS),
});

export const issueInvoiceSchema = z.object({
  dueAt: z.string().min(1, "Choose a due date"),
  studentCount: optionalCount(MAX_COUNT),
  enrolments: z.array(z.object({ lengthDays: requiredCount(MAX_DAYS), learners: requiredCount(MAX_COUNT) })),
});

export const markPaidSchema = z.object({
  note: z.string().trim().min(1, "Say which transfer this is").max(MAX_NOTE),
});

export const topUpSchema = z.object({ credits: requiredCount(MAX_COUNT) });

export type PlanForm = z.infer<typeof planSchema>;
export type SubscriptionForm = z.infer<typeof subscriptionSchema>;
export type IssueInvoiceForm = z.infer<typeof issueInvoiceSchema>;
export type MarkPaidForm = z.infer<typeof markPaidSchema>;
export type TopUpForm = z.infer<typeof topUpSchema>;
