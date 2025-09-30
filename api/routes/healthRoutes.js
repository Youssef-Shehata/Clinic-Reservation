import express from "express";
import { register } from "../../utils/monitoring.js";

const router = express.Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       201:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 */
router.get("/", (req, res) => {
  res.status(201).json({ status: "we r good" });
});

/**
 * @swagger
 * /health/metrics:
 *   get:
 *     summary: Get Prometheus metrics
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Metrics data
 */
router.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});
export default router;
