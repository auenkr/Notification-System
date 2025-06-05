import type { NextFunction, Request, Response } from "express";

export async function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    const { authorization } = req.headers;

    if (!authorization) {
        res.status(404).json({
            msg: "Unauthorized user",
            error: "Invalid authorization Token"
        })
        return;
    }
    next();
}