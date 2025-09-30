import reservationService from "../services/reservationService.js";
import { z } from "zod";

const reservationSchema = z.object({
  branch_id: z.number().int().positive(),
  doctor: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
  time: z.string().regex(/^\d{2}:\d{2}$/), // HH:MM
  session_id: z.number().int().positive(),
});

const reservationController = {
  getAllReservations: async (req, res) => {
    try {
      const resers = await reservationService.getAllReservations();
      res.status(200).json(resers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getReservationsByDate: async (req, res) => {
    try {
      const resData = req.body;
      const resers = await reservationService.getReservationsByDate(
        resData.date,
      );
      res.status(200).json(resers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  createReservation: async (req, res) => {
    try {
      const reserData = reservationSchema.parse(req.body);
      const newRes = await reservationService.createReservation(reserData);
      res.status(201).json(newRes);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid input", details: error.errors });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  },
};

export default reservationController;
