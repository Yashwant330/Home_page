import React from 'react'

const Contact = ({setToggle}) => {
  return (
    <div>
      <h1>Contact</h1>
      <button onClick={()=>setToggle(true)}>Go to about</button>
    </div>
  )
}

export default Contact
