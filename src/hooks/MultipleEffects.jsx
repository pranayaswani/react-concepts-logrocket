import React ,{useEffect,useState}from 'react'

const MultipleEffects = () => {
     const [count,setCount] = useState(0);
     const [value,setValue] = useState(0);

     const handleUpdate = ()=>{
        setCount((prevCount)=>prevCount+1)
     }

     const handleValue = ()=>{
        setValue((prevvalue)=>prevvalue+1)
     }

   useEffect(()=>{
       const clicked = ()=> console.log('Window Clicked');
       window.addEventListener('click',clicked)

       return ()=> {
        console.log("Cleanup from First useffect");
          window.removeEventListener('click',clicked)
       }
   },[])

   // another useEffect hook

   useEffect(() => {
      console.log("Another useEffect call");

      return ()=>{
        console.log("Cleanup From Second useEffect");
      }
   },[count])

  return (
    <div>
        <p>Count:{count}</p>
        <button onClick={handleUpdate}>Update Count</button>
        <p>Value:{value}</p>
        <button onClick={handleValue}>Update Value</button>
    </div>
  )
}

export default MultipleEffects
