import { AMQP_URL } from '@/config';
import amqplib from 'amqplib';

const queueClient = await amqplib.connect(AMQP_URL).then((client) => {
    console.log("Queue Client is connected");
    return client;
});

export default queueClient;
