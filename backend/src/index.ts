import express from 'express';
import cors from 'cors';
import { getAllItems } from './data/items';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors()) // etwas zu lax fuer production, aber ok fuer Demo-Zwecke

app.get('/items', (req, res) => {
  res.json(getAllItems());
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});