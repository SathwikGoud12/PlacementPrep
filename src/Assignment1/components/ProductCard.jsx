import React from "react";

const ProductCard = ({ productName, price, handleClick }) => {
  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: ${price}</p>
      <button onClick={() => handleClick(productName)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
