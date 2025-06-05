import type { EmailData } from "../utils/schema";

export interface EmailDecorator {
    send(emailData: EmailData): Promise<any>;
}
