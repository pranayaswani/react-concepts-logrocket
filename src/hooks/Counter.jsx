import React, { useReducer } from 'react'

const Counter = () => {

    const initialState = {count:0};

    const reducer = (state,action) =>{
        switch(action) {
            case 'increment' :
                return {count:state.count+1}
            case 'decrement' :
                return {count:state.count-1}
            case 'reset' :
                return {count:0}
            default :
              console.log("Invalid Action")

        }
    }
    const [state,dispatch] = useReducer(reducer, initialState);
  return (
    <div>
        <p>Count Value is {state.count}</p>
        <button onClick={()=>dispatch('increment')}>Increment</button>
        <button onClick={()=>dispatch('decrement')}>Decrement</button>
        <button onClick={()=>dispatch('reset')}>Reset</button>
    </div>
  )
}

export default Counter
