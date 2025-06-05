import 'dotenv/config'

export const PORT = process.env.PORT || 3001

export const DATABASE_URL = process.env.DATABASE_URL!

export const JWT_SECRET = process.env.JWT_SECRET!;

// For testing
export const AUTH_TEST_TOKEN = process.env.AUTH_TEST_TOKEN!;

export const SERVER_URL = `http://localhost:${PORT}`