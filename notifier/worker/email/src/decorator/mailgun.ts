import type { EmailDecorator } from "@/decorator";
import { MAILGUN_CONFIG } from "@/config";
import type { EmailData } from "@/utils/schema";
import MailgunClient from "@/decorator/client/mailgun";

export class EmailViaMailgun implements EmailDecorator {
    async send(emailData: EmailData): Promise<any> {
        try {
            const response = await MailgunClient.messages.create(MAILGUN_CONFIG.DOMAIN, {
                from: emailData.senderId,
                to: emailData.recieverId,
                subject: emailData.subject,
                text: emailData.data,
                'h:Reply-To': emailData.replyTo
            });

            return {
                msg: "Email Added to Queue",
                response
            };
        } catch (error) {
            console.log("Error: ", error)
            return {
                msg: "Failed to send email",
                error
            }
        }
    }
}