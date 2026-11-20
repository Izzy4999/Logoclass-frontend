import { z } from "zod";

import { ADMISSION_NUMBER_PATTERN } from "@/lib/school-identity";

const ADMISSION_NUMBER_MESSAGE = "Use letters, digits and / . _ - (up to 32 characters)";

export const admissionNumberSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(ADMISSION_NUMBER_PATTERN, ADMISSION_NUMBER_MESSAGE);

export const createUserSchema = z.object({
  firstName: z.string().trim().min(1, "Enter a first name"),
  lastName: z.string().trim().min(1, "Enter a last name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().optional(),
  roleId: z.string().min(1, "Choose a role"),
  admissionNumber: z.union([z.literal(""), admissionNumberSchema]).transform((value) => value || undefined),
});

export type CreateUserForm = z.infer<typeof createUserSchema>;

export const admissionNumberFormSchema = z.object({ admissionNumber: admissionNumberSchema });
export type AdmissionNumberForm = z.infer<typeof admissionNumberFormSchema>;
