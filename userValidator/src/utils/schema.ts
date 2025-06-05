import z from 'zod';

export const emailDataSchema = z.object({
    senderId: z.string().email(),
    recieverId: z.string().email(),
    subject: z.string(),
    replyTo: z.string().email().optional()
}).strict();

export const smsDataSchema = z.object({
    senderId: z.string().regex(/^\+\d{10,15}$/, 'Invalid phone number'), // E.164 format,
    recieverPhone: z.string().regex(/^\+\d{10,15}$/, 'Invalid phone number'), // E.164 format
}).strict();

export const notificationSchema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("email"),
        templateId: z.number(),
        params: z.record(z.string(), z.string()),
        data: emailDataSchema
    }),
    z.object({
        type: z.literal("sms"),
        templateId: z.number(),
        params: z.record(z.string(), z.string()),
        data: smsDataSchema
    })
]);

export type NotificationDataType = z.infer<typeof notificationSchema>;


// Request Body Schema
export const blackListSchema = z.object({
    type: z.enum(["email", "sms"]),
    value: z.string()
}).strict();

export const suppressionListSchema = z.object({
    type: z.enum(["email", "sms"]),
    userId: z.number()
}).strict();


