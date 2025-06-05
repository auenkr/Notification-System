import {
  ORCHESTRATION_URL,
  TEMPLATE_SERVER_URL,
  WORKER_WAIT_TIME,
} from "@/config";
import { EmailViaMailgun } from "@/decorator/mailgun";
import type { NotificationDataType } from "@/utils/schema";

async function workerMailgun() {
  const url = `${ORCHESTRATION_URL}/api/v1/notify?type=email`;
  const mailgun = new EmailViaMailgun();
  try {
    while (true) {
      const response = await fetch(url);
      const result = (await response.json()) as { data: NotificationDataType };
      const emailData = result.data;
      console.log("Email from orchestrator: ", result);

      if (!emailData) {
        console.log(`No email data, check after ${WORKER_WAIT_TIME}ms`);
        await new Promise((resolve) => setTimeout(resolve, WORKER_WAIT_TIME));
        continue;
      }

      // Form the template
      const templateResponse = await fetch(
        `${TEMPLATE_SERVER_URL}/api/v1/compile`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: emailData.templateId,
            params: emailData.params,
          }),
        },
      );

      const templateResult = (await templateResponse.json()) as {
        msg: string;
        data: string;
      };
      console.log(templateResult);

      await new Promise((res) => setTimeout(res, 500));
      console.log("Mail Send");

      const data = await mailgun.send({
        senderId: emailData.data.senderId,
        recieverId: emailData.data.recieverId,
        subject: emailData.data.subject,
        data: templateResult.data,
      });

      console.log("email send via mailgun", data);
    }
  } catch (error) {
    console.log("Error: ", error);
  }
}

export default workerMailgun;
