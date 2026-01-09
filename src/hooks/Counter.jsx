import React,{useState} from 'react'

const Counter = () => {
    const [count,setCount] = useState(0);

    const handleNormal = ()=>{
        setCount(count+1);
        console.log("Value of Count is",count);
    }

    const handleFunctional = ()=>{
        setCount((prevCount)=>prevCount+1);
        console.log("Value of Count is",count);
    }

  return (
    <div>
            <p>Count Value is : {count}</p>
            <button onClick={handleNormal}>PlusOneNormal</button>
            <button onClick={handleFunctional}>PlusOneFunctional</button>
    </div>
  )
}

export default Counter
