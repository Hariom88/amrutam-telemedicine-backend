import express from 'express';
import cors from 'cors';
import { createPrescription, getPrescriptions } from './prescription.controller';
import { pool } from './db';

const app = express();
const PORT = process.env.PORT || 3004;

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

app.post('/prescriptions', createPrescription);
app.get('/prescriptions/patient/:patientId', getPrescriptions);

app.listen(PORT, () => {
    console.log(`Prescription Service running on port ${PORT}`);
});
