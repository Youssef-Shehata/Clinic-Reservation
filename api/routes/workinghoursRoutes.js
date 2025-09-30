import express from "express";
import workinghoursController from "../controllers/workinghoursController.js";
import validate from "../middleware/validate.js";
import {
  getByBranchSchema,
  getByDaySchema,
  getByTimeSchema,
} from "../schemas/workinghoursSchemas.js";

const router = express.Router();

/**
 * @swagger
 * /workinghours/branch:
 *   get:
 *     summary: Get working hours by branch
 *     tags: [Working Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               branch:
 *                 type: string
 *     responses:
 *       201:
 *         description: Working hours for the branch
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get(
  "/branch",
  validate(getByBranchSchema),
  workinghoursController.getworkinghoursByBranch,
);

router.get(
  "/day",
  validate(getByDaySchema),
  workinghoursController.getworkinghoursByDay,
);

router.get(
  "/time",
  validate(getByTimeSchema),
  workinghoursController.getworkinghoursByTime,
);

export default router;
