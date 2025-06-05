import dbClient from "@/client/db";
import { userTable } from "@/db/schema";
import { AuthSchema } from "@/lib/inputValidator";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { success, error, data } = AuthSchema.safeParse(body);
        if (!success) {
            return NextResponse.json({
                msg: "Invalid Input",
                error
            })
        }
        const hashedPassword = bcrypt.hashSync(data.password);
        const result = await dbClient.insert(userTable).values({
            email: data.email,
            password: hashedPassword,
        }).returning()

        return NextResponse.json({
            msg: "New user created",
            result: {
                ...result[0],
                password: undefined
            }
        })
    } catch (error) {
        return NextResponse.json({
            msg: "Internal server Error",
            error
        }, {
            status: 500
        })
    }
}