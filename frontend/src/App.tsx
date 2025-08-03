import { useEffect, useState } from 'react'
import './App.css'
import type { Item } from './domain/types';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [cart, setCart] = useState<Item[]>([]);
  const [total, setTotal] = useState<number|string>(0);

  const addItem = (item: Item) => setCart([...cart, item]);

  useEffect(() => {
    fetch('http://localhost:3001/items')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load items');
        return res.json();
      })
      .then(data => {
        setItems(data);
      })
  }, [])

  useEffect(() => {
    const idsOfCart = cart.map(item => item.id);

    fetch('http://localhost:3001/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart: idsOfCart }),
    })
      .then(res => res.json())
      .then(data => setTotal(data.total))
      .catch(() => setTotal("Es ist ein Fehler aufgetreten"))
  }, [cart]);

  return (
    <>
      <h1>Checkout Kata</h1>
      <div>
        <h3>Artikel hinzufügen:</h3>
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => addItem(item)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div>
        <h3>Warenkorb:</h3>
        {cart.map((item, index) => (
          <div key={index}>{item.name}</div>
        ))}
      </div>
      <div>
        <h2>Summe: {total}</h2>
      </div>
    </>
  )
}

export default App
