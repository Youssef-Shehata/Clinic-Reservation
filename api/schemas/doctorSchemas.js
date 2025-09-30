import { z } from "zod";

export const createDoctorSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  img_url: z.string().url().optional(),
  email: z.string().email("Invalid email format"),
  phone_number: z.string().min(1, "Phone number is required"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .optional(), // Since using OAuth, maybe optional
  branches: z
    .array(
      z.object({
        branch_id: z.number().int().positive(),
        start_time: z
          .string()
          .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:MM)"),
        end_time: z
          .string()
          .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:MM)"),
        days: z
          .array(z.number().int().min(0).max(6))
          .min(1, "At least one day required"),
      }),
    )
    .min(1, "At least one branch required"),
});

export const updateDoctorSchema = z
  .object({
    first_name: z.string().min(1).optional(),
    last_name: z.string().min(1).optional(),
    img_url: z.string().url().optional(),
    email: z.string().email().optional(),
    phone_number: z.string().min(1).optional(),
    // Add other updatable fields
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update",
  );

export const doctorIdParamSchema = z.object({
  id: z.string().min(1, "Doctor ID is required"),
});

