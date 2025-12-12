import { Request, Response } from 'express';
import { pool } from './db';
import { publishEvent } from './rabbitmq';

// BOOK A SLOT
export const createBooking = async (req: Request, res: Response) => {
    const { patientId, doctorId, slotId } = req.body; // In real app, patientId comes from JWT

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // CONCURRENCY CONTROL: Select with FOR UPDATE to lock the row
        const slotRes = await client.query(
            'SELECT id, is_booked FROM availability_slots WHERE id = $1 FOR UPDATE',
            [slotId]
        );

        if (slotRes.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ error: 'Slot not found' });
        }

        if (slotRes.rows[0].is_booked) {
            await client.query('ROLLBACK');
            return res.status(409).json({ error: 'Slot already booked' });
        }

        // Create Booking
        const bookingRes = await client.query(
            `INSERT INTO bookings (patient_id, doctor_id, slot_id, status, amount_paid)
       VALUES ($1, $2, $3, 'CONFIRMED', 500.00) RETURNING id`,
            [patientId, doctorId, slotId]
        );

        // Mark Slot as Booked
        await client.query(
            'UPDATE availability_slots SET is_booked = TRUE WHERE id = $1',
            [slotId]
        );

        await client.query('COMMIT');

        // Publish Event
        await publishEvent('BOOKING_CONFIRMED', {
            bookingId: bookingRes.rows[0].id,
            patientId,
            doctorId,
            slotId,
            amount: 500.00
        });

        res.status(201).json({
            message: 'Booking confirmed',
            bookingId: bookingRes.rows[0].id
        });

    } catch (err: any) {
        await client.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
};

// GET AVAILABLE SLOTS
export const getSlots = async (req: Request, res: Response) => {
    const { doctorId } = req.query;
    try {
        const result = await pool.query(
            'SELECT * FROM availability_slots WHERE doctor_id = $1 AND is_booked = FALSE',
            [doctorId]
        );
        res.json(result.rows);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
}

// CREATE SLOTS (For testing)
export const createSlot = async (req: Request, res: Response) => {
    const { doctorId, startTime, endTime } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO availability_slots (doctor_id, start_time, end_time) VALUES ($1, $2, $3) RETURNING id',
            [doctorId, startTime, endTime]
        );
        res.status(201).json(result.rows[0]);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
}
