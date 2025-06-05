import { channelClient } from "@/client/queue";
import { QUEUES } from "@/config";
import type { NotificationDataType } from "@/utils/schema";

export async function addToNotificationQueue(data: NotificationDataType) {
  let channel = await channelClient;
  let queue: string;
  switch (data.type) {
    case "email":
      queue = QUEUES.EMAIL;
      break;
    case "sms":
      queue = QUEUES.SMS;
      break;
    default:
      throw new Error("Invalid notification type");
  }

  channel.assertQueue(queue, { durable: true });

  channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)), {
    persistent: true,
  });
}

export async function addToDBQueue(data: string) {
  let channel = await channelClient;
  channel.assertQueue(QUEUES.DB_WRITE, { durable: true });
  channel.sendToQueue(QUEUES.DB_WRITE, Buffer.from(data), { persistent: true });
}
