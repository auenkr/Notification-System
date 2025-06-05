import { SendEmailCommand } from "@aws-sdk/client-ses";
import type { EmailDecorator } from ".";
import type { EmailData } from "../utils/schema";
import SESClient from "./client/ses";

export class EmailViaSES implements EmailDecorator {
    async send(emailData: EmailData): Promise<any> {
        try {
            const command = new SendEmailCommand({
                Source: emailData.senderId,
                Destination: {
                    ToAddresses: [emailData.recieverId]
                },
                Message: {
                    Subject: {
                        Data: emailData.subject
                    },
                    Body: {
                        Text: {
                            Data: emailData.data
                        }
                    }
                }
            })

            if (emailData.replyTo) {
                command.input.ReplyToAddresses = [emailData.replyTo]
            }

            const response = await SESClient.send(command)

            return {
                msg: "Email Send to AWS SES",
                response
            };
        } catch (error) {
            console.log("Error: ", error)
            return {
                msg: "Failed to send email via AWS SES",
                error
            }
        }
    }
}