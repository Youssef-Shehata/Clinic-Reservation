import express from "express";
import branchController from "../controllers/branchController.js";
import validate from "../middleware/validate.js";
import { createBranchSchema } from "../schemas/branchSchemas.js";

const router = express.Router();

/**
 * @swagger
 * /branches:
 *   post:
 *     summary: Create a new branch
 *     tags: [Branches]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Branch created
 *       500:
 *         description: Server error
 */
router.post("/", validate(createBranchSchema), branchController.createBranch);

/**
 * @swagger
 * /branches:
 *   get:
 *     summary: Get all branches
 *     tags: [Branches]
 *     responses:
 *       200:
 *         description: List of branches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/", branchController.getBranches);

export default router;
