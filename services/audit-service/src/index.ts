import { connectRabbitMQ } from './rabbitmq';
import dotenv from 'dotenv';

dotenv.config();

console.log('Starting Audit Service...');
connectRabbitMQ();
