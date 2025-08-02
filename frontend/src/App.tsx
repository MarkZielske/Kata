import { useEffect, useState } from 'react'
import './App.css'
import type { Item } from './domain/types';

function App() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    fetch('http://localhost:3001/items')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load items');
        return res.json();
      })
      .then(data => {
        setItems(data);
      })
  })

  return (
    <>
      <h1>Checkout Kata</h1>
      <div>
        <h3>Artikel hinzufügen:</h3>
        {items.map(item => (
          <button
            key={item.id}
          >
            {item.name}
          </button>
        ))}
      </div>
    </>
  )
}

export default App
