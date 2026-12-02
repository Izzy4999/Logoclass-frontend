import { z } from "zod";

export const inviteStaffSchema = z.object({
  firstName: z.string().trim().min(1, "Enter a first name"),
  lastName: z.string().trim().min(1, "Enter a last name"),
  email: z.string().trim().email("Enter a valid email"),
  platformRole: z.enum(["OWNER", "OPERATIONS", "BILLING", "SUPPORT"], { message: "Choose a role" }),
});

export type InviteStaffInput = z.infer<typeof inviteStaffSchema>;
