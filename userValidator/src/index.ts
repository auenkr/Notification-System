import express from "express";
import { PORT } from "@/config";
import { userValidator } from "@/handler";
import { blackListRoute } from "./route/blackList";
import { suppressionListRoute } from "./route/suppressionList";
import { isAuthenticated } from "./middleware/auth";
import { loggerMiddleware } from "./middleware/logger";
import cluster from "node:cluster";
import process from "node:process";
import os from "node:os";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get("/status", (_req, res) => {
  res.json({
    msg: "Server is healthy",
  });
});

app.post("/api/v1/valid", isAuthenticated, userValidator);

// Blacklist
app.use("/api/v1/blacklist", blackListRoute);

// Suppression
app.use("/api/v1/suppression", suppressionListRoute);

app.listen(PORT, () => {
  console.log(`User Validator server is running on port ${PORT}`);
});

// cluster
if (cluster.isPrimary) {
  console.log(`User Validator Primary ${process.pid} is running`);
  console.log(`User Validator server is running on port ${PORT}`);
  const noCPU = os.availableParallelism();

  // Fork workers.
  for (let i = 0; i < noCPU; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, _code, _signal) => {
    console.log(`User Validator server worker ${worker.process.pid} died`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`User Validator server Worker ${process.pid} started`);
  });
}
