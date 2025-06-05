import type { NotificationDataType } from "./schema";

export function blackListValueFinder(data: NotificationDataType): string {
    let blackListValue: string = "";
    switch (data.type) {
        case "email":
            blackListValue = data.data.senderId.split("@")[1] || "";
            break;
        case "sms":
            blackListValue = data.data.senderId || "";
            break;
        default:
            console.error("Invalid data type");
    }
    return blackListValue;
}

