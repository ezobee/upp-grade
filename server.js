import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const distPath = join(__dirname, 'dist');

// Serve static assets (js, css, images) from the /dist directory
app.use(express.static(distPath));

// Fallback: route all other traffic to index.html for React Router to handle
app.get('*', (req, res) => {
  const indexPath = join(distPath, 'index.html');
  
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('Frontend build folder (dist/) not found. Ensure you built the project and pushed the folder.');
  }
});

app.listen(PORT, () => {
  console.log(`Production server running on port ${PORT}`);
});