import dbClient from "@/client/db";
import type { Request, Response } from "express";
import compile from 'string-template/compile';
import { and, eq } from "drizzle-orm";
import { templateTable } from "@/db/schema";
import { validTemplateSchema } from "@/utils/schema";

export async function emailValidator(req: Request, res: Response) {
    try {
        const userId = req.userId!;
        const body = req.body;

        const { success, error, data } = validTemplateSchema.safeParse(body);
        if (!success) {
            res.status(400).json({
                msg: "Invalid data format",
                data: {
                    isValid: false
                },
                error
            })
            return;
        }

        const result = await dbClient.select().from(templateTable).where(and(eq(templateTable.userId, userId), eq(templateTable.id, data.id)))
        if (!result.length || !result[0]) {
            res.status(404).json({
                msg: "Template not found",
                data: {
                    isValid: false
                },
                error: "Template not found"
            })
            return;
        }

        // Check if all params are present
        const templateParams = result[0].params;
        const params = Object.keys(data.params);

        // Both must be in same order for proper template formation
        for (let i = 0; i < params.length; i++) {
            if (params[i] !== templateParams[i]) {
                res.status(400).json({
                    msg: "Invalid params",
                    data: {
                        isValid: false
                    }
                })
                return;
            }
        }

        res.json({
            msg: "Valid Template",
            data: {
                isValid: true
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

// Assume template params will be valid (For worker use only)
export async function emailCompiler(req: Request, res: Response) {
    try {
        const body = req.body;

        const { success, error, data } = validTemplateSchema.safeParse(body);
        if (!success) {
            res.status(400).json({
                msg: "Invalid data format",
                error
            })
            return;
        }

        const result = await dbClient.select().from(templateTable).where(eq(templateTable.id, data.id))
        if (!result.length || !result[0]) {
            res.status(404).json({
                msg: "Template not found",
                error: "Template not found"
            })
            return;
        }

        // Check if all params are present
        const templateParams = result[0].params;
        const params = Object.keys(data.params);

        // Both must be in same order for proper template formation
        for (let i = 0; i < params.length; i++) {
            if (params[i] !== templateParams[i]) {
                res.status(400).json({
                    msg: "Invalid params",
                    error: `Invalid params ${params[i]} != ${templateParams[i]}`
                })
                return;
            }
        }

        const template = compile(result[0].content);

        res.json({
            msg: "Template compiled",
            data: template(data.params)
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error,
        })
    }
}