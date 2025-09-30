import pool from "../pool.js";

const doctorQueries = {
  insert: async (data) => {
    const query = `
      INSERT INTO doctors (first_name, last_name, img_url, email, phone_number, password)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const values = [
      data.first_name,
      data.last_name,
      data.img_url,
      data.email,
      data.phone_number,
      data.password,
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  update: async (doctor_id, data) => {
    const updates = [];
    const values = [];
    let paramIndex = 1;

    for (const [key, value] of Object.entries(data)) {
      updates.push(`${key} = $${paramIndex}`);
      values.push(value);
      paramIndex++;
    }

    values.push(doctor_id);

    const query = `
      UPDATE doctors
      SET ${updates.join(", ")}
      WHERE doctor_id = $${paramIndex}
      RETURNING *;
    `;
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  delete: async (doctor_id) => {
    const query = `
      DELETE FROM doctors
      WHERE doctor_id = $1
      RETURNING *;
    `;
    const result = await pool.query(query, [doctor_id]);
    return result.rows[0];
  },

  findById: async (doctor_id) => {
    const query = `
      SELECT * FROM doctors
      WHERE doctor_id = $1;
    `;
    const result = await pool.query(query, [doctor_id]);
    return result.rows[0];
  },

  findAll: async () => {
    const query = `
      SELECT * FROM doctors;
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  findByEmail: async (email) => {
    const query = `
      SELECT * FROM doctors
      WHERE email = $1;
    `;
    const result = await pool.query(query, [email]);
    return result.rows[0];
  },

  findByPhoneNumber: async (phone_number) => {
    const query = `
      SELECT * FROM doctors
      WHERE phone_number = $1;
    `;
    const result = await pool.query(query, [phone_number]);
    return result.rows[0];
  },
};

export default doctorQueries;
