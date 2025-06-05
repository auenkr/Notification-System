import dbClient from "@/client/db";
import { blackListTable } from "@/db/schema";
import { blackListSchema } from "@/utils/schema";
import { eq } from "drizzle-orm";
import type { Request, Response } from "express";

export async function getBlackList(req: Request, res: Response) {
    try {
        const { value } = req.query as { value: string };
        if (!value) {
            res.status(400).json({
                msg: "Invalid data format",
                error: "Missing value"
            })
            return;
        }

        const result = await dbClient.select().from(blackListTable).where(eq(blackListTable.value, value))

        res.status(200).json({
            msg: "Blacklist",
            data: result[0] || {}
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function addBlackList(req: Request, res: Response) {
    try {
        const body = req.body;

        const { success, error, data } = blackListSchema.safeParse(body);
        if (!success) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.insert(blackListTable).values({
            type: data.type,
            value: data.value,
        }).returning()

        res.json({
            msg: "Added to blacklist",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function updateBlackList(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id!);
        const body = req.body;

        const { success, error, data } = blackListSchema.safeParse(body);
        if (!success || !id) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.update(blackListTable).set({
            type: data.type,
            value: data.value,
        }).where(eq(blackListTable.id, id)).returning()

        res.json({
            msg: "Update new blacklist",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function deleteBlackList(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id!)

        const result = await dbClient.delete(blackListTable).where(eq(blackListTable.id, id)).returning()

        res.json({
            msg: "Delete Blacklist",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}