import { z } from "zod";
import { services } from "./services";

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Something else / not sure yet" },
];

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name looks a little long."),
  email: z.string().trim().min(1, "Please enter your email address.").pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^[+()\-\s\d]{7,20}$/.test(v), "Please enter a valid phone number."),
  service: z.enum(serviceValues, { error: "Please choose a service." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more: at least 20 characters.")
    .max(2000, "Please keep your message under 2000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;
