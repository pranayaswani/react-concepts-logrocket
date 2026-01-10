import React,{useContext} from 'react'
import { captionContext } from '../App'

const Button = () => {
    const caption = useContext(captionContext);
  return ( 
    <div>
        <button>{caption}</button>
    </div>
  )
}

export default Button
