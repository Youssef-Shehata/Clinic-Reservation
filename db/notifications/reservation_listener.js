import pool from '../pool.js';

const listenForNotifications = async (handleInterruption) => {
    try {
        const client = await pool.connect();
        await client.query('LISTEN reservations_change');

        client.on('notification', (msg) => {
            handleInterruption()
            console.log('Received notification:', payload);
        })

        } catch (error) {
        console.error('Error setting up notification listener:', error);
    }
};

export default listenForNotifications;
