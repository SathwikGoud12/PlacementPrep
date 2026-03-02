import React, { useState, useCallback } from "react";
import ProductItem from "./ProductItem";
  const productsList = [
    { id: 1, productName: "iPhone 14" },
    { id: 2, productName: "Samsung Galaxy S23" },
    { id: 3, productName: "MacBook Air M2" },
    { id: 4, productName: "Dell XPS 13" },
    { id: 5, productName: "Sony Headphones" },
    { id: 6, productName: "Apple Watch Series 9" },
    { id: 7, productName: "iPad Pro" },
    { id: 8, productName: "OnePlus 11" },
    { id: 9, productName: "Bluetooth Speaker" },
    { id: 10, productName: "Gaming Mouse" }
  ];
const Products = () => {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = useCallback(() => {
    setCartCount((prev) => prev + 1);
    console.log("Added To Cart")
  }, []);

  return (
    <div>
      <h2>Cart Count: {cartCount}</h2>

      {productsList.map((product) => (
        <ProductItem
          key={product.id}  
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default Products;