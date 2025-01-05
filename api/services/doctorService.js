import QueryHandler from '../../db/queryHandler.js';
import pool from '../../db/pool.js';

const queryHandler = new QueryHandler(pool); // Assuming `pool` is imported or passed in

const doctorService = {
    getAllDoctors: async () => {
        return queryHandler.findAll('doctors');
    },

    getDoctorById: async (id) => {
        return queryHandler.findById('doctors', id);
    },

    createDoctor: async (doctorData) => {
        return queryHandler.insertDoctor(doctorData);

    },

    //TODO
    updateDoctor: async (id, doctorData) => {
        return queryHandler.update('doctors', id, doctorData);
    },

    deleteDoctor: async (id) => {
        return queryHandler.delete('doctors', id);
    },
};

export default doctorService;
