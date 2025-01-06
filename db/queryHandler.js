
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

        const query = `insert into ${table} (${columns}) values (${placeholders}) RETURNING *`;
        return this.executeQuery(query, values);
    }

    async update(table, id, data) {
        const updates = Object.keys(data)
            .map((key, index) => `${key} = $${index + 1}`)
            .join(', ');
        const values = Object.values(data);
        values.push(id);

        const query = `update ${table} SET ${updates} WHERE id = $${values.length} RETURNING *`;
        return this.executeQuery(query, values);
    }

    async delete(table, id) {
        const query = `DELETE FROM ${table} WHERE id = $1 RETURNING *`;
        return this.executeQuery(query, [id]);
    }

    async findById(table, id) {
        const query = `select * FROM ${table} WHERE id= $1`;
        return this.executeQuery(query, [id]);
    }

    async findAll(table) {
        const query = `select * FROM ${table}`;
        return this.executeQuery(query);
    }


    async findWHByTime(time) {
        console.log(time)
        const query = `select * FROM workinghours WHERE start_time <= $1::TIME AND end_time > $1::TIME;
`;

        return this.executeQuery(query, [time]);
    }


    async findWHByBranch(branch) {
        console.log(branch)
        const query = `select * FROM workinghours w join branches b on w.branch_id=b.id where b.branch_name=$1 `;
        return this.executeQuery(query, [branch]);
    }


    async findWHByDay(day) {
        const query = `select * FROM workinghours where day=$1 `;
        return this.executeQuery(query, [day]);
    }
    async findWHByBranchAndDay(branch, day) {
        const query = `select w.start_time, w.end_time , r.time FROM workinghours w
        left join branches b on w.branch_id=b.id 
        left join reservations r on r.workinghours_id = w.id
        where b.branch_name=$1 and w.day=$2`;
        return this.executeQuery(query, [branch, day]);
    }
    async insertReservation(resData) {
        const { workinghours_id, date, time, session_id } = resData;
        console.log(resData);

        const client = await this.getClient();

        try {
            await client.query('BEGIN');

            const query = `
                  insert into reservations (workinghours_id, session_id, date, time)
                  values ($1, $2, $3, $4);
                `;

            await client.query(query, [workinghours_id, session_id, date, time]);

            await client.query('COMMIT');
            console.log('Reservation inserted successfully');
        } catch (error) {
            await client.query('ROLLBACK');
            console.error('Error inserting reservation:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    async findReservationByDate(date) {
        console.log(date)
        const query = `select * FROM reservations where date=$1 `;
        return this.executeQuery(query, [date]);
    }

    async findAllReservations() {
        const query = `select * FROM reservations  `;
        return this.executeQuery(query, []);
    }



    async findTodaysSessions(sessionData) {
        const { date } = sessionData

        const query = `
          select d.first_name,d.last_name, s.session_type, s.session_price ,r.time,b.branch_name
          FROM reservations r 
          join workinghours w on w.id = r.workinghours_id
          JOIN doctors d ON d.id = w.doctor_id 
          JOIN branches b ON b.id = w.branch_id 
          JOIN sessions s ON s.id = r.session_id 
          WHERE r.date = $1
            `;
        return this.executeQuery(query, [date]);
    }






    async findDoctorByBranchDayAndTime(doctorData) {
        const { branch_name, time, day } = doctorData
        console.log("AAAAAAH", branch_name, time, day)
        const query = `
          select d.first_name, d.last_name
          from doctors d
        `;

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
                  insert into workinghours (
                      branch_id, doctor_id, day, start_time, end_time
                  )
                  values ($1, $2, $3, $4, $5);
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
                  insert into doctors(
                    first_name,
                    last_name,
                    img_url,
                    email,
                    phone_number,
                    password
                  )
                  values ($1, $2, $3, $4, $5, $6);
                `;

            const docValues = [first_name, last_name, img_url, email, phone_number, password];
            await client.query(addDoctorQuery, docValues);


            for (const branch of branches) {
                const { branch_id, start_time, end_time, days } = branch;
                for (const day of days) {
                    const conflictQuery = `
                          select 1
                          FROM workinghours
                          WHERE doctor_id = $1
                            AND day = $2;
                        `;
                    const conflictResult = await client.query(conflictQuery, [doctor_id, day]);

                    if (conflictResult.rows.length > 0) {
                        throw new Error(`Doctor is already assigned to another branch on day ${day}`);
                    }

                    const insertQuery = `
                      insert into workinghours (
                          branch_id, doctor_id, day, start_time, end_time
                      )
                      values ($1, $2, $3, $4, $5);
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
