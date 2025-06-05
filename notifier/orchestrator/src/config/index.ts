import 'dotenv/config'

export const PORT = process.env.PORT || 3004

export const AMQP_URL = process.env.AMQP_URL || "amqp://localhost:5672"

export const QUEUES = {
    EMAIL: "email",
    SMS: "sms",
}

export const CACHE_EXPIRE_TIME = parseInt(process.env.CACHE_EXPIRE_TIME || "60") // 60 seconds

export const TEMPLATE_SERVER_URL = process.env.TEMPLATE_SERVER_URL || "http://localhost:3002"

export const RATE_LIMIT = {
    TIME: parseInt(process.env.RATE_LIMITER_TIME || "100"),
    NO_OF_REQUEST: parseInt(process.env.NO_OF_REQUEST || "100"),
}