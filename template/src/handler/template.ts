import dbClient from "@/client/db";
import { templateTable } from "@/db/schema";
import { templateSchema } from "@/utils/schema";
import { and, eq } from "drizzle-orm";
import type { Request, Response } from "express";

export async function getTemplate(req: Request, res: Response) {
    try {
        const userId = req.userId!;
        const templateId = parseInt(req.params.id!);

        let result;
        if (!templateId) {
            result = await dbClient.select().from(templateTable).where(eq(templateTable.userId, userId))
        } else {
            result = await dbClient.select().from(templateTable).where(and(eq(templateTable.id, templateId), eq(templateTable.userId, userId)))
        }

        if (result.length === 0) {
            res.status(404).json({
                msg: "Template not found",
                error: "Template not found"
            })
            return;
        }

        res.status(200).json({
            msg: "Template found",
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

export async function createTemplate(req: Request, res: Response) {
    try {
        const userId = req.userId!;
        const body = req.body;

        const { success, error, data } = templateSchema.safeParse(body);
        if (!success) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.insert(templateTable).values({
            userId,
            name: data.name,
            content: data.content,
            params: data.params,
            verified: false,
        }).returning()

        res.json({
            msg: "Create new template",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function updateTemplate(req: Request, res: Response) {
    try {
        const templateId = parseInt(req.params.id!)
        const userId = req.userId!;
        const body = req.body;

        const { success, error, data } = templateSchema.safeParse(body);
        if (!success || !templateId) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.update(templateTable).set({
            name: data.name,
            content: data.content,
            params: data.params,
            verified: false
        }).where(and(eq(templateTable.id, templateId), eq(templateTable.userId, userId))).returning()

        res.json({
            msg: "Update new template, Waiting for verification",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}

export async function deleteTemplate(req: Request, res: Response) {
    try {
        const templateId = parseInt(req.params.id!)
        const userId = req.userId!;

        const result = await dbClient.delete(templateTable).where(and(eq(templateTable.id, templateId), eq(templateTable.userId, userId))).returning()

        res.json({
            msg: "Delete Template",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}