import QueryHandler from '../../db/queryHandler.js';
import pool from '../../db/pool.js';

const queryHandler = new QueryHandler(pool); // Assuming `pool` is imported or passed in

const reservationService = {
    createReservation: async (reserData) => {

        return queryHandler.insertReservation(reserData);
    },

    getReservationsByDate: async (date) => {
        return queryHandler.findReservationByDate(date);
    },

    getAllReservations: async () => {
        return queryHandler.findAllReservations();
    }
}

export default reservationService;
