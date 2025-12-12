import * as amqp from 'amqplib';
import { Connection, Channel } from 'amqplib';

let connection: any;
let channel: any;

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://user:password@localhost:5672';

export const connectRabbitMQ = async () => {
    try {
        console.log('Connecting to RabbitMQ...');
        connection = await amqp.connect(RABBITMQ_URL);
        channel = await connection.createChannel();
        await channel.assertQueue('booking_events', { durable: true });
        console.log('RabbitMQ Connected and Queue Asserted: booking_events');
    } catch (error) {
        console.error('RabbitMQ connection error:', error);
        // Retry logic could be added here
    }
};

export const publishEvent = async (event: string, data: any) => {
    if (!channel) {
        console.error('RabbitMQ channel not initialized');
        return;
    }
    const message = JSON.stringify({ event, data, timestamp: new Date() });
    channel.sendToQueue('booking_events', Buffer.from(message), { persistent: true });
    console.log(`Event Published: ${event}`);
};
