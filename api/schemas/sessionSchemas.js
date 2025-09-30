import { z } from "zod";

export const addSessionSchema = z.object({
  session_type: z.string().min(1, "Session type is required"),
  session_price: z.number().positive("Session price must be positive"),
});

export const sessionDateParamSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
});

