import { Request, Response } from 'express';
import { pool } from './db';
import { v4 as uuidv4 } from 'uuid';

// Start Consultation
export const startConsultation = async (req: Request, res: Response) => {
    const { bookingId, doctorId, patientId } = req.body;

    try {
        // Mock Video Room ID (e.g. Daily.co, Twilio)
        const videoRoomId = `room_${uuidv4()}`;

        const result = await pool.query(
            `INSERT INTO consultations (booking_id, doctor_id, patient_id, video_room_id, status)
             VALUES ($1, $2, $3, $4, 'ONGOING') RETURNING id, video_room_id`,
            [bookingId, doctorId, patientId, videoRoomId]
        );
        res.status(201).json({
            message: 'Consultation started',
            consultationId: result.rows[0].id,
            videoRoomId: result.rows[0].video_room_id
        });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// End Consultation
export const endConsultation = async (req: Request, res: Response) => {
    const { consultationId, notes } = req.body;

    try {
        await pool.query(
            'UPDATE consultations SET status = $1, notes = $2, updated_at = NOW() WHERE id = $3',
            ['COMPLETED', notes, consultationId]
        );
        res.json({ message: 'Consultation ended' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};
