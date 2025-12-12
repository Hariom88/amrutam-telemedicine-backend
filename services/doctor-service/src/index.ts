import express from 'express';
import cors from 'cors';
import { getDoctors, getDoctorById, updateProfile } from './doctor.controller';
import { pool } from './db';

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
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

app.get('/doctors', getDoctors);
app.get('/doctors/:id', getDoctorById);
app.put('/doctors/:id', updateProfile);

app.listen(PORT, () => {
    console.log(`Doctor Service running on port ${PORT}`);
});
