import express from 'express';
import cors from 'cors';
import { getAllItems, getItems } from './data/items';
import { getDiscounts } from './data/discounts';
import { checkout } from './domain/checkout';
import { DomainError } from './domain/types';

const app = express();
const PORT = process.env.PORT || 3001;

const router = express.Router();

router.get('/items', (req, res) => {
    res.json(getAllItems());
});

router.post('/checkout', (req, res) => {
    try {
        const cart = req.body.cart;

        const items = getItems(cart);
        const discounts = getDiscounts(cart);
        const total = checkout(items, cart, discounts);

        res.json({ total });
    } catch (e) {
        if (e instanceof DomainError) {
            res.status(400).json( { error: e.message } );
        } else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
})

app.use(router);
app.use(cors()); // etwas zu lax fuer production, aber ok fuer Demo-Zwecke
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

export default router;