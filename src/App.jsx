// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).

import React, { useEffect, useState } from 'react';
import ItemList from './components/Itemlist.jsx';
import ItemDetail from './components/itemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems(){
    setLoading(true);
    setError('');
    try{
      const res = await fetch('/api/items');
      if(!res.ok){
        throw new Error('Failed to load items (${res.status})');
      }
      const data = await res.json();
      setItems(data);
    }
    catch(err){
      setError(err.message || 'Something went wrong while loading items.');
    }
    finally {
      setLoading(false);
    }
  }

  useEffects(() => {
    fetchItems();
  }, []);

  async function handleAddItem(newItem){
    setError('');
    try{
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'content-Type': 'application/json'},
        body: JSON.stringify(newItem),
      });
      if(!res.ok){
        throw new Error('Failed to create item (${res.status})');
      }
      const created = await res.json();
      setItems((prev) => [...prev, created]);
    }
    catch (err){
      setError(err.message || 'Failed to add item.');
      throw err;
    }
  }

  return (
    <div>
      <h1>Items</h1>
      {loading && <p role="status">Loading items...</p>}
      {error && <p role="alert">Error:</p>}
      {!loading && !error && (
        <ItemList items={items}
        selectedId={selectedItem?.is ?? null}
        onSelect={(item) => setSelectedItem(item)}/>
      )}

      <itemDetail item={selectedItem}
      onClose={() => setSelectedItem(null)}/>

      <AddItemForm onAdd={handleAddItem}/>
    </div>
  );
}
