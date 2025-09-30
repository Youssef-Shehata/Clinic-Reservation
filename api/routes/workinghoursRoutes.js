import express from "express";
import workinghoursController from "../controllers/workinghoursController.js";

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
router.get("/branch", workinghoursController.getworkinghoursByBranch);

/**
 * @swagger
 * /workinghours/day:
 *   get:
 *     summary: Get working hours by day
 *     tags: [Working Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               day:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Working hours for the day
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/day", workinghoursController.getworkinghoursByDay);

/**
 * @swagger
 * /workinghours/time:
 *   get:
 *     summary: Get working hours by time
 *     tags: [Working Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Working hours for the time
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/time", workinghoursController.getworkinghoursByTime);

export default router;
