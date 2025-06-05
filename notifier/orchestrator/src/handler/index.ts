import { getNotificationFromQueue } from "@/utils";
import { notificationType } from "@/utils/schema";
import type { Request, Response } from "express";

export async function getNotification(req: Request, res: Response) {
    try {
        const type = req.query.type as string;
        const { success, error, data } = notificationType.safeParse(type)
        if (!success) {
            res.status(400).json({
                msg: "Invalid request",
                error
            })
            return;
        }
        
        const notification = await getNotificationFromQueue(data);
        res.status(200).json({
            msg: "Notification fetched successfully",
            data: notification
        })

    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error
        })
    }
}

export async function updateNotification(req: Request, res: Response) {
    try {
        
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            error
        })
    }
}
