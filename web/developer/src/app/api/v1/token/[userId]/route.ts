import dbClient from "@/client/db";
import { apiTokenTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const userId = Number((await params).userId);
    console.log("User ID: ", userId);

    const session = await getServerSession();
    if (!session?.user) {
        return NextResponse.json({
            msg: "Unauthorized",
            error: "Unauthorized"
        }, {
            status: 401
        })
    }

    const result = await dbClient.select().from(apiTokenTable).where(eq(apiTokenTable.userId, userId));

    return NextResponse.json({
        msg: "Token list",
        data: result
    })
}