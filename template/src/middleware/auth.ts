import { JWT_SECRET } from "@/config";
import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';

interface JwtPayloadType {
    id: number;
}

export async function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    const { authorization } = req.headers;

    if (!authorization) {
        res.status(404).json({
            msg: "Unauthorized user",
            error: "Invalid authorization Token"
        })
        return;
    }

    try {
        const decoded = jwt.verify(authorization, JWT_SECRET) as unknown as JwtPayloadType;
        if (!decoded || !decoded.id) {
            throw new Error("Invalid authorization Token");
        }

        req.userId = decoded.id;
        next();
    } catch (error) {
        res.status(401).json({
            msg: "Unauthorized user",
            error: "Invalid authorization Token"
        })
        return;
    }
}