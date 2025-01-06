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
        try {
            await queryHandler.delete('doctors', id);
            await queryHandler.deleteWHByDoc(id);

            console.log(`Doctor with ID ${id} deleted successfully.`);
        } catch (error) {
            console.error(`Error deleting doctor with ID ${id}:`, error);
            throw error; 
        }
    },
};

export default doctorService;
