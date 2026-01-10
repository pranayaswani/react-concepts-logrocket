import React,{useEffect,useState} from 'react'

const EffectCleanup = () => {

    const [state,setState] = useState(0);

    useEffect(()=>{
        const clicked = ()=> console.log("window clicked ");
        window.addEventListener('click',clicked)

        return ()=>{
            console.log("CleanUp Function Ran");
            window.removeEventListener('click',clicked)
        }
    },[])

    const handleUpdate = ()=>{
        setState((prevState)=>prevState+1)
    }
  return (
    <div>
        When you click the window you will find a message logged to the console
        <div>
            <p>{state}</p>
            <button onClick={handleUpdate}>Update Value</button>
        </div>
    </div>
  )
}

export default EffectCleanup
