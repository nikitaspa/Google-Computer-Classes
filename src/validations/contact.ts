import { z } from 'zod';
export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(90),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?91[ -]?)?[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number.'),
  email: z.union([z.string().trim().email('Enter a valid email address.'), z.literal('')]),
  message: z.string().trim().min(10, 'Please add a message of at least 10 characters.').max(1000),
});
export type ContactFormValues = z.infer<typeof contactFormSchema>;
