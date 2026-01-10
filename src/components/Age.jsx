import React from 'react'

const Age = ({age,handleClick}) => {
  return (
    <div>
        <div>
            Today I am {age} Years of Age
        </div>
        <pre>- click the button below -</pre>
        <button onClick={handleClick}>Get Older!</button>
    </div>
  )
}

export default Age
