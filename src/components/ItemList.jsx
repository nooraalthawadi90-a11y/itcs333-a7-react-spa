import React from 'react';

export default function ItemList({items, selectedId, onSelect}){
    if(items.length == 0){
        return <p>No items found.</p>
    }
    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>
                    <button type="button" onClick={() => onSelect(item)}
                    aria-pressed={selectedId == item.id}>
                        {item.name}
                    </button>
                </li>
            ))}
        </ul>
    );
}