import { z } from "zod";
import { PRODUCT_OPTIONS } from "./products.ts";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80, "Please shorten your name."),
  business: z.string().trim().max(120, "Please shorten the business name."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(/^\+?[\d\s()-]+$/, "Use digits only, for example +977 98XXXXXXXX.")
    .refine((v) => /^\d{7,15}$/.test(v.replace(/\D/g, "")), "Enter a phone number with 7 to 15 digits."),
  product: z.string().refine((v) => PRODUCT_OPTIONS.includes(v), "Please choose a product."),
  quantity: z.string().trim().min(1, "Tell us roughly how much you need.").max(80, "Please shorten the quantity."),
  message: z.string().trim().min(10, "Add a few words about your requirement (at least 10 characters).").max(1000, "Please keep the message under 1000 characters."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
