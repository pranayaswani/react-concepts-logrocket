import React from 'react'
import { useState,useEffect } from 'react'

const Component = () => {
    const [age,setAge] = useState(0);
    const handleClick = ()=> setAge(age+1)

    useEffect(()=>{
        document.title = `You are `+age+ `Years Old`;
    })
  return (
    <div>
        <p>Look at the title of the current tab in your browser</p>
        <button onClick={handleClick}>Update Title</button>
    </div>
  )
}

export default Component
