import dbClient from "@/client/db";
import { suppressionTable } from "@/db/schema";
import { suppressionListSchema } from "@/utils/schema";
import { eq } from "drizzle-orm";
import type { Request, Response } from "express";

export async function getSuppressionList(req: Request, res: Response) {
    try {
        const userId = parseInt(req.query.userId as string || "");
        if (!userId) {
            res.status(400).json({
                msg: "Invalid input format",
            })
            return;
        }

        const result = await dbClient.select().from(suppressionTable).where(eq(suppressionTable.userId, userId))

        res.status(200).json({
            msg: "Suppression list",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
        return;
    }
}

export async function addSuppressionList(req: Request, res: Response) {
    try {
        const body = req.body;

        const { success, error, data } = suppressionListSchema.safeParse(body);
        if (!success) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.insert(suppressionTable).values({
            userId: data.userId,
            type: data.type,
        }).returning()

        res.json({
            msg: "Added User to suppression list",
            data: result[0]
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function updateSuppressionList(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id!);
        const body = req.body;

        const { success, error, data } = suppressionListSchema.safeParse(body);
        if (!success || !id) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.update(suppressionTable).set({
            type: data.type,
        }).where(eq(suppressionTable.id, id)).returning()

        res.json({
            msg: "Update new suppression list",
            data: result[0] || {}
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function deleteSuppressionList(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id!);

        const result = await dbClient.delete(suppressionTable).where(eq(suppressionTable.id, id)).returning()

        res.json({
            msg: "Delete suppression list",
            data: result[0] || {}
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}