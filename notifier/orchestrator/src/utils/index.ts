import queueClient from "@/client/queue";
import type { ConsumeMessage } from "amqplib";

// export const pendingNotification = new Map<string, ConsumeMessage>();

export async function getNotificationFromQueue(queueName: string) {
    const channel = await queueClient.createChannel();
    channel.assertQueue(queueName, { durable: true });
    channel.prefetch(1);

    let message: any;
    await channel.consume(queueName, async (msg) => {
        if (msg !== null) {
            channel.ack(msg);
            message = JSON.parse(msg.content.toString() || "{}");
        } else {
            message = {};
        }
    });

    await channel.close();
    return message;
}

export async function updateNotificationInQueue(queueName: string, notification: any) {
    const channel = await queueClient.createChannel();
    channel.assertQueue(queueName, { durable: true });
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(notification)));
}