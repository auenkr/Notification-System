import express from 'express';
import { PORT } from './config';
import { getNotification, updateNotification } from './handler';
import { loggerMiddleware } from './middleware/logger';

const app = express();

app.use(express.json());

app.use(loggerMiddleware);

app.get('/status', (req, res) => {
  res.json({
    msg: "Orchestrator Server is healthy"
  })
})

app.get('/api/v1/notify', getNotification);

app.post('/api/v1/notify', updateNotification);

app.listen(PORT, () => {
  console.log(`Orchestrator Server is running on port ${PORT}`);
})
