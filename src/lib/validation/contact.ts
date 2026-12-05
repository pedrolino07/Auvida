import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(5).max(3000),
  website: z.string().max(0).optional(), // armadilha anti-robô: deve vir vazio
});
