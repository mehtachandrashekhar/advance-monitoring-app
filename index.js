const express = require('express');
const client = require('prom-client');
const morgan = require('morgan');

const app = express();
const port = Number(process.env.PORT || 4000);

client.collectDefaultMetrics();

const requestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 5],
});

app.use(morgan('combined'));
app.use((req, res, next) => {
  const end = requestDuration.startTimer();
  res.on('finish', () => {
    end({
      method: req.method,
      route: req.route?.path || 'unmatched',
      status_code: String(res.statusCode),
    });
  });
  next();
});

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('/', (req, res) => res.send('Hello World!'));
app.get('/api/data', (req, res) => res.json({ data: 'some data' }));

app.get('/metrics', async (req, res, next) => {
  try {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (error) {
    next(error);
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`App listening on port ${port}`);
});
