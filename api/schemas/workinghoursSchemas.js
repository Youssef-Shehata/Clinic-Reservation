import { z } from "zod";

export const getByBranchSchema = z.object({
  branch: z.string().min(1, "Branch name is required"),
});

export const getByDaySchema = z.object({
  day: z
    .number()
    .int()
    .min(0)
    .max(6, "Day must be between 0 (Sunday) and 6 (Saturday)"),
});

export const getByTimeSchema = z.object({
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Time must be in HH:MM format"),
});

