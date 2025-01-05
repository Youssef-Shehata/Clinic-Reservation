import listenForNotifications from './db/notifications/workinghours_listener.js';
import app from './app.js';
import pg from 'pg';
import 'dotenv/config';

const port = process.env.PORT || 3000;

const dbUrl = process.env.DATABASE_URL;

const client = new pg.Client({
    connectionString: dbUrl,
});

await client.connect();
console.log('Connected to PostgreSQL');



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

listenForNotifications();


