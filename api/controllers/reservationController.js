import reservationService from '../services/reservationService.js';

const reservationController = {
    getAllReservations: async (req, res) => {
        try {

            const resers= await reservationService.getAllReservations();
            res.status(200).json(resers);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getReservationsByDate: async (req, res) => {
        try {

            const resData = req.body;
            const resers= await reservationService.getReservationsByDate(resData.date);
            res.status(200).json(resers);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    createReservation: async (req, res) => {
        try {
            const reserData= req.body;
            const newRes= await reservationService.createReservation(reserData);
            res.status(201).json(newRes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default reservationController;
