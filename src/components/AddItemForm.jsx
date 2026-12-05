import React, { useState } from 'react';

export default function AddItemForm( {onAdd} ){
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [validationError, setValidationError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e){
        e.preventDefault();

        const trimmedName = name.trim();
        if(!trimmedName){
            setValidationError('Name is required.');
            return;
        }
        setValidationError('');
        setSubmitting(true);
        
        try{
            const parsedPrice = price === '' ? 0 : Number(price);
            await onAdd ({name: trimmedName, price: parsedPrice});
            setName('');
            setPrice('');
        }
        finally {
            setSubmitting(false);
        }
    }
    return(
        <form onSubmit={handleSubmit} noValidate>
            <h2>Add Item</h2>
            <div>
                <label htmlFor= "item-name">Name</label>
                <input id="item-name" type="text" value={name}
                onChange={ (e) => setName(e.target.value)}/>
            </div>
            <div>
                <lable htmlFor="item-price">Price</lable>
                <input id="item-price" type="number" step="0.01" value={price}
                onChange= {(e) => setPrice(e.target.value)}/>
            </div>
            {validationError && <p role="alert">{validationError}</p>}
            <button type="submit" disabled={submitting}>
                Add Item
            </button>
        </form>
    );
}