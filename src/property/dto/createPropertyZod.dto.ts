import { z } from 'zod';

export const createPropertyZodDto = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    description: z
      .string()
      .min(2, 'Description must be at least 2 characters long'),
    price: z.number().positive('Price must be a positive number'),
    area: z.string().min(2, 'Area must be at least 2 characters long'),
  })
  .required();

export type CreatePropertyZodDto = z.infer<typeof createPropertyZodDto>;
