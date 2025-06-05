import { ORCHESTRATION_URL, TEMPLATE_SERVER_URL, WORKER_WAIT_TIME } from "@/config";
import { EmailViaSES } from "@/decorator/ses";
import type { NotificationDataType } from "@/utils/schema";

async function workerSES() {
    const url = `${ORCHESTRATION_URL}/api/v1/notify?type=email`;
    const awsSes = new EmailViaSES();
    try {
        while (true) {
            const response = await fetch(url);
            const result = await response.json() as { data: NotificationDataType };
            const emailData = result.data;

            if (!emailData) {
                console.log(`No email data, check after ${WORKER_WAIT_TIME}ms`);
                await new Promise((resolve) => setTimeout(resolve, WORKER_WAIT_TIME));
                continue;
            }

            // Form the template
            const templateResponse = await fetch(`${TEMPLATE_SERVER_URL}/api/v1/compile`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: emailData.templateId,
                    params: emailData.params
                })
            })

            const templateResult = await templateResponse.json() as { msg: string, data: string };
            console.log(templateResult);

            const data = await awsSes.send({
                senderId: emailData.data.senderId,
                recieverId: emailData.data.recieverId,
                subject: emailData.data.subject,
                data: templateResult.data
            })

            console.log("email send via aws ses", data);
        }
    } catch (error) {
        console.log("Error: ", error)
    }
}

export default workerSES;