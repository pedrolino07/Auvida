import { z } from "zod";
const ordem = z.coerce.number().int().min(0).max(9999).default(0);
export const shelterSchema = z.object({
  name: z.string().trim().min(2).max(120), city: z.string().trim().min(2).max(80),
  description: z.string().trim().max(1500), sort_order: ordem,
});
export const animalSchema = z.object({
  name: z.string().trim().min(1).max(80), story: z.string().trim().max(3000),
  city: z.string().trim().max(80), shelter_id: z.string().uuid().or(z.literal("")), sort_order: ordem,
});
export const settingsSchema = z.object({
  hero_title: z.string().trim().max(160), hero_subtitle: z.string().trim().max(500),
  contact_email: z.string().trim().email().or(z.literal("")), whatsapp: z.string().trim().max(30),
  instagram: z.string().trim().url().or(z.literal("")), facebook: z.string().trim().url().or(z.literal("")),
});
export const uuid = z.string().uuid();
