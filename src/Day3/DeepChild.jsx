import React, { useContext } from 'react'
import { ThemeContext } from '../App'

const DeepChild = () => {
    const{dark,toggleTheme}=useContext(ThemeContext);
    
  const style = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
    padding: "20px",
  };
  return (
    <div style={style}>
      <h2>Deep Component</h2>
        <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default DeepChild
