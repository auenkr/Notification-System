import { TEMPLATE_SERVER_URL, USER_VALIDATOR_SERVER_URL } from "@/config";
import type { NotificationDataType } from "./schema";

interface TemplateValidatorRequest {
    id: number;
    params: Record<string, string>;
}

export const templateValidator = async (data: NotificationDataType, token: string) => {
    const url = `${TEMPLATE_SERVER_URL}/api/v1/valid`;

    const body: TemplateValidatorRequest = {
        id: data.templateId,
        params: data.params
    }

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify(body)
    })

    if (!response.ok) {
        return false;
    }

    return true;
}

export const userValidator = async (data: NotificationDataType, token: string) => {
    const url = `${USER_VALIDATOR_SERVER_URL}/api/v1/valid`;
    console.log("data: ", data);

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify(data)
    })

    if (!response.ok) {
        console.log("body: ", JSON.stringify(await response.json()));
        return false;
    }

    return true;
}