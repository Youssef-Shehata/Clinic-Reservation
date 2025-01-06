
import QueryHandler from '../../db/queryHandler.js';
import pool from '../../db/pool.js';

const queryHandler = new QueryHandler(pool); // Assuming `pool` is imported or passed in

const branchService= {
    createBranch: async (branchData) => {
        return queryHandler.insert('branches', branchData);
    },
    listBranches: async () => {
        return queryHandler.findAll('branches' );
    }

}

export default branchService;
