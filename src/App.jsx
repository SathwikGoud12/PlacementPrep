import React from 'react'
import ProductCard from './Assignment1/components/ProductCard'
import ParentComponent from './Assignment1/components/ParentComponent'
import Toggle from './Assignment1/components/Toggle'
import UserCard from './Assignment1/components/UserCard'
import Products from './Day3/Products'
import ExpensiveCalculations from './Day3/ExpensiveCalculations'
import ExpensiveCalculation from './Day3/ExpensiveCalculations'
import { createContext } from "react";
import GrandParent from './Day3/GrandParent'
import Counter from './Day2hooks/Counter'
import LiveSearch from './Day2hooks/LiveSearch'

export const ThemeContext = createContext();
const App = () => {
  return (
    <div>
      <LiveSearch/>
    </div>
  )
}

export default App