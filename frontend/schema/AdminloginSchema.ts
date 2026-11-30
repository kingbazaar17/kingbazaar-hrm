import z from "zod";
export const adminLoginSchema = z.object({
  username: z.string().trim().min(1).max(100).toLowerCase(),
  password: z.string().min(1).max(128),
});