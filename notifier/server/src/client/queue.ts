import { AMQP_URL } from "@/config";
import amqplib from "amqplib";

const queueClientSingleton = async () => {
  const client = await amqplib.connect(AMQP_URL);
  return client;
};

declare const globalThis: {
  queueGlobal: ReturnType<typeof queueClientSingleton>;
  channelGlobal: ReturnType<typeof channelSingleton>;
} & typeof global;

const channelSingleton = async () => {
  const client = await queueClientSingleton();
  return client.createChannel();
};

export const queueClient =
  globalThis.queueGlobal ?? (await queueClientSingleton());
export const channelClient =
  globalThis.channelGlobal ?? (await channelSingleton());

if (process.env.NODE_ENV !== "production") globalThis.queueGlobal = queueClient;

if (process.env.NODE_ENV !== "production")
  globalThis.channelGlobal = channelClient;

export default queueClient;
