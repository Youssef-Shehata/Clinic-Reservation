import express from "express";
import reservationController from "../controllers/reservationController.js";
import validate from "../middleware/validate.js";
import { createReservationSchema } from "../schemas/reservationSchemas.js";

const router = express.Router();

/**
 * @swagger
 * /reservations:
 *   post:
 *     summary: Create a new reservation
 *     tags: [Reservations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               branch_id:
 *                 type: integer
 *               doctor:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               time:
 *                 type: string
 *               session_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Reservation created
 *       500:
 *         description: Server error
 */
router.post(
  "/",
  validate(createReservationSchema),
  reservationController.createReservation,
);

/**
 * @swagger
 * /reservations:
 *   get:
 *     summary: Get all reservations
 *     tags: [Reservations]
 *     responses:
 *       200:
 *         description: List of reservations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/", reservationController.getAllReservations);

/**
 * @swagger
 * /reservations/date:
 *   get:
 *     summary: Get reservations by date
 *     tags: [Reservations]
 *     parameters:
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: List of reservations for the date
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/date", reservationController.getReservationsByDate);

export default router;
