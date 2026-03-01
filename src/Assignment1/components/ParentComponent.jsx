import React from 'react'
import ProductCard from './ProductCard'

const ParentComponent = () => {
    const handleClick = (productName) => {
        console.log(`${productName} Added to the cart`)
    }
  return (
    <div>
        <button onClick={()=>handleClick("laptop")}>Click</button>
      <ProductCard productName="laptop" price={299} handleClick={handleClick} />
      <ProductCard productName="phone" price={599} handleClick={handleClick} />
      <ProductCard productName="tablet" price={399} handleClick={handleClick} />
    </div>
  )
}

export default ParentComponent