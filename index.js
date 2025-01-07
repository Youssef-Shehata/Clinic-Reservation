import app from './app.js';
import pg from 'pg';
import 'dotenv/config';
import { WebSocketServer } from 'ws';
import QueryHandler from './db/queryHandler.js';
import pool from './db/pool.js';

const port = process.env.PORT || 8080;
const queryHandler = new QueryHandler(pool); 

const dbUrl = process.env.DATABASE_URL;

const client = new pg.Client({
    connectionString: dbUrl,
});
try {
    await client.connect();
    console.log('Connected to PostgreSQL');
} catch (error) {
    console.error('Failed to connect to PostgreSQL:', error);
    process.exit(1); 
}



const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



const socket= new WebSocketServer({ server, path: '/ws' });


socket.on('connection', async (ws) => {
    console.log('Client connected');

    //listen for updates on reservations
    //const handleInterruption = () => {
    //   ws.send(JSON.stringify({ type: 'INTERRUPTION' }));
    //}
    //listenForNotifications(handleInterruption)




    ws.send(JSON.stringify({ type: 'INITIAL_DATA', data: await queryHandler.findAll('sessions') }));

    ws.on('message', async (message) => {
        const data = JSON.parse(message);
        console.log('Received:', data);

        if (data.type === 'SELECT_DATE') {
            const date = new Date(data.date);
            const dayOfWeek = date.getDay();
            try {
                const branches = await queryHandler.findWHByDay(dayOfWeek);

                if (branches.length === 0) {
                    console.error('No branches found for the selected date');
                    ws.send(JSON.stringify({ type: 'BRANCHES', data: [] }));
                } else {
                    const bs = new Set();
                    branches.forEach((b) => bs.add(b.branch_id));

                    const branches_final = await Promise.all(
                        Array.from(bs).map(async (b) => {
                            const branchDetails = await queryHandler.findById('branches', b);

                            return branchDetails[0];
                        })
                    );

                    ws.send(JSON.stringify({ type: 'BRANCHES', data: branches_final }));
                }
            }
            catch (e) {
                console.error('Error processing SELECT_DATE:', e);
                ws.send(JSON.stringify({ type: 'ERROR', message: 'Failed to fetch branches' }))
            }
        } else if (data.type === 'SELECT_BRANCH') {
            const day = new Date(data.date).getDay();
            console.log("day", day)
            try {

                console.log("data.brach", data.branch)
                let whs = await queryHandler.findWHByBranchAndDay(data.branch, day);
                console.log(whs)
                const times = new Set()
                for (const wh of whs) {

                    const [startHour, startMinute] = wh.start_time.split(':').map(Number);
                    const [endHour, endMinute] = wh.end_time.split(':').map(Number);

                    let currentHour = startHour;
                    let currentMinute = startMinute;
                    while (
                        currentHour < endHour ||
                        (currentHour === endHour && currentMinute < endMinute)
                    ) {
                        const timeString = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;
                        times.add(timeString);

                        currentMinute += 30;
                        if (currentMinute >= 60) {
                            currentMinute -= 60;
                            currentHour += 1;
                        }
                        if (currentHour === endHour && currentMinute === endMinute) {
                            break;
                        }
                    }

                }

                ws.send(JSON.stringify({ type: 'TIMES', data: Array.from(times) }));
            } catch (e) {

                console.error('Error processing SELECT_BRANCH:', e);
                ws.send(JSON.stringify({ type: 'ERROR', message: 'Failed to fetch branches' }))
            }
        } else if (data.type === 'SELECT_TIME') {
            try {
                const date = new Date(data.date);
                const day = date.getDay();
                const doctors = await queryHandler.findDoctorByBranchDayAndTime({ branch_name: data.branch, day: day, time: data.time ,date:data.date});
                console.log("docc", doctors)
                const docs = doctors.map(d => d.first_name + " " + d.last_name)
                ws.send(JSON.stringify({ type: 'DOCTORS', data: docs }));
            } catch (e) {

                console.error('Error processing SELECT-TIME:', e);
                ws.send(JSON.stringify({ type: 'ERROR', message: 'Failed to fetch branches' }))

            }
        }
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});


console.log('WebSocket server running on ws://localhost:8081');
