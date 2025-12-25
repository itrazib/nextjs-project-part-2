"use client";
import { CartContext } from '@/context/CartProvider';
import React, {  useContext } from 'react';

const CardItems = () => {
    const {cart} = useContext(CartContext)
    console.log(cart)
    return (
        <div>
            <h1>{cart.length}  cards Found</h1>
            <div>
                {
                    cart.map(c => <div key={c.id}>
                        <div className='flex mt-3 p-1 rounded font-semibold justify-between items-center gap-2 bg-blue-300 text-red-500'>
                            <h1>{c.title}</h1>
                            <h1>{c.price} tk</h1>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
};

export default CardItems;