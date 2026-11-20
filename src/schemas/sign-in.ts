import { z } from "zod";

export const emailSignInSchema = z.object({
  email: z.string().trim().email("Enter the email your school registered for you"),
  password: z.string().min(1, "Enter your password"),
});
export type EmailSignInForm = z.infer<typeof emailSignInSchema>;

export const admissionSignInSchema = z.object({
  admissionNumber: z.string().trim().min(1, "Enter your admission number").max(32, "Admission numbers are at most 32 characters"),
  password: z.string().min(1, "Enter your password"),
});
export type AdmissionSignInForm = z.infer<typeof admissionSignInSchema>;
