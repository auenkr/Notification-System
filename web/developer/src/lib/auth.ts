import dbClient from "@/client/db";
import { userTable } from "@/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Login',
            credentials: {
                username: { label: "Email", type: "email", placeholder: "abc@abc.com" },
                password: { label: "Password", type: "password", placeholder: "******" }
            },
            async authorize(credentials, req) {
                if (!credentials) return null;

                const result = await dbClient
                    .select({
                        id: userTable.id,
                        password: userTable.password
                    })
                    .from(userTable)
                    .where(eq(userTable.email, credentials.username))
                    .limit(1);

                if (!result.length) return null;

                const user = result[0];
                const isValid = bcrypt.compareSync(credentials.password, user.password);

                if (!isValid) return null;

                return { id: user.id.toString(), email: credentials.username };;
            }
        })
    ],
    callbacks: {
        async session({ session, token, user }) {
            // Add id from token to session.user
            if (session.user && token.sub) {
              session.user.id = Number(token.sub);
            }
            return session;
          },
        async redirect() {
            return "/dashboard"
        }
    }
}