import React, { useState } from 'react'

const Toggle = () => {
    const[message,setMessage]=useState(false);
    const handleClick=()=>{
        setMessage(!message);
    }
  return (
    <div>
      <button onClick={handleClick}>{message?"HideDetails":"ShowDetails"}</button>
        {message && <p>This is the details of the product</p>}
    </div>
  )
}

export default Toggle
