import { z } from "zod";

export const createReservationSchema = z.object({
  branch_id: z.number().int().positive("Branch ID must be a positive integer"),
  doctor: z.string().min(1, "Doctor name is required"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Time must be in HH:MM format"),
  session_id: z
    .number()
    .int()
    .positive("Session ID must be a positive integer"),
});

export const getReservationsByDateSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .optional(),
});

