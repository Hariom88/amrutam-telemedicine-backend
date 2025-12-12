import * as amqp from 'amqplib';
import { ConsumeMessage } from 'amqplib';
import { pool } from './db';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://user:password@localhost:5672';

export const connectRabbitMQ = async () => {
    try {
        const connection: any = await amqp.connect(RABBITMQ_URL);
        const channel: any = await connection.createChannel();

        await channel.assertQueue('booking_events', { durable: true });
        console.log('Waiting for messages in booking_events...');

        channel.consume('booking_events', async (msg: ConsumeMessage | null) => {
            if (msg !== null) {
                const content = JSON.parse(msg.content.toString());
                console.log('Received Event:', content);

                // Save to Audit Log
                try {
                    await pool.query(
                        'INSERT INTO audit_logs (action, resource, metadata) VALUES ($1, $2, $3)',
                        [content.event, 'BOOKING', JSON.stringify(content.data)]
                    );
                    console.log('Audit log saved');
                    channel.ack(msg);
                } catch (err) {
                    console.error('Error saving audit log:', err);
                    // channel.nack(msg); // Optional: requeue if failed
                }
            }
        });
    } catch (error) {
        console.error('RabbitMQ connection error:', error);
    }
};
