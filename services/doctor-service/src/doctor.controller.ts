import { Request, Response } from 'express';
import { pool } from './db';

// Get All Doctors (with filters)
export const getDoctors = async (req: Request, res: Response) => {
    const { specialization, search } = req.query;
    try {
        let query = 'SELECT * FROM doctor_profiles WHERE 1=1';
        const values: any[] = [];

        if (specialization) {
            values.push(specialization);
            query += ` AND specialization = $${values.length}`;
        }

        if (search) {
            values.push(`%${search}%`);
            query += ` AND (name ILIKE $${values.length})`;
        }

        const result = await pool.query(query, values);
        res.json(result.rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};

// Get Doctor by ID
export const getDoctorById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM doctor_profiles WHERE doctor_id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Doctor not found' });
        }
        res.json(result.rows[0]);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};

// Update Doctor Profile
export const updateProfile = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, specialization, consultation_fee } = req.body;

    try {
        const result = await pool.query(
            'UPDATE doctor_profiles SET name = $1, specialization = $2, consultation_fee = $3 WHERE doctor_id = $4 RETURNING *',
            [name, specialization, consultation_fee, id]
        );
        res.json(result.rows[0]);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};
