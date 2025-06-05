import { DATABASE_URL } from "@/config";
import { drizzle } from "drizzle-orm/node-postgres";

const dbClientSingleton = () => {
    const client = drizzle({
        connection: DATABASE_URL,
        casing: 'snake_case'
    });

    return client;
};

declare const globalThis: {
    dbGlobal: ReturnType<typeof dbClientSingleton>;
} & typeof global;

const dbClient = globalThis.dbGlobal ?? dbClientSingleton();

export default dbClient;

if (process.env.NODE_ENV !== 'production') globalThis.dbGlobal = dbClient;