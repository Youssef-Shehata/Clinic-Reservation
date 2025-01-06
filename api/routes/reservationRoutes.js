import express from 'express';
import reservationConroller from '../controllers/reservationController.js';

const router = express.Router();

router.post('/', reservationConroller.createReservation)
router.get('/', reservationConroller.getAllReservations);
router.get('/date', reservationConroller.getReservationsByDate);

export default router;
