import React from 'react'

const ProductItem = React.memo(({product,addToCart})=>{
console.log("Rendered",product.productName)
return (
    <div>
      <p>{product.id}-{product.productName}</p>
      <button onClick={addToCart}>AddToCart</button>
    </div>
  )
}) 

export default ProductItem
