import 'dotenv/config'

export const ORCHESTRATION_URL = process.env.ORCHESTRATION_URL || "http://localhost:3004"

export const TEMPLATE_SERVER_URL = process.env.TEMPLATE_SERVER_URL || "http://localhost:3002"

export const WORKER_WAIT_TIME = parseInt(process.env.WORKER_WAIT_TIME || "10000") // 1 sec

export const MAILGUN_CONFIG = {
  API_KEY: process.env.MAILGUN_API_KEY || "Mail Gun Vendor key",
  DOMAIN: "sandbox291baafd272a44aa8a22e83bd42dd63e.mailgun.org"
}

export const AWS_SES_CONFIG = {
  region: "ap-south-1",
  accessKeyId: process.env.AWS_ACCESS_KEY_ID || "AWS Access Key ID",
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "AWS Secret Access Key",
  DOMAIN: "auenkr.me"
}
