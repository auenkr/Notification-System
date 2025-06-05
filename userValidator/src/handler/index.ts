import dbClient from "@/client/db";
import { apiTokenTable, blackListTable, suppressionTable } from "@/db/schema";
import { blackListValueFinder } from "@/utils";
import { notificationSchema } from "@/utils/schema";
import { and, eq } from "drizzle-orm";
import type { Request, Response } from "express";

export async function userValidator(req: Request, res: Response) {
    try {
        const userId = req.userId!;
        const { authorization } = req.headers;
        const body = req.body;
        const { success, error, data } = notificationSchema.safeParse(body);
        if (!success || !authorization || !userId) {
            res.status(400).json({
                msg: "Invalid request",
                data: {
                    isValid: false
                },
                error,
                userId
            })
            return;
        }

        let userValid = true;
        let batchReq = [];
        // API Token Validation
        batchReq.push(dbClient.select().from(apiTokenTable).where(and(eq(apiTokenTable.token, authorization), eq(apiTokenTable.userId, userId))).then((result) => {
            if (result.length === 0) {
                userValid = false;
                console.log("Invalid API Token");
            }
        }));

        // Blacklist Validation
        const blackListValue = blackListValueFinder(data);

        batchReq.push(dbClient.select().from(blackListTable).where(and(eq(blackListTable.value, blackListValue), eq(blackListTable.type, data.type))).then((result) => {
            if (result.length > 0) {
                userValid = false;
                console.log("Invalid Blacklist");
            }
        }));

        // Suppression List Validation
        batchReq.push(dbClient.select().from(suppressionTable).where(and(eq(suppressionTable.userId, userId), eq(suppressionTable.type, data.type))).then((result) => {
            if (result.length > 0) {
                userValid = false;
                console.log("Invalid Suppression");
            }
        }));

        await Promise.all(batchReq);

        res.json({
            msg: "user is valid",
            data: {
                isValid: userValid
            }
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            data: {
                isValid: false
            },
            error,
        })
    }
}