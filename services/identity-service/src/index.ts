import express from 'express';
import { register, login } from './auth.controller';
import { pool } from './db';

const app = express();
const PORT = process.env.PORT || 3001;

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

app.post('/auth/register', register);
app.post('/auth/login', login);

app.listen(PORT, () => {
    console.log(`Identity Service running on port ${PORT}`);
});
