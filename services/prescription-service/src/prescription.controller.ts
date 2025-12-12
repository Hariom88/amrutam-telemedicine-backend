import { Request, Response } from 'express';
import { pool } from './db';

// Create Prescription
export const createPrescription = async (req: Request, res: Response) => {
    const { consultationId, doctorId, patientId, medicines, instructions } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO prescriptions (consultation_id, doctor_id, patient_id, medicines, instructions)
             VALUES ($1, $2, $3, $4, $5) RETURNING id`,
            [consultationId, doctorId, patientId, JSON.stringify(medicines), instructions]
        );
        res.status(201).json({
            message: 'Prescription created',
            prescriptionId: result.rows[0].id
        });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// Get Prescriptions for Patient
export const getPrescriptions = async (req: Request, res: Response) => {
    const { patientId } = req.params;
    try {
        const result = await pool.query(
            'SELECT * FROM prescriptions WHERE patient_id = $1 ORDER BY created_at DESC',
            [patientId]
        );
        res.json(result.rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};
