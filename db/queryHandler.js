
class QueryHandler {
    constructor(pool) {
        this.pool = pool;
    }

    async executeQuery(query, params = []) {
        try {
            const result = await this.pool.query(query, params);
            return result.rows;
        } catch (error) {
            console.error('Error executing query:', error);
            throw error;
        }
    }

    async insert(table, data) {
        const columns = Object.keys(data).join(', ');
        const values = Object.values(data);
        const placeholders = values.map((_, index) => `$${index + 1}`).join(', ');

        const query = `INSERT INTO ${table} (${columns}) VALUES (${placeholders}) RETURNING *`;
        return this.executeQuery(query, values);
    }

    async update(table, id, data) {
        const updates = Object.keys(data)
            .map((key, index) => `${key} = $${index + 1}`)
            .join(', ');
        const values = Object.values(data);
        values.push(id);

        const query = `UPDATE ${table} SET ${updates} WHERE id = $${values.length} RETURNING *`;
        return this.executeQuery(query, values);
    }

    async delete(table, id) {
        const query = `DELETE FROM ${table} WHERE id = $1 RETURNING *`;
        return this.executeQuery(query, [id]);
    }

    async findById(table, id) {
        const query = `SELECT * FROM ${table} WHERE id = $1`;
        return this.executeQuery(query, [id]);
    }

    async findAll(table) {
        const query = `SELECT * FROM ${table}`;
        return this.executeQuery(query);
    }

    async findWHByDay(day) {
        const query = `SELECT * FROM workinghours where day=$1`;
        return this.executeQuery(query, [day]);
    }

    async findWHByTime(time) {
        console.log(time)
        const query = `SELECT * FROM workinghours WHERE start_time <= $1::TIME AND end_time > $1::TIME;
`;

        return this.executeQuery(query, [time]);
    }


    async findWHByBranch(branch) {
        console.log(branch)
        const query = `SELECT * FROM workinghours w join branches b on w.branch_id=b.id where b.branch_name=$1 `;
        return this.executeQuery(query, [branch]);
    }

    async insertReservation(resData) {
        const { workinghours_id, date, time } = resData
        console.log(resData)
        const query = `insert into reservations(
                      workinghours_id,date,time
                  )
                  VALUES ($1, $2, $3);
                `;
        return this.executeQuery(query, [workinghours_id, date, time]);

    }


    async findReservationByDate(date) {
        console.log(date)
        const query = `SELECT * FROM reservations where date=$1 `;
        return this.executeQuery(query, [date]);
    }

    async findAllReservations() {
        const query = `SELECT * FROM reservations  `;
        return this.executeQuery(query, []);
    }









    async updateDoctor(doctorData) {
        const { branch_id, doctor_id, start_time, end_time, days } = doctorData;
        console.log(branch_id, start_time, end_time, days)

        const client = await this.pool.connect();

        try {
            for (const day of days) {
                console.log(day)
                const insertQuery = `
                  INSERT INTO workinghours (
                      branch_id, doctor_id, day, start_time, end_time
                  )
                  VALUES ($1, $2, $3, $4, $5);
                `;
                const insertValues = [branch_id, doctor_id, days, start_time, end_time];
                await client.query(insertQuery, insertValues);
            }

            await client.query('COMMIT');
            return { message: 'Working hours updated successfully' };
        } catch (error) {
            await client.query('ROLLBACK');
            console.error('Transaction failed:', error.message);

            if (error.code === '23505') {
                throw new Error('Doctor is already assigned to this branch on one of the specified days');
            }

            throw error;
        } finally {
            client.release();
        }
    }



    async insertDoctor(doctorData) {
        const { first_name, last_name, img_url, email, phone_number, password, doctor_id, branches } = doctorData;


        const client = await this.pool.connect();

        try {
            await client.query('BEGIN');
            const addDoctorQuery = `
                  INSERT INTO doctors(
                    first_name,
                    last_name,
                    img_url,
                    email,
                    phone_number,
                    password
                  )
                  VALUES ($1, $2, $3, $4, $5, $6);
                `;

            const docValues = [first_name, last_name, img_url, email, phone_number, password];
            await client.query(addDoctorQuery, docValues);


            for (const branch of branches) {
                const { branch_id, start_time, end_time, days } = branch;
                for (const day of days) {
                    const conflictQuery = `
                          SELECT 1
                          FROM workinghours
                          WHERE doctor_id = $1
                            AND day = $2;
                        `;
                    const conflictResult = await client.query(conflictQuery, [doctor_id, day]);

                    if (conflictResult.rows.length > 0) {
                        throw new Error(`Doctor is already assigned to another branch on day ${day}`);
                    }

                    const insertQuery = `
                      INSERT INTO workinghours (
                          branch_id, doctor_id, day, start_time, end_time
                      )
                      VALUES ($1, $2, $3, $4, $5);
                    `;
                    const insertValues = [branch_id, doctor_id, day, start_time, end_time];
                    await client.query(insertQuery, insertValues);
                }
            }

            await client.query('COMMIT');
            return { message: 'Working hours added successfully' };
        } catch (error) {
            await client.query('ROLLBACK');
            console.error('Transaction failed:', error.message);

            //if (error.code === '23505') { // PostgreSQL error code for unique violation
            //   throw new Error('Doctor is already assigned to this branch on one of the specified days');
            //}

            throw error;
        } finally {
            client.release();
        }
    }




}

export default QueryHandler;
