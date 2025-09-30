import QueryHandler from "../../db/queryHandler.js";
import pool from "../../db/pool.js";
import logger from "../../utils/logger.js";

const queryHandler = new QueryHandler(pool);

const doctorService = {
  getAllDoctors: async (options = {}) => {
    const { search, page, limit } = options;
    let query = "SELECT * FROM doctors";
    let params = [];
    if (search) {
      query += " WHERE first_name ILIKE $1 OR last_name ILIKE $1";
      params.push(`%${search}%`);
    }
    if (page && limit) {
      const offset = (page - 1) * limit;
      query += ` LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
      params.push(limit, offset);
    }
    return queryHandler.executeQuery(query, params);
  },

  getDoctorById: async (id) => {
    return queryHandler.findById("doctors", id);
  },

  createDoctor: async (doctorData) => {
    return queryHandler.insertDoctor(doctorData);
  },

  //TODO
  updateDoctor: async (id, doctorData) => {
    return queryHandler.update("doctors", id, doctorData);
  },

  deleteDoctor: async (id) => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await queryHandler.delete("doctors", id);
      await queryHandler.deleteWHByDoc(id);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      logger.error(`Error deleting doctor with ID ${id}:`, error);
      throw error;
    } finally {
      client.release();
    }
  },
};

export default doctorService;
