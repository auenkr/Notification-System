import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: number; // or string, depending on your DB
    } & DefaultSession["user"];
  }
}