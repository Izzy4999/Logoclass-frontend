import { z } from "zod";

const blankToUndefined = (value: string): string | undefined => value || undefined;

export const registerSchoolSchema = z.object({
  schoolName: z.string().trim().min(2, "School name must be at least 2 characters"),
  institutionType: z.enum(["SCHOOL", "UNIVERSITY", "ACADEMY"], "Choose what kind of institution you run"),
  planId: z.string().min(1, "Choose a plan"),
  schoolAddress: z.string().trim().transform(blankToUndefined),
  schoolWebsite: z
    .union([z.literal(""), z.url("Enter a full web address, e.g. https://school.edu.ng")])
    .transform(blankToUndefined),
  adminFirstName: z.string().trim().min(1, "First name is required"),
  adminLastName: z.string().trim().min(1, "Last name is required"),
  adminEmail: z.email("Enter a valid email"),
  adminPhone: z
    .string()
    .trim()
    .regex(/^$|^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number")
    .transform(blankToUndefined),
});

export type RegisterSchoolInput = z.input<typeof registerSchoolSchema>;
export type RegisterSchoolValues = z.output<typeof registerSchoolSchema>;
