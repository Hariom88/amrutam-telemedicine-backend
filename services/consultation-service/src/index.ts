import express from 'express';
import cors from 'cors';
import { startConsultation, endConsultation } from './consultation.controller';
import { pool } from './db';

const app = express();
const PORT = process.env.PORT || 3005;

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

app.post('/consultations/start', startConsultation);
app.post('/consultations/end', endConsultation);

app.listen(PORT, () => {
    console.log(`Consultation Service running on port ${PORT}`);
});
