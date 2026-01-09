import React from 'react'
import { useState,useEffect } from 'react'

const UseState1 = () => {
    //const [age,setAge] = useState(19);
    //const [siblingsNum, setsiblingsNum] = useState(10);

    // const handleClick = () => {
    //    setAge(age+1);
    //    console.log("Value of age is",age);
    // }

    // const handleSiblingNum = () => {
    //    setsiblingsNum(siblingsNum+1);
    //    console.log("Value of Siblings is",siblingsNum)
    // }
    // const [state,setState] = useState({age:19,siblingsNum:4})

    // const handleClick = (val) =>{
    //    setState({
    //       ...state,
    //       [val]:state[val]
    //    })
    // }
    useEffect(()=>{
      window.localStorage.setItem('my-token','1234')
    })

    const [token] = useState(()=>{
        let token = window.localStorage.getItem("my-token");
        return token || "default#-token#"
    })
  return (
    <div>
       {/* <p>Today I am {state.age} Years of Age</p>
       <p>I have {state.siblingsNum} siblings</p>

       <div>
          <button onClick={handleClick.bind(null,'age')}>Get Older</button>
          <button onClick={handleClick.bind(null,'siblingsNum')}>More Siblings</button>
       </div> */}

          Token is {token}
    </div>
  )
}

export default UseState1
