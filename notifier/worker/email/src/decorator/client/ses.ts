import { SESClient } from "@aws-sdk/client-ses";
import { AWS_SES_CONFIG } from "../../config";

const client = new SESClient({
    region: AWS_SES_CONFIG.region,
    credentials: {
        accessKeyId: AWS_SES_CONFIG.accessKeyId,
        secretAccessKey: AWS_SES_CONFIG.secretAccessKey
    }
})

export default client;