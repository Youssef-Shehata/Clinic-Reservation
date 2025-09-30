import express from "express";
import sessionController from "../controllers/sessionController.js";
import validate from "../middleware/validate.js";
import { addSessionSchema } from "../schemas/sessionSchemas.js";

const router = express.Router();

/**
 * @swagger
 * /sessions:
 *   get:
 *     summary: Get all sessions
 *     tags: [Sessions]
 *     responses:
 *       200:
 *         description: List of sessions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/", sessionController.listSessions);

/**
 * @swagger
 * /sessions:
 *   post:
 *     summary: Add a new session
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               session_type:
 *                 type: string
 *               session_price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Session added
 *       500:
 *         description: Server error
 */
router.post("/", validate(addSessionSchema), sessionController.addSession);

/**
 * @swagger
 * /sessions/{date}:
 *   get:
 *     summary: Get sessions for a specific date
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: List of sessions for the date
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/:date", sessionController.listTodaysSessions);
export default router;
