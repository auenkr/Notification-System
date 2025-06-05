import { z } from "zod";

export const AuthSchema = z.object({
    email: z.string().email("Must be email"),
    password: z.string().min(8, "Must be of 8 character")
}).strict()