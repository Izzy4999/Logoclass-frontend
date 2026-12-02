import { z } from "zod";

import { RELATIONSHIPS } from "@/lib/guardians";

const NAME_MAX = 100;
const PHONE_MAX = 30;

export const guardianSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(NAME_MAX),
  lastName: z.string().trim().min(1, "Last name is required").max(NAME_MAX),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  phone: z.string().trim().max(PHONE_MAX, "Too long").optional().or(z.literal("")),
  relationship: z.enum(RELATIONSHIPS, { message: "Choose a relationship" }),
});

export type GuardianForm = z.infer<typeof guardianSchema>;

/** Matches the API's password rule. */
const newPassword = z
  .string()
  .min(8, "At least 8 characters")
  .regex(/[A-Z]/, "Needs an uppercase letter")
  .regex(/\d/, "Needs a number")
  .regex(/[^A-Za-z0-9]/, "Needs a special character");

export const newAccountInviteSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required").max(NAME_MAX),
    lastName: z.string().trim().min(1, "Last name is required").max(NAME_MAX),
    password: newPassword,
    confirmPassword: z.string(),
  })
  .refine((form) => form.password === form.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type NewAccountInviteForm = z.infer<typeof newAccountInviteSchema>;

export const existingAccountInviteSchema = z.object({
  password: z.string().min(1, "Enter your password"),
});

export type ExistingAccountInviteForm = z.infer<typeof existingAccountInviteSchema>;
