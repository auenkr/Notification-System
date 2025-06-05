import type { Request, Response } from "express";
import { notificationSchema } from "../utils/schema";
import { addToDBQueue, addToNotificationQueue } from "@/utils";
import cacheClient from "@/client/cache";
import crypto from "node:crypto";
import { CACHE_EXPIRE_TIME } from "@/config";
import { templateValidator, userValidator } from "@/utils/validator";

export async function sendNotification(req: Request, res: Response) {
  try {
    const { authorization } = req.headers;
    const body = req.body;
    const { success, error, data } = notificationSchema.safeParse(body);
    if (!success || !authorization) {
      res.status(400).json({
        msg: "Invalid Request",
        error: error,
      });
      return;
    }

    const key = crypto
      .createHash("sha256")
      .update(JSON.stringify(data))
      .digest("hex");

    const cacheResult = await cacheClient.get(key);

    if (cacheResult) {
      console.log("cacheResult hit");
      res.status(400).json({
        msg: "Duplicate Request send after " + CACHE_EXPIRE_TIME + "sec",
      });
      return;
    }

    let isValid = true;
    let batchReq: Promise<void>[] = [];
    console.log("Sending user Validator req");
    batchReq.push(
      userValidator(data, authorization).then((result) => {
        if (!result) {
          isValid = false;
          console.log("User validation failed");
        }
      }),
    );
    console.log("Sending template Validator req");
    batchReq.push(
      templateValidator(data, authorization).then((result) => {
        if (!result) {
          isValid = false;
          console.log("Template validation failed");
        }
      }),
    );

    await Promise.all(batchReq);
    console.log("Both req process", isValid);
    if (!isValid) {
      res.status(400).json({
        msg: "Validation Failed",
      });
      return;
    }

    batchReq = [];
    console.log("Sending DB write req");
    batchReq.push(addToDBQueue(JSON.stringify(data)));
    console.log("Sending notification req");
    batchReq.push(addToNotificationQueue(data));

    await Promise.all(batchReq);

    await cacheClient.set(key, 1, "EX", CACHE_EXPIRE_TIME);

    res.json({
      msg: "Added to Queue",
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      msg: "Internal Server Error",
      error,
    });
  }
}
