"use client";

import { CartContext } from "@/context/CartProvider";
import React, { use, useState } from "react";

const CartButton = ({ food }) => {
  const [incart, setIncart] = useState(false);
  const { addToCart } = use(CartContext);

  const handleCart = () => {
    setIncart(true);
    addToCart(food);
    console.log("clicked");
  };
  return (
    <button
      onClick={() => handleCart(food)}
      disabled={incart}
      className=" bg-blue-500 hover:bg-blue-600 text-white py-2 rounded  transition disabled:bg-gray-600 disabled:text-white"
    >
      {incart ? "Added" : "Add to Cart"}
    </button>
  );
};

export default CartButton;
