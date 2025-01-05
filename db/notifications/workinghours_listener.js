import pool from '../pool.js';

const listenForNotifications = async () => {
    try {
        const client = await pool.connect();
        await client.query('LISTEN working_hours_change');

        client.on('notification', (msg) => {
            const payload = JSON.parse(msg.payload);
            console.log('Received notification:', payload);

            switch (payload.operation) {
                case 'INSERT':
                    console.log('New working hours inserted:', payload);
                    break;
                case 'UPDATE':
                    console.log('Working hours updated:', payload);
                    break;
                case 'DELETE':
                    console.log('Working hours deleted:', payload);
                    break;
                default:
                    console.log('Unknown operation:', payload.operation);
            }
        });

    } catch (error) {
        console.error('Error setting up notification listener:', error);
    }
};

export default listenForNotifications;
