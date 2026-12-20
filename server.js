import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const FAVICON_PATH = path.join(__dirname, 'public', 'assets', 'aistudio', '______________________bf929b43.png');

app.use('/images', express.static(path.join(__dirname, 'images'), { dotfiles: 'ignore' }));
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets'), { dotfiles: 'ignore' }));

app.get('/favicon.ico', (_req, res) => {
  res.type('image/png').sendFile(FAVICON_PATH);
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html') && !path.extname(req.path)) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
