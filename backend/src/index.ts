import express from 'express';
import cors from 'cors';
import router from './api/handler';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors()); // etwas zu lax fuer production, aber ok fuer Demo-Zwecke
app.use(express.json());
app.use(router);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});