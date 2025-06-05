import z from 'zod';

export const emailDataSchema = z.object({
    senderId: z.string().email(),
    recieverId: z.string().email(),
    subject: z.string(),
    data: z.string(),
    replyTo: z.string().email().optional(),
}).strict();

export type EmailData = z.infer<typeof emailDataSchema>;

export const notificationSchema = z.object({
    type: z.literal("email"),
    templateId: z.number(),
    params: z.record(z.string(), z.string()),
    data: z.object({
        senderId: z.string().email(),
        recieverId: z.string().email(),
        subject: z.string(),
        replyTo: z.string().email().optional(),
    })
}).strict();

export type NotificationDataType = z.infer<typeof notificationSchema>;
