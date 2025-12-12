import express from 'express';
import { createBooking, getSlots, createSlot } from './booking.controller';
import { pool } from './db';
import { connectRabbitMQ } from './rabbitmq';

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

// Health Check
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.status(200).send('OK');
    } catch (err) {
        res.status(503).send('DB Unavailable');
    }
});

app.post('/bookings', createBooking);
app.get('/slots', getSlots);
app.post('/slots', createSlot);

const startServer = async () => {
    await connectRabbitMQ();
    app.listen(PORT, () => {
        console.log(`Booking Service running on port ${PORT}`);
    });
};

startServer();
