import React from 'react'
import ProductCard from './Assignment1/components/ProductCard'
import ParentComponent from './Assignment1/components/ParentComponent'
import Toggle from './Assignment1/components/Toggle'
import UserCard from './Assignment1/components/UserCard'

const App = () => {
  return (
    <div>
<ParentComponent/>
<Toggle/>
<UserCard/>
    </div>
  )
}

export default App