import Valkey from "iovalkey";

const cacheClientSingleton = () => {
  const client = new Valkey();
  return client;
};

declare const globalThis: {
  cacheGlobal: ReturnType<typeof cacheClientSingleton>;
} & typeof global;

const cacheClient = globalThis.cacheGlobal ?? cacheClientSingleton();

if (process.env.NODE_ENV !== "production") globalThis.cacheGlobal = cacheClient;

export default cacheClient;
