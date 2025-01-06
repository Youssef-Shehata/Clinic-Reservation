
import QueryHandler from '../../db/queryHandler.js';
import pool from '../../db/pool.js';

const queryHandler = new QueryHandler(pool); // Assuming `pool` is imported or passed in

const sessionService = {
    getAllSessions: async () => {
        return queryHandler.findAll('sessions');
    },
    insertSession: async (sessionData) => {
        return queryHandler.insert('sessions',sessionData);
    },
    getTodaysSessions: async (sessionData) => {
        return queryHandler.findTodaysSessions(sessionData);
    }
};

export default sessionService;
