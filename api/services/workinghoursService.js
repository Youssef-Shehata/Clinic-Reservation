
import QueryHandler from '../../db/queryHandler.js';
import pool from '../../db/pool.js';

const queryHandler = new QueryHandler(pool); // Assuming `pool` is imported or passed in

const  workinghoursService= {
    findByBranch: async (branch) => {
        return queryHandler.findWHByBranch( branch);
    },

    findByTime: async (time) => {
        return queryHandler.findWHByTime( time);
    },
    findByDay: async (day) => {
        return queryHandler.findWHByDay(day);
    },
}
export default workinghoursService;
