import express from "express";
import { PORT } from "./config";
import { templateRoute } from "./route/template";
import { emailCompiler, emailValidator } from "./handler";
import { isAuthenticated } from "./middleware/auth";
import { loggerMiddleware } from "./middleware/logger";
import cluster from "node:cluster";
import process from "node:process";
import os from "node:os";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get("/status", (req, res) => {
  res.json({
    msg: "Server is healthy",
  });
});

app.use("/api/v1/template", isAuthenticated, templateRoute);

app.post("/api/v1/valid", isAuthenticated, emailValidator);

// Only used by worker: No Authentication
app.post("/api/v1/compile", emailCompiler);

// cluster
if (cluster.isPrimary) {
  console.log(`Template Primary ${process.pid} is running`);
  console.log(`Template server is running on port ${PORT}`);
  const noCPU = os.availableParallelism();

  // Fork workers.
  for (let i = 0; i < noCPU; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Template worker ${worker.process.pid} died`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`Template Worker ${process.pid} started`);
  });
}
