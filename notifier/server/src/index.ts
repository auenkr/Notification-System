import express from "express";
import { PORT } from "./config";
import { sendNotification } from "./handler";
import { isAuthenticated } from "./middleware";
import { rateLimiter } from "./middleware/rateLimiter";
import { loggerMiddleware } from "./middleware/logger";
import cluster from "node:cluster";
import os from "node:os";
import process from "node:process";

const app = express();

app.use(rateLimiter);
app.use(express.json());
app.use(loggerMiddleware);

app.get("/status", (req, res) => {
  res.json({
    msg: "Server is healthy",
  });
});

app.post("/api/v1/send", isAuthenticated, sendNotification);

// cluster
if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);
  console.log(`Notifier Server is running on port ${PORT}`);
  const noCPU = os.availableParallelism();

  // Fork workers.
  for (let i = 0; i < noCPU; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Notifier worker ${worker.process.pid} died`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`Notifier Worker ${process.pid} started`);
  });
}
