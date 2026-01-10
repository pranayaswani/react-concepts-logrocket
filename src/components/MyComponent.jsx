import React from 'react'

const MyComponent = (props) => {
  return (
    <div>
        <h1>My Component</h1>
        <p>User name:{props.user.name}</p>
    </div>
  )
}

export default MyComponent
