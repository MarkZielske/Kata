import express from 'express';
import cors from 'cors';
import { getAllItems } from './data/items';
import { checkout } from './domain/checkout';
import { DomainError } from './domain/types';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors()) // etwas zu lax fuer production, aber ok fuer Demo-Zwecke
app.use(express.json())

app.get('/items', (req, res) => {
    res.json(getAllItems());
});

app.post('/checkout', (req, res) => {
    try {
        const cart: string[] = req.body.cart;

        const items = getAllItems(); // TODO: nur die Artikel laden, die im cart sind.
        const total = checkout(items, cart);

        res.json({ total });
    } catch (e) {
        if (e instanceof DomainError) {
            res.status(400).json( { error: e.message } );
        } else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
})

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});