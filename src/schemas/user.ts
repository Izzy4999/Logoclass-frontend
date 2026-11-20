import { z } from "zod";

export const createUserSchema = z.object({
  firstName: z.string().trim().min(1, "Enter a first name"),
  lastName: z.string().trim().min(1, "Enter a last name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().optional(),
  roleId: z.string().min(1, "Choose a role"),
});

export type CreateUserForm = z.infer<typeof createUserSchema>;
