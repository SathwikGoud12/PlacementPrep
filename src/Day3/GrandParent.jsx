import React, { useState } from 'react'
import { ThemeContext } from '../App';
import Parent from './Parent';
const GrandParent = () => {
      const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark((prev) => !prev);
  };

  return (
    <div>
      <ThemeContext.Provider value={{dark,toggleTheme}}>
    <Parent/>
      </ThemeContext.Provider>
    </div>
  )
}

export default GrandParent
