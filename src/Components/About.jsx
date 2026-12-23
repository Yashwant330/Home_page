import React from 'react'

const About = ({setToggle}) => {
  return (
    <div>
      <h1>About</h1>
      <button onClick={()=>setToggle(false)}>go to contact</button>
    </div>
  )
}

export default About
