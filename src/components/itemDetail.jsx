import React from 'react';

export default function itemDetail({item, onClose}){
    if(!item){
        return null;
    }
    return (
        <section aria-label= "Item details">
            <h2>{item.name}</h2>
            <p>Price: ${Number(item.price ?? 0).toFixed(2)}</p>
            {onClose && (
                <button type="button" onClick={onClose}>
                    Close
                </button>
            )}
        </section>
    );
}