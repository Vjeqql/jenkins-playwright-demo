import express from 'express';

export const app = express();

app.get('/', (_req, res) => {
  res.send('<h1>Demo Shop</h1>');
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`App on port ${port}`));
}