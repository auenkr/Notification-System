import { RATE_LIMIT } from '@/config'
import { rateLimit } from 'express-rate-limit'

export const rateLimiter = rateLimit({
    windowMs: RATE_LIMIT.TIME,
    limit: RATE_LIMIT.NO_OF_REQUEST,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
})